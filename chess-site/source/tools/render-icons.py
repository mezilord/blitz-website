import asyncio, base64, sys, json
from playwright.async_api import async_playwright
jobs=json.loads(sys.argv[1]); q=sys.argv[2] if len(sys.argv)>2 else ''
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--allow-file-access-from-files'])
        pg=await b.new_page(); errs=[]; pg.on('pageerror',lambda e: errs.append(str(e)))
        await pg.goto('file:///home/claude/icontest/render.html?'+q); await pg.wait_for_function('window.ready',timeout=60000)
        for name,t,yaw in jobs:
            d=await pg.evaluate(f'renderPiece({json.dumps(t)},{yaw})')
            open(f'/home/claude/icontest/{name}.png','wb').write(base64.b64decode(d.split(',')[1]))
        print('errs',errs); await b.close()
asyncio.run(main())
