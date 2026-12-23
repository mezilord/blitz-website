// AI Solutions — "The agents' game".
// A pinned, scroll-scrubbed scene over the 3D board. Six agent cursors play
// Légal's mate: before each White move three sub-agents test Stockfish's top
// options (arrows + evals), the lead agent picks one and carries the real 3D
// piece; Busywork answers for Black. A HUD keeps score (eval bar, move list,
// an activity log that types itself out). Everything is a pure function of
// scroll position, so the whole scene scrubs forwards and backwards.

const FILES = 'abcdefgh';
export const sqXZ = (sq) => [FILES.indexOf(sq[0]) - 3.5, 3.5 - (+sq[1] - 1)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (v) => { v = clamp(v); return v * v * (3 - 2 * v); };
const mix = (a, b, t) => a + (b - a) * t;
const lerpP = (a, b, t) => ({ x: mix(a.x, b.x, t), y: mix(a.y, b.y, t) });

// ---------------------------------------------------------------------------
// Camera: one shot per beat, anchored to scroll distance through the track.
// Each move gets its own angle (alternating sides, lower and closer as the
// game sharpens); the mate gets a full orbit round the king.
const AZ = [24, -30, 36, -28, -40, 48, -34, 36, 16, -30, -24, 40, -20];
const EL = [52, 54, 46, 54, 47, 50, 46, 52, 38, 52, 46, 46, 42];
const DI = [8.8, 9.4, 8.0, 9.2, 8.4, 8.6, 8.2, 9.0, 7.4, 9.6, 8.2, 7.8, 7.6];

function shotAt([tx, ty, tz], az, el, d, extra = {}) {
  const a = (az * Math.PI) / 180, e = (el * Math.PI) / 180;
  return {
    cam: [tx + d * Math.sin(a) * Math.cos(e), ty + d * Math.sin(e), tz + d * Math.cos(a) * Math.cos(e)],
    target: [tx, ty, tz], fov: 30, sx: 0.05, sy: -0.06, dof: 0.07, ...extra,
  };
}
// phones: higher, wider, board lifted above the caption card
const phone = (t, az, el, d) => shotAt(t, az * 0.55, Math.min(66, el + 14), d * 1.95, { fov: 50, sx: 0, sy: -0.07, dof: 0.03 });
const key = (s, t, az, el, d, extra) => ({ track: '#ag-track', s, shot: shotAt(t, az, el, d, extra), mobile: phone(t, az, el, d) });

export function agentsCamera(cfg, focusKey, footerKey) {
  const P = cfg.plies;
  const at = (k, f, y = 0.3) => {
    const [ax, az] = sqXZ(P[k].from), [bx, bz] = sqXZ(P[k].to);
    return [mix(ax, bx, f), y, mix(az, bz, f)];
  };
  const OV = [0.3, 0, -0.1];
  const keys = [
    focusKey,
    { section: 'hero', at: 1, shot: shotAt(OV, -18, 44, 11.5, { sx: 0.18 }), mobile: phone(OV, -18, 44, 11.5) },
    key(0, OV, -20, 46, 10.6),
  ];
  for (const g of cfg.segs) {
    const end = g.o + g.len;
    if (g.type === 'intro') keys.push(key(end - 0.05, [0.4, 0.1, 0.4], -26, 43, 9.4));
    else if (g.type === 'think') keys.push(key(end, at(g.k, 0.45), AZ[g.k], EL[g.k], DI[g.k]));
    else if (g.type === 'move') keys.push(key(end, at(g.k, 0.85), AZ[g.k] + 9, EL[g.k] + 2, DI[g.k] * 1.06));
    else if (g.type === 'black') keys.push(key(end, at(g.k, g.k === 9 ? 0.6 : 0.7), AZ[g.k], EL[g.k], DI[g.k]));
    else if (g.type === 'finale') {
      // a full turn round the mated king, then rise for the result
      const T = [0.25, 0.45, -1.75];
      [38, 98, 158, 218, 278].forEach((az, i) => keys.push(key(g.o + g.len * (0.14 + i * 0.15), T, az, 34, 7.4)));
      keys.push(key(end, [0.2, 0.3, -1.3], 334, 38, 8.6));
    }
  }
  keys.push(footerKey);
  return keys;
}

// ---------------------------------------------------------------------------
export function agentsStage(api, cfg, { reduced = false } = {}) {
  const sec = document.querySelector('[data-chess-agents]');
  const track = document.getElementById('ag-track');
  if (!sec || !track) return;
  const root = document.documentElement;
  const plies = cfg.plies, LAST = plies.length - 1, SEGS = cfg.segs, TOTAL = cfg.total;
  const H = { p: 0.84, r: 1.0, n: 1.28, b: 1.27, q: 1.51, k: 1.68 };
  const NAMES = { p: 'Pawn', r: 'Rook', n: 'Knight', b: 'Bishop', q: 'Queen', k: 'King' };
  const typeOf = (id) => id[1].toLowerCase();
  const W = {}; for (const [k, v] of Object.entries(cfg.white)) W[+k] = v[0];
  const small = () => window.innerWidth < 760;

  // ---- actors -------------------------------------------------------------
  const actors = cfg.agents.map((a) => ({ ...a, plies: Object.keys(W).map(Number).filter((k) => W[k] === a.key) }));
  const bw = { key: 'bw', name: 'Busywork', color: '#8a857d', ink: '#fff', plies: plies.map((_, k) => k).filter((k) => k % 2) };
  const OFF = { chat: [30, 22], support: [34, 26], docs: [-100, 20], integrate: [-108, -8], auto: [-122, 34], train: [40, -26], bw: [34, -24] };
  const byKey = Object.fromEntries([...actors, bw].map((a) => [a.key, a]));

  const layer = document.createElement('div');
  layer.className = 'agents-layer';
  layer.setAttribute('aria-hidden', 'true');
  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('class', 'ag-svg');
  layer.appendChild(svg);
  const mk = (tag, cls, parent = svg) => { const e = document.createElementNS(NS, tag); if (cls) e.setAttribute('class', cls); parent.appendChild(e); return e; };
  const polyFrom = mk('polygon', 'sq sq-from'), polyTo = mk('polygon', 'sq sq-to'), polyHit = mk('polygon', 'sq sq-hit');
  const checkRing = mk('ellipse', 'chk');
  const arrows = [0, 1, 2].map(() => ({ path: mk('path', 'arw'), head: mk('path', 'arw-h') }));

  const arrowSvg = '<svg viewBox="0 0 12 14"><path d="M1 1l9.5 6.2-4.3.8-2.2 4.4z"/></svg>';
  const makeCursor = (a, cls = '') => {
    const el = document.createElement('div');
    el.className = `ac ${cls}`;
    el.style.setProperty('--c', a.color); el.style.setProperty('--ci', a.ink);
    el.innerHTML = `${arrowSvg}<span class="ac-label">${a.name}</span>`;
    layer.appendChild(el);
    return { el, label: el.querySelector('.ac-label'), pos: null, seed: Math.random() * 6.28, text: a.name };
  };
  for (const a of [...actors, bw]) {
    Object.assign(a, makeCursor(a, a.key === 'bw' ? 'ac-bw' : ''));
    a.chip = document.querySelector(`.hud-roster [data-agent="${a.key}"]`);
    // three sub-agents per lead: they test the candidate moves, and swarm at the mate
    a.subs = a.key === 'bw' ? [] : [0, 1, 2].map(() => makeCursor({ ...a, name: '' }, 'ac-sub'));
  }
  const sel = document.createElement('div');
  sel.className = 'sel';
  sel.innerHTML = '<i></i><i></i><i></i><i></i><span class="sel-tag"></span>';
  layer.appendChild(sel);
  const selTag = sel.querySelector('.sel-tag');
  document.body.appendChild(layer);

  // ---- HUD ----------------------------------------------------------------
  const hud = {
    move: sec.querySelector('.hud-move'), turn: sec.querySelector('.hud-turn'),
    bar: sec.querySelector('.ev-bar i'), val: sec.querySelector('.ev-val'), ev: sec.querySelector('.ev'),
    sans: [...sec.querySelectorAll('.ev-moves [data-k]')],
    caps: Object.fromEntries([...sec.querySelectorAll('.hud-cap .cap')].map((c) => [c.dataset.cap, c])),
    con: sec.querySelector('.con-body'),
  };
  let capNow = null;

  // activity log: every line has the scroll position where it starts typing
  const LOG = [];
  const segOf = (type, k) => SEGS.find((g) => g.type === type && g.k === k);
  for (const g of SEGS) {
    if (g.type === 'think') {
      const a = byKey[W[g.k]], cands = cfg.cands[g.k] || [], mv = plies[g.k];
      const tasks = cfg.logs[g.k] || [];
      tasks.forEach((t, i) => LOG.push({ s: g.o + g.len * (0.02 + i * 0.16), who: a, text: t }));
      LOG.push({ s: g.o + g.len * 0.36, who: a, text: `testing ${cands.map((c) => `${c.san} ${c.ev}`).join(' · ')}`, mono: true });
      if (cfg.notes[g.k]) LOG.push({ s: g.o + g.len * 0.72, who: a, text: cfg.notes[g.k], note: true });
      const m = segOf('move', g.k);
      LOG.push({ s: m.o + m.len * 0.12, who: a, text: `playing ${mv.san}: ${mv.from} → ${mv.to}`, ok: true });
    } else if (g.type === 'black') {
      const mv = plies[g.k];
      LOG.push({ s: g.o + g.len * 0.15, who: bw, text: `${mv.san}: ${cfg.replies[g.k] || ''}`, bw: true });
      if (g.k === 9) LOG.push({ s: g.o + g.len * 0.8, who: byKey.train, text: 'queen gone. mate in 2 found', ok: true });
    } else if (g.type === 'finale') {
      LOG.push({ s: g.o + 0.02, who: byKey.integrate, text: 'checkmate. 1–0', ok: true });
      LOG.push({ s: g.o + g.len * 0.25, who: bw, text: 'Busywork has left the game', bw: true });
    }
  }
  LOG.sort((a, b) => a.s - b.s);
  let logSig = '';
  // agent colours lifted towards white so the names read on the dark log
  const onDark = (hex) => `rgb(${[1, 3, 5].map((i) => Math.round(mix(parseInt(hex.slice(i, i + 2), 16), 255, 0.5))).join(',')})`;
  const escH = (t) => t.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);

  // ---- geometry -------------------------------------------------------------
  let trackTop = 0, maxScroll = 1, hudBottom = 160;
  const hudTop = sec.querySelector('.hud-top');
  const measure = () => {
    hudBottom = hudTop ? hudTop.getBoundingClientRect().bottom + 12 : 160;
    trackTop = track.getBoundingClientRect().top + window.scrollY;
    maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  };
  measure();
  window.addEventListener('resize', measure);
  setInterval(measure, 1500);

  const proj = (id, y) => api.projectPiece(id, y);
  const pt = (x, y, z) => api.projectPoint(x, y, z);
  const near = (id, off, sc) => {
    const q = proj(id, H[typeOf(id)] * 0.55);
    return q && { x: q.x + off[0] * sc, y: q.y + off[1] * sc, ok: q.visible && !q.behind };
  };
  const sqPoly = (el, sq, op) => {
    if (!sq || op <= 0.01) { el.style.opacity = 0; return; }
    const [x, z] = sqXZ(sq);
    const c = [[-0.5, -0.5], [0.5, -0.5], [0.5, 0.5], [-0.5, 0.5]].map(([dx, dz]) => pt(x + dx, 0.012, z + dz));
    el.setAttribute('points', c.map((q) => `${q.x.toFixed(1)},${q.y.toFixed(1)}`).join(' '));
    el.style.opacity = op;
  };
  // curved arrow from one square to another, drawn in up to fraction `f`
  const arrowPts = (from, to) => {
    const [ax, az] = sqXZ(from), [bx, bz] = sqXZ(to);
    const lift = 0.18 + 0.1 * Math.hypot(bx - ax, bz - az);
    const out = [];
    for (let i = 0; i <= 18; i++) {
      const t = i / 18, y = 0.06 + 4 * lift * t * (1 - t);
      out.push(pt(mix(ax, bx, t), y, mix(az, bz, t)));
    }
    return out;
  };
  const along = (pts, f) => {
    const n = pts.length - 1, x = clamp(f) * n, i = Math.min(n - 1, Math.floor(x));
    return lerpP(pts[i], pts[i + 1], x - i);
  };
  const drawArrow = (A, pts, f, op, cls) => {
    if (op <= 0.01 || f <= 0.01) { A.path.style.opacity = 0; A.head.style.opacity = 0; return; }
    const n = Math.max(1, Math.round(f * (pts.length - 1)));
    const end = along(pts, f);
    let d = `M${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
    for (let i = 1; i < n; i++) d += `L${pts[i].x.toFixed(1)} ${pts[i].y.toFixed(1)}`;
    d += `L${end.x.toFixed(1)} ${end.y.toFixed(1)}`;
    A.path.setAttribute('d', d);
    A.path.setAttribute('class', `arw ${cls}`);
    A.path.style.opacity = op;
    const prev = along(pts, Math.max(0, f - 0.06));
    const ang = Math.atan2(end.y - prev.y, end.x - prev.x), s = small() ? 7 : 10;
    const p1 = { x: end.x - Math.cos(ang - 0.5) * s, y: end.y - Math.sin(ang - 0.5) * s };
    const p2 = { x: end.x - Math.cos(ang + 0.5) * s, y: end.y - Math.sin(ang + 0.5) * s };
    A.head.setAttribute('d', `M${p1.x.toFixed(1)} ${p1.y.toFixed(1)}L${end.x.toFixed(1)} ${end.y.toFixed(1)}L${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`);
    A.head.setAttribute('class', `arw-h ${cls}`);
    A.head.style.opacity = op;
  };

  const place = (c, p, op, cls = {}) => {
    if (!p || op <= 0.01) { c.el.style.opacity = 0; return; }
    const vw = window.innerWidth, vh = window.innerHeight;
    p = { x: clamp(p.x, 8, vw - (small() ? 90 : 300)), y: clamp(p.y, hudBottom, vh - 30) };
    c.pos = c.pos && !reduced && !cls.snap ? lerpP(c.pos, p, cls.k ?? 0.18) : { ...p };
    c.el.style.transform = `translate3d(${c.pos.x.toFixed(1)}px, ${c.pos.y.toFixed(1)}px, 0)`;
    c.el.style.opacity = op;
    c.el.classList.toggle('grab', !!cls.grab);
  };
  const setLabel = (c, text, extra = '') => {
    if (c.text !== text + extra) { c.text = text + extra; c.label.innerHTML = text; c.label.className = `ac-label ${extra}`; }
  };

  // ---- frame ----------------------------------------------------------------
  function frame(now) {
    if (root.dataset.chess === 'fallback') { layer.remove(); return; }   // graphics context lost
    requestAnimationFrame(frame);
    const vh = window.innerHeight;
    // stage position (viewport heights into the track), from the engine's smoothed scroll
    const S = (api.progress * maxScroll - trackTop) / vh;
    const on = S > -0.55 && S < TOTAL + 0.25 && !root.classList.contains('drop-open');
    layer.classList.toggle('on', on);
    if (!on) { for (const a of [...actors, bw]) { a.pos = null; a.subs.forEach((s) => { s.pos = null; }); } return; }
    const P = api.ply;
    const sc = small() ? 0.62 : 1;
    const T = now / 1000;
    const g = SEGS.find((x) => S >= x.o && S < x.o + x.len) || (S < 0 ? SEGS[0] : SEGS[SEGS.length - 1]);
    const t = clamp((S - g.o) / g.len);

    // ---- HUD
    const n = Math.min(LAST + 1, Math.floor(P + 0.04));
    const moveNo = Math.min(7, Math.floor(Math.min(n, LAST) / 2) + 1);
    const turn = n > LAST ? 'Checkmate · 1–0' : n === 11 ? 'Black in check' : n % 2 ? 'Busywork to move' : 'White to move';
    if (hud.moveNo !== moveNo) { hud.moveNo = moveNo; hud.move.innerHTML = `Move ${moveNo} <span>/ 7</span>`; }
    if (hud.turn.textContent !== turn) hud.turn.textContent = turn;
    const i0 = Math.min(LAST, Math.floor(P)), fr = smooth((P - i0 - 0.72) / 0.26);
    const e0 = cfg.evals[i0], e1 = cfg.evals[Math.min(LAST + 1, i0 + 1)];
    const v = mix(e0[1], e1[1], fr);
    hud.bar.style.transform = `scaleY(${(0.5 + 0.5 * Math.tanh(v / 3)).toFixed(4)})`;
    const evTxt = (fr > 0.5 ? e1 : e0)[0];
    if (hud.val.textContent !== evTxt) hud.val.textContent = evTxt;
    hud.ev.classList.toggle('mate', (fr > 0.5 ? e1 : e0)[0].includes('M') || (fr > 0.5 ? e1 : e0)[0].includes('1–0'));
    hud.sans.forEach((el) => { const k = +el.dataset.k; el.classList.toggle('on', P >= k + 0.9); el.classList.toggle('cur', P >= k + 0.9 && P < k + 1.9); });
    if (g.cap !== capNow) {
      if (capNow && hud.caps[capNow]) hud.caps[capNow].classList.remove('show');
      capNow = g.cap;
      if (hud.caps[capNow]) hud.caps[capNow].classList.add('show');
    }
    // roster: a chip lights up while its agent is on the move
    const busy = g.type === 'think' || g.type === 'move' ? W[g.k] : g.type === 'black' || g.type === 'hold' ? 'bw' : null;
    for (const a of [...actors, bw]) a.chip && a.chip.classList.toggle('busy', busy === a.key);

    // activity log (scrubbed typing)
    if (!small()) {
      const vis = LOG.filter((l) => S >= l.s).slice(-6);
      const html = vis.map((l, i) => {
        const typed = i === vis.length - 1 && !reduced ? Math.ceil(clamp((S - l.s) / 0.07) * l.text.length) : l.text.length;
        const cls = l.ok ? 'ok' : l.note ? 'note' : l.bw ? 'bw' : l.mono ? 'cand' : '';
        return `<div class="ln ${cls}"><b style="color:${onDark(l.who.color)}">${escH(l.who.name.replace(' agent', ''))}</b><span>${escH(l.text.slice(0, typed))}${typed < l.text.length ? '<i class="caret"></i>' : ''}</span></div>`;
      }).join('');
      if (html !== logSig) { logSig = html; hud.con.innerHTML = html || '<div class="ln cand"><span>waiting for the first move…</span></div>'; }
    }

    // ---- board marks: last move, candidate arrows, check, capture
    const lastK = Math.floor(P - 0.05);
    let fromSq = null, toSq = null, sqOp = 0;
    const thinking = g.type === 'think' ? g.k : -1;
    if (thinking >= 0 && t > 0.74) { fromSq = plies[thinking].from; toSq = plies[thinking].to; sqOp = smooth((t - 0.74) / 0.16) * 0.9; }
    else if (P > 0.06 && lastK >= 0) {
      const k = P - Math.floor(P) < 0.06 ? Math.floor(P) - 1 : Math.floor(P);
      if (k >= 0 && k <= LAST) { fromSq = plies[k].from; toSq = plies[k].to; sqOp = 0.75; }
    }
    sqPoly(polyFrom, fromSq, sqOp * 0.6); sqPoly(polyTo, toSq, sqOp);
    sqPoly(polyHit, 'd1', P > 9.55 && P < 10.4 ? Math.sin(Math.PI * clamp((P - 9.55) / 0.85)) : 0);

    const cands = thinking >= 0 ? cfg.cands[thinking] || [] : [];
    arrows.forEach((A, i) => {
      if (thinking >= 0 && cands[i]) {
        const c = cands[i], chosen = c.san === plies[thinking].san;
        const f = smooth((t - (0.42 + i * 0.08)) / 0.24);
        const op = (chosen ? 1 : 1 - 0.75 * smooth((t - 0.8) / 0.12)) * smooth((t - 0.4) / 0.06);
        drawArrow(A, arrowPts(c.from, c.to), f, op, chosen && t > 0.8 ? 'win' : '');
      } else if (g.type === 'move' && i === 0) {
        const mv = plies[g.k];
        drawArrow(A, arrowPts(mv.from, mv.to), 1, 1 - smooth((t - 0.2) / 0.5), 'win');
      } else drawArrow(A, null, 0, 0);
    });

    // check / mate ring round the black king
    const kq = proj('bK-e8', 0.02);
    const chk = P > 10.86 && P < 11.25 ? 1 - smooth((P - 11.05) / 0.2) : P > 12.88 ? 1 : 0;
    if (kq && chk > 0.01) {
      const e = proj('bK-e8', 0.02), r1 = pt(0, 0, 0), r2 = pt(0.5, 0, 0);
      const rx = Math.max(16, Math.abs(r2.x - r1.x) * 1.15);
      checkRing.setAttribute('cx', e.x.toFixed(1)); checkRing.setAttribute('cy', e.y.toFixed(1));
      checkRing.setAttribute('rx', rx.toFixed(1)); checkRing.setAttribute('ry', (rx * 0.42).toFixed(1));
      checkRing.style.opacity = chk * (0.75 + 0.25 * Math.sin(T * 6));
    } else checkRing.style.opacity = 0;

    // ---- cursors
    const finale = g.type === 'finale' ? smooth(t / 0.35) : 0;
    const crowd = (i, nAll, rx, ry) => {
      const k = proj('bK-e8', 1.1);
      const ang = -Math.PI * 0.95 + (i / Math.max(1, nAll - 1)) * Math.PI * 1.9;
      const bob = reduced ? 0 : Math.sin(T * 4 + i) * 4;
      return k && { x: k.x + Math.cos(ang) * rx * sc - 20 * sc, y: k.y + Math.sin(ang) * ry * sc + bob };
    };

    actors.forEach((a, ai) => {
      // where it rests: beside the next piece it will move, else the last one
      const nextK = a.plies.find((k) => k + 1 > P);
      const prevK = [...a.plies].reverse().find((k) => k < P);
      const restId = plies[nextK != null && (prevK == null || nextK - P < 3) ? nextK : prevK ?? nextK].id;
      let p = near(restId, OFF[a.key], sc), op = p && p.ok ? 1 : 0, grab = false, k = 0.16;
      setLabel(a, a.name);
      // intro: cursors leave their roster chips and fly onto the board
      if (S < SEGS[0].o + SEGS[0].len && a.chip) {
        const r = a.chip.getBoundingClientRect();
        const from = r.width ? { x: r.left + 10, y: r.top + r.height / 2 } : { x: window.innerWidth * (0.15 + ai * 0.14), y: hudBottom };
        const f = smooth((S / SEGS[0].len - ai * 0.07) / 0.55);
        p = lerpP(from, p || from, f); op = S < -0.3 ? 0 : 1; k = 1;
        a.chip.classList.toggle('out', f > 0.02);
      } else if (a.chip) a.chip.classList.add('out');
      // its own move: approach → select → carry → release
      for (const mk of a.plies) {
        const mv = plies[mk], h = H[typeOf(mv.id)];
        const grabPt = proj(mv.id, h * 0.62);
        if (g.type === 'think' && g.k === mk) {
          const hover = grabPt && { x: grabPt.x + 6 * sc, y: grabPt.y - 4 * sc + (reduced ? 0 : Math.sin(T * 3) * 3) };
          p = lerpP(p || hover, hover, smooth(t / 0.24)); op = 1;
        } else if (P >= mk - 0.02 && P <= mk + 1.3 && !(g.type === 'think' && g.k > mk)) {
          if (P < mk + 0.06) p = grabPt;
          else if (P <= mk + 0.94) { p = grabPt; grab = true; k = 1; }
          else p = lerpP(grabPt, near(mv.id, OFF[a.key], sc), smooth((P - mk - 0.94) / 0.36));
          op = 1;
        }
      }
      if (finale > 0) { p = lerpP(p || crowd(ai, 6, 150, 70), crowd(ai, 6, 150, 70), finale); op = 1; grab = false; }
      if (p && !grab && !reduced && g.type !== 'think') p = { x: p.x + Math.sin(T * 0.9 + a.seed) * 5, y: p.y + Math.cos(T * 0.7 + a.seed) * 4 };
      place(a, p, op, { grab, k });
      a.el.classList.toggle('quiet', small() && busy !== a.key && !(finale > 0 && a.key === 'integrate'));

      // sub-agents: test the candidate moves while their lead thinks; swarm at the mate
      a.subs.forEach((s, i) => {
        let sp = null, sop = 0;
        if (thinking >= 0 && W[thinking] === a.key && cands[i]) {
          const c = cands[i], chosen = c.san === plies[thinking].san;
          const lead = a.pos || p;
          const out = smooth((t - (0.24 + i * 0.07)) / 0.16);
          const pts = arrowPts(c.from, c.to);
          const trace = smooth((t - (0.42 + i * 0.08)) / 0.24);
          const back = smooth((t - 0.86) / 0.14);
          const head = along(pts, trace);
          sp = back > 0 ? lerpP(head, lead, back) : trace > 0 ? head : lerpP(lead, pts[0], out);
          sop = out * (1 - back);
          const ev = `${c.san} <em>${c.ev}</em>`;
          if (trace > 0.9 && back < 0.5) setLabel(s, chosen && t > 0.8 ? `✓ ${ev}` : ev, chosen && t > 0.8 ? 'win' : 'cand');
          else setLabel(s, '', 'none');
        } else if (finale > 0) {
          sp = crowd(i * 6 + ai, 18, 250, 128); sop = finale * 0.9;
          if (!s.pos && a.pos) s.pos = { ...a.pos };
          setLabel(s, '', 'none');
        }
        place(s, sp, sop, { k: 0.3, snap: !s.pos });
        if (sop <= 0.01) s.pos = null;
      });
    });

    // Busywork (Black)
    {
      const nextK = bw.plies.find((k) => k + 1 > P);
      const restK = nextK ?? bw.plies[bw.plies.length - 1];
      let p = near(plies[restK].id, OFF.bw, sc), op = p && p.ok ? 1 : 0, grab = false, k = 0.16;
      for (const mk of bw.plies) {
        if (P >= mk - 0.55 && P <= mk + 1.3) {
          const mv = plies[mk], gp = proj(mv.id, H[typeOf(mv.id)] * 0.62);
          if (P < mk + 0.06) p = lerpP(near(mv.id, OFF.bw, sc), gp, smooth((P - (mk - 0.55)) / 0.61));
          else if (P <= mk + 0.94) { p = gp; grab = true; k = 1; }
          else p = lerpP(gp, near(mv.id, OFF.bw, sc), smooth((P - mk - 0.94) / 0.36));
          op = 1;
        }
      }
      if (S < 0) op = 0;
      if (g.type === 'finale') { const kq2 = proj('bK-e8', 1); if (kq2) p = lerpP(p || kq2, { x: kq2.x + 360 * sc, y: kq2.y + 220 * sc }, smooth(t / 0.3)); op = 1 - smooth(t / 0.3); }
      if (p && !grab && !reduced) p = { x: p.x + Math.sin(T * 0.8 + 1) * 5, y: p.y + Math.cos(T * 0.6) * 4 };
      place(bw, p, op, { grab, k });
      bw.el.classList.toggle('quiet', small() && busy !== 'bw');
    }

    // selection box round the piece being selected or carried
    let selK = -1, selOp = 0, label = '';
    if (thinking >= 0) { selK = thinking; selOp = smooth((t - 0.14) / 0.12); label = t > 0.8 ? 'decided' : 'thinking'; }
    else { for (let k = Math.max(0, Math.floor(P - 1)); k <= Math.min(LAST, Math.floor(P)); k++) if (P >= k - 0.02 && P <= k + 1) { selK = k; selOp = Math.pow(Math.sin(Math.PI * clamp((P - k + 0.02) / 1.0)), 0.3); label = 'decided'; } }
    if (selK >= 0 && selOp > 0.01) {
      const mv = plies[selK], who = selK % 2 ? bw : byKey[W[selK]], h = H[typeOf(mv.id)];
      const b = proj(mv.id, -0.02), top = proj(mv.id, h + 0.06);
      const hh = Math.max(12, b.y - top.y), w = hh * (typeOf(mv.id) === 'n' ? 0.78 : typeOf(mv.id) === 'p' ? 0.8 : 0.6);
      sel.style.cssText = `--c:${who.color};--ci:${who.ink};opacity:${selOp.toFixed(3)};transform:translate3d(${((b.x + top.x) / 2 - w / 2).toFixed(1)}px, ${top.y.toFixed(1)}px, 0);width:${w.toFixed(1)}px;height:${hh.toFixed(1)}px`;
      const tag = label === 'thinking' ? `${NAMES[typeOf(mv.id)]} ${mv.from} · ${(cfg.cands[selK] || []).length} options` : `${NAMES[typeOf(mv.id)]} ${mv.from} → ${mv.to}`;
      if (selTag.textContent !== tag) selTag.textContent = tag;
    } else sel.style.opacity = 0;
  }
  requestAnimationFrame(frame);
}
