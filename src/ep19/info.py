import asyncio,json,os
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        br=await p.chromium.launch(args=['--allow-file-access-from-files']);pg=await br.new_page(viewport={'width':1080,'height':1920})
        await pg.goto('file://'+os.path.abspath('scene.html'));await pg.evaluate("render(0)")
        I=await pg.evaluate("INFO");I["RAINS"]=await pg.evaluate("RAINS");json.dump(I,open("info.json","w"));await br.close()
asyncio.run(main())
