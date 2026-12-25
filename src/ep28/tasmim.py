# تعديلات تصميم الحلقة ٢٨ بعد مراجعة الصور (٢٥ ديسمبر). لا يتغير بها شكل الحلقات المنشورة
import pathlib
def sub(f,L):
    p=pathlib.Path(f); t=p.read_text(encoding='utf-8')
    for a,b in L: assert t.count(a)==1,(f,t.count(a),a[:80]); t=t.replace(a,b)
    p.write_text(t,encoding='utf-8')
sub('index.html',[
 # تذكّر: «جزء من حديث رواه» مصدر كـ«رواه»، و«قصة…» عنوان في سطر وحده
 (r"\s*((?:رواه|متفق).*)$/);return m?`<li class=\"hd\"><i></i><span>${m[1]?`<em class=\"by\">${fmt(m[1])}</em>`:''}".replace('\\"','"'),
  r"\s*((?:(?:جزء\sمن\sحديث\s)?رواه|متفق).*)$/);return m?`<li class=\"hd\"><i></i><span>${m[1]?`<em class=\"by${/^قصة/.test(m[1])?' ti':''}\">${fmt(m[1])}</em>`:''}".replace('\\"','"')),
 (".rvnotes li.hd .by{font-style:normal;color:var(--ink)}\n",".rvnotes li.hd .by{font-style:normal;color:var(--ink)}\n.rvnotes li.hd .ti{display:block;margin-bottom:5px;font-weight:900}\n"),
 # بطاقة الحلقة الجديدة: السؤال هو الأبرز (hookQ)
 ('<a class="newep" href','<a class="newep${e.hookQ?\' hq\':\'\'}" href'),
 (".newep small{font:700 16px/1.5 Tajawal;color:var(--soft)}\n",".newep small{font:700 16px/1.5 Tajawal;color:var(--soft)}\n.newep.hq strong{font-size:19px;color:var(--ink)}.newep.hq small{font:900 24px/1.5 Tajawal;color:light-dark(var(--c),color-mix(in srgb,var(--c) 55%,#fff))}\n"),
 ("askHl:true,share:'استأذن","askHl:true,askQ:true,share:'استأذن"),
 ("hook:['أذن له ثم دعاه','فماذا سأله؟'],","hook:['أذن له ثم دعاه','فماذا سأله؟'],hookQ:true,"),
])
sub('src/ep28/site.py',[
 (',askHl:true,share:"',',askHl:true,askQ:true,share:"'),
 ("hook:['أذن له ثم دعاه','فماذا سأله؟'],","hook:['أذن له ثم دعاه','فماذا سأله؟'],hookQ:true,"),
])
sub('src/safahat/gen.js',[
 ("const askLinesHtml = L => L.map((x, i) => `<span class=\"al\">","// askQ: السطر الأخير (السؤال) بلون الحلقة وأكبر قليلًا (اعتمده حميد 25 ديسمبر 2026، الحلقة ٢٨)\nconst askLinesHtml = (L, q) => L.map((x, i) => `<span class=\"al\"${q && i === L.length - 1 ? ' style=\"display:inline-block;margin-top:5px;font-weight:900;font-size:1.16em;color:var(--accent)\"' : ''}>"),
 ("askLinesHtml(e.askLines)","askLinesHtml(e.askLines, e.askQ)"),
])
print('ok')
