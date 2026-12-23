"""Re-renders site/pieces/*.webp (the menu and service icons) from the 3D engine's own pieces.

  pip install playwright pillow && playwright install chromium
  python3 chess-site/source/tools/render-icons.py [output folder]
Set CHROME=/path/to/chrome to use an installed browser.
"""
import asyncio, base64, io, os, pathlib, subprocess, sys, tempfile
from PIL import Image
from playwright.async_api import async_playwright

HERE = pathlib.Path(__file__).resolve().parent
REPO = HERE.parents[2]
OUT = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else HERE.parent / 'site/pieces'
PIECES = {'pawn': 'p', 'rook': 'r', 'knight': 'n', 'bishop': 'b', 'queen': 'Q', 'king': 'k'}

async def main():
    OUT.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        subprocess.run([REPO / 'node_modules/.bin/esbuild', HERE / 'icon-render.js', '--bundle', '--format=iife', f'--outfile={tmp}/render.js', '--log-level=warning'], check=True)
        page_file = pathlib.Path(tmp, 'render.html')
        page_file.write_text('<!doctype html><body><script src="render.js"></script>')
        async with async_playwright() as p:
            browser = await p.chromium.launch(executable_path=os.environ.get('CHROME'), args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
            page = await browser.new_page()
            await page.goto(page_file.as_uri() + '?w=320&h=400&n=30000&s=1.7&o=1.5&fh=1.95')
            await page.wait_for_function('window.ready', timeout=60000)
            for name, kind in PIECES.items():
                data = await page.evaluate('k => renderPiece(k)', kind)
                Image.open(io.BytesIO(base64.b64decode(data.split(',')[1]))).save(OUT / f'{name}.webp', 'WEBP', quality=62, alpha_quality=70, method=6)
            await browser.close()

asyncio.run(main())
