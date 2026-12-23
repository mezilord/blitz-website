// Builds blitz-creative.com into chess-site/dist (run by `npm run build`).
// Every page, its Markdown copy, llms.txt, robots.txt, sitemap.xml, .htaccess and
// the MCP server come from here. Content lives in lib/work.ts, lib/services.ts,
// site/legal.json and the copy in this file; project images in public/work/<slug>/.
import * as esbuild from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import crypto from 'node:crypto';
import sharp from 'sharp';
import { pieceIcon } from './site/icons.mjs';
import { buildGame } from './engine/game.js';

const ROOT = path.dirname(fileURLToPath(import.meta.url));   // chess-site/source
const DIST = path.resolve(ROOT, '../dist');
const SITE_REPO = path.resolve(ROOT, '../..');                // content: lib/*.ts, public/work
const CAL = 'https://cal.com/blitz-creative/30min';

fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(path.join(DIST, 'assets'), { recursive: true });

// ---- shared assets
const bundle = await esbuild.build({
  // `splitting` keeps the page script small; three.js, GSAP and chess.js land in a
  // separate, content-hashed chunk that loads after first paint.
  entryPoints: { chess: path.join(ROOT, 'site/entry.js') }, bundle: true, minify: true, format: 'esm', splitting: true,
  outdir: path.join(DIST, 'assets'), chunkNames: 'chunks/[name]-[hash]', logLevel: 'warning', metafile: true,
});
const css = await esbuild.transform(fs.readFileSync(path.join(ROOT, 'site/site.css'), 'utf8'), { loader: 'css', minify: true });
fs.writeFileSync(path.join(DIST, 'assets/site.css'), css.code);
// self-hosted fonts (from npm; the file names below match the @font-face rules in site.css)
fs.mkdirSync(path.join(DIST, 'assets/fonts'));
for (const f of ['inter', 'inter-tight']) for (const set of ['latin', 'latin-ext']) {
  fs.copyFileSync(path.resolve(SITE_REPO, `node_modules/@fontsource-variable/${f}/files/${f}-${set}-wght-normal.woff2`), path.join(DIST, `assets/fonts/${f}-${set}.woff2`));
}
fs.copyFileSync(path.join(ROOT, 'site/logo.svg'), path.join(DIST, 'assets/logo.svg'));
fs.cpSync(path.join(ROOT, 'site/pieces'), path.join(DIST, 'assets/pieces'), { recursive: true });
fs.writeFileSync(path.join(DIST, 'assets/logo-light.svg'), fs.readFileSync(path.join(ROOT, 'site/logo.svg'), 'utf8').replace('.cls-1{fill:#010101;}', '.cls-1{fill:#f4f2ee;}'));
fs.copyFileSync(path.join(ROOT, 'site/fallback.webp'), path.join(DIST, 'assets/fallback.webp'));

// ---- real project content from the live site (lib/work.ts)
const workJs = await esbuild.transform(fs.readFileSync(path.join(SITE_REPO, 'lib/work.ts'), 'utf8'), { loader: 'ts', format: 'esm' });
const tmp = path.join(ROOT, '.work.mjs');
fs.writeFileSync(tmp, workJs.code);
const { projects } = await import(tmp + '?v=' + Date.now());
fs.rmSync(tmp);
const svcJs = await esbuild.transform(fs.readFileSync(path.join(SITE_REPO, 'lib/services.ts'), 'utf8'), { loader: 'ts', format: 'esm' });
fs.writeFileSync(tmp, svcJs.code);
const { servicePages } = await import(tmp + '?v=' + Date.now());
fs.rmSync(tmp);
// Project screenshots → WebP at three widths, so each screen downloads only what it
// needs. (The original JPEGs are published from public/ for JSON-LD and Markdown.)
const PHOTOS = {};
for (const p of projects) {
  fs.mkdirSync(path.join(DIST, 'work', p.slug), { recursive: true });
  for (const src of new Set([p.cover, ...p.media.map((m) => m.src)])) {
    const buf = fs.readFileSync(path.join(SITE_REPO, 'public', src));
    const { width, height } = await sharp(buf).metadata();
    const stem = src.replace(/\.\w+$/, '') + '-' + crypto.createHash('sha1').update(buf).digest('hex').slice(0, 8);
    const set = [];
    for (const w of [640, 1000, 1600].filter((w) => w < width).concat(width)) {
      if (set.some((x) => x.w === w)) continue;
      await sharp(buf).resize(w).webp({ quality: 80, effort: 5 }).toFile(path.join(DIST, `${stem}-${w}.webp`));
      set.push({ w, url: `${stem}-${w}.webp` });
    }
    PHOTOS[src] = { width, height, set };
  }
}

// cache-busting: asset URLs carry a content hash so browsers/CDNs never serve stale files
const hashOf = (f) => crypto.createHash('sha1').update(fs.readFileSync(path.join(DIST, 'assets', f))).digest('hex').slice(0, 10);
const chunks = Object.keys(bundle.metafile.outputs).map((f) => path.basename(f)).filter((f) => f !== 'chess.js');
const V = { css: hashOf('site.css'), js: hashOf('chess.js'), fallback: hashOf('fallback.webp') };
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const host = (u) => u.replace(/^https?:\/\//, '').replace(/\/$/, '');
const arrow = '<span class="arrow" aria-hidden="true">→</span>';

// ---- shared chrome
const head = (title, desc, base) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}" />
<link rel="preload" href="/assets/fonts/inter-tight-latin.woff2" as="font" type="font/woff2" crossorigin />
<link rel="preload" href="/assets/fonts/inter-latin.woff2" as="font" type="font/woff2" crossorigin />
<link rel="icon" href="/favicon.ico" sizes="48x48" />
<link rel="icon" href="/icon.svg" type="image/svg+xml" />
<link rel="apple-touch-icon" href="/apple-icon.png" />
<link rel="stylesheet" href="${base}assets/site.css?v=${V.css}" />
${chunks.map((c) => `<link rel="modulepreload" href="${base}assets/chunks/${c}" fetchpriority="low" />`).join('\n')}
<noscript><style>.ag-track{height:auto!important}.ag-stage{position:static;height:auto}.hud-top,.hud-eval,.hud-console,.ag-cue,.cal-inline{display:none}.hud-cap{position:static;width:min(1240px,100% - 2*max(5vw,20px));margin-inline:auto;display:grid;gap:16px}.cap:not(.cap-bw,[data-cap="intro"]){display:block}</style></noscript>
<!--AGENT-HEAD-->
</head>
<body>`;

const SVC_MENU = [
  ['ai-solutions', 'AI Solutions', 'Knight', 'AI Solutions', 't-ink'],
  ['web-mobile-development', 'Web & Mobile Development', 'Rook', 'Web & Mobile', 't-navy'],
  ['ux-ui-design', 'UX/UI Design', 'Bishop', 'UX/UI Design', 't-char'],
  ['digital-marketing', 'Digital Marketing', 'Queen', 'Digital Marketing', 't-paper'],
  ['brand-identity', 'Brand Identity Design', 'King', 'Brand Identity', 't-deep'],
  ['logo-design', 'Logo Design', 'Pawn', 'Logo Design', 't-stone'],
];
const svcBySlug = Object.fromEntries(servicePages.map((s) => [s.slug, s]));
// Top-down "page drop" navigation: the menu drops in from the top as a row of
// poster cards and the whole page (chess board included) slides down as a card.
// nav() opens <div class="page">; tail() closes it.
const nav = (home, base, current = '') => {
  const link = (href, label, key) => `<a href="${href}"${current === key ? ' aria-current="page"' : ''}>${label}</a>`;
  const cards = SVC_MENU.map(([slug, name, piece, short, tone], i) => {
    const sp = svcBySlug[slug];
    const desc = sp ? sp.included.slice(0, 3).map((x) => x.title).join(' · ') : '';
    return `<a class="dcard ${tone}" style="--i:${i}" href="${base}services/${slug}/index.html"${current === slug ? ' aria-current="page"' : ''}>
        <span class="dc-num">${String(i + 1).padStart(2, '0')}</span>
        <span class="dc-title">${esc(short)}</span>
        <span class="dc-desc">${esc(desc)}</span>
        <span class="dc-art" aria-hidden="true">${pieceIcon(piece)}</span>
        <span class="sr"> — ${esc(name)}, the ${piece.toLowerCase()}</span>
      </a>`;
  }).join('\n      ');
  const isSvc = SVC_MENU.some(([sl]) => sl === current);
  return `
<header class="nav" data-nav><div class="shell">
  <a class="logo" href="${home}" aria-label="Blitz Creative — home"><img class="logo-d" src="${base}assets/logo.svg" alt="Blitz Creative" width="60" height="40" /><img class="logo-l" src="${base}assets/logo-light.svg" alt="" width="60" height="40" /></a>
  <nav class="links" aria-label="Primary">
    <button class="nav-svc" type="button" data-drop-btn aria-expanded="false" aria-controls="drop"${isSvc ? ' data-current' : ''}>Services <span class="chev" aria-hidden="true"></span></button>
    ${link(`${base}work/index.html`, 'Work', 'work')}
    ${link(`${home}#workflow`, 'Process', 'process')}
    ${link(`${base}about/index.html`, 'About', 'about')}
  </nav>
  <div class="nav-cta">
    <a class="pill" href="#book" data-drop-close>Book a call</a>
    <button class="menu-btn" type="button" data-drop-btn aria-expanded="false" aria-controls="drop"><span class="mb-label" aria-hidden="true"><span>Menu</span><span>Close</span></span><span class="sr">Menu</span><span class="bars" aria-hidden="true"></span></button>
  </div>
</div>
</header>
<div class="drop" id="drop" data-drop role="dialog" aria-modal="true" aria-label="Site menu" inert>
  <div class="shell drop-in">
    <div class="drop-head"><span class="mono">Services</span><a href="${home}#services" data-drop-close>All services overview ${arrow}</a></div>
    <div class="drop-cards">
      ${cards}
    </div>
    <div class="drop-foot">
      <nav class="drop-links" aria-label="Menu">${link(`${base}work/index.html`, 'Work', 'work')}${link(`${home}#workflow`, 'Process', 'process')}${link(`${base}about/index.html`, 'About', 'about')}${link(`${base}contact/index.html`, 'Contact', 'contact')}</nav>
      <div class="drop-cta"><a class="mail" href="mailto:hello@blitz-creative.com">hello@blitz-creative.com</a><a class="btn" href="#book" data-drop-close>Book a free call ${arrow}</a></div>
    </div>
  </div>
</div>
<button class="drop-scrim" type="button" data-drop-scrim tabindex="-1" aria-hidden="true"></button>
<div class="page" data-page>`;
};

const booking = (attrs = '') => `
<section id="contact" class="contact"${attrs}><div class="shell"><div class="grid">
  <div class="col">
    <div class="kicker">Contact</div>
    <h2>Ready to bring your vision to life?</h2>
    <p class="lede">Let’s discuss your project and create something amazing together. Free consultation, no obligations.</p>
    <div class="ctas"><a class="btn" href="#book">Get your free quote ${arrow}</a><a class="btn ghost" href="${CAL}" target="_blank" rel="noopener">Schedule a call</a></div>
    <p class="small">Response within 24 hours</p>
    <a class="mail" href="mailto:hello@blitz-creative.com">hello@blitz-creative.com</a>
  </div>
  <div class="booking" id="book">
    <div class="booking-head"><span>Book a free call</span><span class="live">30 min · MS Teams</span></div>
    <div class="cal-slot" data-cal-inline>
      <div class="cal-inline" id="my-cal-inline-30min" style="width:100%;height:100%;overflow:scroll"></div>
      <div class="cal-fallback">
        <h3>Pick a time that suits you</h3>
        <ul><li>A free 30-minute discovery call on MS Teams</li><li>Talk through your goals, scope and timeline</li><li>Leave with clear next steps and a quote</li></ul>
        <div><a class="btn" href="${CAL}" target="_blank" rel="noopener">Open the booking calendar ${arrow}</a></div>
      </div>
    </div>
  </div>
</div></div></section>`;

const footer = (home, attrs = '') => {
  const base = home.replace('index.html', '');
  const sv = (slug, hash = '') => `${base}services/${slug}/index.html${hash}`;
  const cols = {
    Services: [['Web & Mobile Development', sv('web-mobile-development')], ['AI Solutions', sv('ai-solutions')], ['UX/UI Design', sv('ux-ui-design')], ['Brand Identity', sv('brand-identity')], ['Logo Design', sv('logo-design')]],
    Marketing: [['Social Media', sv('digital-marketing', '#social')], ['SEO', sv('digital-marketing', '#seo')], ['Video Editing', sv('digital-marketing', '#video')], ['Google Business Profile', sv('digital-marketing', '#google-business')]],
    Company: [['About Us', `${base}about/index.html`], ['Our Work', `${base}work/index.html`], ['Process', `${home}#workflow`], ['Contact', `${base}contact/index.html`]],
    Legal: [['Privacy Policy', `${base}privacy/index.html`], ['Terms of Service', `${base}terms/index.html`], ['Our Guarantee', `${base}guarantee/index.html`]],
  };
  return `
<footer${attrs}><div class="shell">
  <div class="fgrid">
    <div class="fbrand">
      <img src="${base}assets/logo.svg" alt="Blitz Creative" width="96" height="64" />
      <p>Your full-service design and development studio. We bring your vision to life with exceptional quality.</p>
      <a class="mail" href="mailto:hello@blitz-creative.com">hello@blitz-creative.com</a>
      <div class="social" style="margin-top:22px"><a href="https://linkedin.com/company/blitzcreativ" target="_blank" rel="noopener">LinkedIn</a><a href="https://www.instagram.com/blitzcreativ" target="_blank" rel="noopener">Instagram</a><a href="https://www.tiktok.com/@blitzcreativ" target="_blank" rel="noopener">TikTok</a></div>
    </div>
    ${Object.entries(cols).map(([t, ls]) => `<div class="fcol"><h3>${t}</h3><ul>${ls.map(([n, h]) => `<li><a href="${esc(h)}"${h.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>${esc(n)}</a></li>`).join('')}</ul></div>`).join('\n    ')}
  </div>
  <div class="base"><span>© ${new Date().getFullYear()} Blitz Creative. All rights reserved.</span><span class="avail">Available for new projects</span></div>
</div></footer>`;
};

const tail = (variant, base, focus = null, game = null) => `
</div>
<script>window.BLITZ_PAGE = { variant: "${variant}", fallback: "${base}assets/fallback.webp?v=${V.fallback}", focus: ${JSON.stringify(focus)}${game ? `, game: ${JSON.stringify(game)}` : ''} };</script>
<script type="module" src="${base}assets/chess.js?v=${V.js}"></script>
</body>
</html>
`;

// ---- home
const svcSlug = { 'AI Solutions': 'ai-solutions', 'Web & Mobile Development': 'web-mobile-development', 'UX/UI Design': 'ux-ui-design', 'Digital Marketing': 'digital-marketing', 'Brand Identity Design': 'brand-identity', 'Logo Design': 'logo-design' };
const services = [
  ['AI Solutions', 'Intelligent automation for your business. Customer support agents, chatbots, AI-powered workflows, and custom integrations that save time and boost efficiency.'],
  ['Web & Mobile Development', 'Custom websites, web applications, and native mobile apps for iOS and Android. From landing pages to complex platforms, we build fast, responsive, and scalable solutions.'],
  ['UX/UI Design', 'User-centered design that converts. From wireframes to polished interfaces, we create beautiful experiences backed by research and proven design principles.'],
  ['Digital Marketing', 'Grow your brand online with social media management, SEO optimization, video editing, content creation, and Google Business Profile management.'],
  ['Brand Identity Design', 'A brand people recognise. Strategy, logo, colour, typography, and clear guidelines that keep your business consistent everywhere it shows up.'],
  ['Logo Design', 'A distinctive mark built around your story, not a template. Delivered in every format you need for print, web, and social.'],
];
// The first eight plies of the home game, shared across the six services in whole
// moves, so no piece is ever left hanging in mid-air between two rows.
const SVC_PLIES = [0, 2, 3, 4, 6, 7, 8];
const steps = [
  ['Connect with us', 'Reach out through our contact form or schedule a call. We’ll discuss your vision and goals.'],
  ['Define requirements', 'We dive deep into your project needs, target audience, and business objectives to create a clear roadmap.'],
  ['We start building', 'Our team gets to work bringing your vision to life with regular updates and collaboration throughout.'],
  ['Delivery & launch', 'Final review, revisions, and launch. We ensure everything is perfect before going live.'],
];

const card = (p, base, narrow = false) => `<a class="card" href="${base}work/${p.slug}/index.html">
      <div class="frame"><div class="media"><img src="${base}work/${p.slug}/${path.basename(p.cover)}" alt="${esc(p.title)} — website" sizes="(max-width: 860px) 90vw, ${narrow ? '400px' : '720px'}" loading="lazy" decoding="async" /></div></div>
      <div class="meta"><h3>${esc(p.title)}</h3><span>${esc(p.services.join(' · '))}</span></div>
      <p class="blurb">${esc(p.summary)}</p>
      <span class="more">View case study ${arrow}</span>
    </a>`;

const homeHtml = `${head('Blitz Creative — Design + Development Studio', 'Full-service design and development studio. Website development, AI solutions, mobile apps, UX/UI design, and digital marketing.', '/')}
${nav('/index.html', '/', 'home')}
<main>
<section id="hero"><div class="shell"><div class="col">
  <div class="kicker">Design + Development Studio</div>
  <h1 data-chess-clear aria-label="We help you design, develop, deliver and grow"><span class="h1-line" aria-hidden="true">We help you</span><span class="rotator" data-rotator aria-hidden="true"><span class="w on">design</span><span class="w">develop</span><span class="w">deliver</span><span class="w">grow</span></span></h1>
  <p class="lede">From stunning websites to AI-powered solutions, we bring your vision to life. Full-service design and development that delivers results.</p>
  <div class="ctas"><a class="btn" href="#contact">Start your project ${arrow}</a><a class="btn ghost" href="#portfolio">View our work</a></div>
</div></div></section>

<section id="services" class="sec"><div class="shell">
  <div class="head"><div class="kicker">Services</div><h2>Full-service creative. <span class="soft">From concept to launch.</span></h2></div>
  <div class="list">
    ${services.map(([t, d], i) => `<div class="row" data-chess-plies="${SVC_PLIES[i]}-${SVC_PLIES[i + 1]}"><span class="n">0${i + 1}</span><h3>${esc(t)}</h3><p>${esc(d)}</p><a class="learn" href="services/${svcSlug[t]}/index.html">Learn more ${arrow}</a></div>`).join('\n    ')}
  </div>
</div></section>

<section id="workflow" class="sec"><div class="shell">
  <div class="head right"><div class="kicker">Our workflow</div><h2>Four simple steps. <span class="soft">Exceptional results.</span></h2></div>
  <div class="list right">
    ${steps.map(([t, d], i) => `<div class="row" data-chess-plies="${8 + i * 2}-${10 + i * 2}"><span class="n">${['I', 'II', 'III', 'IV'][i]}</span><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join('\n    ')}
  </div>
</div></section>

<section id="portfolio" class="sec"><div class="shell">
  <div class="head" data-chess-plies="16-21" data-chess-window="0.82,0.2"><div class="kicker">Our work</div><h2>Results that speak volumes, across every touchpoint.</h2><p>From the first sketch of a logo to a full brand identity and the website that brings it to life, we design every piece to work together.</p></div>
  <div class="work">
    ${projects.map((p) => card(p, '/')).join('\n    ')}
  </div>
</div></section>
${booking(' data-chess-plies="21-34" data-chess-window="0.68,-0.55"')}
</main>
${footer('/index.html', ' data-chess-plies="34-41" data-chess-window="1.0,0.35"')}
${tail('home', '/')}`;
fs.writeFileSync(path.join(DIST, 'index.html'), homeHtml);

// ---- case studies
projects.forEach((p, i) => {
  const base = '/';
  const home = base + 'index.html';
  const next = projects[(i + 1) % projects.length];
  const [brief, approach] = p.intro;
  const html = `${head(`${p.title} — Blitz Creative`, p.summary, base)}
${nav(home, base, 'work')}
<main>
<header class="cs-hero" data-chess-hero><div class="shell"><div class="col">
  <a class="back" href="${base}work/index.html">← All projects</a>
  <div class="kicker">Case study · ${esc(p.year)}</div>
  <h1>${esc(p.title)}</h1>
  <p class="lede">${esc(p.summary)}</p>
  <ul class="chips" aria-label="Services">${p.services.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
  <div class="ctas">
    ${p.liveUrl ? `<a class="btn" href="${esc(p.liveUrl)}" target="_blank" rel="noopener"><span class="dot" aria-hidden="true"></span>View live site</a>` : ''}
    <a class="btn ghost" href="#book">Book a free call ${arrow}</a>
  </div>
</div></div></header>

<section><div class="shell">
  <dl class="facts">
    <div><dt>Client</dt><dd>${esc(p.client)}</dd></div>
    <div><dt>Services</dt><dd>${esc(p.services.join(', '))}</dd></div>
    <div><dt>Year</dt><dd>${esc(p.year)}</dd></div>
    <div><dt>Live site</dt><dd>${p.liveUrl ? `<a href="${esc(p.liveUrl)}" target="_blank" rel="noopener">${esc(host(p.liveUrl))} ↗</a>` : '—'}</dd></div>
  </dl>
  <div class="story">
    ${brief ? `<div><div class="kicker">The brief</div><p>${esc(brief)}</p></div>` : ''}
    ${approach ? `<div><div class="kicker">What we did</div><p class="soft">${esc(approach)}</p></div>` : ''}
  </div>
  <div class="gallery">
    ${p.media.filter((m) => m.type === 'image').map((m, k) => `<figure class="frame"><img src="${base}work/${p.slug}/${path.basename(m.src)}" alt="${esc(m.alt)}" sizes="(max-width: 1380px) 90vw, 1240px" ${k ? 'loading="lazy" ' : ''}decoding="async" /><figcaption>${esc(m.alt)}</figcaption></figure>`).join('\n    ')}
  </div>
  <a class="next" href="${base}work/${next.slug}/index.html">
    <div><div class="kicker">Next project</div><h2>${esc(next.title)}</h2><p>${esc(next.summary)}</p><span class="more" style="margin:0">View case study ${arrow}</span></div>
    <div class="frame"><div class="media"><img src="${base}work/${next.slug}/${path.basename(next.cover)}" alt="${esc(next.title)} — website" sizes="(max-width: 860px) 90vw, 520px" loading="lazy" decoding="async" /></div></div>
  </a>
  <a class="all" href="${base}work/index.html">View all projects ${arrow}</a>
</div></section>
${booking()}
</main>
${footer(home)}
${tail('inner', base)}`;
  fs.writeFileSync(path.join(DIST, 'work', p.slug, 'index.html'), html);
});

// ---- service pages: each opens on its own piece in the winning position
// Opening position (ply 0): the back rank faces the camera with nothing in
// front of it, so every piece can be shown cleanly. `dir` = camera direction.
const PIECES = {
  Rook: { id: 'wR-h1', square: 'h1', height: 1.0, dir: [0.12, 0.3, 0.95] },
  Knight: { id: 'wN-g1', square: 'g1', height: 1.33, dir: [0.62, 0.34, -0.71] },   // profile, from inside the board
  Bishop: { id: 'wB-f1', square: 'f1', height: 1.25, dir: [0.1, 0.24, 0.96] },
  Queen: { id: 'wQ-d1', square: 'd1', height: 1.45, dir: [0.38, 0.1, 0.92] },
  King: { id: 'wK-e1', square: 'e1', height: 1.6, dir: [0.1, 0.2, 0.97] },
  Pawn: { id: 'wP-a2', square: 'a2', height: 0.95, dir: [-0.92, 0.32, 0.25] },
};
// ---- AI Solutions: "The agents' game". A pinned, scroll-scrubbed scene: six
// agent cursors play Légal's mate on the 3D board (validated by chess.js).
// Before each White move, sub-agents test Stockfish's top three options
// (tools/ai-eval.py → site/ai-eval.json); each move reveals one AI offer.
// Black is played by "Busywork". Plies are 0-based (ply k = move ⌊k/2⌋+1).
const AI_MOVES = ['e4', 'e5', 'Nf3', 'd6', 'Bc4', 'Bg4', 'Nc3', 'g6', 'Nxe5', 'Bxd1', 'Bxf7+', 'Ke7', 'Nd5#'];
const AI_AGENTS = [
  { key: 'chat', name: 'Chat agent', color: '#E65D24', ink: '#fff' },
  { key: 'support', name: 'Support agent', color: '#0b3a50', ink: '#fff' },
  { key: 'docs', name: 'Docs agent', color: '#F58A52', ink: '#161616' },
  { key: 'integrate', name: 'Integration agent', color: '#A83C13', ink: '#fff' },
  { key: 'auto', name: 'Automation agent', color: '#161616', ink: '#fff' },
  { key: 'train', name: 'Training agent', color: '#2f5d73', ink: '#fff' },
];
// White ply → [agent, included-item index]; mate (ply 12) by the Integration agent's knight
const AI_WHITE = { 0: ['chat', 0], 2: ['support', 1], 4: ['docs', 3], 6: ['integrate', 4], 8: ['auto', 2], 10: ['train', 5], 12: ['integrate', -1] };
const AI_REPLY = {
  1: 'The same five questions land in the inbox. Again.',
  3: 'Enquiries wait overnight for someone to reply.',
  5: 'Pins the knight: “we’ve always done it by hand.”',
  7: 'Copy, paste, switch tabs, repeat. (A mistake.)',
  9: 'Busywork grabs the queen. That was the trap.',
  11: 'Nowhere left to hide.',
};
// what each agent is doing while it thinks (the activity log)
const AI_LOGS = {
  0: ['reading your FAQ and help centre', 'answering a pricing question on the website'],
  2: ['triaging a ticket that came in overnight', 'drafting a reply for your team to approve'],
  4: ['pulling totals out of a stack of invoices', 'summarising a contract into one page'],
  6: ['syncing new leads into your CRM', 'connecting the booking calendar'],
  8: ['sending follow-ups on schedule', "building this week's report"],
  10: ['walking your team through the dashboard', 'writing the handover guide'],
  12: ['every agent on the same square'],
};
const AI_NOTE = { 4: 'd4 scores higher; Bc4 sets the trap', 6: 'h3 scores higher; Nc3 keeps the trap set' };
const AI_ANNOT = { 7: '?', 8: '!', 9: '??' };
const AI_EVAL = JSON.parse(fs.readFileSync(path.join(ROOT, 'site/ai-eval.json'), 'utf8'));
const AI_GAME = buildGame(AI_MOVES);
const AI_PLIES = AI_GAME.plies.map((p, k) => ({ san: AI_MOVES[k], id: p.movers[0].id, from: p.movers[0].from, to: p.movers[0].to }));
// scroll script, in viewport heights
const AI_SEGS = (() => {
  const L = { intro: 0.6, think: 0.62, move: 0.5, black: 0.46, hold: 0.1, finale: 1.15 };
  const out = []; let o = 0;
  const push = (type, len, k, cap) => { out.push({ type, o: +o.toFixed(3), len, k, cap }); o += len; };
  push('intro', L.intro, -1, 'intro');
  for (let k = 0; k < 12; k += 2) {
    push('think', L.think, k, `w${k}`); push('move', L.move, k, `w${k}`);
    push('black', L.black, k + 1, `b${k + 1}`); push('hold', L.hold, k + 1, `b${k + 1}`);
  }
  push('think', L.think, 12, 'mate'); push('move', L.move + 0.05, 12, 'mate'); push('finale', L.finale, 13, 'mate');
  return { list: out, total: +o.toFixed(3) };
})();
const sanLabel = (k) => `${Math.floor(k / 2) + 1}${k % 2 ? '…' : '.'} ${AI_MOVES[k]}`;
const cursorSvg = '<svg viewBox="0 0 12 14" aria-hidden="true"><path d="M1 1l9.5 6.2-4.3.8-2.2 4.4z"/></svg>';
const agentTag = (a, attrs = '') => `<span class="ag-tag" style="--c:${a.color};--ci:${a.ink}"${attrs}>${cursorSvg}${esc(a.name)}</span>`;
const bwTag = (attrs = '') => `<span class="ag-tag bw"${attrs}>${cursorSvg}Busywork</span>`;

const aiGameSection = (sp) => {
  const A = Object.fromEntries(AI_AGENTS.map((a) => [a.key, a]));
  const caps = [
    `<div class="cap" data-cap="intro"><div class="mv-meta"><span class="live-dot"></span><span class="san">6 agents online · White to move</span></div><h3>The agents are reading the board.</h3><p>Keep scrolling to play. Every move they make is something we'd build for you.</p></div>`,
    ...Object.entries(AI_WHITE).filter(([k]) => +k < 12).map(([k, [ag, inc]]) => {
      const it = sp.included[inc];
      return `<div class="cap" data-cap="w${k}"><div class="mv-meta">${agentTag(A[ag])}<span class="san">${sanLabel(+k)}</span></div><h3>${esc(it.title)}</h3><p>${esc(it.body)}</p></div>`;
    }),
    ...Object.entries(AI_REPLY).map(([k, line]) => `<div class="cap cap-bw" data-cap="b${k}"><div class="mv-meta">${bwTag()}<span class="san">${sanLabel(+k)}${AI_ANNOT[k] || ''}</span></div><p>${esc(line)}</p></div>`),
    `<div class="cap cap-mate" data-cap="mate"><div class="mv-meta">${agentTag(A.integrate)}<span class="san">7. Nd5#</span></div><h3>Checkmate in seven.</h3><p>Six agents, one result: faster replies, cleaner data and hours back every week. The line is Légal's mate, a trap that has been winning games since the 1700s. The pieces haven't changed. The tools have.</p><div class="ctas"><a class="btn" href="#book">Put our agents to work ${arrow}</a></div></div>`,
  ];
  const rows = [];
  for (let k = 0; k < AI_MOVES.length; k += 2) {
    const cell = (j) => (j < AI_MOVES.length ? `<span data-k="${j}">${AI_MOVES[j]}${AI_ANNOT[j] || ''}</span>` : '<span></span>');
    rows.push(`<li><b>${k / 2 + 1}.</b>${cell(k)}${cell(k + 1)}</li>`);
  }
  const beats = AI_SEGS.list.filter((g) => g.type === 'move' || g.type === 'black')
    .map((g) => `<i class="ag-beat" style="top:${(g.o * 100).toFixed(1)}vh;height:${(g.len * 100).toFixed(1)}vh" data-chess-plies="${g.k}-${g.k + 1}" data-chess-window="0,-${g.len}"></i>`).join('');
  return `
<section class="agents" id="agents" data-chess-agents>
  <div class="shell ag-intro"><div class="head ag-head"><div class="kicker">What's included · The agents' game</div>
    <h2>Six AI agents. <span class="soft">One game of chess.</span></h2>
    <p>Scroll to play. Our agents think a few moves ahead, test their options and make a move. Every move is something we'd build for you. Their opponent is Busywork.</p>
    <div class="ag-cue" aria-hidden="true"><span></span>Scroll to start the game</div>
    <ul class="sr">${sp.included.map((it) => `<li>${esc(it.title)}: ${esc(it.body)}</li>`).join('')}</ul>
  </div></div>
  <div class="ag-track" id="ag-track" style="height:${((AI_SEGS.total + 1) * 100).toFixed(1)}vh">
    ${beats}
    <div class="ag-stage">
      <div class="hud-top shell">
        <div class="hud-l"><span class="hud-k">The agents' game</span><b class="hud-move">Move 1 <span>/ 7</span></b><span class="hud-turn">White to move</span></div>
        <ul class="hud-roster" aria-label="Players">${AI_AGENTS.map((a) => `<li>${agentTag(a, ` data-agent="${a.key}"`)}</li>`).join('')}<li class="vs">vs</li><li>${bwTag(' data-agent="bw"')}</li></ul>
      </div>
      <aside class="hud-eval" aria-label="Evaluation and moves">
        <div class="ev"><div class="ev-bar"><i></i></div><span class="ev-val">+0.3</span></div>
        <ol class="ev-moves">${rows.join('')}</ol>
        <span class="ev-src">Evaluation: Stockfish 19</span>
      </aside>
      <div class="hud-cap">${caps.join('\n        ')}</div>
      <div class="hud-console" aria-hidden="true"><div class="con-h"><i></i><i></i><i></i><span>agents.log</span></div><div class="con-body"></div></div>
    </div>
  </div>
</section>`;
};
const aiPayload = () => ({
  moves: AI_MOVES, agents: AI_AGENTS, white: AI_WHITE, plies: AI_PLIES, evals: AI_EVAL.evals, cands: AI_EVAL.cands,
  logs: AI_LOGS, notes: AI_NOTE, replies: AI_REPLY, segs: AI_SEGS.list, total: AI_SEGS.total,
});
const roman = ['I', 'II', 'III', 'IV'];
for (const sp of servicePages) {
  const base = '/';
  const home = base + 'index.html';
  const work = sp.work ? projects.filter((p) => p.categories.includes(sp.work)).slice(0, 3) : [];
  const stats = [sp.price, sp.timeline].filter(Boolean);
  const isAI = sp.slug === 'ai-solutions';
  const html = `${head(`${sp.name} — Blitz Creative`, sp.metaDescription, base)}
${nav(home, base, sp.slug)}
<main>
<header class="sv-hero" data-chess-hero><div class="shell"><div class="col">
  <a class="back" href="${home}#services">← All services</a>
  <div class="kicker">Services · ${esc(sp.name)}</div>
  <h1>${esc(sp.headline)}</h1>
  <p class="lede">${esc(sp.lead)}</p>
  <p class="piece-note"><span class="pn-icon" title="The ${esc(sp.piece.toLowerCase())}">${pieceIcon(sp.piece)}<span class="sr">The ${esc(sp.piece.toLowerCase())}: </span></span><span>${esc(sp.move)}</span></p>
  <div class="stats">${stats.map((x) => `<div class="stat"><small>${esc(x.label)}</small><strong>${esc(x.value)}</strong></div>`).join('')}</div>
  <div class="ctas"><a class="btn" href="#book">Book a free call ${arrow}</a>${isAI ? `<a class="btn ghost" href="#agents">Watch the agents play</a>` : work.length ? `<a class="btn ghost" href="#work">See the work</a>` : ''}</div>
</div></div></header>

${isAI ? aiGameSection(sp) : `<section class="sec" style="padding-top:6vh"><div class="shell">
  <div class="head"><div class="kicker">What's included</div><h2>Everything you need, <span class="soft">nothing you don't.</span></h2></div>
  <div class="incl">
    ${sp.included.map((it) => `<article${it.id ? ` id="${esc(it.id)}"` : ''}><h3>${esc(it.title)}</h3><p>${esc(it.body)}</p></article>`).join('\n    ')}
  </div>
</div></section>`}

<section class="sec" style="padding-top:4vh"><div class="shell">
  <div class="head"><div class="kicker">How it works</div><h2>Four moves, <span class="soft">start to launch.</span></h2></div>
  <ol class="steps" style="padding:0;margin:0">
    ${sp.process.map((t, k) => `<li><span class="n">${roman[k]}</span><p>${esc(t)}</p></li>`).join('\n    ')}
  </ol>
</div></section>
${work.length ? `
<section class="sec" id="work" style="padding-top:4vh"><div class="shell">
  <div class="head"><div class="kicker">Selected work</div><h2>${esc(sp.workHeading || 'Related work')}</h2></div>
  <div class="svwork">
    ${work.map((p) => card(p, base, true)).join('\n    ')}
  </div>
</div></section>` : ''}

<section class="sec" style="padding-top:4vh"><div class="shell">
  <div class="head"><div class="kicker">Questions</div><h2>Good to know</h2></div>
  <div class="faq">
    ${sp.faqs.map((f, k) => `<details${k === 0 ? ' open' : ''}><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('\n    ')}
  </div>
  <div style="margin-top:8vh"><div class="kicker">Other services</div>
    <nav class="svnav" aria-label="Services">${servicePages.map((o) => `<a href="${base}services/${o.slug}/index.html"${o.slug === sp.slug ? ' aria-current="page"' : ''}>${esc(o.name)}</a>`).join('')}</nav>
  </div>
</div></section>
${booking()}
</main>
${footer(home)}
${isAI ? tail('ai', base, PIECES.Knight, aiPayload()) : tail('inner', base, PIECES[sp.piece] || null)}`;
  fs.mkdirSync(path.join(DIST, 'services', sp.slug), { recursive: true });
  fs.writeFileSync(path.join(DIST, 'services', sp.slug, 'index.html'), html);
}

// ---- one-level pages (about, work index, legal)
const page1 = (dir, title, desc, current, body, variant = 'inner') => {
  const base = '/';
  const home = base + 'index.html';
  fs.mkdirSync(path.join(DIST, dir), { recursive: true });
  fs.writeFileSync(path.join(DIST, dir, 'index.html'), `${head(title, desc, base)}
${nav(home, base, current)}
<main>
${body(base, home)}
${booking()}
</main>
${footer(home)}
${tail(variant, base)}`);
};

// /work/
page1('work', 'Our Work — Blitz Creative', 'Brand identities, logos and websites designed and built by Blitz Creative.', 'work', (base) => `
<header class="cs-hero idx-hero" data-chess-hero><div class="shell"><div class="col">
  <div class="kicker">Work</div>
  <h1>Projects we’re proud to have built.</h1>
  <p class="lede">Websites and brands made to grow businesses.</p>
  <div class="ctas"><a class="btn" href="#book">Book a free discovery call ${arrow}</a><a class="btn ghost" href="#projects">See the projects</a></div>
</div></div></header>
<section class="sec" id="projects" style="padding-top:2vh"><div class="shell">
  <h2 class="sr">Projects</h2>
  <div class="work">
    ${projects.map((p) => card(p, base)).join('\n    ')}
  </div>
</div></section>`);

// /about/
const beliefs = [
  ['Strategy before pixels', 'We start every project by understanding your business, your customers and what success looks like. Design and code come after the plan.'],
  ['Speed without shortcuts', 'We work in short rounds and show progress early, so projects move fast without skipping the testing and care that make them last.'],
  ['Everything works together', 'Your logo, website, social channels and tools should feel like one brand. We design each piece with the others in mind.'],
];
const ABOUT_DESC = 'Blitz Creative is a design and development studio working with businesses in Canada and Bahrain. Websites, apps, brands and AI tools built to help you grow.';
page1('about', 'About — Blitz Creative', ABOUT_DESC, 'about', (base) => `
<header class="cs-hero" data-chess-hero><div class="shell"><div class="col">
  <div class="kicker">About Blitz Creative</div>
  <h1>Fast moves. Long‑term thinking.</h1>
  <p class="lede">Blitz Creative is a design and development studio working with businesses in Canada and Bahrain. We build websites, apps, brands and AI tools that help our clients grow.</p>
  <div class="ctas"><a class="btn" href="#book">Book a free call ${arrow}</a><a class="btn ghost" href="${base}work/index.html">See our work</a></div>
</div></div></header>
<section class="sec" style="padding-top:4vh"><div class="shell">
  <div class="split">
    <div><div class="kicker">The name</div><h2>Why “Blitz”</h2></div>
    <div class="prose">
      <p><strong>In chess, blitz is the fast format: a few minutes on the clock for the whole game.</strong> You can’t win it on speed alone. You win by knowing what you want three moves from now, then moving quickly and with confidence.</p>
      <p>That’s how we work. We plan carefully, decide quickly and keep your project moving, so you get to launch sooner without cutting corners.</p>
    </div>
  </div>
</div></section>
<section class="sec" style="padding-top:4vh"><div class="shell">
  <div class="head"><div class="kicker">How we work</div><h2>Three principles, <span class="soft">every project.</span></h2></div>
  <div class="incl incl-3">
    ${beliefs.map(([t, d]) => `<article><h3>${esc(t)}</h3><p>${esc(d)}</p></article>`).join('\n    ')}
  </div>
</div></section>
<section class="sec" style="padding-top:4vh"><div class="shell">
  <div class="split">
    <div><div class="kicker">Where we work</div><h2>Two home bases, <span class="soft">clients anywhere.</span></h2></div>
    <div class="places">
      <div><h3>Canada</h3><p>Based in Ontario, working with businesses like Prime Phones, a device buyback service across the Greater Toronto Area and Canada.</p></div>
      <div><h3>Bahrain</h3><p>Working with brands like the Bahrain Jazz Fest and Black Stripe Burgers, and with clients across the Gulf.</p></div>
      <p class="soft-note">We also work remotely with clients anywhere else.</p>
    </div>
  </div>
</div></section>
<section class="sec" style="padding-top:4vh"><div class="shell">
  <div class="lists">
    <div><div class="kicker">Some of our clients</div><ul class="index">${projects.map((p) => `<li><a href="${base}work/${p.slug}/index.html"><span>${esc(p.title)}</span><small>${esc(p.services[0])}</small></a></li>`).join('')}</ul></div>
    <div><div class="kicker">What we do</div><ul class="index">${servicePages.map((o) => `<li><a href="${base}services/${o.slug}/index.html"><span>${esc(o.name)}</span><span class="ix-icon" title="The ${esc(o.piece.toLowerCase())}">${pieceIcon(o.piece)}</span></a></li>`).join('')}</ul></div>
  </div>
</div></section>`);

// /contact/
const CONTACT_DESC = 'Book a free 30-minute call with Blitz Creative or email hello@blitz-creative.com. We reply within 24 hours.';
page1('contact', 'Contact — Blitz Creative', CONTACT_DESC, 'contact', () => `
<header class="cs-hero idx-hero" data-chess-hero style="min-height:60vh"><div class="shell"><div class="col">
  <div class="kicker">Contact</div>
  <h1>Let’s talk about your project.</h1>
  <p class="lede">Book a free 30-minute call on MS Teams, or email us at <a class="mail" style="margin:0" href="mailto:hello@blitz-creative.com">hello@blitz-creative.com</a>. We reply within 24 hours.</p>
  <div class="ctas"><a class="btn" href="#book">Pick a time ${arrow}</a></div>
</div></div></header>`);

// 404 (moved to /404.html further down)
page1('404', 'Page not found — Blitz Creative', 'This page doesn’t exist.', '', (base) => `
<header class="cs-hero idx-hero" data-chess-hero><div class="shell"><div class="col">
  <div class="kicker">Error 404</div>
  <h1>That square is empty.</h1>
  <p class="lede">The page you’re looking for has moved or never existed.</p>
  <div class="ctas"><a class="btn" href="${base}index.html">Back to the homepage ${arrow}</a><a class="btn ghost" href="${base}work/index.html">See our work</a></div>
</div></div></header>`);

// legal pages
const legal = JSON.parse(fs.readFileSync(path.join(ROOT, 'site/legal.json'), 'utf8'));
for (const key of ['privacy', 'terms', 'guarantee']) {
  const L = legal[key];
  page1(key, `${L.title} — Blitz Creative`, L.desc, key, () => `
<article class="legal" data-chess-hero><div class="shell">
  <div class="legal-grid">
    <aside class="legal-side">
      <div class="kicker">Legal</div>
      <h1>${esc(L.title)}</h1>
      <p class="small" style="margin-top:14px">${esc(L.updated)}</p>
      <nav class="toc" aria-label="On this page">${L.sections.map((sec, i) => `<a href="#s${i + 1}"><span>${String(i + 1).padStart(2, '0')}</span>${esc(sec.h)}</a>`).join('')}</nav>
    </aside>
    <div class="legal-body">
      <div class="legal-intro">${L.intro}</div>
      ${L.sections.map((sec, i) => `<section id="s${i + 1}"><h2><span>${String(i + 1).padStart(2, '0')}</span>${esc(sec.h)}</h2><div class="prose">${sec.html}</div></section>`).join('\n      ')}
    </div>
  </div>
</div></article>`, 'legal');
}

console.log('built', projects.length, 'case studies,', servicePages.length, 'service pages, about, work index and 3 legal pages →', DIST);

// =====================================================================
// Agent readiness: clean URLs, canonical + Open Graph, JSON-LD, Markdown
// twins (index.md), llms.txt, robots.txt (with Content-Signal), sitemap,
// .htaccess (Link headers + Accept: text/markdown), WebMCP data, and a
// read-only MCP server (PHP) with its Server Card.
// =====================================================================
const SITE = 'https://blitz-creative.com';
const EMAIL = 'hello@blitz-creative.com';
const SAME_AS = ['https://linkedin.com/company/blitzcreativ', 'https://www.instagram.com/blitzcreativ', 'https://www.tiktok.com/@blitzcreativ'];
const ORG_ID = `${SITE}/#organization`;

const ORG = {
  '@type': ['Organization', 'ProfessionalService'],
  '@id': ORG_ID,
  name: 'Blitz Creative',
  alternateName: 'Blitz Creative Studio',
  url: `${SITE}/`,
  logo: { '@type': 'ImageObject', url: `${SITE}/icon-512.png`, width: 512, height: 512 },
  image: `${SITE}/icon-512.png`,
  description: 'Full-service design and development studio working with businesses in Canada and Bahrain: websites, mobile apps, AI solutions, UX/UI design, brand identity, logo design and digital marketing.',
  email: EMAIL,
  contactPoint: [{ '@type': 'ContactPoint', contactType: 'sales', email: EMAIL, url: `${SITE}/contact/`, availableLanguage: ['English'], areaServed: ['CA', 'BH'] }],
  address: { '@type': 'PostalAddress', addressRegion: 'ON', addressCountry: 'CA' },
  areaServed: [{ '@type': 'Country', name: 'Canada' }, { '@type': 'Country', name: 'Bahrain' }],
  knowsAbout: ['Web development', 'Mobile app development', 'AI solutions', 'UX/UI design', 'Brand identity', 'Logo design', 'Digital marketing', 'SEO'],
  sameAs: SAME_AS,
  hasOfferCatalog: {
    '@type': 'OfferCatalog', name: 'Services',
    itemListElement: servicePages.map((o) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: o.name, url: `${SITE}/services/${o.slug}/` } })),
  },
  potentialAction: { '@type': 'ScheduleAction', name: 'Book a free 30-minute call', target: CAL },
};
const WEBSITE = { '@type': 'WebSite', '@id': `${SITE}/#website`, url: `${SITE}/`, name: 'Blitz Creative', publisher: { '@id': ORG_ID }, inLanguage: 'en' };
const crumbs = (...items) => ({ '@type': 'BreadcrumbList', itemListElement: [['Home', '/'], ...items].map(([name, u], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + u })) });
const webpage = (type, u, name, desc, extra = {}) => ({ '@type': type, '@id': `${SITE}${u}#webpage`, url: SITE + u, name, description: desc, isPartOf: { '@id': `${SITE}/#website` }, about: { '@id': ORG_ID }, inLanguage: 'en', ...extra });
const nl = '\n';

// ---- tiny HTML → Markdown (for the legal copy)
const h2md = (html) => html
  .replace(/<strong>(.*?)<\/strong>/gs, '**$1**').replace(/<em>(.*?)<\/em>/gs, '*$1*')
  .replace(/<a href="([^"]+)">(.*?)<\/a>/gs, '[$2]($1)')
  .replace(/<li>(.*?)<\/li>/gs, '- $1\n').replace(/<\/?ul>/g, '\n')
  .replace(/<p>(.*?)<\/p>/gs, '$1\n\n').replace(/<[^>]+>/g, '')
  .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'")
  .replace(/\n{3,}/g, '\n\n').trim();
const mdFooter = `---\n\nBlitz Creative · ${EMAIL} · Book a free 30-minute call: ${CAL}\nSite: ${SITE}/ · Agents: ${SITE}/llms.txt`;

// ---- page registry: path → { title, desc, jsonld[], md }
const PAGES = [];
const add = (u, title, desc, graph, md, priority = 0.7) => PAGES.push({ u, title, desc, graph, md, priority });

add('/', 'Blitz Creative — Design + Development Studio', 'Full-service design and development studio. Website development, AI solutions, mobile apps, UX/UI design, and digital marketing.',
  [ORG, WEBSITE, webpage('WebPage', '/', 'Blitz Creative — Design + Development Studio', 'Full-service design and development studio.'),
   { '@type': 'ItemList', name: 'Selected work', itemListElement: projects.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE}/work/${p.slug}/`, name: p.title })) }],
  [`# Blitz Creative — Design + Development Studio`, '',
   'We help you design, develop, deliver and grow. From stunning websites to AI-powered solutions, we bring your vision to life. Full-service design and development that delivers results.', '',
   '## Services', '', ...services.map(([t, d]) => `- **[${t}](${SITE}/services/${svcSlug[t]}/)**: ${d}`),
   '',
   '## How we work', '', ...steps.map(([t, d], i) => `${i + 1}. **${t}**: ${d}`), '',
   '## Selected work', '', ...projects.map((p) => `- [${p.title}](${SITE}/work/${p.slug}/): ${p.summary}`), '',
   '## Contact', '', `- Email: ${EMAIL}`, `- Book a free 30-minute call (MS Teams): ${CAL}`, `- Contact page: ${SITE}/contact/`, '- Response within 24 hours', '',
   `About: ${SITE}/about/ · Privacy: ${SITE}/privacy/ · Terms: ${SITE}/terms/ · Guarantee: ${SITE}/guarantee/`].join(nl), 1.0);

for (const sp of servicePages) {
  const u = `/services/${sp.slug}/`;
  const work = sp.work ? projects.filter((p) => p.categories.includes(sp.work)).slice(0, 3) : [];
  add(u, `${sp.name} — Blitz Creative`, sp.metaDescription, [
    webpage('WebPage', u, `${sp.name} — Blitz Creative`, sp.metaDescription, { mainEntity: { '@id': `${SITE}${u}#service` } }),
    { '@type': 'Service', '@id': `${SITE}${u}#service`, name: sp.name, serviceType: sp.name, description: sp.lead, url: SITE + u, provider: { '@id': ORG_ID }, areaServed: ['Canada', 'Bahrain'],
      hasOfferCatalog: { '@type': 'OfferCatalog', name: `${sp.name} — what's included`, itemListElement: sp.included.map((it) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: it.title, description: it.body } })) },
      ...(sp.price ? { offers: { '@type': 'Offer', description: `${sp.price.label}: ${sp.price.value}`, url: SITE + u } } : {}) },
    { '@type': 'FAQPage', mainEntity: sp.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
    crumbs(['Services', '/#services'], [sp.name, u]),
  ], [`# ${sp.name}`, '', `**${sp.headline}**`, '', sp.lead, '',
      ...(sp.price || sp.timeline ? [[sp.price, sp.timeline].filter(Boolean).map((x) => `- ${x.label}: ${x.value}`).join(nl), ''] : []),
      `## What's included`, '', ...sp.included.map((it) => `- **${it.title}**: ${it.body}`), '',
      '## How it works', '', ...sp.process.map((t, k) => `${k + 1}. ${t}`), '',
      ...(work.length ? ['## Related work', '', ...work.map((p) => `- [${p.title}](${SITE}/work/${p.slug}/): ${p.summary}`), ''] : []),
      '## FAQ', '', ...sp.faqs.flatMap((f) => [`### ${f.q}`, '', f.a, '']),
      `Book a free call: ${CAL}`].join(nl), 0.9);
}

for (const p of projects) {
  const u = `/work/${p.slug}/`;
  add(u, `${p.title} — Blitz Creative`, p.summary, [
    webpage('WebPage', u, `${p.title} — Blitz Creative`, p.summary, { mainEntity: { '@id': `${SITE}${u}#work` } }),
    { '@type': 'CreativeWork', '@id': `${SITE}${u}#work`, name: p.title, headline: p.title, description: p.summary, text: p.intro.join(' '), dateCreated: String(p.year),
      creator: { '@id': ORG_ID }, sourceOrganization: { '@id': ORG_ID }, about: { '@type': 'Organization', name: p.client },
      image: p.media.filter((m) => m.type === 'image').map((m) => `${SITE}/work/${p.slug}/${path.basename(m.src)}`),
      keywords: p.services.join(', '), ...(p.liveUrl ? { url: p.liveUrl } : {}) },
    crumbs(['Work', '/work/'], [p.title, u]),
  ], [`# ${p.title}`, '', p.summary, '', `- Client: ${p.client}`, `- Services: ${p.services.join(', ')}`, `- Year: ${p.year}`, ...(p.liveUrl ? [`- Live site: ${p.liveUrl}`] : []), '',
      '## The brief', '', p.intro[0] || '', '', ...(p.intro[1] ? ['## What we did', '', p.intro[1], ''] : []),
      ...p.media.filter((m) => m.type === 'image').map((m) => `![${m.alt}](${SITE}/work/${p.slug}/${path.basename(m.src)})`)].join(nl), 0.8);
}

add('/work/', 'Our Work — Blitz Creative', 'Brand identities, logos and websites designed and built by Blitz Creative.', [
  webpage('CollectionPage', '/work/', 'Our Work — Blitz Creative', 'Projects designed and built by Blitz Creative.'),
  { '@type': 'ItemList', itemListElement: projects.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE}/work/${p.slug}/`, name: p.title })) },
  crumbs(['Work', '/work/']),
], ['# Our work', '', 'Projects we’re proud to have built. Websites and brands made to grow businesses.', '', ...projects.map((p) => `- [${p.title}](${SITE}/work/${p.slug}/) (${p.services.join(', ')}): ${p.summary}`)].join(nl), 0.8);

add('/about/', 'About — Blitz Creative', ABOUT_DESC, [
  webpage('AboutPage', '/about/', 'About — Blitz Creative', 'About Blitz Creative.', { mainEntity: { '@id': ORG_ID } }), crumbs(['About', '/about/']),
], ['# About Blitz Creative', '', '**Fast moves. Long-term thinking.**', '',
    'Blitz Creative is a design and development studio working with businesses in Canada and Bahrain. We build websites, apps, brands and AI tools that help our clients grow.', '',
    '## Why “Blitz”', '', 'In chess, blitz is the fast format: a few minutes on the clock for the whole game. You can’t win it on speed alone. You win by knowing what you want three moves from now, then moving quickly and with confidence. That’s how we work.', '',
    '## How we work', '', ...beliefs.map(([t, d]) => `- **${t}**: ${d}`), '',
    '## Where we work', '', '- **Canada**: based in Ontario.', '- **Bahrain**: clients across the Gulf.', '- Remote work with clients anywhere else.'].join(nl), 0.7);

add('/contact/', 'Contact — Blitz Creative', CONTACT_DESC, [
  webpage('ContactPage', '/contact/', 'Contact — Blitz Creative', 'Contact Blitz Creative.', { mainEntity: { '@id': ORG_ID } }), crumbs(['Contact', '/contact/']),
], ['# Contact Blitz Creative', '', `- Email: [${EMAIL}](mailto:${EMAIL})`, `- Book a free 30-minute call on MS Teams: ${CAL}`, '- We reply within 24 hours.', '- Based in Ontario, Canada; working with clients in Canada, Bahrain and remotely.'].join(nl), 0.8);

for (const key of ['privacy', 'terms', 'guarantee']) {
  const L = legal[key], u = `/${key}/`;
  add(u, `${L.title} — Blitz Creative`, L.desc, [webpage('WebPage', u, L.title, L.desc), crumbs([L.title, u])],
    [`# ${L.title}`, '', `_${L.updated}_`, '', h2md(L.intro), '', ...L.sections.flatMap((x) => [`## ${x.h}`, '', h2md(x.html), ''])].join(nl), 0.3);
}

// Images: screenshots become responsive WebP with real dimensions (so the page
// doesn't jump); everything else gets a content hash for the one-year cache.
const finishImages = (html) => html.replace(/<img ([^>]*?)src="(\/[^"?]+)"([^>]*?)\s*\/?>/g, (tag, pre, src, rest) => {
  const ph = PHOTOS[src];
  if (ph) return `<img ${pre}src="${ph.set[ph.set.length - 1].url}" srcset="${ph.set.map((x) => `${x.url} ${x.w}w`).join(', ')}"${rest} width="${ph.width}" height="${ph.height}" />`;
  const v = crypto.createHash('sha1').update(fs.readFileSync(path.join(DIST, src))).digest('hex').slice(0, 10);
  return `<img ${pre}src="${src}?v=${v}"${rest} />`;
});
// clean, root-relative links: /x/index.html → /x/ ; /index.html#a → /#a
const cleanLinks = (html) => html.replace(/(href=")([^"]*?)index\.html/g, '$1$2');

// ---- link previews: site/og/<page>.jpg (1200×630, made by tools/render-og.py).
// A page without its own image, such as a brand-new case study, uses the homepage's.
fs.cpSync(path.join(ROOT, 'site/og'), path.join(DIST, 'assets/og'), { recursive: true });
const ogImage = (u) => {
  const own = `${u.split('/').filter(Boolean).join('-') || 'home'}.jpg`;
  const f = fs.existsSync(path.join(DIST, 'assets/og', own)) ? own : 'home.jpg';
  return `/assets/og/${f}?v=${hashOf('og/' + f)}`;
};

// ---- inject head tags, clean links, write Markdown twins
const outFile = (u) => path.join(DIST, u, 'index.html');
for (const pg of PAGES) {
  const f = outFile(pg.u);
  let html = fs.readFileSync(f, 'utf8');
  const canonical = SITE + pg.u;
  const tags = [
    `<link rel="canonical" href="${canonical}" />`,
    `<link rel="alternate" type="text/markdown" href="${pg.u}index.md" title="Markdown version" />`,
    `<link rel="describedby" type="text/plain" href="/llms.txt" />`,
    `<link rel="sitemap" type="application/xml" href="/sitemap.xml" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Blitz Creative" />`,
    `<meta property="og:title" content="${esc(pg.title)}" />`,
    `<meta property="og:description" content="${esc(pg.desc)}" />`,
    `<meta property="og:url" content="${canonical}" />`,
    `<meta property="og:image" content="${SITE}${ogImage(pg.u)}" />`,
    `<meta property="og:image:type" content="image/jpeg" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(pg.title)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': pg.graph }).replace(/</g, '\\u003c')}</script>`,
  ].join('\n');
  html = html.replace('<!--AGENT-HEAD-->', tags);
  fs.writeFileSync(f, finishImages(cleanLinks(html)));
  fs.writeFileSync(path.join(DIST, pg.u, 'index.md'), `${pg.md}\n\n${mdFooter}\n`);
}

// ---- 404 (served by ErrorDocument at any URL, so everything in it is root-relative)
{
  const html = fs.readFileSync(path.join(DIST, '404/index.html'), 'utf8').replace('<!--AGENT-HEAD-->', '<meta name="robots" content="noindex" />');
  fs.writeFileSync(path.join(DIST, '404.html'), finishImages(cleanLinks(html)));
  fs.rmSync(path.join(DIST, '404'), { recursive: true });
}

// ---- llms.txt
fs.writeFileSync(path.join(DIST, 'llms.txt'), [
  '# Blitz Creative', '',
  '> Full-service design and development studio working with businesses in Canada and Bahrain: websites, mobile apps, AI solutions, UX/UI design, brand identity, logo design and digital marketing.', '',
  `Contact: ${EMAIL}. Book a free 30-minute call (MS Teams): ${CAL}. Every page below has a Markdown version at the same URL + \`index.md\`, also served for \`Accept: text/markdown\`. A read-only MCP server is described at ${SITE}/.well-known/mcp/server-card.json.`, '',
  '## Services', '', ...servicePages.map((o) => `- [${o.name}](${SITE}/services/${o.slug}/index.md): ${o.metaDescription}`), '',
  '## Work', '', `- [All projects](${SITE}/work/index.md)`, ...projects.map((p) => `- [${p.title}](${SITE}/work/${p.slug}/index.md): ${p.summary}`), '',
  '## Company', '', `- [Home](${SITE}/index.md)`, `- [About](${SITE}/about/index.md)`, `- [Contact](${SITE}/contact/index.md)`, '',
  '## Optional', '', `- [Privacy Policy](${SITE}/privacy/index.md)`, `- [Terms of Service](${SITE}/terms/index.md)`, `- [Our Guarantee](${SITE}/guarantee/index.md)`, `- [Site data (JSON)](${SITE}/agent/site.json)`, '',
].join(nl));

// ---- robots.txt (with Content Signals) and sitemap.xml
fs.writeFileSync(path.join(DIST, 'robots.txt'), [
  '# Blitz Creative — crawl policy', '# Content Signals (https://contentsignals.org): search and AI answers welcome; no model training.',
  'User-agent: *', 'Content-Signal: search=yes, ai-input=yes, ai-train=no', 'Allow: /', '',
  `Sitemap: ${SITE}/sitemap.xml`, '# Agent summary: ' + SITE + '/llms.txt', ''].join(nl));
fs.writeFileSync(path.join(DIST, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${PAGES.map((pg) => `  <url><loc>${SITE}${pg.u}</loc><priority>${pg.priority.toFixed(1)}</priority></url>`).join('\n')}\n</urlset>\n`);

// ---- shared data for WebMCP (browser) and the MCP server
const siteData = {
  name: 'Blitz Creative', url: `${SITE}/`, email: EMAIL, booking: CAL, responseTime: 'within 24 hours',
  locations: ['Ontario, Canada', 'Bahrain (clients across the Gulf)', 'Remote, worldwide'], sameAs: SAME_AS,
  services: servicePages.map((o) => ({ slug: o.slug, name: o.name, url: `${SITE}/services/${o.slug}/`, markdown: `${SITE}/services/${o.slug}/index.md`, headline: o.headline, summary: o.lead,
    price: o.price ? `${o.price.label}: ${o.price.value}` : null, timeline: o.timeline ? `${o.timeline.label}: ${o.timeline.value}` : null,
    included: o.included.map((it) => ({ title: it.title, body: it.body })), process: o.process, faqs: o.faqs })),
  caseStudies: projects.map((p) => ({ slug: p.slug, title: p.title, client: p.client, year: p.year, services: p.services, summary: p.summary, story: p.intro, liveUrl: p.liveUrl || null, url: `${SITE}/work/${p.slug}/`, markdown: `${SITE}/work/${p.slug}/index.md` })),
  pages: PAGES.map((pg) => ({ url: SITE + pg.u, title: pg.title, markdown: `${SITE}${pg.u}index.md` })),
};
fs.mkdirSync(path.join(DIST, 'agent'), { recursive: true });
fs.writeFileSync(path.join(DIST, 'agent/site.json'), JSON.stringify(siteData, null, 1));

// ---- MCP server (read-only, stateless Streamable HTTP in PHP) + Server Card
fs.mkdirSync(path.join(DIST, 'mcp'), { recursive: true });
fs.copyFileSync(path.join(ROOT, 'site/mcp.php'), path.join(DIST, 'mcp/index.php'));
const TOOLS = JSON.parse(fs.readFileSync(path.join(ROOT, 'site/tools.json'), 'utf8'));
fs.copyFileSync(path.join(ROOT, 'site/tools.json'), path.join(DIST, 'agent/tools.json'));
fs.mkdirSync(path.join(DIST, '.well-known/mcp'), { recursive: true });
fs.writeFileSync(path.join(DIST, '.well-known/mcp/server-card.json'), JSON.stringify({
  $schema: 'https://static.modelcontextprotocol.io/schemas/mcp-server-card/v1.json',
  version: '1.0',
  protocolVersion: '2025-06-18',
  serverInfo: { name: 'blitz-creative', title: 'Blitz Creative', version: '1.0.0' },
  description: 'Read-only information about Blitz Creative: services, pricing, case studies, contact details and the booking link.',
  iconUrl: `${SITE}/icon-512.png`,
  documentationUrl: `${SITE}/llms.txt`,
  transport: { type: 'streamable-http', endpoint: `${SITE}/mcp/` },
  capabilities: { tools: { listChanged: false } },
  authentication: { required: false, schemes: [] },
  tools: TOOLS.map((t) => ({ name: t.name, title: t.title, description: t.description, inputSchema: t.inputSchema, annotations: { readOnlyHint: true, openWorldHint: false } })),
  contact: { email: EMAIL, url: `${SITE}/contact/` },
}, null, 2));

// ---- .htaccess (replaces public/.htaccess in the final deploy)
fs.copyFileSync(path.join(ROOT, 'site/htaccess'), path.join(DIST, '.htaccess'));

console.log('agent layer:', PAGES.length, 'pages with JSON-LD + Markdown, llms.txt, robots.txt, sitemap.xml, MCP server + card');
