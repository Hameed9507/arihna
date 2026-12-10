import asyncio,base64,json,sys,os
from playwright.async_api import async_playwright
EXTRA=json.loads(sys.argv[1]) if len(sys.argv)>1 else []
async def main():
    async with async_playwright() as p:
        br=await p.chromium.launch(args=['--allow-file-access-from-files']);pg=await br.new_page(viewport={'width':1080,'height':1920});errs=[]
        pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:errs.append(m.text) if m.type=='error' else None)
        await pg.goto('file://'+os.path.abspath('scene.html'))
        await pg.evaluate("Promise.all([document.fonts.load('900 60px Taj'),document.fonts.load('700 60px Taj'),document.fonts.load('900 60px Kufi'),document.fonts.load('700 60px Amiri'),document.fonts.load('400 60px Amiri'),document.fonts.load('400 60px AQ')])")
        I=await pg.evaluate("(render(0),INFO)")
        T=[('00_cover',0.5)]+[(k,b-0.75) for k,a,b in I['PAGES']]+[('zz_card',I['CARD0']+2.0)]
        for n,expr in EXTRA: T.append((n,await pg.evaluate(expr)))
        T.sort(key=lambda x:x[1])
        os.makedirs('st',exist_ok=True)
        for f in os.listdir('st'): os.remove('st/'+f)
        for i,(n,t) in enumerate(T):
            d=await pg.evaluate(f"(render({t}),document.getElementById('c').toDataURL('image/jpeg',0.88))")
            open(f'st/{i:02d}_{n}.jpg','wb').write(base64.b64decode(d.split(',')[1]))
        print(errs[:5],len(T),'TOTAL',round(I['TOTAL'],1))
        await br.close()
asyncio.run(main())
