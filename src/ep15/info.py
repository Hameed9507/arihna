import asyncio,json
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        br=await p.chromium.launch(args=['--allow-file-access-from-files']);pg=await br.new_page()
        await pg.goto('file:///home/claude/ep15/build/scene.html');await pg.evaluate("render(30)")
        I=await pg.evaluate("INFO")
        I['TAPS']=await pg.evaluate("[W_('q',2),W_('q',4),W_('1a',7),W_('1a',5),W_('1b',4),W_('4a',3),W_('4a',6),W_('5b',3),W_('5b',6),byId('5c').t0+0.15,W_('6d',1)]")
        I['CHECK']=await pg.evaluate("[W_('1f',3),W_('2c',5)]")
        I['CLOCK']=await pg.evaluate("[[W_('1d',4),1.4],[W_('2b',5),1.2]]")
        I['RING']=await pg.evaluate("[W_('6a',2),W_('6b',0)+0.4]")
        I['WALK']=await pg.evaluate("[[1.0,W_('o1',5)+0.6],[STEPSTART[5],W_('5b',2)]]")
        I['HEADS']=await pg.evaluate("PAGES.filter(p=>p.k==='d').map(p=>byId(p.id).t0)")
        json.dump(I,open('info.json','w'));await br.close()
asyncio.run(main())
