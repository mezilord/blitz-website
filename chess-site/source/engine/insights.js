// Insights: brief, restrained visualisations of chess intelligence — controlled
// squares, legal paths and links between coordinating pieces. They are drawn
// from the real board state (never hard-coded squares), grow out from the
// piece, then dissolve. Every insight is a pure function of the ply, so it
// reverses exactly with the scroll.
import * as THREE from 'three';
import { squareToXZ } from './game.js';
import { insightVertex, insightFragment } from './shaders.js';

const FILES = 'abcdefgh';
const sqName = (f, r) => FILES[f] + (r + 1);
const parse = (sq) => [FILES.indexOf(sq[0]), +sq[1] - 1];

/** Squares a piece controls in a given board state (rays stop at the first blocker, inclusive). */
export function controlledSquares(state, id) {
  const occ = {};
  for (const k in state) if (state[k]) occ[state[k]] = k;
  const sq = state[id];
  if (!sq) return [];
  const type = id[1].toLowerCase(), color = id[0];
  const [f, r] = parse(sq);
  const out = [];
  const on = (x, y) => x >= 0 && x < 8 && y >= 0 && y < 8;
  const ray = (dx, dy) => {
    let x = f + dx, y = r + dy;
    while (on(x, y)) { out.push(sqName(x, y)); if (occ[sqName(x, y)]) break; x += dx; y += dy; }
  };
  const step = (dx, dy) => { if (on(f + dx, r + dy)) out.push(sqName(f + dx, r + dy)); };
  const R = [[1, 0], [-1, 0], [0, 1], [0, -1]], B = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
  if (type === 'r' || type === 'q') R.forEach(([a, b]) => ray(a, b));
  if (type === 'b' || type === 'q') B.forEach(([a, b]) => ray(a, b));
  if (type === 'n') [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]].forEach(([a, b]) => step(a, b));
  if (type === 'k') [...R, ...B].forEach(([a, b]) => step(a, b));
  if (type === 'p') { const d = color === 'w' ? 1 : -1; step(1, d); step(-1, d); }
  return out;
}

// The moments, by ply. `from`/`to` are fractional plies; each fades in and out.
// type 'control': rays + crosses on every square the piece controls
// type 'link':    a dotted connection between two pieces (support, x-ray)
// type 'path':    the open line a piece is about to use
export const DEFAULT_INSIGHTS = [
  { from: 14.9, to: 16.8, state: 15, type: 'control', piece: 'wQ-d1' },                    // 8.Qxd4 — the queen takes the centre
  { from: 20.9, to: 22.9, state: 21, type: 'link', a: 'wB-f1', b: 'f7', also: 'wQ-d1' },  // Bc4 and Qd5 both eye f7
  { from: 25.5, to: 27.0, state: 26, type: 'path', piece: 'wR-a1', to_: 'd8' },            // the d-file opens: Rxd8
  { from: 32.9, to: 34.8, state: 33, type: 'control', piece: 'wB-f1' },                    // 17.Be6 — the bishop seals g8
  { from: 38.9, to: 40.4, state: 39, type: 'path', piece: 'wQ-d1', to_: 'h8' },            // 20.Qe8+ — the back rank
];
// Shown during the final ripple: the mating net (queen's control + bishop's support).
export const FINAL_INSIGHT = { type: 'mate', queen: 'wQ-d1', support: 'wB-f1' };

const MAX = 6000;

export function createInsights(U, colors) {
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(MAX * 3), kind = new Float32Array(MAX), t = new Float32Array(MAX), w = new Float32Array(MAX);
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('aKind', new THREE.BufferAttribute(kind, 1));
  geo.setAttribute('aT', new THREE.BufferAttribute(t, 1));
  geo.setAttribute('aW', new THREE.BufferAttribute(w, 1));
  geo.setDrawRange(0, 0);
  const uniforms = { ...U, uReveal: { value: 0 }, uStrength: { value: 0 }, uColor: { value: new THREE.Color() }, uSize: { value: 2.9 } };
  const points = new THREE.Points(geo, new THREE.ShaderMaterial({
    uniforms, vertexShader: insightVertex, fragmentShader: insightFragment, transparent: true, depthWrite: false,
  }));
  points.frustumCulled = false;
  points.renderOrder = 4;

  let n = 0, key = '';
  const add = (x, z, k, tt, ww = 1) => {
    if (n >= MAX) return;
    pos[n * 3] = x; pos[n * 3 + 1] = 0.014; pos[n * 3 + 2] = z;
    kind[n] = k; t[n] = tt; w[n] = ww; n++;
  };
  const line = (a, b, gap, k = 0, ww = 0.8, t0 = 0, t1 = 1) => {
    const [x0, z0] = squareToXZ(a), [x1, z1] = squareToXZ(b);
    const L = Math.hypot(x1 - x0, z1 - z0), m = Math.max(2, Math.round(L / gap));
    for (let i = 0; i <= m; i++) { const u = i / m; add(x0 + (x1 - x0) * u, z0 + (z1 - z0) * u, k, t0 + (t1 - t0) * u, ww); }
  };
  const cross = (sq, tt, ww = 1) => { const [x, z] = squareToXZ(sq); add(x, z, 3, tt, ww); };
  const frame = (sq, tt, ww = 0.55) => {
    const [x, z] = squareToXZ(sq), h = 0.44;
    for (let i = 0; i <= 14; i++) {
      const u = -h + (2 * h * i) / 14;
      add(x + u, z - h, 0, tt, ww); add(x + u, z + h, 0, tt, ww); add(x - h, z + u, 0, tt, ww); add(x + h, z + u, 0, tt, ww);
    }
  };

  function build(ins, game) {
    n = 0;
    const st = game.states[ins.state];
    if (ins.type === 'control') {
      const from = st[ins.piece];
      const a = parse(from), far = {};
      for (const sq of controlledSquares(st, ins.piece)) {
        const b = parse(sq);
        const d = Math.max(Math.abs(a[0] - b[0]), Math.abs(a[1] - b[1]));
        const dir = ins.piece[1] === 'N' ? sq : `${Math.sign(b[0] - a[0])},${Math.sign(b[1] - a[1])}`;
        if (!far[dir] || far[dir].d < d) far[dir] = { sq, d };
        cross(sq, d / 7, 1);
        frame(sq, d / 7 + 0.05, 0.5);
      }
      for (const k in far) line(from, far[k].sq, 0.1, 0, 0.75, 0, far[k].d / 7);
      uniforms.uColor.value.set(ins.piece[0] === 'w' ? colors.blitz.mid : colors.opponent.mid);
    } else if (ins.type === 'link') {
      const a = st[ins.a], b = ins.b.length === 2 ? ins.b : st[ins.b];
      line(a, b, 0.06, 0, 1, 0, 1);
      if (ins.also) line(st[ins.also], b, 0.06, 0, 1, 0, 1);
      frame(b, 1, 0.9); cross(b, 1, 1);
      uniforms.uColor.value.set(colors.blitz.mid);
    } else if (ins.type === 'path') {
      const a = st[ins.piece];
      line(a, ins.to_, 0.07, 0, 0.9, 0, 1);
      const [fa, ra] = parse(a), [fb, rb] = parse(ins.to_);
      const steps = Math.max(Math.abs(fb - fa), Math.abs(rb - ra));
      for (let i = 1; i <= steps; i++) {
        const sq = sqName(fa + Math.sign(fb - fa) * i, ra + Math.sign(rb - ra) * i);
        frame(sq, i / steps, 0.45);
      }
      uniforms.uColor.value.set(colors.blitz.mid);
    } else if (ins.type === 'mate') {
      const q = st[ins.queen], k = Object.keys(st).find((id) => id.startsWith('bK') && st[id]);
      const ks = st[k];
      const ctrl = new Set(controlledSquares(st, ins.queen));
      const [kf, kr] = parse(ks);
      for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) {
        if (!dx && !dy) continue;
        const f = kf + dx, r = kr + dy;
        if (f < 0 || f > 7 || r < 0 || r > 7) continue;
        const sq = sqName(f, r);
        if (ctrl.has(sq) || sq === q) { line(q, sq, 0.07, 0, 0.8, 0, 0.6); cross(sq, 0.6); frame(sq, 0.8, 0.6); }
      }
      frame(ks, 1, 0.9);
      if (st[ins.support]) line(st[ins.support], q, 0.06, 0, 1, 0.2, 1);
      uniforms.uColor.value.set(colors.queen.mid);
    }
    for (const a of ['position', 'aKind', 'aT', 'aW']) geo.getAttribute(a).needsUpdate = true;
    geo.setDrawRange(0, n);
  }

  return {
    points,
    /** Resolve which insight (if any) is visible at ply P and how strongly. */
    update(P, ripple, game, list, reduced) {
      let active = null, k = 0, reveal = 0;
      if (list.length && ripple > 0.02 && P >= game.plies.length) {   // insights off ([]) also turns off the final one
        active = FINAL_INSIGHT;
        const r = ripple;
        k = Math.min(1, r / 0.15) * (1 - Math.min(1, Math.max(0, (r - 0.7) / 0.28)));
        reveal = Math.min(1, r / 0.35);
        active.state = game.plies.length;
      } else {
        for (const ins of list) {
          if (P > ins.from && P < ins.to) {
            const span = ins.to - ins.from, local = (P - ins.from) / span;
            active = ins;
            k = Math.min(1, local / 0.25) * Math.min(1, (1 - local) / 0.3);
            reveal = Math.min(1, local / 0.45);
            break;
          }
        }
      }
      if (reduced) reveal = 1;
      const id = active ? JSON.stringify(active) : '';
      if (id !== key) { key = id; if (active) build(active, game); else geo.setDrawRange(0, 0); }
      uniforms.uStrength.value = active ? k : 0;
      uniforms.uReveal.value = reveal;
      points.visible = !!active && k > 0.005;
    },
  };
}
