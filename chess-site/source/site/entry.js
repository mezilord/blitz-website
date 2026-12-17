// Shared page script for the demo site: particle-chess background, the hero's
// rotating word, and the Cal.com inline booking (with a designed fallback).
import { loadBlitzChess } from '../../src/blitz-chess/index.js';
import { DEFAULT_CAMERA } from '../../src/blitz-chess/choreography.js';
import { squareToXZ } from '../../src/blitz-chess/game.js';

const page = window.BLITZ_PAGE || { variant: 'home', assets: 'assets/' };
const params = new URLSearchParams(location.search);
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Inner pages hold the winning position: the queen on g8 beside the mated king.
const INNER_CAMERA = [
  { section: 'hero', at: 0,
    shot: { cam: [0.7, 1.35, 0.6], target: [2.85, 0.72, -3.45], fov: 27, sx: 0.25, focus: 0.3, dof: 0.12 },
    mobile: { cam: [-0.4, 2.0, 2.9], target: [2.85, 0.8, -3.45], fov: 32, sx: 0.0, sy: 0.38 } },
  { section: 'hero', at: 1,
    shot: { cam: [-0.8, 3.6, 2.6], target: [2.0, 0.4, -2.8], fov: 31, sx: 0.2, dof: 0.1 } },
  { section: 'footer', at: 'end',
    shot: { cam: [-4.2, 8.6, 6.8], target: [0.6, 0.0, -1.2], fov: 35, sx: 0.0, dim: 0.6, dof: 0.06 } },
];

// Home: the default choreography, tuned to this layout — the board clears the
// right-hand workflow copy and the booking card, and the final mate settles in
// the open space below the footer's link columns.
const HOME_CAMERA = DEFAULT_CAMERA.map((k, i, a) => {
  const shot = { ...k.shot };
  if (k.section === 'workflow' && k.at < 0.5) {
    // pull back a little so the whole board sits left of the workflow copy
    shot.cam = shot.cam.map((c, j) => shot.target[j] + (c - shot.target[j]) * 1.16);
  }
  if (k.ply === 22.6) shot.sx = 0.2;
  if (k.section === 'contact') shot.sx = 0.28;
  if (k.ply === 36.5) shot.sx = 0.27;
  if (i === a.length - 1) shot.sy = 0.2;
  return { ...k, shot };
});

// Service pages: close on that service's own piece in the winning position
// (in the opening position: rook h1, knight g1, bishop f1, queen d1, king e1, pawn a2).
function focusCamera({ square, height, dir = [0.3, 0.2, 0.93] }) {
  const [x, z] = squareToXZ(square);
  const t = [x, height * 0.5, z];
  const d = height * 2.75 + 0.95;
  const n = Math.hypot(...dir);
  const cam = t.map((v, i) => v + (dir[i] / n) * d);
  const far = t.map((v, i) => v + (dir[i] / n) * d * 1.9 + (i === 1 ? 1.6 : 0));
  return [
    { section: 'hero', at: 0, shot: { cam, target: t, fov: 27, sx: 0.25, focus: 0.9, dof: 0.1 },
      mobile: { cam: cam.map((v, i) => v + (dir[i] / n) * 1.2), target: t, fov: 32, sx: 0.0, sy: 0.36 } },
    { section: 'hero', at: 1, shot: { cam: far, target: [t[0], 0.3, t[2]], fov: 31, sx: 0.2, focus: 0.2, dof: 0.1 } },
    INNER_CAMERA[2],
  ];
}

const LEGAL_CAMERA = [
  { section: 'hero', at: 0, shot: { cam: [4.4, 4.6, 3.6], target: [2.4, 0.4, -2.9], fov: 32, sx: 0.0, dim: 0.55, dof: 0.06 } },
  { section: 'footer', at: 'end', shot: { cam: [-4.2, 9.2, 7.2], target: [0.6, 0.0, -1.2], fov: 35, sx: 0.0, dim: 0.5, dof: 0.05 } },
];

// AI Solutions: the agents play Légal's mate. Close on the knight in the hero,
// then a three-quarter view from White's side that tightens on the kingside
// as the knights close in, and settles on the mate (7.Nd5#).
function aiCamera(focus) {
  const f = focusCamera(focus);
  const m = (cam, target, extra = {}) => ({ cam, target, fov: 56, sx: 0, sy: -0.2, ...extra });   // phones: board in the top half, above the move cards
  return [
    f[0],
    { section: 'hero', at: 1, shot: { cam: [6.2, 5.6, 9.6], target: [0.6, 0.2, 0.6], fov: 30, sx: 0.2, dof: 0.06 },
      mobile: m([0.8, 12.6, 9.2], [0.3, 0, -0.2]) },
    { ply: 0.3, shot: { cam: [4.5, 8.4, 9.4], target: [0.6, 0.0, -0.3], fov: 30, sx: 0.24, dof: 0.05 },
      mobile: m([0.7, 11.6, 8.2], [0.3, 0, -0.4]) },
    { ply: 7.6, shot: { cam: [4.1, 7.0, 7.9], target: [0.7, 0.0, -0.6], fov: 29, sx: 0.24, dof: 0.06 },
      mobile: m([0.7, 10.8, 7.4], [0.4, 0, -0.6]) },
    { ply: 10.4, shot: { cam: [3.7, 6.0, 6.3], target: [0.6, 0.1, -1.2], fov: 28, sx: 0.24, dof: 0.07 },
      mobile: m([0.6, 9.8, 6.0], [0.4, 0, -1.2]) },
    { ply: 12.9, shot: { cam: [1.3, 5.9, 3.6], target: [0.4, 0.35, -2.0], fov: 29, sx: 0.24, focus: 0.15, dof: 0.08 },
      mobile: m([0.6, 8.6, 4.2], [0.3, 0.2, -1.6], { fov: 50 }) },
    INNER_CAMERA[2],
  ];
}

const home = page.variant === 'home';
const aiGame = page.variant === 'ai' && page.game;
loadBlitzChess({
  mode: home || aiGame ? 'game' : 'still',
  camera: home ? HOME_CAMERA : aiGame ? aiCamera(page.focus) : page.focus ? focusCamera(page.focus) : page.variant === 'legal' ? LEGAL_CAMERA : INNER_CAMERA,
  stillPly: page.focus && !aiGame ? 0 : null,
  focusPiece: aiGame ? ['wN-g1', 'wN-b1'] : page.focus ? page.focus.id : null,
  ...(aiGame ? { moves: page.game.moves, insights: [] } : {}),
  sections: home ? undefined : { hero: '[data-chess-hero]', footer: 'footer' },
  fallbackImage: page.assets + 'fallback.webp',
  debug: params.has('debug'),
  adaptiveResolution: !params.has('noadapt'),
  ...(params.has('scrub') ? { scrub: params.get('scrub') === '0' ? true : +params.get('scrub') } : {}),
  forceFallback: params.has('nowebgl'),
  ignoreSaveData: true,
}).then((api) => {
  window.__blitzChess = api;
  document.documentElement.dataset.chess = api ? 'live' : 'fallback';
  if (api && aiGame) agentCursors(api, page.game);
});

// ---------------------------------------------------------------------------
// Agent cursors (AI Solutions). Multiplayer-style cursors, one per agent, idle
// beside the pieces they'll move. On their move a cursor flies in, grabs the
// 3D piece (with a design-file selection box) and rides it to its square.
// Busywork plays Black. On the mate every agent crowds round the king.
// Pure function of the game's scroll position, so it scrubs both ways.
function agentCursors(api, cfg) {
  const sec = document.querySelector('[data-chess-agents]');
  if (!sec) return;
  const root = document.documentElement;
  const plies = api.game.plies;
  const LAST = plies.length - 1;
  const H = { p: 0.84, r: 1.0, n: 1.28, b: 1.27, q: 1.51, k: 1.68 };
  const NAMES = { p: 'Pawn', r: 'Rook', n: 'Knight', b: 'Bishop', q: 'Queen', k: 'King' };
  const typeOf = (id) => id[1].toLowerCase();
  const smooth = (v) => { v = Math.min(1, Math.max(0, v)); return v * v * (3 - 2 * v); };
  const lerp = (a, b, t) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
  const small = () => window.innerWidth < 700;

  const actors = cfg.agents.map((a) => ({ ...a, plies: cfg.steps.filter((s) => s[1] === a.key).map((s) => s[0]) }));
  actors.find((a) => a.key === 'integrate')?.plies.push(LAST);           // the mating knight
  actors.push({ key: 'bw', name: 'Busywork', color: '#8a857d', ink: '#fff', plies: plies.map((_, k) => k).filter((k) => k % 2 === 1) });
  // resting offsets (px) so cursors sharing a piece don't stack
  const OFF = { chat: [30, 22], support: [34, 26], docs: [-96, 20], integrate: [-104, -8], auto: [-118, 34], train: [40, -26], bw: [34, -24] };

  const layer = document.createElement('div');
  layer.className = 'agents-layer';
  layer.setAttribute('aria-hidden', 'true');
  const arrow = '<svg viewBox="0 0 12 14"><path d="M1 1l9.5 6.2-4.3.8-2.2 4.4z"/></svg>';
  for (const a of actors) {
    a.el = document.createElement('div');
    a.el.className = 'ac' + (a.key === 'bw' ? ' ac-bw' : '');
    a.el.style.setProperty('--c', a.color); a.el.style.setProperty('--ci', a.ink);
    a.el.innerHTML = `${arrow}<span class="ac-label">${a.name}</span>`;
    a.pos = null;
    a.seed = Math.random() * 6.28;
    layer.appendChild(a.el);
  }
  const sel = document.createElement('div');
  sel.className = 'sel';
  sel.innerHTML = '<i></i><i></i><i></i><i></i><span class="sel-tag"></span>';
  layer.appendChild(sel);
  const selTag = sel.querySelector('.sel-tag');
  document.body.appendChild(layer);

  const proj = (id, y) => api.projectPiece(id, y);
  const near = (id, off, scale) => {
    const q = proj(id, H[typeOf(id)] * 0.55);
    return q && { x: q.x + off[0] * scale, y: q.y + off[1] * scale, ok: q.visible && !q.behind };
  };

  let last = performance.now();
  function tick(now) {
    requestAnimationFrame(tick);
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    const r = sec.getBoundingClientRect(), vh = window.innerHeight;
    const show = r.top < vh * 0.7 && r.bottom > vh * 0.35 && !root.classList.contains('drop-open');
    layer.classList.toggle('on', show);
    if (!show) { for (const a of actors) a.pos = null; return; }
    const P = api.ply;
    const sc = small() ? 0.62 : 1;
    let carry = null;

    for (const a of actors) {
      // the move this actor is busy with, if any
      const k = a.plies.find((k) => P >= k - 0.55 && P <= k + 1.3);
      let tgt = null, grab = false, fade = 1;
      if (k != null) {
        const mv = plies[k].movers[0];
        const h = H[typeOf(mv.id)];
        const g = proj(mv.id, h * 0.62);
        const from = near(mv.id, OFF[a.key], sc);
        if (P < k + 0.06) tgt = lerp(from, g, smooth((P - (k - 0.55)) / 0.61));
        else if (P <= k + 0.94) {
          tgt = g; grab = true;
          carry = { a, id: mv.id, mv, t: (P - k - 0.06) / 0.88 };
        } else tgt = lerp(g, near(mv.id, OFF[a.key], sc), smooth((P - k - 0.94) / 0.36));
      } else {
        // rest beside the next piece this actor will move, else the last one it moved
        const nextK = a.plies.find((k) => k > P);
        const prevK = [...a.plies].reverse().find((k) => k < P);
        const id = nextK != null && (prevK == null || nextK - P < 3) ? plies[nextK].movers[0].id : plies[prevK ?? nextK].movers[0].id;
        tgt = near(id, OFF[a.key], sc);
        if (tgt && !tgt.ok) fade = 0;
      }
      // the mate: every agent crowds round the king; Busywork leaves the board
      if (P > LAST + 0.55) {
        const m = smooth((P - LAST - 0.55) / 0.4);
        const kq = proj('bK-e8', 1.15);
        if (kq) {
          if (a.key === 'bw') { tgt = lerp(tgt, { x: kq.x + 320 * sc, y: kq.y + 200 * sc }, m); fade = 1 - m; }
          else {
            const i = actors.indexOf(a), ang = -2.5 + i * 0.86;
            const ring = { x: kq.x + Math.cos(ang) * 120 * sc - 30 * sc, y: kq.y + Math.sin(ang) * 78 * sc - 6 };
            tgt = lerp(tgt, ring, m);
          }
        }
      }
      if (!tgt) { a.el.style.opacity = 0; continue; }
      // a little life while idle
      if (!grab && !reduced) {
        const t = now / 1000 + a.seed;
        tgt = { x: tgt.x + Math.sin(t * 0.9) * 6 + Math.sin(t * 2.3) * 2, y: tgt.y + Math.cos(t * 0.7) * 5 };
      }
      // keep every cursor and its label inside the window
      tgt = { x: Math.min(window.innerWidth - 150 * sc, Math.max(10, tgt.x)), y: Math.min(vh - 36, Math.max(78, tgt.y)) };
      if (!a.pos || reduced) a.pos = { ...tgt };
      else {
        const kf = grab ? 1 : 1 - Math.exp(-dt * 10);
        a.pos.x += (tgt.x - a.pos.x) * kf; a.pos.y += (tgt.y - a.pos.y) * kf;
      }
      a.el.style.transform = `translate3d(${a.pos.x.toFixed(1)}px, ${a.pos.y.toFixed(1)}px, 0)`;
      a.el.style.opacity = fade;
      a.el.classList.toggle('grab', grab);
    }

    // design-file selection box round the piece being carried
    if (carry) {
      const { id, mv, a, t } = carry;
      const h = H[typeOf(id)];
      const b = proj(id, -0.02), top = proj(id, h + 0.06);
      const hh = Math.max(12, b.y - top.y);
      const w = hh * (typeOf(id) === 'n' ? 0.78 : typeOf(id) === 'p' ? 0.8 : 0.6);
      sel.style.cssText = `--c:${a.color};--ci:${a.ink};opacity:${Math.pow(Math.sin(Math.PI * Math.min(1, Math.max(0, t))), 0.35)};transform:translate3d(${((b.x + top.x) / 2 - w / 2).toFixed(1)}px, ${top.y.toFixed(1)}px, 0);width:${w.toFixed(1)}px;height:${hh.toFixed(1)}px`;
      selTag.textContent = `${NAMES[typeOf(id)]} ${mv.from} → ${mv.to}`;
    } else sel.style.opacity = 0;
  }
  requestAnimationFrame(tick);
}

// Hero: "We help you design / develop / deliver / grow". All words share one
// grid cell (width of the longest), so the headline never reflows or jumps.
const rot = document.querySelector('[data-rotator]');
if (rot && !reduced) {
  const words = rot.querySelectorAll('.w');
  let i = 0;
  setInterval(() => {
    words[i].classList.remove('on');
    i = (i + 1) % words.length;
    words[i].classList.add('on');
  }, 2600);
}

// Cal.com inline booking (blitz-creative/30min). If the embed can't load
// (offline, blocked by a viewer's security policy), the designed card with a
// direct booking link stays in place.
const slot = document.querySelector('[data-cal-inline]');
if (slot) {
  const target = slot.querySelector('.cal-inline');
  const ready = () => slot.classList.add('cal-ready');
  new MutationObserver(() => {
    const f = target.querySelector('iframe');
    if (f) f.addEventListener('load', ready, { once: true });
  }).observe(target, { childList: true, subtree: true });
  try {
    (function (C, A, L) {
      const p = (a, ar) => a.q.push(ar);
      const d = C.document;
      C.Cal = C.Cal || function () {
        const cal = C.Cal; const ar = arguments;
        if (!cal.loaded) { cal.ns = {}; cal.q = cal.q || []; d.head.appendChild(d.createElement('script')).src = A; cal.loaded = true; }
        if (ar[0] === L) {
          const api = function () { p(api, arguments); };
          const ns = ar[1]; api.q = api.q || [];
          if (typeof ns === 'string') { cal.ns[ns] = cal.ns[ns] || api; p(cal.ns[ns], ar); p(cal, ['initNamespace', ns]); } else p(cal, ar);
          return;
        }
        p(cal, ar);
      };
    })(window, 'https://app.cal.com/embed/embed.js', 'init');
    // Official Blitz Creative embed settings (as supplied).
    const Cal = window.Cal;
    Cal('init', '30min', { origin: 'https://app.cal.com' });
    Cal.config = Cal.config || {};
    Cal.config.forwardQueryParams = true;
    Cal.ns['30min']('inline', {
      elementOrSelector: '#my-cal-inline-30min',
      config: { layout: 'month_view', useSlotsViewOnSmallScreen: 'true', theme: 'light' },
      calLink: 'blitz-creative/30min',
    });
    // Styled to sit inside the page: warm off-white, ink selection, orange accents.
    Cal.ns['30min']('ui', {
      hideEventTypeDetails: false,
      layout: 'month_view',
      theme: 'light',
      styles: { branding: { brandColor: '#161616' } },
      cssVarsPerTheme: {
        light: {
          'cal-brand': '#161616',
          'cal-brand-emphasis': '#E65D24',
          'cal-brand-text': '#ffffff',
          'cal-bg': '#faf9f6',
          'cal-bg-emphasis': '#efece6',
          'cal-bg-subtle': '#f4f2ee',
          'cal-bg-muted': '#f4f2ee',
          'cal-border': 'rgba(22,22,22,0.12)',
          'cal-border-subtle': 'rgba(22,22,22,0.08)',
          'cal-text': '#161616',
          'cal-text-emphasis': '#161616',
          'cal-text-subtle': '#66625c',
          'cal-text-muted': '#8a857d',
        },
      },
    });
  } catch (e) { /* fallback card remains */ }
}

// Header + top-down "page drop" menu. Opening drops the menu panel from the top
// and slides the page (and the chess canvas behind it) down as one card.
const navEl = document.querySelector('[data-nav]');
const drop = document.querySelector('[data-drop]');
const pageEl = document.querySelector('[data-page]');
if (navEl) {
  const root = document.documentElement;
  const onScroll = () => navEl.classList.toggle('scrolled', window.scrollY > 24);
  onScroll(); window.addEventListener('scroll', onScroll, { passive: true });

  const btns = [...document.querySelectorAll('[data-drop-btn]')];
  const scrim = document.querySelector('[data-drop-scrim]');
  let isOpen = false, lastFocus = null, endT = 0;
  const DUR = reduced ? 20 : 820;

  function setDrop(open, { focus = true } = {}) {
    if (!drop || open === isOpen) return;
    isOpen = open;
    clearTimeout(endT);
    if (open) {
      lastFocus = document.activeElement;
      // Anchor the page's transform at the current scroll position so the visible
      // viewport becomes the card; clip what is above it with rounded corners.
      const y = window.scrollY;
      if (pageEl) {
        pageEl.style.transition = 'none';
        pageEl.style.transformOrigin = `50% ${y}px`;
        pageEl.style.clipPath = `inset(${y}px 0 0 0 round 0px)`;
        void pageEl.offsetWidth;
        pageEl.style.transition = '';
        pageEl.style.clipPath = `inset(${y}px 0 0 0 round 24px)`;
      }
      drop.inert = false;
      drop.scrollTop = 0;
      const row = drop.querySelector('.drop-cards'); if (row) row.scrollLeft = 0;
      root.classList.add('drop-open');
      if (focus) setTimeout(() => { const c = drop.querySelector('.dcard'); c && c.focus({ preventScroll: true }); }, reduced ? 0 : 380);
    } else {
      root.classList.remove('drop-open');
      if (pageEl) pageEl.style.clipPath = `inset(${window.scrollY}px 0 0 0 round 0px)`;
      drop.inert = true;
      endT = setTimeout(() => { if (pageEl && !isOpen) { pageEl.style.clipPath = ''; pageEl.style.transformOrigin = ''; } }, DUR);
      if (focus && lastFocus && document.contains(lastFocus)) lastFocus.focus({ preventScroll: true });
    }
    btns.forEach((b) => b.setAttribute('aria-expanded', String(open)));
  }

  btns.forEach((b) => b.addEventListener('click', () => setDrop(!isOpen)));
  if (scrim) {
    scrim.addEventListener('click', () => setDrop(false));
    scrim.addEventListener('touchmove', (e) => e.preventDefault(), { passive: false });
    navEl.addEventListener('touchmove', (e) => { if (isOpen) e.preventDefault(); }, { passive: false });
  }
  document.addEventListener('keydown', (e) => {
    if (!isOpen) return;
    if (e.key === 'Escape') { e.preventDefault(); setDrop(false); return; }
    if (e.key === 'Tab') {
      // keep focus inside the header + menu while open
      const f = [...navEl.querySelectorAll('a,button'), ...drop.querySelectorAll('a,button')].filter((el) => el.offsetParent !== null);
      const i = f.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
    }
  });
  // Links: same-page anchors close the menu first, then scroll once the page is back.
  document.querySelectorAll('[data-drop] a, [data-drop-close]').forEach((a) => a.addEventListener('click', (e) => {
    if (!isOpen) return;
    const url = new URL(a.href, location.href);
    const samePage = url.pathname.replace(/index\.html$/, '') === location.pathname.replace(/index\.html$/, '') && url.hash;
    if (samePage) {
      e.preventDefault();
      setDrop(false, { focus: false });
      setTimeout(() => {
        const t = document.querySelector(url.hash);
        if (t) t.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
        history.pushState(null, '', url.hash);
      }, reduced ? 0 : DUR - 120);
    }
  }));
  // Back/forward cache: never restore a page with the menu open.
  window.addEventListener('pageshow', (e) => { if (e.persisted && isOpen) setDrop(false, { focus: false }); });
  window.addEventListener('resize', () => { if (isOpen && pageEl) pageEl.style.transformOrigin = `50% ${window.scrollY}px`; });
}

// ---------------------------------------------------------------------------
// WebMCP: expose read-only site tools to in-browser agents
// (navigator.modelContext.registerTool). Same tools as the MCP server at /mcp/.
// ---------------------------------------------------------------------------
(function registerWebMCP() {
  const mc = navigator.modelContext;
  if (!mc || (typeof mc.registerTool !== 'function' && typeof mc.provideContext !== 'function')) return;
  let dataP = null;
  const data = () => (dataP ||= fetch('/agent/site.json').then((r) => r.json()));
  const result = (obj) => ({ content: [{ type: 'text', text: JSON.stringify(obj, null, 2) }], structuredContent: obj });
  const fail = (msg) => ({ content: [{ type: 'text', text: msg }], isError: true });
  const tools = [
    { name: 'list_services', description: 'List every service Blitz Creative offers, with summary, starting price, timeline and page URL.',
      inputSchema: { type: 'object', properties: {} },
      annotations: { readOnlyHint: true },
      async execute() { const d = await data(); return result({ services: d.services.map(({ slug, name, summary, price, timeline, url }) => ({ slug, name, summary, price, timeline, url })) }); } },
    { name: 'get_service', description: "Full details for one service (what's included, process, pricing, FAQs). Use a slug from list_services.",
      inputSchema: { type: 'object', properties: { slug: { type: 'string', description: 'Service slug, e.g. ai-solutions' } }, required: ['slug'] },
      annotations: { readOnlyHint: true },
      async execute({ slug } = {}) { const d = await data(); const s = d.services.find((x) => x.slug === slug); return s ? result(s) : fail('Unknown slug. Valid: ' + d.services.map((x) => x.slug).join(', ')); } },
    { name: 'list_case_studies', description: "List Blitz Creative's case studies. Optional service keyword filter (e.g. 'logo', 'web').",
      inputSchema: { type: 'object', properties: { service: { type: 'string', description: 'Optional service keyword' } } },
      annotations: { readOnlyHint: true },
      async execute({ service = '' } = {}) { const d = await data(); const q = service.toLowerCase(); return result({ caseStudies: d.caseStudies.filter((c) => !q || c.services.join(' ').toLowerCase().includes(q)).map(({ slug, title, client, year, services, summary, url }) => ({ slug, title, client, year, services, summary, url })) }); } },
    { name: 'get_case_study', description: 'Brief, approach, services and live link for one case study. Use a slug from list_case_studies.',
      inputSchema: { type: 'object', properties: { slug: { type: 'string', description: 'Case study slug' } }, required: ['slug'] },
      annotations: { readOnlyHint: true },
      async execute({ slug } = {}) { const d = await data(); const c = d.caseStudies.find((x) => x.slug === slug); return c ? result(c) : fail('Unknown slug. Valid: ' + d.caseStudies.map((x) => x.slug).join(', ')); } },
    { name: 'get_contact', description: 'Email, free 30-minute call booking link (MS Teams), response time and locations for Blitz Creative.',
      inputSchema: { type: 'object', properties: {} },
      annotations: { readOnlyHint: true },
      async execute() { const d = await data(); return result({ email: d.email, bookCall: d.booking, responseTime: d.responseTime, locations: d.locations, website: d.url }); } },
    { name: 'open_booking_calendar', description: "Scroll this page to the booking calendar so the visitor can pick a time for a free 30-minute call. Doesn't book anything by itself.",
      inputSchema: { type: 'object', properties: {} },
      async execute() {
        const el = document.getElementById('book');
        if (el) { el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' }); return result({ shown: true, bookCall: 'https://cal.com/blitz-creative/30min' }); }
        return result({ shown: false, bookCall: 'https://cal.com/blitz-creative/30min' });
      } },
  ];
  try {
    if (typeof mc.registerTool === 'function') tools.forEach((t) => mc.registerTool(t));
    else mc.provideContext({ tools });
  } catch (e) { /* agent API unavailable or changed: the site works without it */ }
})();
