"""Renders the link-preview images (site/og/*.jpg, 1200x630) from the built site.

  pip install playwright pillow && playwright install chromium
  npm run build && python3 chess-site/source/tools/render-og.py [page ...]    e.g. /work/new-project/
  npm run build        (again, so the pages pick the new images up)
Set CHROME=/path/to/chrome to use an installed browser. Pages without an image use home.jpg.
"""
import asyncio, functools, http.server, io, os, pathlib, sys, threading
from PIL import Image
from playwright.async_api import async_playwright

HERE = pathlib.Path(__file__).resolve().parent
SITE = HERE.parents[2] / 'out'
OUT = HERE.parent / 'site/og'
PAGES = sys.argv[1:] or ['/' + str(p.parent.relative_to(SITE)).replace('.', '', 1).strip('/') + '/' for p in SITE.rglob('index.html')]

CARD = '''() => {
  const h1 = document.querySelector('h1'), kick = document.querySelector('main .kicker');
  const shot = location.pathname.startsWith('/work/') && location.pathname !== '/work/' ? document.querySelector('.gallery img[alt*="omepage"], .gallery img') : null;
  const title = h1.getAttribute('aria-label') || h1.textContent;
  const el = document.createElement('div');
  el.innerHTML = `<style>
    html { overflow:hidden; scrollbar-gutter:auto !important; } .page, .nav, .drop { visibility:hidden !important; }
    #og { position:fixed; inset:0; z-index:99; padding:56px 60px; display:flex; flex-direction:column; background:${shot ? '#f4f2ee' : 'linear-gradient(90deg, #f4f2ee 34%, rgba(244,242,238,0) 58%)'}; }
    #og .l { height:64px; align-self:flex-start; } #og .m { margin:auto 0; width:${shot ? 440 : 600}px; }
    #og .k { display:flex; align-items:center; gap:14px; font:20px ui-monospace, "DejaVu Sans Mono", monospace; color:#66625c; margin-bottom:20px; }
    #og .k::before { content:""; width:34px; height:2px; background:#E65D24; }
    #og .t { font:600 ${title.length > 42 ? 58 : 68}px/1.02 "Inter Tight"; letter-spacing:-.03em; color:#161616; text-wrap:balance; }
    #og .u { font:500 24px "Inter"; color:#161616; }
    #og .s { position:absolute; left:548px; top:96px; width:760px; border-radius:22px; border:1px solid rgba(22,22,22,.12); background:#fff; padding:8px; box-shadow:0 30px 70px -20px rgba(0,0,0,.35); }
    #og .s img { display:block; width:100%; border-radius:15px; }
  </style><div id="og"><img class="l" src="/assets/logo.svg"><div class="m"><div class="k"></div><div class="t"></div></div><div class="u">blitz-creative.com</div></div>`;
  document.body.appendChild(el);
  el.querySelector('.k').textContent = kick.textContent.replace(/^Services · /, '');
  el.querySelector('.t').textContent = title;
  if (shot) { const s = document.createElement('div'); s.className = 's'; s.innerHTML = `<img src="${shot.currentSrc || shot.src}">`; el.querySelector('#og').appendChild(s); }
}'''

async def main():
    OUT.mkdir(parents=True, exist_ok=True)
    class Quiet(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a): pass
    server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=str(SITE)))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    async with async_playwright() as p:
        browser = await p.chromium.launch(executable_path=os.environ.get('CHROME'), args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        for url in PAGES:
            page = await browser.new_page(viewport={'width': 1200, 'height': 630}, device_scale_factor=2)
            await page.goto(f'http://127.0.0.1:{server.server_port}{url}?noadapt')
            await page.wait_for_function('document.documentElement.dataset.chess', timeout=60000)
            await page.evaluate(CARD)
            await page.wait_for_timeout(4200)          # the piece finishes assembling
            name = '-'.join(x for x in url.split('/') if x) or 'home'
            img = Image.open(io.BytesIO(await page.screenshot())).convert('RGB').resize((1200, 630), Image.LANCZOS)
            img.save(OUT / f'{name}.jpg', quality=84, optimize=True, progressive=True)
            print(name, (OUT / f'{name}.jpg').stat().st_size // 1024, 'KB')
            await page.close()
        await browser.close()

asyncio.run(main())
