import asyncio,base64,json,sys
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        br=await p.chromium.launch(args=['--allow-file-access-from-files']);pg=await br.new_page(viewport={'width':1080,'height':1920});errs=[]
        pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:errs.append(m.text) if m.type=='error' else None)
        await pg.goto('file:///home/claude/ep14/build/scene.html')
        await pg.evaluate("Promise.all([document.fonts.load('900 60px Taj'),document.fonts.load('700 60px Taj'),document.fonts.load('900 60px Kufi'),document.fonts.load('700 60px Amiri'),document.fonts.load('400 60px Amiri')])")
        await pg.evaluate("render(0)")
        I=await pg.evaluate("INFO");PG={a:(b,c) for a,b,c in I['PAGES']}
        sel=json.loads(sys.argv[1]) if len(sys.argv)>1 else None
        T=[('00_cover',0.5)]
        for k,(a,b) in PG.items():
            T.append((k,b-0.35))
        T.append(('zz_card',I['CARD0']+1.5))
        T+= [('4e_mid',(PG['4e'][0]+PG['4e'][1])/2-0.4)]
        if sel: T=[x for x in T if x[0] in sel]
        for n,t in T:
            d=await pg.evaluate(f"(render({t}),document.getElementById('c').toDataURL('image/jpeg',0.9))")
            open(f'st/{n}.jpg','wb').write(base64.b64decode(d.split(',')[1]))
        print(errs[:5],len(T),'TOTAL',I['TOTAL'])
        await br.close()
asyncio.run(main())
