import asyncio,base64,json,sys,os
from playwright.async_api import async_playwright
col=sys.argv[1] if len(sys.argv)>1 else 'cocoa'; only=sys.argv[2].split(',') if len(sys.argv)>2 else None
async def main():
    async with async_playwright() as p:
        br=await p.chromium.launch(args=['--allow-file-access-from-files']);pg=await br.new_page(viewport={'width':1080,'height':1920});errs=[]
        pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:errs.append(m.text) if m.type=='error' else None)
        await pg.goto('file://'+os.path.abspath('scene.html'))
        await pg.evaluate("Promise.all([document.fonts.load('900 60px Taj'),document.fonts.load('700 60px Taj'),document.fonts.load('900 60px Kufi'),document.fonts.load('700 60px Amiri'),document.fonts.load('400 60px Amiri')])")
        await pg.evaluate(f"setColor('{col}');render(0)")
        I=await pg.evaluate("INFO");F=I['F']
        SS=I['STEPSTART'];nxt=lambda b:min([x for x in SS if x and x>b-0.01]+[1e9])
        T=[('00_cover',0.5)]+[(k,min(b-0.35,nxt(b)-0.75)) for k,a,b in I['PAGES']]
        T+=[('6a_mid',F['a6']+0.45),('6b_mid',(F['b6']+F['b6e'])/2),('7d_mid',F['d7']+0.5),('zz_card',I['CARD0']+2.0)]
        if only: T=[x for x in T if x[0] in only]
        os.makedirs(f'st_{col}',exist_ok=True)
        for n,t in T:
            d=await pg.evaluate(f"(render({t}),document.getElementById('c').toDataURL('image/jpeg',0.9))")
            open(f'st_{col}/{n}.jpg','wb').write(base64.b64decode(d.split(',')[1]))
        print(errs[:5],len(T),'TOTAL',I['TOTAL'])
        await br.close()
asyncio.run(main())
