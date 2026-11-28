// Sculpted point-cloud chess pieces (Staunton proportions).
// Each piece is surface-sampled from smooth spline profiles and primitives.
// Every point carries a surface normal so the shader can model light, rim
// and back-face density: the dimensionality comes from the particles alone.
import * as THREE from 'three';

export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const smoothstep = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

// Catmull–Rom densify a polyline of [a,b] pairs.
function spline(pts, sub = 8, closed = false) {
  const out = [];
  const n = pts.length;
  const get = (i) => closed ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))];
  const last = closed ? n : n - 1;
  for (let i = 0; i < last; i++) {
    const p0 = get(i - 1), p1 = get(i), p2 = get(i + 1), p3 = get(i + 2);
    for (let s = 0; s < sub; s++) {
      const t = s / sub, t2 = t * t, t3 = t2 * t;
      const f = (k) => 0.5 * (2 * p1[k] + (-p0[k] + p2[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t2 + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t3);
      out.push([f(0), f(1)]);
    }
  }
  if (!closed) out.push(pts[n - 1]);
  return out;
}

// ---------------------------------------------------------------- parts
// part.area() → relative surface area; part.sample(rand) → [x,y,z,nx,ny,nz] | null

function lathe(ctrl, { sub = 10, reject = null } = {}) {
  const prof = spline(ctrl, sub);
  const segs = [];
  let total = 0;
  for (let i = 0; i < prof.length - 1; i++) {
    const [y0, r0] = prof[i], [y1, r1] = prof[i + 1];
    const dy = y1 - y0, dr = r1 - r0;
    const len = Math.hypot(dy, dr) || 1e-6;
    const a = Math.PI * (r0 + r1) * len + 1e-7;
    total += a;
    segs.push({ y0, r0, dy, dr, nR: dy / len, nY: -dr / len, acc: total });
  }
  return {
    kind: 'lathe', prof, reject,
    area: () => total,
    sample(rand) {
      const pick = rand() * total;
      let lo = 0, hi = segs.length - 1;
      while (lo < hi) { const m = (lo + hi) >> 1; if (segs[m].acc < pick) lo = m + 1; else hi = m; }
      const s = segs[lo];
      const t = rand();
      const y = s.y0 + s.dy * t, r = Math.max(0, s.r0 + s.dr * t);
      const th = rand() * Math.PI * 2;
      const c = Math.cos(th), sn = Math.sin(th);
      // flip normal so it always points outward (profile may go inward on caps)
      const x = c * r, z = sn * r;
      if (reject && reject(x, y, z)) return null;
      return [x, y, z, c * s.nR, s.nY, sn * s.nR];
    },
  };
}

function disc(y, r0, r1, up = 1) {
  const a = Math.PI * (r1 * r1 - r0 * r0);
  return {
    area: () => a,
    sample(rand) {
      const r = Math.sqrt(r0 * r0 + rand() * (r1 * r1 - r0 * r0));
      const th = rand() * Math.PI * 2;
      return [Math.cos(th) * r, y, Math.sin(th) * r, 0, up, 0];
    },
  };
}

function ellipsoid(cx, cy, cz, rx, ry, rz, reject = null) {
  const a = 4 * Math.PI * Math.pow((Math.pow(rx * ry, 1.6) + Math.pow(rx * rz, 1.6) + Math.pow(ry * rz, 1.6)) / 3, 1 / 1.6);
  return {
    kind: 'ellipsoid', c: [cx, cy, cz], r: [rx, ry, rz], reject,
    area: () => a,
    sample(rand) {
      const u = rand() * 2 - 1, th = rand() * Math.PI * 2, s = Math.sqrt(1 - u * u);
      const ex = Math.cos(th) * s, ey = u, ez = Math.sin(th) * s;
      const x = cx + ex * rx, y = cy + ey * ry, z = cz + ez * rz;
      if (reject && reject(x, y, z)) return null;
      const n = new THREE.Vector3(ex / rx, ey / ry, ez / rz).normalize();
      return [x, y, z, n.x, n.y, n.z];
    },
  };
}

function box(cx, cy, cz, sx, sy, sz) {
  const faces = [sy * sz, sy * sz, sx * sz, sx * sz, sx * sy, sx * sy];
  const tot = faces.reduce((a, b) => a + b, 0);
  return {
    area: () => 2 * tot,
    sample(rand) {
      let pick = rand() * tot, f = 0;
      while (pick > faces[f]) { pick -= faces[f]; f++; }
      const u = rand() - 0.5, v = rand() - 0.5, s = f % 2 ? 0.5 : -0.5;
      if (f < 2) return [cx + s * sx, cy + u * sy, cz + v * sz, Math.sign(s), 0, 0];
      if (f < 4) return [cx + u * sx, cy + s * sy, cz + v * sz, 0, Math.sign(s), 0];
      return [cx + u * sx, cy + v * sy, cz + s * sz, 0, 0, Math.sign(s)];
    },
  };
}

// Rook battlements: outer wall, inner wall, rim and the merlon gap faces.
function battlements(y0, y1, rIn, rOut, gapY, gaps = 5, gapW = 0.3) {
  const inGap = (th) => {
    const per = (Math.PI * 2) / gaps;
    const a = ((th % per) + per) % per;
    return a < gapW;
  };
  const wallA = 2 * Math.PI * (rIn + rOut) * (y1 - y0);
  const rimA = Math.PI * (rOut * rOut - rIn * rIn);
  const sideA = gaps * 2 * (rOut - rIn) * (y1 - gapY);
  const tot = wallA + rimA + sideA;
  return {
    area: () => tot,
    sample(rand) {
      const k = rand() * tot;
      if (k < wallA) {
        const outer = rand() < rOut / (rIn + rOut);
        const r = outer ? rOut : rIn;
        const th = rand() * Math.PI * 2, y = y0 + rand() * (y1 - y0);
        if (y > gapY && inGap(th)) return null;
        const s = outer ? 1 : -1;
        return [Math.cos(th) * r, y, Math.sin(th) * r, Math.cos(th) * s, 0, Math.sin(th) * s];
      }
      if (k < wallA + rimA) {
        const r = Math.sqrt(rIn * rIn + rand() * (rOut * rOut - rIn * rIn));
        const th = rand() * Math.PI * 2;
        const top = !inGap(th);
        return [Math.cos(th) * r, top ? y1 : gapY, Math.sin(th) * r, 0, 1, 0];
      }
      const per = (Math.PI * 2) / gaps;
      const g = Math.floor(rand() * gaps);
      const side = rand() < 0.5 ? 0 : gapW;
      const th = g * per + side;
      const r = rIn + rand() * (rOut - rIn), y = gapY + rand() * (y1 - gapY);
      const sgn = side === 0 ? 1 : -1; // faces point into the gap
      return [Math.cos(th) * r, y, Math.sin(th) * r, -Math.sin(th) * sgn, 0, Math.cos(th) * sgn];
    },
  };
}

// Sculpted relief from a closed silhouette: rounded, pillowed cross-section.
function relief(poly, thick, { bevel = 0.1, reject = null, gradBias = true } = {}) {
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  for (const [x, y] of poly) { minX = Math.min(minX, x); maxX = Math.max(maxX, x); minY = Math.min(minY, y); maxY = Math.max(maxY, y); }
  const inside = (x, y) => {
    let c = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const [xi, yi] = poly[i], [xj, yj] = poly[j];
      if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
    }
    return c;
  };
  const edgeDist = (x, y) => {
    let d = Infinity;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const [ax, ay] = poly[j], [bx, by] = poly[i];
      const vx = bx - ax, vy = by - ay;
      const t = Math.max(0, Math.min(1, ((x - ax) * vx + (y - ay) * vy) / (vx * vx + vy * vy)));
      d = Math.min(d, Math.hypot(x - ax - vx * t, y - ay - vy * t));
    }
    return d;
  };
  const h = (x, y) => {
    const e = Math.min(1, edgeDist(x, y) / bevel);
    return thick(x, y) * Math.sqrt(1 - (1 - e) * (1 - e));
  };
  let area = 0;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) area += (poly[j][0] + poly[i][0]) * (poly[j][1] - poly[i][1]);
  area = Math.abs(area / 2) * 2.6;
  const eps = 0.004;
  return {
    area: () => area,
    h,
    inside,
    sample(rand) {
      for (let k = 0; k < 30; k++) {
        const x = minX + rand() * (maxX - minX), y = minY + rand() * (maxY - minY);
        if (!inside(x, y)) continue;
        const hz = h(x, y);
        const hx = (h(x + eps, y) - h(x - eps, y)) / (2 * eps);
        const hy = (h(x, y + eps) - h(x, y - eps)) / (2 * eps);
        // accept proportional to true surface area (steep rims get their share)
        if (gradBias) {
          const w = Math.sqrt(1 + hx * hx + hy * hy);
          if (rand() * 4 > w) continue;
        }
        const side = rand() < 0.5 ? 1 : -1;
        const z = side * hz;
        if (reject && reject(x, y, z)) continue;
        const n = new THREE.Vector3(-hx * side, -hy * side, 1 * side).normalize();
        return [x, y, z, n.x * side * side, n.y, n.z];
      }
      return null;
    },
  };
}

// Engraved detail line on a relief surface (dense, crisp, reads as carving).
function carvedLine(curve, surf, weight = 1, inset = 0.002) {
  return {
    area: () => weight,
    sample(rand) {
      const t = rand();
      const [x, y] = curve(t);
      if (!surf.inside(x, y)) return null;
      const side = rand() < 0.5 ? 1 : -1;
      const z = side * Math.max(0, surf.h(x, y) - inset);
      return [x + (rand() - 0.5) * 0.004, y + (rand() - 0.5) * 0.004, z, 0, 0, side];
    },
  };
}

function ring3(cx, cy, r, surf, weight, side = 0) {
  return {
    area: () => weight,
    sample(rand) {
      const th = rand() * Math.PI * 2;
      const x = cx + Math.cos(th) * r, y = cy + Math.sin(th) * r;
      const s = side || (rand() < 0.5 ? 1 : -1);
      return [x, y, s * surf.h(x, y), 0, 0, s];
    },
  };
}

// ---------------------------------------------------------------- Staunton recipes
const BASE = [
  [0.0, 0.0], [0.0, 0.36], [0.02, 0.385], [0.045, 0.39], [0.07, 0.375],
  [0.09, 0.345], [0.11, 0.33], [0.13, 0.345], [0.15, 0.345], [0.17, 0.32], [0.2, 0.28],
];

const RECIPES = {
  p() {
    return [
      lathe([...BASE, [0.25, 0.22], [0.32, 0.165], [0.4, 0.125], [0.46, 0.115], [0.475, 0.17], [0.495, 0.205], [0.515, 0.2], [0.53, 0.15], [0.545, 0.1], [0.56, 0.09]]),
      ellipsoid(0, 0.685, 0, 0.148, 0.148, 0.148),
    ];
  },
  r() {
    return [
      lathe([...BASE, [0.24, 0.27], [0.32, 0.245], [0.5, 0.228], [0.66, 0.225], [0.72, 0.24], [0.76, 0.28], [0.79, 0.305], [0.81, 0.31]], { sub: 12 }),
      battlements(0.81, 1.0, 0.235, 0.31, 0.91, 5, 0.32),
      disc(0.9, 0, 0.235, 1),
    ];
  },
  b() {
    // mitre slit: a slanted cut through the head
    const n = new THREE.Vector3(0.75, 0.66, 0).normalize();
    const slit = (x, y) => Math.abs((x - 0.02) * n.x + (y - 1.02) * n.y) < 0.016 && x > -0.03 && y > 0.86;
    return [
      lathe([...BASE, [0.25, 0.23], [0.33, 0.18], [0.45, 0.14], [0.58, 0.115], [0.66, 0.105], [0.675, 0.17], [0.7, 0.195], [0.72, 0.19], [0.74, 0.14], [0.76, 0.1]], { sub: 12 }),
      lathe([[0.76, 0.1], [0.8, 0.14], [0.87, 0.172], [0.95, 0.176], [1.03, 0.15], [1.1, 0.105], [1.15, 0.06], [1.175, 0.02], [1.18, 0.0]], { sub: 14, reject: slit }),
      lathe([[1.17, 0.0], [1.18, 0.022], [1.19, 0.018], [1.2, 0.0]], { sub: 4 }),
      ellipsoid(0, 1.235, 0, 0.038, 0.038, 0.038),
    ];
  },
  q(hero = false) {
    // Signature queen: tapered column, double-bead collar, fluted cup,
    // nine-point coronet with ball tips, inner dome and finial.
    const parts = [
      lathe([...BASE, [0.22, 0.265], [0.28, 0.226], [0.36, 0.19], [0.48, 0.158], [0.62, 0.136], [0.76, 0.123], [0.84, 0.122],
        [0.858, 0.165], [0.875, 0.205], [0.895, 0.216], [0.915, 0.205], [0.93, 0.158], [0.945, 0.198], [0.96, 0.206], [0.977, 0.19], [0.995, 0.134]], { sub: hero ? 16 : 10 }),
      lathe([[0.995, 0.134], [1.06, 0.152], [1.13, 0.192], [1.2, 0.232], [1.25, 0.258], [1.275, 0.268], [1.285, 0.256], [1.29, 0.238]], { sub: hero ? 14 : 8 }),
      lathe([[1.27, 0.222], [1.31, 0.185], [1.345, 0.125], [1.37, 0.065], [1.378, 0.03], [1.39, 0.032], [1.4, 0.0]], { sub: hero ? 10 : 6 }),
      ellipsoid(0, 1.452, 0, 0.056, 0.056, 0.056),
    ];
    const tines = 9;
    for (let i = 0; i < tines; i++) {
      const a = (i / tines) * Math.PI * 2 + 0.17;
      parts.push(ellipsoid(Math.cos(a) * 0.262, 1.318, Math.sin(a) * 0.262, 0.03, 0.058, 0.03));
      parts.push(ellipsoid(Math.cos(a) * 0.272, 1.39, Math.sin(a) * 0.272, 0.024, 0.024, 0.024));
    }
    if (hero) {
      // engraved rings and flutes: crisp contour lines at close range
      const ring = (y, r, w) => ({
        kind: 'ring', y, r,
        area: () => w,
        sample(rand) { const th = rand() * Math.PI * 2; return [Math.cos(th) * r, y, Math.sin(th) * r, Math.cos(th), 0, Math.sin(th)]; },
      });
      parts.push(ring(0.858, 0.166, 0.01), ring(0.93, 0.16, 0.01), ring(1.276, 0.27, 0.016), ring(0.22, 0.266, 0.014), ring(0.045, 0.392, 0.014), ring(0.995, 0.136, 0.01));
      const flutes = 18;
      parts.push({
        kind: 'flutes', flutes, y0: 1.005, y1: 1.265, r0: 0.139, r1: 0.267,
        area: () => 0.05,
        sample(rand) {
          const k = Math.floor(rand() * flutes), th = (k / flutes) * Math.PI * 2;
          const t = rand(), y = 1.005 + t * 0.26, r = 0.136 + t * 0.128 + 0.003;
          return [Math.cos(th) * r, y, Math.sin(th) * r, Math.cos(th), 0.4, Math.sin(th)];
        },
      });
    }
    return parts;
  },
  k() {
    return [
      lathe([...BASE, [0.26, 0.24], [0.38, 0.185], [0.58, 0.148], [0.8, 0.128], [0.9, 0.13], [0.93, 0.2], [0.96, 0.218], [0.985, 0.212], [1.005, 0.155], [1.03, 0.14], [1.12, 0.18], [1.2, 0.225], [1.26, 0.25], [1.285, 0.252]], { sub: 12 }),
      lathe([[1.285, 0.252], [1.3, 0.215], [1.335, 0.17], [1.365, 0.105], [1.38, 0.05], [1.385, 0.0]], { sub: 8 }),
      lathe([[1.38, 0.0], [1.385, 0.04], [1.41, 0.034], [1.42, 0.0]], { sub: 4 }),
      box(0, 1.55, 0, 0.052, 0.26, 0.052),
      box(0, 1.585, 0, 0.19, 0.052, 0.052),
    ];
  },
  n(hero = false) {
    // Staunton knight, facing +X. Silhouette authored by hand, then splined.
    const ctrl = [
      [0.27, 0.22], [0.255, 0.33], [0.2, 0.45], [0.17, 0.55], [0.2, 0.625],
      [0.3, 0.665], [0.44, 0.69], [0.555, 0.722], [0.6, 0.77], [0.607, 0.83],
      [0.578, 0.882], [0.5, 0.918], [0.4, 0.962], [0.3, 1.022], [0.22, 1.09],
      [0.17, 1.17], [0.14, 1.295], [0.08, 1.225], [0.02, 1.205], [-0.03, 1.285],
      [-0.085, 1.2], [-0.16, 1.1], [-0.24, 0.96], [-0.29, 0.8], [-0.31, 0.62],
      [-0.305, 0.45], [-0.29, 0.31], [-0.29, 0.22],
    ];
    const poly = spline(ctrl, hero ? 7 : 5, true);
    const thick = (x, y) => {
      const snout = smoothstep(0.14, 0.6, x) * smoothstep(0.6, 0.8, y);
      const ear = smoothstep(1.17, 1.3, y);
      return 0.172 - 0.08 * snout - 0.1 * ear + 0.01 * smoothstep(0.9, 0.3, y);
    };
    const eye = [0.29, 0.99];
    const nostril = [0.545, 0.865];
    const reject = (x, y) => {
      if (Math.hypot(x - eye[0], y - eye[1]) < 0.024) return true;
      if (Math.hypot(x - nostril[0], y - nostril[1]) < 0.014) return true;
      // mouth: a thin carved gap
      if (x > 0.42 && x < 0.61 && Math.abs(y - (0.765 + (x - 0.42) * 0.13)) < 0.006) return true;
      return false;
    };
    const head = relief(poly, thick, { bevel: 0.105, reject });
    const qb = (a, b, c) => (t) => [
      (1 - t) * (1 - t) * a[0] + 2 * (1 - t) * t * b[0] + t * t * c[0],
      (1 - t) * (1 - t) * a[1] + 2 * (1 - t) * t * b[1] + t * t * c[1],
    ];
    const parts = [
      lathe([...BASE, [0.22, 0.27], [0.24, 0.255]], { sub: 10 }),
      head,
      ring3(eye[0], eye[1], 0.03, head, 0.012),
      ring3(nostril[0], nostril[1], 0.019, head, 0.006),
      // jaw / cheek line, brow, and throat latch — fine carved strokes
      carvedLine(qb([0.21, 0.64], [0.27, 0.84], [0.43, 0.9]), head, 0.014),
      carvedLine(qb([0.2, 1.07], [0.27, 1.03], [0.36, 1.035]), head, 0.008),
      carvedLine(qb([0.21, 0.66], [0.13, 0.75], [0.07, 0.9]), head, 0.008),
    ];
    // mane: rhythmic slanted locks running down the back of the neck
    for (let i = 0; i < 13; i++) {
      const t = i / 12;
      const ey = 1.17 - t * 0.78;
      const ex = -0.1 - 0.2 * Math.sin(Math.PI * Math.min(1, t * 1.3)) - 0.02;
      parts.push(carvedLine(qb([ex, ey], [ex + 0.05, ey - 0.02], [ex + 0.1, ey - 0.07]), head, 0.006));
    }
    return parts;
  },
};

// Base densities (desktop). The hero queen carries far more detail.
export const BASE_COUNTS = { p: 3300, r: 4800, n: 7600, b: 4800, q: 6200, k: 6200, Q: 40000 };

// Particle vocabulary: 0 dot · 1 vertical dash · 2 diamond fragment · 3 cross tick
function pickKind(rand) {
  const r = rand();
  return r < 0.7 ? 0 : r < 0.9 ? 1 : r < 0.955 ? 2 : 3;
}

function toGeometry(pts, count, rand) {
  const pos = new Float32Array(count * 3);
  const nor = new Float32Array(count * 3);
  const rnd = new Float32Array(count * 4);
  const kind = new Float32Array(count);
  const size = new Float32Array(count);
  const tone = new Float32Array(count);
  const v = new THREE.Vector3();
  for (let i = 0; i < count; i++) {
    const s = pts[i];
    // micro-jitter along the normal: grain, not mesh
    const j = (rand() - 0.5) * 0.006;
    pos.set([s[0] + s[3] * j, s[1] + s[4] * j, s[2] + s[5] * j], i * 3);
    nor.set([s[3], s[4], s[5]], i * 3);
    v.set(rand() - 0.5, rand() * 0.9 + 0.1, rand() - 0.5).normalize();
    rnd.set([v.x, v.y, v.z, rand()], i * 4);
    kind[i] = pickKind(rand);
    // log-normal-ish size spread: mostly fine, a few slightly larger
    size[i] = Math.min(1.7, 0.55 + Math.pow(rand(), 2.2) * 1.1);
    tone[i] = rand();
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  g.setAttribute('aRand', new THREE.BufferAttribute(rnd, 4));
  g.setAttribute('aKind', new THREE.BufferAttribute(kind, 1));
  g.setAttribute('aSize', new THREE.BufferAttribute(size, 1));
  g.setAttribute('aTone', new THREE.BufferAttribute(tone, 1));
  g.computeBoundingSphere();
  g.boundingSphere.radius += 1.5;
  return g;
}


// ---------------------------------------------------------------- structured sampling (hero)
// The signature queen is not scattered: every surface is laid out on an
// engineered lattice — hex-packed rings on turned surfaces, Fibonacci shells
// on spheres, dense engraved contour lines — with dashes set in true vertical
// columns and geometric fragments on the beads. Precision, not grain.
const GOLD = Math.PI * (3 - Math.sqrt(5));

function latticeLathe(part, sp, out, rand) {
  const prof = part.prof;
  const L = [0];
  for (let i = 1; i < prof.length; i++) L.push(L[i - 1] + Math.hypot(prof[i][0] - prof[i - 1][0], prof[i][1] - prof[i - 1][1]));
  const total = L[L.length - 1];
  const rings = Math.max(1, Math.round(total / (sp * 0.88)));
  let seg = 0;
  for (let k = 0; k <= rings; k++) {
    const sk = (k / rings) * total;
    while (seg < prof.length - 2 && L[seg + 1] < sk) seg++;
    const t = (sk - L[seg]) / Math.max(1e-9, L[seg + 1] - L[seg]);
    const [y0, r0] = prof[seg], [y1, r1] = prof[seg + 1];
    const y = y0 + (y1 - y0) * t, r = r0 + (r1 - r0) * t;
    const dy = y1 - y0, dr = r1 - r0, len = Math.hypot(dy, dr) || 1;
    const nR = dy / len, nY = -dr / len;
    const n = Math.max(1, Math.round((2 * Math.PI * r) / sp));
    if (r < sp * 0.3) { out.push([0, y, 0, 0, Math.sign(nY) || 1, 0, 0, 1]); continue; }
    const off = (k % 2) * 0.5;
    // curvature proxy: rapid radius change → bead / collar → fragments
    const bead = Math.abs(dr / Math.max(1e-6, Math.abs(dy) + Math.abs(dr))) > 0.55 && r > 0.15;
    for (let j = 0; j < n; j++) {
      const th = ((j + off) / n) * Math.PI * 2 + (rand() - 0.5) * 0.08 / n;
      const c = Math.cos(th), s = Math.sin(th);
      const x = c * r, z = s * r;
      if (part.reject && part.reject(x, y, z)) continue;
      let kind = 0;
      const wall = Math.abs(nY) < 0.55;
      if (wall && j % 4 === 0 && k % 2 === 0) kind = 1;            // vertical dash columns
      else if (bead && j % 6 === 0) kind = 2;                       // fragments on beads
      out.push([x, y, z, c * nR, nY, s * nR, kind, 1]);
    }
  }
}

function latticeEllipsoid(part, sp, out) {
  const [cx, cy, cz] = part.c, [rx, ry, rz] = part.r;
  const n = Math.max(12, Math.round(part.area() / (sp * sp * 0.92)));
  for (let i = 0; i < n; i++) {
    const yv = 1 - (2 * (i + 0.5)) / n;
    const rr = Math.sqrt(1 - yv * yv), th = GOLD * i;
    const ex = Math.cos(th) * rr, ez = Math.sin(th) * rr;
    const x = cx + ex * rx, y = cy + yv * ry, z = cz + ez * rz;
    if (part.reject && part.reject(x, y, z)) continue;
    const nv = new THREE.Vector3(ex / rx, yv / ry, ez / rz).normalize();
    out.push([x, y, z, nv.x, nv.y, nv.z, i % 11 === 0 ? 2 : 0, 1]);
  }
}

function latticeRing(part, sp, out) {
  const n = Math.round((2 * Math.PI * part.r) / (sp * 0.45));
  for (let j = 0; j < n; j++) {
    const th = (j / n) * Math.PI * 2, c = Math.cos(th), s = Math.sin(th);
    out.push([c * part.r, part.y, s * part.r, c, 0, s, 0, 0.9]);
  }
}

function latticeFlutes(part, sp, out) {
  const len = Math.hypot(part.y1 - part.y0, part.r1 - part.r0);
  const m = Math.round(len / (sp * 0.5));
  for (let k = 0; k < part.flutes; k++) {
    const th = (k / part.flutes) * Math.PI * 2, c = Math.cos(th), s = Math.sin(th);
    for (let i = 0; i <= m; i++) {
      const t = i / m, y = part.y0 + (part.y1 - part.y0) * t, r = part.r0 + (part.r1 - part.r0) * t + 0.003;
      out.push([c * r, y, s * r, c, 0.4, s, i % 3 === 0 ? 1 : 0, 0.9]);
    }
  }
}

function buildHeroQueen(target, rand) {
  const parts = RECIPES.q(true);
  const run = (sp) => {
    const out = [];
    for (const part of parts) {
      if (part.kind === 'lathe') latticeLathe(part, sp, out, rand);
      else if (part.kind === 'ellipsoid') latticeEllipsoid(part, sp, out);
      else if (part.kind === 'ring') latticeRing(part, sp, out);
      else if (part.kind === 'flutes') latticeFlutes(part, sp, out);
    }
    return out;
  };
  let sp = 0.012;
  let pts = run(sp);
  sp *= Math.sqrt(pts.length / target);   // one correction pass to hit the budget
  pts = run(sp);
  const count = pts.length;
  const pos = new Float32Array(count * 3), nor = new Float32Array(count * 3), rnd = new Float32Array(count * 4);
  const kind = new Float32Array(count), size = new Float32Array(count), tone = new Float32Array(count);
  const v = new THREE.Vector3();
  for (let i = 0; i < count; i++) {
    const q = pts[i];
    const j = (rand() - 0.5) * sp * 0.12;   // micro-jitter: kills moiré, keeps order
    pos.set([q[0] + q[3] * j, q[1] + q[4] * j, q[2] + q[5] * j], i * 3);
    nor.set([q[3], q[4], q[5]], i * 3);
    v.set(rand() - 0.5, rand() * 0.9 + 0.1, rand() - 0.5).normalize();
    rnd.set([v.x, v.y, v.z, rand()], i * 4);
    kind[i] = q[6];
    size[i] = q[6] === 1 ? 0.95 : 0.9 + rand() * 0.14;   // consistent sizing
    tone[i] = 0.7 + 0.3 * q[7] * rand();
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  g.setAttribute('aRand', new THREE.BufferAttribute(rnd, 4));
  g.setAttribute('aKind', new THREE.BufferAttribute(kind, 1));
  g.setAttribute('aSize', new THREE.BufferAttribute(size, 1));
  g.setAttribute('aTone', new THREE.BufferAttribute(tone, 1));
  g.computeBoundingSphere();
  g.boundingSphere.radius += 1.5;
  return g;
}

/** One shared BufferGeometry per piece type ('Q' = hero-detail queen). */
export function buildPieceGeometries(density = 1, seed = 1858) {
  const out = {};
  let s = seed;
  for (const type of ['p', 'r', 'n', 'b', 'q', 'k', 'Q']) {
    const rand = rng(s++ * 7919);
    if (type === 'Q') { out.Q = buildHeroQueen(Math.round(BASE_COUNTS.Q * density), rand); continue; }
    const parts = RECIPES[type]();
    const areas = parts.map((p) => p.area());
    const total = areas.reduce((a, b) => a + b, 0);
    const count = Math.max(400, Math.round(BASE_COUNTS[type] * density));
    const pts = [];
    let guard = 0;
    while (pts.length < count && guard++ < count * 40) {
      let pick = rand() * total, i = 0;
      while (pick > areas[i] && i < parts.length - 1) { pick -= areas[i]; i++; }
      const p = parts[i].sample(rand);
      if (p) pts.push(p);
    }
    out[type] = toGeometry(pts, pts.length, rand);
  }
  return out;
}

/** A dense, consistent-size cloud of one piece type, for close-up "focus" shots. */
export function buildDetailGeometry(type, count = 26000, seed = 4242) {
  const rand = rng(seed);
  const parts = RECIPES[type](true);
  const areas = parts.map((p) => p.area());
  const total = areas.reduce((a, b) => a + b, 0);
  const pts = [];
  let guard = 0;
  while (pts.length < count && guard++ < count * 40) {
    let pick = rand() * total, i = 0;
    while (pick > areas[i] && i < parts.length - 1) { pick -= areas[i]; i++; }
    const p = parts[i].sample(rand);
    if (p) pts.push(p);
  }
  const g = toGeometry(pts, pts.length, rand);
  const size = g.getAttribute('aSize');
  for (let i = 0; i < size.count; i++) size.array[i] = 0.85 + rand() * 0.2; // even grain
  return g;
}
