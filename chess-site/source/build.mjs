// Builds the multi-page demo site into site/dist:
//   index.html                      home: the scroll-driven chess game
//   work/<slug>/index.html          case studies in the new theme (still position)
//   assets/{chess.js,site.css,fallback.webp,logo.svg}
//   work/<slug>/*.jpg               project imagery (from the live site's repo)
// Content (projects, copy) comes from the current Blitz Creative website.
import * as esbuild from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.dirname(new URL(import.meta.url).pathname);
const DIST = path.join(ROOT, 'dist');
const SITE_REPO = '/home/claude/blitz-website';
const LIVE = 'https://blitz-creative.com';
const CAL = 'https://cal.com/blitz-creative/30min';

fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(path.join(DIST, 'assets'), { recursive: true });

// ---- shared assets
await esbuild.build({
  entryPoints: [path.join(ROOT, 'src/entry.js')], bundle: true, minify: true, format: 'iife',
  outfile: path.join(DIST, 'assets/chess.js'), logLevel: 'warning',
});
fs.copyFileSync(path.join(ROOT, 'src/site.css'), path.join(DIST, 'assets/site.css'));
fs.copyFileSync(path.join(ROOT, 'src/logo.svg'), path.join(DIST, 'assets/logo.svg'));
fs.copyFileSync(path.join(ROOT, '../demo/fallback.webp'), path.join(DIST, 'assets/fallback.webp'));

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
for (const p of projects) {
  const src = path.join(SITE_REPO, 'public/work', p.slug);
  const dst = path.join(DIST, 'work', p.slug);
  fs.mkdirSync(dst, { recursive: true });
  for (const f of fs.readdirSync(src)) fs.copyFileSync(path.join(src, f), path.join(dst, f));
}

// cache-busting: asset URLs carry a content hash so browsers/CDNs never serve stale files
import crypto from 'node:crypto';
const hashOf = (f) => crypto.createHash('sha1').update(fs.readFileSync(path.join(DIST, 'assets', f))).digest('hex').slice(0, 10);
const V = { css: hashOf('site.css'), js: hashOf('chess.js') };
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
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600&family=Inter:wght@400;500&display=swap" rel="stylesheet" />
<link rel="icon" href="${base}assets/logo.svg" type="image/svg+xml" />
<link rel="stylesheet" href="${base}assets/site.css?v=${V.css}" />
</head>
<body>`;

const SVC_MENU = [
  ['ai-solutions', 'AI Solutions', 'Knight'],
  ['web-mobile-development', 'Web & Mobile Development', 'Rook'],
  ['ux-ui-design', 'UX/UI Design', 'Bishop'],
  ['digital-marketing', 'Digital Marketing', 'Queen'],
  ['brand-identity', 'Brand Identity Design', 'King'],
  ['logo-design', 'Logo Design', 'Pawn'],
];
const nav = (home, base, current = '') => {
  const svc = SVC_MENU.map(([slug, name, piece]) => `<a href="${base}services/${slug}/index.html"${current === slug ? ' aria-current="page"' : ''}><span>${esc(name)}</span><small>${piece}</small></a>`).join('');
  const link = (href, label, key) => `<a href="${href}"${current === key ? ' aria-current="page"' : ''}>${label}</a>`;
  return `
<header class="nav" data-nav><div class="shell">
  <a class="logo" href="${home}" aria-label="Blitz Creative — home"><img src="${base}assets/logo.svg" alt="Blitz Creative" width="60" height="40" /></a>
  <nav class="links" aria-label="Primary">
    <div class="dd" data-dd>
      <button class="dd-btn" type="button" aria-expanded="false" aria-controls="dd-services"${SVC_MENU.some(([sl]) => sl === current) ? ' data-current' : ''}>Services <span class="chev" aria-hidden="true"></span></button>
      <div class="dd-panel" id="dd-services">
        <div class="dd-grid">${svc}</div>
        <a class="dd-all" href="${home}#services">All services overview ${arrow}</a>
      </div>
    </div>
    ${link(`${base}work/index.html`, 'Work', 'work')}
    ${link(`${home}#workflow`, 'Process', 'process')}
    ${link(`${base}about/index.html`, 'About', 'about')}
  </nav>
  <div class="nav-cta">
    <a class="pill" href="#book">Book a call</a>
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="mobile-menu" data-menu-btn><span class="sr">Menu</span><span class="bars" aria-hidden="true"></span></button>
  </div>
</div>
</header>
<div class="mobile-menu" id="mobile-menu" hidden>
  <div class="shell">
    <p class="mm-label">Services</p>
    <div class="mm-svc">${svc}</div>
    <div class="mm-main">${link(`${base}work/index.html`, 'Work', 'work')}${link(`${home}#workflow`, 'Process', 'process')}${link(`${base}about/index.html`, 'About', 'about')}</div>
    <a class="btn" href="#book" data-menu-close>Book a free call ${arrow}</a>
    <a class="mail" href="mailto:hello@blitz-creative.com">hello@blitz-creative.com</a>
  </div>
</div>`;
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
  const b = home.replace('index.html', '');
  const sv = (slug, hash = '') => `${b}services/${slug}/index.html${hash}`;
  const cols = {
    Services: [['Web & Mobile Development', sv('web-mobile-development')], ['AI Solutions', sv('ai-solutions')], ['UX/UI Design', sv('ux-ui-design')], ['Brand Identity', sv('brand-identity')], ['Logo Design', sv('logo-design')]],
    Marketing: [['Social Media', sv('digital-marketing', '#social')], ['SEO', sv('digital-marketing', '#seo')], ['Video Editing', sv('digital-marketing', '#video')], ['Google Business Profile', sv('digital-marketing', '#google-business')]],
    Company: [['About Us', `${b}about/index.html`], ['Our Work', `${b}work/index.html`], ['Process', `${home}#workflow`], ['Contact', '#book']],
    Legal: [['Privacy Policy', `${b}privacy/index.html`], ['Terms of Service', `${b}terms/index.html`], ['Our Guarantee', `${b}guarantee/index.html`]],
  };
  const base = home.replace('index.html', '');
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

const tail = (variant, base, focus = null) => `
<script>window.BLITZ_PAGE = { variant: "${variant}", assets: "${base}assets/", focus: ${JSON.stringify(focus)} };</script>
<script src="${base}assets/chess.js?v=${V.js}" defer></script>
</body>
</html>
`;

// ---- home
const svcSlug = { 'AI Solutions': 'ai-solutions', 'Web & Mobile Development': 'web-mobile-development', 'UX/UI Design': 'ux-ui-design', 'Digital Marketing': 'digital-marketing' };
const services = [
  ['AI Solutions', 'Intelligent automation for your business. Customer support agents, chatbots, AI-powered workflows, and custom integrations that save time and boost efficiency.'],
  ['Web & Mobile Development', 'Custom websites, web applications, and native mobile apps for iOS and Android. From landing pages to complex platforms, we build fast, responsive, and scalable solutions.'],
  ['UX/UI Design', 'User-centered design that converts. From wireframes to polished interfaces, we create beautiful experiences backed by research and proven design principles.'],
  ['Digital Marketing', 'Grow your brand online with social media management, SEO optimization, video editing, content creation, and Google Business Profile management.'],
];
const steps = [
  ['Connect with us', 'Reach out through our contact form or schedule a call. We’ll discuss your vision and goals.'],
  ['Define requirements', 'We dive deep into your project needs, target audience, and business objectives to create a clear roadmap.'],
  ['We start building', 'Our team gets to work bringing your vision to life with regular updates and collaboration throughout.'],
  ['Delivery & launch', 'Final review, revisions, and launch. We ensure everything is perfect before going live.'],
];

const card = (p, base) => `<a class="card" href="${base}work/${p.slug}/index.html">
      <div class="frame"><div class="media"><img src="${base}work/${p.slug}/${path.basename(p.cover)}" alt="${esc(p.title)} — website" loading="lazy" decoding="async" /></div></div>
      <div class="meta"><h3>${esc(p.title)}</h3><span>${esc(p.services.join(' · '))}</span></div>
      <p class="blurb">${esc(p.summary)}</p>
      <span class="more">View case study ${arrow}</span>
    </a>`;

const homeHtml = `${head('Blitz Creative — Design + Development Studio', 'Full-service design and development studio. Website development, AI solutions, mobile apps, UX/UI design, and digital marketing.', '')}
${nav('index.html', '', 'home')}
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
    ${services.map(([t, d], i) => `<div class="row" data-chess-plies="${i * 2}-${i * 2 + 2}"><span class="n">0${i + 1}</span><h3>${esc(t)}</h3><p>${esc(d)}</p><a class="learn" href="services/${svcSlug[t]}/index.html">Learn more ${arrow}</a></div>`).join('\n    ')}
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
    ${projects.map((p) => card(p, '')).join('\n    ')}
  </div>
</div></section>
${booking(' data-chess-plies="21-34" data-chess-window="0.68,-0.55"')}
</main>
${footer('index.html', ' data-chess-plies="34-41" data-chess-window="1.0,0.35"')}
${tail('home', '')}`;
fs.writeFileSync(path.join(DIST, 'index.html'), homeHtml);

// ---- case studies
projects.forEach((p, i) => {
  const base = '../../';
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
    ${p.media.filter((m) => m.type === 'image').map((m, k) => `<figure class="frame"><img src="${path.basename(m.src)}" alt="${esc(m.alt)}" ${k ? 'loading="lazy" ' : ''}decoding="async" /><figcaption>${esc(m.alt)}</figcaption></figure>`).join('\n    ')}
  </div>
  <a class="next" href="${base}work/${next.slug}/index.html">
    <div><div class="kicker">Next project</div><h2>${esc(next.title)}</h2><p>${esc(next.summary)}</p><span class="more" style="margin:0">View case study ${arrow}</span></div>
    <div class="frame"><div class="media"><img src="${base}work/${next.slug}/${path.basename(next.cover)}" alt="${esc(next.title)} — website" loading="lazy" /></div></div>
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
const roman = ['I', 'II', 'III', 'IV'];
for (const sp of servicePages) {
  const base = '../../';
  const home = base + 'index.html';
  const work = sp.work ? projects.filter((p) => p.categories.includes(sp.work)).slice(0, 3) : [];
  const stats = [sp.price, sp.timeline].filter(Boolean);
  const html = `${head(`${sp.name} — Blitz Creative`, sp.metaDescription, base)}
${nav(home, base, sp.slug)}
<main>
<header class="sv-hero" data-chess-hero><div class="shell"><div class="col">
  <a class="back" href="${home}#services">← All services</a>
  <div class="kicker">Services · ${esc(sp.name)}</div>
  <h1>${esc(sp.headline)}</h1>
  <p class="lede">${esc(sp.lead)}</p>
  <p class="piece-note"><b>The ${esc(sp.piece.toLowerCase())}</b><span>${esc(sp.move)}</span></p>
  <div class="stats">${stats.map((x) => `<div class="stat"><small>${esc(x.label)}</small><strong>${esc(x.value)}</strong></div>`).join('')}</div>
  <div class="ctas"><a class="btn" href="#book">Book a free call ${arrow}</a>${work.length ? `<a class="btn ghost" href="#work">See the work</a>` : ''}</div>
</div></div></header>

<section class="sec" style="padding-top:6vh"><div class="shell">
  <div class="head"><div class="kicker">What's included</div><h2>Everything you need, <span class="soft">nothing you don't.</span></h2></div>
  <div class="incl">
    ${sp.included.map((it) => `<article${it.id ? ` id="${esc(it.id)}"` : ''}><h3>${esc(it.title)}</h3><p>${esc(it.body)}</p></article>`).join('\n    ')}
  </div>
</div></section>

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
    ${work.map((p) => card(p, base)).join('\n    ')}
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
${tail('inner', base, PIECES[sp.piece] || null)}`;
  fs.mkdirSync(path.join(DIST, 'services', sp.slug), { recursive: true });
  fs.writeFileSync(path.join(DIST, 'services', sp.slug, 'index.html'), html);
}

// ---- one-level pages (about, work index, legal)
const page1 = (dir, title, desc, current, body, variant = 'inner') => {
  const base = '../';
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
page1('about', 'About — Blitz Creative', 'Blitz Creative is a design and development studio working with businesses in Canada and Bahrain. Websites, apps, brands and AI tools built to help you grow.', 'about', (base) => `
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
    <div><div class="kicker">What we do</div><ul class="index">${servicePages.map((o) => `<li><a href="${base}services/${o.slug}/index.html"><span>${esc(o.name)}</span><small>${esc(o.piece)}</small></a></li>`).join('')}</ul></div>
  </div>
</div></section>`);

// legal pages
const legal = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/legal.json'), 'utf8'));
for (const key of ['privacy', 'terms', 'guarantee']) {
  const L = legal[key];
  page1(key, `${L.title} — Blitz Creative`, L.desc, key, () => `
<article class="legal" data-chess-hero><div class="shell">
  <div class="legal-grid">
    <aside class="legal-side">
      <div class="kicker">Legal</div>
      <h1>${esc(L.title)}</h1>
      <p class="small" style="margin-top:14px">${esc(L.updated.replace('Last updated', 'Last updated '))}</p>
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
