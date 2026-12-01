import asyncio,json
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        br=await p.chromium.launch(args=['--allow-file-access-from-files']);pg=await br.new_page();errs=[]
        pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('file:///home/claude/ep13/scene.html');await pg.evaluate("render(30)")
        json.dump(await pg.evaluate("INFO"),open('info.json','w'));print(errs);await br.close()
asyncio.run(main())
