// The environment: one legal 8×8 board, set inside an expansive, quiet
// landscape of grid lines, ground grain and registration marks that fade
// into the page colour. Nothing outside the 64 squares is playable.
import * as THREE from 'three';
import { rng } from './pieces.js';

/** Particle field: board surface + frame + ticks + ground grain + registration crosses. */
export function buildFieldGeometry(density = 1, seed = 64) {
  const rand = rng(seed);
  const pos = [], kind = [], alpha = [], size = [];
  const push = (x, y, z, k, a, s) => { pos.push(x, y, z); kind.push(k); alpha.push(a); size.push(s); };

  // board surface: checker read through density, not fill
  const n = Math.round(170 * Math.sqrt(density));
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      const x = -4 + ((i + rand()) / n) * 8;
      const z = -4 + ((j + rand()) / n) * 8;
      const f = Math.floor(x + 4), r = Math.floor(4 - z);
      const dark = (f + r) % 2 === 0;
      if (!dark && rand() < 0.78) continue;
      push(x, 0, z, 0, dark ? 0.42 : 0.16, 0.8 + rand() * 0.5);
    }
  }

  // crisp frame, two hairlines
  const framePts = Math.round(5200 * density);
  for (let k = 0; k < framePts; k++) {
    const side = Math.floor(rand() * 4);
    const w = rand() < 0.65 ? 4.0 : 4.16;
    const u = -w + rand() * 2 * w;
    const [x, z] = side === 0 ? [u, w] : side === 1 ? [u, -w] : side === 2 ? [w, u] : [-w, u];
    push(x, 0, z, 0, w === 4 ? 0.8 : 0.42, 0.9);
  }

  // file / rank ticks outside the frame (Swiss precision, no labels)
  for (let i = 0; i < 8; i++) {
    const c = i - 3.5;
    for (let k = 0; k < 40 * density + 10; k++) {
      const t = 4.24 + rand() * 0.14;
      push(c, 0, t, 0, 0.42, 0.7);
      push(c, 0, -t, 0, 0.42, 0.7);
      push(t, 0, c, 0, 0.42, 0.7);
      push(-t, 0, c, 0, 0.42, 0.7);
    }
  }

  // ground grain: an expansive, thinning landscape
  const grain = Math.round(42000 * density);
  for (let k = 0; k < grain; k++) {
    const r = 4.4 + Math.pow(rand(), 1.6) * 34;
    const th = rand() * Math.PI * 2;
    const x = Math.cos(th) * r, z = Math.sin(th) * r * 0.85;
    if (Math.abs(x) < 4.35 && Math.abs(z) < 4.35) continue;
    const a = 0.26 * Math.exp(-(r - 4.4) / 13);
    push(x, (rand() - 0.5) * 0.01, z, rand() < 0.08 ? 1 : 0, a, 0.6 + rand() * 0.6);
  }

  // registration crosses at the grid intersections around the board
  for (let gx = -22; gx <= 22; gx += 2) {
    for (let gz = -22; gz <= 22; gz += 2) {
      if (Math.abs(gx) <= 5 && Math.abs(gz) <= 5) continue;
      const d = Math.hypot(gx, gz);
      if (d > 23 || rand() < 0.35) continue;
      push(gx, 0, gz, 3, 0.4 * Math.exp(-(d - 5) / 8), 1.1);
    }
  }

  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('aKind', new THREE.Float32BufferAttribute(kind, 1));
  g.setAttribute('aAlpha', new THREE.Float32BufferAttribute(alpha, 1));
  g.setAttribute('aSize', new THREE.Float32BufferAttribute(size, 1));
  g.computeBoundingSphere();
  return g;
}

/** Grid lines on the board's own 1-unit module, extended far beyond it and fading out. */
export function buildGridGeometry(extent = 30) {
  const pos = [], alpha = [], solid = [], dir = [];
  const fall = (x, z) => {
    const inBoard = Math.abs(x) <= 4.001 && Math.abs(z) <= 4.001;
    if (inBoard) return 0.26;
    const d = Math.max(Math.abs(x), Math.abs(z)) - 4;
    return 0.17 * Math.exp(-d / 18);           // reaches toward the horizon
  };
  for (let a = -extent; a <= extent; a++) {
    for (let b = -extent; b < extent; b++) {
      // along z at x = a
      const inZ = Math.abs(a) <= 4 && b >= -4 && b < 4;          // inside the board: solid hairlines
      const fz = inZ;
      pos.push(a, 0.002, b, a, 0.002, b + 1);
      const ez = Math.abs(a) === 4 && inZ ? 2.2 : 1;
      alpha.push(fall(a, b) * ez, fall(a, b + 1) * ez);
      solid.push(fz ? 1 : 0, fz ? 1 : 0); dir.push(1, 1);
      // along x at z = a
      const fx = Math.abs(a) <= 4 && b >= -4 && b < 4;
      pos.push(b, 0.002, a, b + 1, 0.002, a);
      const ex = Math.abs(a) === 4 && fx ? 2.2 : 1;
      alpha.push(fall(b, a) * ex, fall(b + 1, a) * ex);
      solid.push(fx ? 1 : 0, fx ? 1 : 0); dir.push(0, 0);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('aAlpha', new THREE.Float32BufferAttribute(alpha, 1));
  g.setAttribute('aSolid', new THREE.Float32BufferAttribute(solid, 1));
  g.setAttribute('aDir', new THREE.Float32BufferAttribute(dir, 1));
  return g;
}

/**
 * Text-clearing mask: a tiny canvas texture where text blocks are painted
 * white. The shaders thin particles under it, so copy always stays legible.
 */
export function createTextMask(selector) {
  const W = 128, H = 80;
  const cv = document.createElement('canvas');
  cv.width = W; cv.height = H;
  const ctx = cv.getContext('2d');
  const tex = new THREE.CanvasTexture(cv);
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = false;
  let els = [];
  let sig = '';
  let lastY = -1, lastT = 0;
  const blur = 'filter' in ctx;

  return {
    texture: tex,
    collect() { els = selector ? Array.from(document.querySelectorAll(selector)) : []; sig = ''; lastY = -1; },
    update() {
      // measuring every text block is the costly part: do it while scrolling, else 4× a second
      const t = performance.now();
      if (window.scrollY === lastY && t - lastT < 250) return false;
      lastY = window.scrollY; lastT = t;
      const vw = window.innerWidth, vh = window.innerHeight;
      const rects = [];
      for (const el of els) {
        const r = el.getBoundingClientRect();
        if (r.bottom < -40 || r.top > vh + 40 || r.width < 2) continue;   // hidden or screen-reader-only
        rects.push(r);
      }
      const s = rects.map((r) => `${r.left | 0},${r.top | 0},${r.width | 0},${r.height | 0}`).join('|') + vw + 'x' + vh;
      if (s === sig) return false;
      sig = s;
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = '#fff';
      if (blur) ctx.filter = 'blur(2.5px)';
      const pad = 10;
      for (const r of rects) {
        ctx.fillRect(((r.left - pad) / vw) * W, ((r.top - pad) / vh) * H, ((r.width + pad * 2) / vw) * W, ((r.height + pad * 2) / vh) * H);
      }
      if (blur) ctx.filter = 'none';
      tex.needsUpdate = true;
      return true;
    },
  };
}
