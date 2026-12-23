// Blitz Creative — continuous scroll-driven particle chess environment.
// One canvas · one camera · one board · 32 persistent pieces · one master timeline.
// Blitz Creative plays White (orange); the opponent plays Black (charcoal).
import * as THREE from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { buildGame, squareToXZ } from './game.js';
import { buildPieceGeometries, buildDetailGeometry } from './pieces.js';
import { buildFieldGeometry, buildGridGeometry, createTextMask } from './environment.js';
import { createInsights, DEFAULT_INSIGHTS } from './insights.js';
import { DEFAULT_CAMERA, resolveCamera, resolvePlies, plyAt, evalCamera, nearestKey, progressAtPly } from './choreography.js';
import {
  pieceVertex, pieceFragment, fieldVertex, fieldFragment, lineVertex, lineFragment, squaresVertex, squaresFragment,
  markerVertex, markerFragment, shadowVertex, shadowFragment, trailVertex, trailFragment,
} from './shaders.js';

gsap.registerPlugin(ScrollTrigger);

const clamp01 = (v) => Math.min(1, Math.max(0, v));
const smooth = (v) => { v = clamp01(v); return v * v * (3 - 2 * v); };
// anticipation → glide → gentle settle (cubic Bézier in value space)
const glide = (s) => { const a = -0.05, b = 1.07, u = 1 - s; return 3 * u * u * s * a + 3 * u * s * s * b + s * s * s; };

const DEFAULTS = {
  sections: {
    hero: '#hero', services: '#services', workflow: '#workflow',
    portfolio: '#portfolio', contact: '#contact', footer: 'footer',
  },
  // Elements carrying data-chess-plies="from-to" drive the moves. You may
  // also pass sync: [{ selector, from, to }].
  sync: null,
  colors: {
    background: '#f4f2ee',
    blitz: { dark: '#A83C13', mid: '#E65D24', light: '#F58A52' },      // Blitz Creative team
    queen: { dark: '#8E2F0A', mid: '#EC5A1B', light: '#FF9A5E' },      // signature queen
    opponent: { dark: '#16181C', mid: '#30343A', light: '#6C727A' },   // opponent team
    field: '#2b2a28',
    accent: '#E65D24',
  },
  camera: DEFAULT_CAMERA,
  insights: DEFAULT_INSIGHTS,      // brief controlled-square / path / link visualisations (set [] to disable)
  heroPiece: 'wQ-d1',               // the signature queen — she survives and delivers mate
  focusPiece: null,                 // piece kept fully present during 'focus' shots (default: heroPiece)
  clearText: 'h1, h2, h3, h4, p, li, a, button, label, blockquote, figcaption, [data-chess-clear]',
  textClearAmount: 0.7,
  scrub: 0.35,                      // short catch-up: scroll stays in direct control
  intro: true,                      // particle-formation of the queen on first arrival
  mode: 'game',                     // 'game' (scroll-driven match) | 'still' (hold one position; inner pages)
  stillPly: null,                   // ply to hold in 'still' mode (default: the final, mated position)
  quality: 'auto',                  // 'auto' | 'high' | 'medium' | 'low'
  zIndex: -1,
  maxPixelRatio: 2,
  parallax: true,
  idle: true,
  adaptiveResolution: true,
  debug: false,
  container: null,
};

function pickQuality(q) {
  if (q !== 'auto') return q;
  const coarse = window.matchMedia('(pointer: coarse)').matches;
  const small = Math.min(screen.width, screen.height) < 700;
  const cores = navigator.hardwareConcurrency || 4;
  const mem = navigator.deviceMemory || 8;
  if (coarse || small) return 'low';
  if (cores <= 4 || mem <= 4) return 'medium';
  return 'high';
}
const QUALITY = {
  high: { density: 1, dpr: 2, field: 1 },
  medium: { density: 0.66, dpr: 1.5, field: 0.75 },
  low: { density: 0.42, dpr: 1.75, field: 0.5 },
};

export function createBlitzChess(userOptions = {}) {
  const opts = {
    ...DEFAULTS, ...userOptions,
    sections: { ...DEFAULTS.sections, ...userOptions.sections },
    colors: { ...DEFAULTS.colors, ...userOptions.colors },
  };
  const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let reduced = reducedQuery.matches;
  const tier = pickQuality(opts.quality);
  const Q = QUALITY[tier];
  const isSmall = tier === 'low';

  // ------------------------------------------------------------ game (validated by chess.js)
  const game = buildGame(opts.moves);
  const TOTAL = game.plies.length;
  const LAST = game.plies[TOTAL - 1];

  // ------------------------------------------------------------ renderer
  const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: false, powerPreference: 'high-performance' });
  const bg = new THREE.Color(opts.colors.background);
  renderer.setClearColor(bg, 1);
  const maxDpr = Math.min(window.devicePixelRatio || 1, opts.maxPixelRatio, Q.dpr);
  let dpr = maxDpr;
  renderer.setPixelRatio(dpr);
  const canvas = renderer.domElement;
  canvas.setAttribute('aria-hidden', 'true');
  canvas.setAttribute('role', 'presentation');
  canvas.className = 'blitz-chess-canvas';
  Object.assign(canvas.style, {
    position: 'fixed', inset: '0', width: '100%', height: '100%', display: 'block',
    zIndex: String(opts.zIndex), pointerEvents: 'none', userSelect: 'none',
    opacity: '0', transition: 'opacity 0.9s cubic-bezier(.2,.7,.2,1)',
  });
  (opts.container || document.body).prepend(canvas);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.08, 120);

  // ------------------------------------------------------------ shared uniforms
  const mask = createTextMask(opts.clearText);
  const U = {
    uFogNear: { value: 10 }, uFogFar: { value: 30 },
    uMask: { value: mask.texture }, uRes: { value: new THREE.Vector2(1, 1) }, uMaskAmt: { value: opts.textClearAmount },
    uTime: { value: 0 }, uIdle: { value: reduced || !opts.idle ? 0 : 1 }, uForm: { value: 1 },
    uPixelRatio: { value: dpr }, uFocusDist: { value: 5 }, uDof: { value: 0.2 },
    uAccent: { value: new THREE.Color(opts.colors.accent) },
  };

  // ------------------------------------------------------------ environment
  const fieldU = {
    ...U, uSize: { value: isSmall ? 2.0 : 1.75 }, uRipple: { value: 0 },
    uOrigin: { value: new THREE.Vector2(...squareToXZ(LAST.movers[0].to)) },
    uColor: { value: new THREE.Color(opts.colors.field) }, uOpacity: { value: 1 },
  };
  const field = new THREE.Points(buildFieldGeometry(Q.field), new THREE.ShaderMaterial({
    uniforms: fieldU, vertexShader: fieldVertex, fragmentShader: fieldFragment, transparent: true, depthWrite: false,
  }));
  field.frustumCulled = false;
  scene.add(field);

  // the grid carries its own, much longer atmosphere so it runs to the horizon
  const gridU = { ...U, uFogNear: { value: 10 }, uFogFar: { value: 80 }, uColor: { value: new THREE.Color(opts.colors.field) }, uOpacity: { value: 1 } };
  const grid = new THREE.LineSegments(buildGridGeometry(56), new THREE.ShaderMaterial({
    uniforms: gridU, vertexShader: lineVertex, fragmentShader: lineFragment, transparent: true, depthWrite: false,
  }));
  grid.frustumCulled = false;
  scene.add(grid);

  const squaresU = { ...U, uColor: { value: new THREE.Color(opts.colors.field) }, uOpacity: { value: 1 } };
  const squares = new THREE.Mesh(new THREE.PlaneGeometry(8, 8), new THREE.ShaderMaterial({
    uniforms: squaresU, vertexShader: squaresVertex, fragmentShader: squaresFragment, transparent: true, depthWrite: false,
  }));
  squares.rotation.x = -Math.PI / 2;
  squares.position.y = 0.001;
  scene.add(squares);

  // square markers: [from, to, previous destination, anticipation target]
  const plane = new THREE.PlaneGeometry(1, 1);
  const markers = [0, 1, 2, 3].map(() => {
    const m = new THREE.Mesh(plane, new THREE.ShaderMaterial({
      uniforms: { ...U, uStrength: { value: 0 }, uOpacity: { value: 1 } },
      vertexShader: markerVertex, fragmentShader: markerFragment, transparent: true, depthWrite: false,
    }));
    m.rotation.x = -Math.PI / 2;
    m.position.y = 0.006;
    m.visible = false;
    m.renderOrder = 1;
    scene.add(m);
    return m;
  });
  const setMarker = (k, sq, strength) => {
    const m = markers[k];
    if (!sq || strength < 0.01) { m.visible = false; return; }
    const [x, z] = squareToXZ(sq);
    m.position.x = x; m.position.z = z;
    m.material.uniforms.uStrength.value = strength;
    m.visible = true;
  };

  // move trail (one, for the active move)
  const TRAIL_N = isSmall ? 260 : 560;
  const trailGeo = new THREE.BufferGeometry();
  const tT = new Float32Array(TRAIL_N), tJ = new Float32Array(TRAIL_N * 3);
  for (let i = 0; i < TRAIL_N; i++) {
    tT[i] = i / (TRAIL_N - 1);
    tJ.set([Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5], i * 3);
  }
  trailGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(TRAIL_N * 3), 3));
  trailGeo.setAttribute('aT', new THREE.BufferAttribute(tT, 1));
  trailGeo.setAttribute('aJ', new THREE.BufferAttribute(tJ, 3));
  const trailU = {
    ...U, uFrom: { value: new THREE.Vector3() }, uTo: { value: new THREE.Vector3() }, uArc: { value: 0 },
    uProgress: { value: 0 }, uStrength: { value: 0 }, uSize: { value: 2.2 }, uColor: { value: new THREE.Color() },
  };
  const trail = new THREE.Points(trailGeo, new THREE.ShaderMaterial({
    uniforms: trailU, vertexShader: trailVertex, fragmentShader: trailFragment, transparent: true, depthWrite: false,
  }));
  trail.frustumCulled = false;
  trail.renderOrder = 3;
  scene.add(trail);

  const insights = createInsights(U, opts.colors);
  scene.add(insights.points);

  // ------------------------------------------------------------ pieces (+ contact shadows)
  const geos = buildPieceGeometries(Q.density);
  const light = new THREE.Vector3(-0.62, 0.66, 0.42).normalize(); // key light high, front-left
  const pieces = {};
  const shadows = {};
  // focusPiece may be one id or a list (e.g. both knights on the AI page)
  const focusSet = new Set([].concat(opts.focusPiece || opts.heroPiece || []));
  const shadowColor = new THREE.Color('#231e1b');
  for (const p of game.pieces) {
    const isW = p.color === 'w';
    const hero = p.id === opts.heroPiece;
    const featured = !!opts.focusPiece && focusSet.has(p.id) && !hero;
    const pal = hero || featured ? opts.colors.queen : isW ? opts.colors.blitz : opts.colors.opponent;
    const mat = new THREE.ShaderMaterial({
      uniforms: {
        ...U,
        uSize: { value: (hero ? 2.45 : 2.3) * (isSmall ? 1.15 : 1) },
        uLight: { value: light },
        uDissolve: { value: 0 },
        uEmph: { value: 0 },
        uOpacity: { value: 1 },
        uDark: { value: new THREE.Color(pal.dark) },
        uMid: { value: new THREE.Color(pal.mid) },
        uLightCol: { value: new THREE.Color(pal.light) },
      },
      vertexShader: pieceVertex, fragmentShader: pieceFragment, transparent: true, depthWrite: false,
    });
    const geo = hero ? geos.Q : featured ? buildDetailGeometry(p.type, Math.round(26000 * Q.density)) : geos[p.type];
    if (featured) mat.uniforms.uSize.value = 1.9 * (isSmall ? 1.15 : 1);
    const obj = new THREE.Points(geo, mat);
    obj.userData = { ...p, hero, featured, baseQ: new THREE.Quaternion(), palette: pal };
    if (p.type === 'n') obj.userData.baseQ.setFromAxisAngle(THREE.Object3D.DEFAULT_UP, isW ? Math.PI / 2 : -Math.PI / 2);
    obj.quaternion.copy(obj.userData.baseQ);
    obj.renderOrder = 2;
    scene.add(obj);
    pieces[p.id] = obj;

    const sh = new THREE.Mesh(plane, new THREE.ShaderMaterial({
      uniforms: { ...U, uColor: { value: shadowColor }, uStrength: { value: 0.2 } },
      vertexShader: shadowVertex, fragmentShader: shadowFragment, transparent: true, depthWrite: false,
    }));
    sh.rotation.x = -Math.PI / 2;
    sh.position.y = 0.004;
    sh.scale.setScalar(p.type === 'p' ? 0.72 : 0.86);
    sh.renderOrder = 1;
    scene.add(sh);
    shadows[p.id] = sh;
  }
  const queen = pieces[opts.heroPiece];

  // ------------------------------------------------------------ layout → keys
  let dirty = true, raf = 0, frameTimes = [], lastT = 0, lastP = -1;
  let camKeys = [], plyKeys = [], mobileAmt = 0;
  const findSection = (key) => {
    const sel = opts.sections[key];
    return typeof sel === 'string' ? document.querySelector(sel) : sel || null;
  };
  function collectSyncs() {
    if (opts.sync) return opts.sync.map((s) => ({ el: s.el || document.querySelector(s.selector), from: s.from, to: s.to, window: s.window || null }));
    return Array.from(document.querySelectorAll('[data-chess-plies]')).map((el) => {
      const [a, b] = el.dataset.chessPlies.split('-').map(Number);
      const w = el.dataset.chessWindow ? el.dataset.chessWindow.split(',').map(Number) : null;
      return { el, from: a, to: b, window: w };
    });
  }
  function layout() {
    const max = Math.max(1, ScrollTrigger.maxScroll(window));
    const aspect = window.innerWidth / window.innerHeight;
    mobileAmt = clamp01((1.0 - aspect) / 0.38);
    plyKeys = opts.mode === 'still'
      ? [{ p: 0, ply: opts.stillPly ?? TOTAL }, { p: 1, ply: opts.stillPly ?? TOTAL }]
      : resolvePlies(collectSyncs(), max, TOTAL);
    camKeys = resolveCamera(opts.camera, findSection, max, mobileAmt, (k) => progressAtPly(plyKeys, k));
    mask.collect();
    U.uMaskAmt.value = opts.textClearAmount * (1 - 0.25 * mobileAmt);
    dirty = true;
  }

  // ------------------------------------------------------------ master timeline
  // A single GSAP timeline, scrubbed by ScrollTrigger, owns the one master
  // value (journey progress). Every visual state is a pure function of it,
  // which is what makes reverse scrolling, deep links and resizes exact.
  const S = { p: 0 };
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: document.documentElement,
      start: 0,
      end: 'max',
      scrub: reduced ? true : opts.scrub,
      onRefresh: layout,
      onUpdate: () => { dirty = true; },
    },
  });
  tl.fromTo(S, { p: 0 }, { p: 1, ease: 'none', duration: 1 });
  const st = tl.scrollTrigger;
  tl.progress(st.progress); // deep links: start where the visitor is

  // intro: the queen assembles from grain — only on a fresh arrival at the top
  let formStart = (opts.intro && !reduced && st.progress < 0.02) ? -1 : null;

  // ------------------------------------------------------------ chess state for a fractional ply
  const tmpA = new THREE.Vector3(), tmpB = new THREE.Vector3();
  const follow = new THREE.Vector3();
  const axis = new THREE.Vector3(), tiltQ = new THREE.Quaternion();
  const square = (sq, out) => { const [x, z] = squareToXZ(sq); return out.set(x, 0, z); };

  function applyPly(P, antic) {
    P = Math.min(TOTAL, Math.max(0, P));
    if (reduced) P = Math.round(P);
    const i = Math.min(TOTAL, Math.floor(P));
    const f = i >= TOTAL ? 0 : P - i;
    const state = game.states[i];
    const ply = game.plies[i];
    const prev = game.plies[i - 1];
    const w = clamp01((f - 0.08) / 0.84);
    const s = smooth(w);
    const u = glide(s);

    for (const id in pieces) {
      const o = pieces[id], un = o.material.uniforms;
      const sq = state[id];
      if (!sq) { o.visible = false; shadows[id].visible = false; continue; }
      o.visible = true;
      square(sq, o.position);
      o.quaternion.copy(o.userData.baseQ);
      un.uDissolve.value = 0;
      // a checking piece keeps a little emphasis until the reply
      un.uEmph.value = prev?.check && prev.movers[0].id === id ? 0.6 * (1 - s) : 0;
    }

    trailU.uStrength.value = 0;
    if (i >= TOTAL) {
      const mover = pieces[LAST.movers[0].id];
      mover.material.uniforms.uEmph.value = 1;
      setMarker(0, null, 0); setMarker(1, LAST.movers[0].to, 0.9); setMarker(2, null, 0);
      follow.copy(mover.position);
    } else {
      ply.movers.forEach((m, k) => {
        const o = pieces[m.id];
        const tk = k === 0 ? u : glide(smooth((w - 0.3) / 0.7));   // castling rook follows the king
        const sk = k === 0 ? s : smooth((w - 0.3) / 0.7);
        square(m.from, tmpA); square(m.to, tmpB);
        const knight = o.userData.type === 'n';
        const lift = Math.sin(Math.PI * sk) * (knight ? 0.62 : k === 1 ? 0.32 : 0.04);
        o.position.lerpVectors(tmpA, tmpB, tk);
        o.position.y = lift;
        axis.set(tmpB.z - tmpA.z, 0, -(tmpB.x - tmpA.x));
        if (axis.lengthSq() > 0) {
          axis.normalize();
          tiltQ.setFromAxisAngle(axis, Math.sin(Math.PI * sk) * (knight ? 0.16 : 0.05) * (1 - 2 * sk));
          o.quaternion.copy(tiltQ).multiply(o.userData.baseQ);
        }
        if (k === 0) {
          const un = o.material.uniforms;
          un.uEmph.value = ply.mate ? sk : ply.check ? Math.max(Math.sin(Math.PI * sk), 0.6 * sk) : Math.sin(Math.PI * sk);
          // trail: queen moves always; captures and checks more quietly
          const weight = o.userData.hero || o.userData.featured ? 1 : (ply.captured || ply.check) ? 0.45 : 0;
          if (weight > 0) {
            trailU.uFrom.value.copy(tmpA);
            trailU.uTo.value.copy(tmpB);
            trailU.uArc.value = knight ? 0.62 : 0.05;
            trailU.uProgress.value = clamp01(tk);
            trailU.uStrength.value = weight * Math.pow(Math.sin(Math.PI * Math.min(1, sk * 1.15)), 0.7) * (reduced ? 0 : 1);
            trailU.uColor.value.set(o.userData.palette.mid);
          }
        }
      });
      if (ply.captured) {
        const c = pieces[ply.captured];
        c.material.uniforms.uDissolve.value = reduced ? 0 : smooth((s - 0.42) / 0.58);
        if (reduced && f > 0.5) { c.visible = false; shadows[ply.captured].visible = false; }
      }
      const mv = ply.movers[0];
      setMarker(0, mv.from, 0.85 * (1 - s) * smooth(f / 0.12));
      setMarker(1, mv.to, 0.85 * s);
      setMarker(2, prev ? prev.movers[0].to : null, prev ? 0.85 * (1 - smooth(f / 0.5)) : 0);
      const cur = pieces[mv.id].position;
      if (prev) follow.copy(pieces[prev.movers[0].id].visible ? pieces[prev.movers[0].id].position : cur).lerp(cur, s);
      else follow.copy(cur);
    }
    // anticipation: the mating square begins to glow while the queen closes in
    if (antic > 0.01 && i < TOTAL - 1 && queen) {
      setMarker(3, LAST.movers[0].to, 0.7 * antic);
      queen.material.uniforms.uEmph.value = Math.max(queen.material.uniforms.uEmph.value, 0.45 * antic);
    } else setMarker(3, null, 0);

    // contact shadows follow their pieces and soften as they lift
    for (const id in pieces) {
      const o = pieces[id], sh = shadows[id];
      if (!o.visible) { sh.visible = false; continue; }
      sh.visible = true;
      sh.position.x = o.position.x; sh.position.z = o.position.z;
      const lift = clamp01(o.position.y / 0.6);
      sh.material.uniforms.uStrength.value = 0.12 * (1 - 0.7 * lift) * (1 - o.material.uniforms.uDissolve.value) * o.material.uniforms.uOpacity.value;
    }
    follow.y = 0.6;
    return i;
  }

  // ------------------------------------------------------------ camera
  const V = {};
  const pointer = { x: 0, y: 0, sx: 0, sy: 0 };
  const target = new THREE.Vector3(), camPos = new THREE.Vector3();
  const right = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
  let width = 1, height = 1;

  function applyCamera(v) {
    target.set(v.tx, v.ty, v.tz).lerp(follow, clamp01(v.follow) * 0.6);
    camPos.set(v.cx, v.cy, v.cz);
    if (!reduced) {
      const d = camPos.distanceTo(target);
      right.subVectors(target, camPos).cross(up).normalize();
      camPos.addScaledVector(right, pointer.sx * 0.04 * d).addScaledVector(up, -pointer.sy * 0.025 * d);
    }
    camera.position.copy(camPos);
    camera.lookAt(target);
    camera.fov = v.fov;
    camera.aspect = width / height;
    const aspect = width / height;
    const sx = Math.abs(v.sx) > 0.1 ? v.sx + Math.sign(v.sx) * 0.08 * clamp01((1.65 - aspect) / 0.45) * (1 - mobileAmt) : v.sx;
    camera.setViewOffset(width, height, -sx * width, -v.sy * height, width, height);
    camera.updateProjectionMatrix();

    const d = camPos.distanceTo(target);
    const focus = clamp01(v.focus);
    U.uFocusDist.value = d;
    U.uDof.value = v.dof;
    // atmosphere: recede gently with distance; tighter only while the queen is solo
    U.uFogNear.value = d + 4 - 2.4 * focus;
    U.uFogFar.value = d + 30 - 16 * focus;

    const dim = clamp01(v.dim);
    fieldU.uOpacity.value = (0.6 + 0.4 * dim) * (1 - 0.12 * focus);
    gridU.uOpacity.value = (0.6 + 0.4 * dim) * (1 - 0.12 * focus);
    squaresU.uOpacity.value = (0.6 + 0.4 * dim);
    gridU.uFogNear.value = d + 6; gridU.uFogFar.value = d + 85;
    for (const m of markers) m.material.uniforms.uOpacity.value = 0.5 + 0.5 * dim;
    for (const id in pieces) {
      const o = pieces[id];
      const solo = focusSet.has(id) ? 1 : 1 - 0.45 * focus;   // supporting cast stays legible
      o.material.uniforms.uOpacity.value = (0.68 + 0.32 * dim) * solo;
    }
  }

  // ------------------------------------------------------------ loop
  const t0 = performance.now();
  let debugEl = null;
  if (opts.debug) {
    debugEl = document.createElement('div');
    Object.assign(debugEl.style, { position: 'fixed', right: '16px', bottom: '14px', font: '11px/1 ui-monospace,monospace', color: '#777', zIndex: 9999, pointerEvents: 'none' });
    document.body.appendChild(debugEl);
  }

  function adaptResolution(now) {
    if (!opts.adaptiveResolution) return;
    if (lastT) frameTimes.push(now - lastT);
    lastT = now;
    if (frameTimes.length < 45) return;
    frameTimes.sort((a, b) => a - b);
    const median = frameTimes[22];
    frameTimes = [];
    let next = dpr;
    if (median > 22 && dpr > 0.75) next = Math.max(0.75, dpr - 0.25);
    else if (median < 13 && dpr < maxDpr) next = Math.min(maxDpr, dpr + 0.25);
    if (next !== dpr) {
      dpr = next;
      renderer.setPixelRatio(dpr);
      renderer.setSize(width, height, false);
      U.uPixelRatio.value = dpr;
      U.uRes.value.set(width * dpr, height * dpr);
    }
  }

  let qaTime = null; // QA/recording: deterministic clock
  function frame(now) {
    raf = requestAnimationFrame(frame);
    if (qaTime !== null) now = qaTime;
    const dx = pointer.x - pointer.sx, dy = pointer.y - pointer.sy;
    if (Math.abs(dx) + Math.abs(dy) > 0.0004) { pointer.sx += dx * 0.05; pointer.sy += dy * 0.05; dirty = true; }
    if (mask.update()) dirty = true;
    // intro formation (time-based, once; scrolling away simply completes it)
    if (formStart !== null) {
      if (formStart < 0) formStart = now;
      const k = clamp01((now - formStart - 250) / 2600);
      U.uForm.value = S.p > 0.03 ? 1 : k;
      if (U.uForm.value >= 1) { U.uForm.value = 1; formStart = null; }
      dirty = true;
    }
    const live = U.uIdle.value > 0;
    if (!dirty && !live) { lastT = 0; return; }
    dirty = false;
    U.uTime.value = (now - t0) / 1000;

    const p = S.p;
    if (reduced) nearestKey(camKeys, p, V); else evalCamera(camKeys, p, V);
    const P = plyAt(plyKeys, p);
    const endKey = plyKeys[plyKeys.length - 1];
    fieldU.uRipple.value = reduced ? 0 : clamp01((p - endKey.p) / Math.max(0.001, 1 - endKey.p - 0.01));
    applyPly(P, V.antic);
    insights.update(P, fieldU.uRipple.value, game, opts.mode === 'still' ? [] : opts.insights, reduced);
    applyCamera(V);
    renderer.render(scene, camera);
    if (debugEl && p !== lastP) {
      const k = Math.round(P);
      debugEl.textContent = `${tier} · p ${p.toFixed(3)} · ply ${P.toFixed(2)} · ${k ? game.plies[k - 1].san : 'start'}`;
    }
    lastP = p;
    adaptResolution(now);
  }

  // ------------------------------------------------------------ events
  function onResize() {
    width = window.innerWidth; height = window.innerHeight;
    renderer.setSize(width, height, false);
    U.uRes.value.set(width * dpr, height * dpr);
    dirty = true;
  }
  function onPointer(e) {
    if (reduced || !opts.parallax || e.pointerType === 'touch') return;
    pointer.x = (e.clientX / width) * 2 - 1;
    pointer.y = (e.clientY / height) * 2 - 1;
  }
  function onReduced(e) {
    reduced = e.matches;
    U.uIdle.value = reduced || !opts.idle ? 0 : 1;
    if (reduced) { pointer.x = pointer.y = pointer.sx = pointer.sy = 0; U.uForm.value = 1; formStart = null; }
    dirty = true;
  }
  function onVisibility() { if (!document.hidden) { lastT = 0; dirty = true; } }
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); cancelAnimationFrame(raf); canvas.dispatchEvent(new CustomEvent('blitzchess:contextlost', { bubbles: true })); });

  // Re-measure when the page's height changes (e.g. the calendar loads), but never
  // mid-scroll: ScrollTrigger.refresh() would cancel a smooth scroll in progress.
  let roTimer = 0, lastH = 0, scrolledAt = 0;
  const onScroll = () => { scrolledAt = performance.now(); };
  const remeasure = () => {
    if (performance.now() - scrolledAt < 200) { roTimer = setTimeout(remeasure, 200); return; }
    const h = document.documentElement.scrollHeight;
    if (h !== lastH) { lastH = h; ScrollTrigger.refresh(); }
  };
  const ro = new ResizeObserver(() => { clearTimeout(roTimer); roTimer = setTimeout(remeasure, 180); });

  onResize();
  layout();
  if (formStart !== null) U.uForm.value = 0;
  window.addEventListener('resize', onResize, { passive: true });
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('pointermove', onPointer, { passive: true });
  document.addEventListener('visibilitychange', onVisibility);
  reducedQuery.addEventListener?.('change', onReduced);
  lastH = document.documentElement.scrollHeight;
  ro.observe(document.body);
  raf = requestAnimationFrame(frame);
  requestAnimationFrame(() => requestAnimationFrame(() => { canvas.style.opacity = '1'; }));

  return {
    canvas,
    game,
    quality: tier,
    timeline: tl,
    get progress() { return S.p; },
    get ply() { const P = plyAt(plyKeys, S.p); return reduced ? Math.round(P) : P; },
    /** For QA: live pieces keyed by square (type + colour from their persistent id). */
    boardSnapshot() {
      const out = {};
      for (const id in pieces) {
        const o = pieces[id];
        if (!o.visible || o.material.uniforms.uDissolve.value >= 1) continue;
        const f = 'abcdefgh'[Math.round(o.position.x + 3.5)];
        const r = Math.round(3.5 - o.position.z) + 1;
        out[f + r] = id;
      }
      return out;
    },
    get _insightPoints() { return insights.points; },
    get _camKeys() { return camKeys; },
    get _camera() { return camera; },
    /** QA/recording: drive the clock (ms) deterministically; null restores real time. */
    _qaTime(ms) { qaTime = ms; dirty = true; },
    /** QA: scroll progress at which a ply is reached. */
    progressAtPly(P) { return progressAtPly(plyKeys, P); },
    /** QA: screen position (CSS px) of a square centre with the current camera. */
    projectSquare(sq, y = 0.5) {
      const [x, z] = squareToXZ(sq);
      const v = new THREE.Vector3(x, y, z).project(camera);
      return { x: (v.x * 0.5 + 0.5) * width, y: (-v.y * 0.5 + 0.5) * height, behind: v.z > 1 };
    },
    /**
     * Screen position (CSS px) of a piece as last rendered, `y` world units above
     * its base — lets DOM overlays (e.g. agent cursors) ride on a moving piece.
     */
    projectPiece(id, y = 0.5) {
      const o = pieces[id];
      if (!o) return null;
      const v = new THREE.Vector3(o.position.x, o.position.y + y, o.position.z).project(camera);
      return {
        x: (v.x * 0.5 + 0.5) * width, y: (-v.y * 0.5 + 0.5) * height, behind: v.z > 1,
        visible: o.visible && o.material.uniforms.uDissolve.value < 0.98,
      };
    },
    /** Screen position (CSS px) of any world point, for board-plane overlays. */
    projectPoint(x, y, z) {
      const v = new THREE.Vector3(x, y, z).project(camera);
      return { x: (v.x * 0.5 + 0.5) * width, y: (-v.y * 0.5 + 0.5) * height, behind: v.z > 1 };
    },
    /** QA: board occupancy after resolving a given ply (does not render). */
    snapshotAt(P) { applyPly(P, 0); const snap = this.boardSnapshot(); dirty = true; return snap; },
    refresh() { ScrollTrigger.refresh(); },
    destroy() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      clearTimeout(roTimer);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointer);
      document.removeEventListener('visibilitychange', onVisibility);
      reducedQuery.removeEventListener?.('change', onReduced);
      st.kill(); tl.kill();
      scene.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); });
      mask.texture.dispose();
      renderer.dispose();
      canvas.remove();
      debugEl?.remove();
    },
  };
}
