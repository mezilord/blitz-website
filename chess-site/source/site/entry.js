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

const home = page.variant === 'home';
loadBlitzChess({
  mode: home ? 'game' : 'still',
  camera: home ? HOME_CAMERA : page.focus ? focusCamera(page.focus) : page.variant === 'legal' ? LEGAL_CAMERA : INNER_CAMERA,
  stillPly: page.focus ? 0 : null,
  focusPiece: page.focus ? page.focus.id : null,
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
});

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

// Header: solid on scroll, Services dropdown (hover + click + keyboard), mobile menu.
const navEl = document.querySelector('[data-nav]');
if (navEl) {
  const onScroll = () => navEl.classList.toggle('scrolled', window.scrollY > 24);
  onScroll(); window.addEventListener('scroll', onScroll, { passive: true });

  const dd = navEl.querySelector('[data-dd]');
  const ddBtn = dd && dd.querySelector('.dd-btn');
  let closeT = 0;
  const setDD = (open) => { if (!dd) return; dd.toggleAttribute('data-open', open); ddBtn.setAttribute('aria-expanded', String(open)); };
  if (dd) {
    const hover = window.matchMedia('(hover: hover)').matches;
    if (hover) {
      dd.addEventListener('mouseenter', () => { clearTimeout(closeT); setDD(true); });
      dd.addEventListener('mouseleave', () => { closeT = setTimeout(() => setDD(false), 160); });
    }
    ddBtn.addEventListener('click', () => setDD(!dd.hasAttribute('data-open')));
    dd.addEventListener('focusout', (e) => { if (!dd.contains(e.relatedTarget)) setDD(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { setDD(false); setMenu(false); } });
    document.addEventListener('click', (e) => { if (!dd.contains(e.target)) setDD(false); });
  }

  const menuBtn = navEl.querySelector('[data-menu-btn]');
  const menu = document.getElementById('mobile-menu');
  function setMenu(open) {
    if (!menu) return;
    menu.hidden = !open;
    menuBtn.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('menu-open', open);
    navEl.classList.toggle('scrolled', open || window.scrollY > 24);
  }
  if (menuBtn) {
    menuBtn.addEventListener('click', () => setMenu(menu.hidden));
    menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
    window.addEventListener('resize', () => { if (window.innerWidth > 860) setMenu(false); });
  }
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
