// Camera choreography and move synchronisation.
// Camera keys are anchored to page elements, not global percentages, and are
// joined by a C1-continuous cubic Hermite path (no stops between sections).
// Moves are bound to individual content elements via data-chess-plies="a-b".

export const CHANNELS = ['cx', 'cy', 'cz', 'tx', 'ty', 'tz', 'fov', 'sx', 'sy', 'follow', 'dim', 'focus', 'antic', 'dof'];

// World: board centred on origin, 1 unit per square, White at +z, a-file at −x.
// sx/sy shift the composition (fraction of viewport; +sx → right, +sy → down).
// The queen's route in the game: d1 → d4 → d5 → f7 → e7 → e8 → g8#.
export const DEFAULT_CAMERA = [
  // Hero — the signature queen on d1, close, low, right of the headline
  { section: 'hero', at: 0, shot: { cam: [1.1, 1.16, 7.3], target: [-0.5, 0.76, 3.5], fov: 27, sx: 0.21, sy: 0.0, focus: 1, dof: 0.3 },
    mobile: { cam: [2.0, 1.62, 9.7], target: [-0.5, 0.8, 3.5], fov: 30, sx: 0.0, sy: 0.21 } },
  // Reveal — glide left and back along White's first rank; both armies appear
  { section: 'hero', at: 0.85, shot: { cam: [-1.7, 1.8, 7.7], target: [-0.2, 0.5, 2.2], fov: 31, sx: 0.2, focus: 0.15, dof: 0.22 } },
  // Services — low three-quarter from the queenside, then a slow lateral dolly across the front of the board
  { section: 'services', at: 0.25, shot: { cam: [-3.7, 2.7, 6.5], target: [0.1, 0.35, 0.6], fov: 33, sx: 0.2, follow: 0.35, dof: 0.18 } },
  { section: 'services', at: 0.9, shot: { cam: [2.4, 3.6, 7.6], target: [0.8, 0.3, 1.4], fov: 33, sx: 0.24, follow: 0.3, dof: 0.18 } },
  // Workflow — focal point moves left; one elevated read of the position…
  { section: 'workflow', at: 0.14, shot: { cam: [8.8, 7.2, 1.0], target: [0.0, 0.2, 0.4], fov: 33, sx: -0.25, follow: 0.3, dof: 0.12 } },
  // …then down beside the queen as she takes the centre (8.Qxd4)
  { ply: 15.0, shot: { cam: [4.9, 2.2, 2.1], target: [-0.6, 0.6, 0.3], fov: 31, sx: -0.27, follow: 0.4, dof: 0.22 } },
  // Portfolio — the positional build-up plays beside the section heading, right of the copy…
  { section: 'portfolio', at: 0.04, shot: { cam: [2.2, 5.8, 8.2], target: [-0.3, 0.2, 0.0], fov: 34, sx: 0.22, follow: 0.35, dim: 0.9, dof: 0.12 } },
  // …then the board recedes, high and calm, behind the work
  { section: 'portfolio', at: 0.45, shot: { cam: [0.8, 9.2, 7.2], target: [0.2, 0.0, -0.6], fov: 36, sx: 0.0, follow: 0.3, dim: 0.62, dof: 0.08 } },
  { section: 'portfolio', at: 0.88, shot: { cam: [3.8, 8.2, 5.2], target: [0.9, 0.0, -1.6], fov: 36, sx: 0.0, follow: 0.35, dim: 0.62, dof: 0.08 } },
  // Contact — the queen strikes f7 (12.Qxf7+), the d-file trade, then behind her on e7: anticipation of g8
  { ply: 22.6, shot: { cam: [4.6, 3.8, 3.4], target: [1.7, 0.45, -2.2], fov: 33, sx: 0.13, sy: 0.12, follow: 0.4, dof: 0.18 } },
  { section: 'contact', at: 0.35, shot: { cam: [4.0, 2.8, 4.4], target: [0.4, 0.35, -1.8], fov: 33, sx: 0.2, follow: 0.4, dof: 0.18 } },
  { section: 'contact', at: 0.8, shot: { cam: [3.3, 2.2, 1.9], target: [1.3, 0.6, -2.9], fov: 31, sx: 0.22, antic: 1, follow: 0.25, dof: 0.22 } },
  // Footer — f6, fxg7+: the kingside opens (keys anchored to plies, so their order is guaranteed)
  { ply: 36.5, shot: { cam: [4.8, 2.6, -0.2], target: [2.0, 0.5, -3.0], fov: 32, sx: 0.18, follow: 0.45, dof: 0.18 },
    mobile: { sy: 0.18 } },
  // … 20.Qe8+: low along the back rank from the h-file side; queen and king face each other …
  { ply: 39.4, shot: { cam: [6.0, 1.7, -1.6], target: [1.8, 0.6, -3.4], fov: 30, sx: 0.22, follow: 0.35, dof: 0.2 },
    mobile: { sy: 0.18 } },
  // … 21.Qxg8#: tracked close as she lands beside the king …
  { ply: 40.97, shot: { cam: [5.2, 1.75, -0.7], target: [2.95, 0.65, -3.45], fov: 30, sx: 0.25, follow: 0.2, dof: 0.12 },
    mobile: { sy: 0.18 } },
  // … then rise slowly over the mating net and hold.
  { section: 'footer', at: 'end', shot: { cam: [5.4, 3.5, 1.9], target: [2.9, 0.5, -3.3], fov: 31, sx: 0.2, sy: -0.04, dof: 0.06 },
    mobile: { sy: 0.2 } },
];

const SHOT_DEFAULTS = { fov: 34, sx: 0, sy: 0, follow: 0, dim: 1, focus: 0, antic: 0, dof: 0.18 };

function shotToValues(shot) {
  const s = { ...SHOT_DEFAULTS, ...shot };
  return {
    cx: s.cam[0], cy: s.cam[1], cz: s.cam[2],
    tx: s.target[0], ty: s.target[1], tz: s.target[2],
    fov: s.fov, sx: s.sx, sy: s.sy, follow: s.follow, dim: s.dim, focus: s.focus, antic: s.antic, dof: s.dof,
  };
}

// Portrait framing is composed, not shrunk: the camera pulls back along its
// own axis, widens, centres horizontally and lifts the subject above the copy.
function mobileShot(key, m) {
  const s = { ...SHOT_DEFAULTS, ...key.shot };
  const pull = 1 + 0.42 * m;
  const cam = s.cam.map((c, i) => s.target[i] + (c - s.target[i]) * pull);
  cam[1] += 0.9 * m; // a touch higher: more board, less clutter behind text
  const auto = { ...s, cam, fov: s.fov + 5 * m, sx: s.sx * (1 - m), sy: s.sy * (1 - m) - 0.16 * m, dim: s.dim * (1 - 0.1 * m) };
  if (!key.mobile) return auto;
  // blend toward the composed phone framing as the viewport narrows
  const t = Math.min(1, m * 2);
  const out = { ...auto };
  for (const [k, v] of Object.entries(key.mobile)) {
    const a = auto[k];
    out[k] = Array.isArray(v) ? v.map((x, i) => a[i] + (x - a[i]) * t) : a + (v - a) * t;
  }
  return out;
}

export function anchorProgress(el, at, max) {
  if (at === 'end') return 1;
  if (!el) return null;
  const r = el.getBoundingClientRect();
  const top = r.top + window.scrollY;
  const y = top + at * r.height - window.innerHeight * 0.5;
  return Math.min(1, Math.max(0, y / max));
}

/**
 * Anchor to scroll distance through a tall "track" element: `s` viewport
 * heights after the track's top reaches the top of the viewport. Used by
 * pinned, scroll-scrubbed scenes that choreograph many shots.
 */
export function trackAnchor(selector, s, max) {
  const el = document.querySelector(selector);
  if (!el) return null;
  const top = el.getBoundingClientRect().top + window.scrollY;
  return Math.min(1, Math.max(0, (top + s * window.innerHeight) / max));
}

function monotone(list, gap = 0.003, cap = 1) {
  if (!list.length) return list;
  list[list.length - 1].p = Math.min(list[list.length - 1].p, cap);
  for (let i = list.length - 2; i >= 0; i--) list[i].p = Math.min(list[i].p, list[i + 1].p - gap);
  for (let i = 1; i < list.length; i++) list[i].p = Math.max(list[i].p, list[i - 1].p + gap);
  return list;
}

/** Resolve camera keys to scroll progress for the current layout. */
export function resolveCamera(keys, findSection, max, mobileAmount, plyToP = null) {
  const out = [];
  for (const k of keys) {
    // keys anchor either to a section (content) or to a ply (a move — which is itself bound to content)
    const p = k.ply != null ? (plyToP ? plyToP(k.ply) : null)
      : k.track ? trackAnchor(k.track, k.s, max)
      : anchorProgress(findSection(k.section), k.at, max);
    if (p === null) continue;
    out.push({ p, v: shotToValues(mobileAmount > 0 ? mobileShot(k, mobileAmount) : k.shot) });
  }
  out.sort((a, b) => a.p - b.p);
  out[0].p = 0;
  return monotone(out, 0.004);
}

/**
 * Bind plies to content elements. Each element moves the game from ply a to
 * ply b while it travels from 88% to 50% of the viewport height.
 */
export function resolvePlies(syncs, max, totalPlies, tail = 0.05) {
  const keys = [{ p: 0, ply: 0 }];
  const vh = window.innerHeight;
  const sorted = syncs.filter((s) => s.el).sort((a, b) => a.from - b.from);
  for (const s of sorted) {
    const r = s.el.getBoundingClientRect();
    const top = r.top + window.scrollY;
    // default: element top at 88% of the viewport → element centre at 50%.
    // custom: window [a, b] = element top travelling from a·vh to b·vh.
    const w = s.window;
    const p0 = Math.min(1, Math.max(0, (w ? top - vh * w[0] : top - vh * 0.88) / max));
    const p1 = Math.min(1, Math.max(0, (w ? top - vh * w[1] : top + r.height * 0.5 - vh * 0.5) / max));
    keys.push({ p: p0, ply: s.from }, { p: Math.max(p1, p0 + 0.002), ply: s.to });
  }
  if (keys[keys.length - 1].ply < totalPlies) keys.push({ p: 1 - tail, ply: totalPlies });
  keys.slice(1).forEach((k) => { k.p = Math.max(k.p, 0.001); });
  return monotone(keys, 0.002, 1 - tail);
}

export function plyAt(keys, p) {
  if (p <= keys[0].p) return keys[0].ply;
  for (let i = 1; i < keys.length; i++) {
    if (p <= keys[i].p) {
      const a = keys[i - 1], b = keys[i];
      return a.ply + (b.ply - a.ply) * ((p - a.p) / (b.p - a.p));
    }
  }
  return keys[keys.length - 1].ply;
}

/** C1 monotone cubic Hermite (PCHIP) through keyed values. */
export function evalCamera(keys, p, out) {
  const n = keys.length;
  if (p <= keys[0].p) { Object.assign(out, keys[0].v); return out; }
  if (p >= keys[n - 1].p) { Object.assign(out, keys[n - 1].v); return out; }
  let i = 0;
  while (i < n - 2 && p > keys[i + 1].p) i++;
  const k0 = keys[i], k1 = keys[i + 1];
  const h = k1.p - k0.p;
  const t = (p - k0.p) / h, t2 = t * t, t3 = t2 * t;
  const h00 = 2 * t3 - 3 * t2 + 1, h10 = t3 - 2 * t2 + t, h01 = -2 * t3 + 3 * t2, h11 = t3 - t2;
  for (const c of CHANNELS) {
    // Fritsch–Carlson (PCHIP) tangents: C1-continuous, never overshoots,
    // robust to very uneven key spacing (e.g. ply-anchored keys close together)
    const tan = (j) => {
      if (j <= 0 || j >= n - 1) return 0;
      const a = keys[j - 1], b = keys[j + 1], m = keys[j];
      const h0 = m.p - a.p, h1 = b.p - m.p;
      const d0 = (m.v[c] - a.v[c]) / h0, d1 = (b.v[c] - m.v[c]) / h1;
      if (d0 * d1 <= 0) return 0;
      const w1 = 2 * h1 + h0, w2 = h1 + 2 * h0;
      return (w1 + w2) / (w1 / d0 + w2 / d1);
    };
    const v = h00 * k0.v[c] + h10 * h * tan(i) + h01 * k1.v[c] + h11 * h * tan(i + 1);
    out[c] = v;
  }
  return out;
}

/** Reduced motion: hold the nearest key, no interpolated movement. */
export function nearestKey(keys, p, out) {
  let best = keys[0];
  for (const k of keys) if (Math.abs(k.p - p) < Math.abs(best.p - p)) best = k;
  return Object.assign(out, best.v);
}

/** Inverse of plyAt: the scroll progress at which the game reaches ply P. */
export function progressAtPly(keys, P) {
  for (let i = 1; i < keys.length; i++) {
    const a = keys[i - 1], b = keys[i];
    if (P <= b.ply && b.ply > a.ply) return a.p + (b.p - a.p) * Math.max(0, (P - a.ply) / (b.ply - a.ply));
  }
  return keys[keys.length - 1].p;
}
