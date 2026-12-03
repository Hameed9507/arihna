import asyncio,json
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        br=await p.chromium.launch(args=['--allow-file-access-from-files']);pg=await br.new_page()
        await pg.goto('file:///home/claude/ep14/build/scene.html');await pg.evaluate("render(30)")
        I=await pg.evaluate("INFO");I['O1']=await pg.evaluate("[W_('o1',3),W_('o2',0)+0.6]");I['TILE']=await pg.evaluate("[W_('2c',1),W_('2c',5),W_('3a',8),W_('3a',9),W_('3c',2),W_('4c',3),W_('4d',3),W_('4e',3),W_('5b',1)]")
        json.dump(I,open('info.json','w'));await br.close()
asyncio.run(main())
