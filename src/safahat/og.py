# يرسم صورة المشاركة (1200×630) لكل حلقة من manifest-*.json التي يكتبها gen.js
# الاستعمال: python3 src/safahat/og.py <مجلد الخطوط> [معرّف حلقة واحدة]
import asyncio, json, sys, pathlib, html, re
from playwright.async_api import async_playwright

HERE = pathlib.Path(__file__).parent
FONTS = pathlib.Path(sys.argv[1]).resolve()
ONLY = sys.argv[2] if len(sys.argv) > 2 else None
ORDW = ['الأولى','الثانية','الثالثة','الرابعة','الخامسة','السادسة','السابعة','الثامنة','التاسعة','العاشرة','الحادية عشرة','الثانية عشرة','الثالثة عشرة','الرابعة عشرة','الخامسة عشرة','السادسة عشرة','السابعة عشرة','الثامنة عشرة','التاسعة عشرة','العشرون','الحادية والعشرون','الثانية والعشرون','الثالثة والعشرون','الرابعة والعشرون','الخامسة والعشرون','السادسة والعشرون','السابعة والعشرون','الثامنة والعشرون','التاسعة والعشرون','الثلاثون','الحادية والثلاثون','الثانية والثلاثون','الثالثة والثلاثون']

KEEP=['رضي الله عنهما','رضي الله عنها','رضي الله عنه','رسول الله','الشيخ ابن باز','صلاة الكسوف','صلاة العيد','صلاة الجمعة']
GLUE=r'(?:(?<=[\s\u00A0])|^)(لا|في|إلى|على|عن|من|حتى|أن|أو|ثم|قبل|بعد|حين|عند|التي|الذين|ولا|ولو|وفي|وإلى|ومن|وعلى|وأن|وحتى|إن|وإن|فإن|إذا|وإذا|مع|أي|كما|أما|وأما|يوم|قال|غير|فما|فهل|فكم|فماذا|هل|ما|كم|أم|أنك|بأنه|مثل|صلاة|يبدو) '
def glue(t):
    for k in KEEP: t=t.replace(k,k.replace(' ','\u00A0'))
    t=re.sub(r'(\S+)\s(عشر|عشرة)\s(\S+)',lambda m:m.group(1)+'\u00A0'+m.group(2)+'\u00A0'+m.group(3),t)
    t=re.sub(r'\s+ﷺ','\u00A0ﷺ',t)
    return re.sub(GLUE,lambda m:m.group(1)+'\u00A0',t)

# كلمة مقتبسة في أول السؤال مثل «دعهما» تبرز بلون وخط مختلفين (طلبه حميد 14 ديسمبر 2026)
def kw(h): return re.sub(r'^(«[^»]+»)\s*', r'<span class="kw">\1</span><br>', h)

# أسطر السؤال المحددة سلفًا (askLines) بلا كسر وسط عبارة
# askHl: السطر الأخير سؤال قصير يبرز بخط أميري ولون الحلقة حتى لا يبدو قصره خللًا (طلبه حميد 16 ديسمبر 2026، الحلقة ٢٣)
def hl(h): return '<span class="qh">'+h+'</span>'
def lines(L, last_hl=False):
    if last_hl: return lines(L[:-1]) + '<br>' + hl(html.escape(L[-1]))
    return lines0(L)
def lines0(L): L=[re.sub(r'\{\{(.+?)\}\}',r'\1',x) for x in L]; return '<br>'.join(('<span class="kw">'+html.escape(x)+'</span>') if i==0 and re.fullmatch(r'«[^»]+»',x) else '<span style="white-space:nowrap">'+html.escape(x).replace('ﷺ','<span class="saw">ﷺ</span>')+'</span>' for i,x in enumerate(L))

# زر التشغيل يبتعد عن الرسم إن كان يغطيه (الحلقة ٢٦: كان يغطي المصحف)
PLAY={'tilawa':'<style>.play{left:16px!important;bottom:16px!important;width:62px!important;height:62px!important;margin:0!important}.play svg{width:28px}</style>','tarawih':'<style>.play{left:12px!important;bottom:14px!important;width:52px!important;height:52px!important;margin:0!important}.play svg{width:24px}</style>'}
def page(m):
    sub = 'مفتاح الصلاة · أحكام الطهارة' if m['section'] == 'tahara' else 'سلسلة في أحكام الصلاة'
    f = FONTS.as_uri()
    e = html.escape
    return f"""<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><style>
@font-face{{font-family:Tajawal;font-weight:700;src:url({f}/tajawal-arabic-700-normal.woff2)}}
@font-face{{font-family:Tajawal;font-weight:900;src:url({f}/tajawal-arabic-900-normal.woff2)}}
@font-face{{font-family:Amiri;font-weight:700;src:url({f}/amiri-arabic-700-normal.woff2)}}
@font-face{{font-family:Amiri;font-weight:400;src:url({f}/amiri-arabic-400-normal.woff2)}}
*{{box-sizing:border-box}}
body{{margin:0;width:1200px;height:630px;overflow:hidden;position:relative;color:#3B2416;font-family:Tajawal;
background:radial-gradient(120% 90% at 70% 20%,#FBF4E8,#F1E2C9);--a:{m['accent']}}}
.txt{{position:absolute;right:70px;top:0;bottom:0;width:650px;display:flex;flex-direction:column;justify-content:center;align-items:flex-start}}
@font-face{{font-family:Shiar;font-weight:700;src:url({(pathlib.Path(__file__).resolve().parents[1] / 'shiar/shiar.woff2').as_uri()})}}
.ser{{font:700 60px/1.2 Shiar,Amiri,serif;display:flex;align-items:baseline;gap:18px;white-space:nowrap}}
.ser small{{font:900 23px Tajawal;color:#7A5A44;background:linear-gradient(transparent 55%,rgba(240,140,60,.35) 55% 92%,transparent 92%);padding:0 4px}}
.no{{margin:22px 0 10px;font:900 26px Tajawal;color:#fff;background:var(--a);border-radius:999px;padding:4px 22px}}
h1{{font:700 100px/1.3 Amiri,serif;color:var(--a);margin:0 0 8px;white-space:nowrap}}
.ask{{font:700 31px/1.55 Tajawal;border-inline-start:6px solid var(--a);padding-inline-start:16px;max-width:620px;text-wrap:balance}}
.saw{{font-family:Amiri,serif}}
.qh{{display:inline-block;margin-top:4px;white-space:nowrap;font:700 46px/1.15 Amiri,serif;color:var(--a);background:linear-gradient(transparent 60%,color-mix(in srgb,var(--a) 18%,transparent) 60% 92%,transparent 92%);padding:0 6px}}
.kw{{display:inline-block;margin-bottom:6px;font:700 52px/1.1 Amiri,serif;color:#D9541A;text-shadow:0 2px 0 rgba(255,255,255,.7);background:linear-gradient(transparent 58%,rgba(240,140,60,.28) 58% 90%,transparent 90%);padding:0 6px;margin-inline-end:4px}}
.pos{{position:absolute;left:92px;top:62px;width:300px;height:500px;border-radius:26px;overflow:hidden;border:7px solid var(--a);box-shadow:0 22px 40px rgba(60,30,10,.28);transform:rotate(-3deg);background:#000}}
.pos img{{width:100%;height:100%;object-fit:cover;object-position:top;display:block}}
.play{{position:absolute;left:50%;bottom:34px;width:84px;height:84px;margin-left:-42px;border-radius:50%;background:var(--a);opacity:.93;display:grid;place-items:center;box-shadow:0 8px 20px rgba(0,0,0,.25)}}
</style>{PLAY.get(m['id'],'')}</head><body>
<div class="txt"><div class="ser">أرِحنا بها <small>{sub}</small></div>
<div class="no">الحلقة {ORDW[m['n']-1]}</div><h1 id="t">{e(m['title'])}</h1>
<div class="ask" id="q">{lines(m['askLines'], m.get('askHl')) if m.get('askLines') else kw(e(glue(m['ask'])).replace('ﷺ','<span class="saw">ﷺ</span>'))}</div></div>
<div class="pos"><img src="{pathlib.Path(m['poster']).as_uri()}"><div class="play"><svg width="38" height="38" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="#fff"/></svg></div></div>
</body></html>"""

FIT = """() => {
 const t=document.getElementById('t'); let s=100; while(t.scrollWidth>650 && s>56){s-=2;t.style.fontSize=s+'px';}
 const q=document.getElementById('q'); let z=31; while(q.offsetHeight>150 && z>24){z-=1;q.style.fontSize=z+'px';}
 return {title:s, ask:z, askH:q.offsetHeight};
}"""

async def main():
    items = []
    for f in sorted(HERE.glob('manifest-*.json')):
        items += json.loads(f.read_text())
    if ONLY: items = [m for m in items if m['id'] == ONLY]
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--allow-file-access-from-files'])
        pg = await b.new_page(viewport={'width': 1200, 'height': 630}, device_scale_factor=1)
        tmp = HERE / '_og.html'
        for m in items:
            tmp.write_text(page(m))
            await pg.goto(tmp.as_uri())
            await pg.evaluate('document.fonts.ready')
            r = await pg.evaluate(FIT)
            await pg.screenshot(path=m['out'], type='jpeg', quality=88)
            print(m['id'], r)
        tmp.unlink()
        await b.close()

asyncio.run(main())
