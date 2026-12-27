# يضيف الحلقة ١٠ «أخطاء شائعة في الطهارة» إلى data.js ثم الأسطر نفسها إلى tahara/index.html، وبها يكتمل القسم (لا يُستعمل gen.py publish)
# النص يُقرأ حرفيًّا من madda.json (النسخة المعتمدة 27 ديسمبر 2026). يُشغَّل مرة واحدة من جذر المستودع: python3 src/tahara/ep10/site.py <الثواني>
import json, pathlib, re, sys
S = '\u00A0'; D = json.loads(pathlib.Path('src/tahara/ep10/madda.json').read_text(encoding='utf8')); SEC = int(sys.argv[1])
rd = lambda f: pathlib.Path(f).read_text(encoding='utf8'); wr = lambda f, t: pathlib.Path(f).write_text(t, encoding='utf8')
js = lambda s: "'" + s.replace('\\', '\\\\').replace("'", "\\'").replace('\n', '\\n') + "'"
L = lambda a: '[' + ','.join(js(x) for x in a) + ']'
def nb(t):
    for k in ['رضي الله عنها', 'رضي الله عنه', 'الشيخ ابن باز', 'الشيخ ابن عثيمين', 'رحمه الله', 'رسول الله', 'رواه مسلم (', 'أبي هريرة', 'أبا هريرة', 'فقه العبادات', 'ثلاث غسلات', 'غسلة واحدة', 'مرة واحدة', 'أفتى الشيخ', '٣ لترات', '٧٥٠ مل', '(ص ١١٨)', 'المربع الدرس ٥', 'الفتاوى ١٠/١٠٣)', 'الفتاوى ١٠/١٣٨)', 'و٣١٥١٧ و٩٤٦٣)', 'الموضع في القدم', 'غسل عضو', 'سبحان الله', 'واحذر الإسراف في الماء', 'الأحاديث النبوية']: t = t.replace(k, k.replace(' ', S))
    return t.replace('باز رحمه', 'باز' + S + 'رحمه').replace('عثيمين رحمه', 'عثيمين' + S + 'رحمه').replace(' ﷺ', S + 'ﷺ')
# ربط العبارات التي لا يحسن أن ينكسر السطر في وسطها (المراجعة الشاملة 27 ديسمبر 2026): النصوص نفسها والمسافات وحدها غير منقسمة
def tie(t, ks):
    for k in ks: t = re.sub(('[ ' + S + ']').join(re.escape(w) for w in k.split(' ')), lambda m: m.group(0).replace(' ', S), t)
    return t
TN = ['للشيخ ابن عثيمين', 'فلا يلزم خلعها', 'وخلعها احتياطًا حسن', 'الماء العضو', 'يُزاد عليها', 'يكن له جسم', 'كان له جسم', 'ووضوؤه صحيح', 'في شيء منه', 'نسي شيئًا', 'أما الرأس فيُمسح مرة واحدة', 'أما الرأس فيُمسح', 'والثلاث أكمل', 'لا بعدد غَرفات الماء', 'يمر الماء تحتها', 'من فرغ من وضوئه', 'قال: يا رسول الله', 'وأنت تصلي', 'في ثوب طفلتك', 'فاغسل الموضع', 'شككت في غسل عضو', 'مرور الماء عليها', 'يتوضأ بالمد', 'ويغتسل بالصاع', 'إلى خمسة أمداد', 'أن رجلًا توضأ فترك', 'موضع ظفر على قدمه', 'فأبصره النبي ﷺ فقال:', 'ارجع فأحسن وضوءك', 'بقدر الظفر', 'وما بين أصابعك', 'فاغسل يدك كلها', 'أطراف الأصابع', 'بغسل كفيك', 'أن يطول الوقت', 'أعد ما بعده', 'فاخرج من صلاتك', 'ثم صلِّ', 'كثير الشك', 'فامسح رأسك', 'أنك نسيت', 'أو كانت يدك رطبة', 'فاغسل ما أصاب يدك']
TQ = ['قصصت أظفارك', 'فلماذا تصلي بوضوئك', 'تفعل بعدها', 'من أطراف الأصابع', 'وعمّهما الماء', 'فما الذي يلزمك', 'والأظفار من اليد', 'فما المقصود بموضع الظفر', 'يمر الماء تحتها وأنت تتوضأ', 'وأنت تتوضأ', 'فما حكم خلعها', 'هل مسحت رأسك', 'كان النبي ﷺ يتوضأ', 'كما في حديث أنس رضي الله عنه', 'ثوب طفلتك', 'موضع البول المبتل', 'سواء جفت يداك أم لم تجفا', 'فلا يُعاد الوضوء', 'منها للصلاة', 'فتكرار المسح', 'باليدين كلتيهما', 'ماء الوضوء', 'فقال له النبي ﷺ', 'لم يلزم خلعها', 'وخلعها احتياطًا حسن', 'يتوضأ بالمد', 'والمد ربع الصاع', 'فتنتقل إلى مسح الرأس']
nb0 = nb
def nb(t): return tie(nb0(t), TN)
def nq(t): return tie(nb0(t), TQ)
B = 'أفتى بذلك الشيخ ابن باز رحمه الله'
items = [a + ': ' + b for a, b, _ in D['items']]; assert len(items) == 8   # أرقام الفتاوى للمراجعة ولا تظهر في الصفحة
notes = []
for h, x in D['notes']:
    x = re.sub('(' + B + r') \([^)]*\)$', r'\1', x); parts = re.split(r'\. ', x)
    notes.append('\n\n'.join([h] + parts) if h else '\n'.join(parts))
assert len(notes) == 9
Q = D['quiz']; assert len(Q) == 10 and all(len(q[1]) == 3 for q in Q)
ask = D['share']; assert len(ask) == 3
# بطاقة السؤال أعلى الصفحة بنص الغلاف المعتمد: سطران متساويان بتطويل خفيف كصورة المشاركة (طلبه حميد 27 ديسمبر 2026)
K = 'ـ'; al = ['قد تكفي' + K*5 + 'ك غس' + K*4 + 'لة واح' + K*5 + 'دة', 'وقد لا تكفيك ثلاث غسلات', 'فما الفرق؟']
entry = (" {id:'akhta-tahara',n:10,title:'أخطاء شائعة في الطهارة',ask:" + js(' '.join(ask)) + ",askLines:" + L(al) + ",askQ:true,share:" + js('\n'.join(ask)) +
  ",count:'ثمانية أحكام',accent:'#0063E6',btn:'#0058CC',ready:true,sec:%d,edu:'ep10-edu.mp4',poster:'ep10.jpg',\n" % SEC +
  "  head:" + js(nb(D['head'])) + ",by:" + js(nb(B)) + ",\n  items:" + L([nb(x) for x in items]) + ",\n  notes:" + L([nb(x) for x in notes]) + ",\n  src:" + js(nb(D['src'])) + "},\n")
quiz = " 'akhta-tahara':[\n" + ''.join("  {q:%s,o:%s,x:%s},\n" % (js(nq(q)), L([nb0(z) for z in o]), js(nq(x))) for q, o, x in Q) + " ],\n"
SOON = " {id:'akhta-tahara',n:10,title:'أخطاء شائعة في الطهارة',ready:false},\n"
def sub(f, a, b, n=1): t = rd(f); assert t.count(a) == n, (f, t.count(a), a[:70]); wr(f, t.replace(a, b))
for f in ['src/tahara/data.js', 'tahara/index.html']:
    sub(f, SOON, entry); t = rd(f)
    i = t.index('const QUIZ={'); j = t.index('\n};', i) + 1; assert t[:j].rstrip().endswith(','); wr(f, t[:j] + quiz + t[j:])
H = 'tahara/index.html'
# آيباد بالطول: اسم باب العاشرة أعرض من بابه
sub(H, '@media(min-width:760px){.arc:last-child{flex:1 1 10px}}', '@media(min-width:760px){.arc:last-child{flex:1 1 10px}}@media(min-width:760px) and (max-width:1099px){.arc b{font-size:12px}.arc:last-child b{margin-inline:-4px;max-width:none}.marc .arc:last-child b{margin-inline:auto;max-width:5em}}')
sub(H, 'المتاح الآن تسع حلقات من عشر', 'اكتملت الحلقات العشر بحمد الله')
sub(H, '<summary>خطة الحلقات العشر</summary><h4>متاح الآن</h4>', '<summary>الحلقات العشر</summary>')
sub(H, '<li class="on">الاستنجاء وإزالة النجاسة</li></ol><h4>الحلقات القادمة</h4><ol start="10"><li>أخطاء شائعة في الطهارة</li></ol>', '<li class="on">الاستنجاء وإزالة النجاسة</li><li class="on">أخطاء شائعة في الطهارة</li></ol>')
sub(H, 'تُضاف الحلقات الجديدة إلى هذه الصفحة تباعًا والرابط لا يتغير.</footer>', '</footer>')
# آخر حلقة في القسم تقود إلى أول حلقة في «أحكام الصلاة»
sub(H, "vid.addEventListener('ended',()=>{\n const i=ready.indexOf(cur), nx=ready[i+1];\n $('endtxt').textContent=nx?", "// بعد الحلقة العاشرة تبدأ «أحكام الصلاة» بحلقتها الأولى\nfunction nSec(e){return e===EPS[EPS.length-1]?{title:'شروط الصلاة',href:new URL('../shurut/',BASE).href}:undefined;}\nvid.addEventListener('ended',()=>{\n const i=ready.indexOf(cur), nx=ready[i+1]||nSec(cur);\n $('endtxt').textContent=nx&&nx.href?'بحمد الله اكتملت حلقات أحكام الطهارة':nx?")
sub(H, "if(nx)$('endnext').textContent='شاهد الحلقة التالية · '+nx.title;", "if(nx)$('endnext').textContent=(nx.href?'ابدأ أحكام الصلاة · ':'شاهد الحلقة التالية · ')+nx.title;")
sub(H, "const i=ready.indexOf(cur);if(ready[i+1])select(ready[i+1].id,true);});", "const i=ready.indexOf(cur);if(ready[i+1])select(ready[i+1].id,true);else if(nSec(cur))location.href=nSec(cur).href;});")
sub(H, "const i=ready.indexOf(QS.e), nx=ready[i+1];", "const i=ready.indexOf(QS.e), nx=ready[i+1]||nSec(QS.e);")
sub(H, " const nx=ready[ready.indexOf(QS.e)+1];\n $('qbody').innerHTML=`<div class=\"qmiss\">", " const nx=ready[ready.indexOf(QS.e)+1]||nSec(QS.e);\n $('qbody').innerHTML=`<div class=\"qmiss\">")
sub(H, 'id="qgo">شاهد الحلقة التالية · ', 'id="qgo">${nx.href?\'ابدأ أحكام الصلاة\':\'شاهد الحلقة التالية\'} · ', rd(H).count('id="qgo">شاهد الحلقة التالية · '))
sub(H, 'id="qgo2">شاهد الحلقة التالية · ', 'id="qgo2">${nx.href?\'ابدأ أحكام الصلاة\':\'شاهد الحلقة التالية\'} · ')
sub(H, "function watchNext(nx){\n", "function watchNext(nx){\n if(nx.href){location.href=nx.href;return;}\n")
sub(H, r"/^(أفتى|وهذا\sالمعنى)/", r"/^(أفتى|وهذا\sالمعنى|من\sكلام)/")
G = 'src/safahat/gen.js'
sub(G, "t.length >= 24 ? ' xlongt'", "t.length >= 22 ? ' xlongt'")
sub(G, "const tahLine = n => n === 1 ?", "const tahLine = n => n === 10 ? 'عشر حلقات كاملة' : n === 1 ?")
sub(G, "    h = must(h, 'تُضاف الحلقات الجديدة", "    if (!si) h = must(h, 'تُضاف الحلقات الجديدة")
sub(G, "${arrow(next, '', 'الحلقة التالية', AR_L)}", "${si && !next && e === EPS[EPS.length - 1] ? `<a class=\"arrow\" href=\"../../shurut/\" data-l=\"التالية\" aria-label=\"الحلقة التالية: شروط الصلاة\">${AR_L}</a>` : arrow(next, '', 'الحلقة التالية', AR_L)}")
# تنسيق الأسطر في صفحة هذه الحلقة وحدها: على الجوال ينزل زر المشاركة إلى زاوية البطاقة فيتسع السطر ولا تنفرد كلمة
CSS10 = ".pfold li{text-wrap:balance}@media(max-width:600px){.rvlist li,.rvnotes li{position:relative}.rvlist li .zsh,.rvnotes li:not(.kf) .zsh{position:absolute;inset-inline-end:8px;bottom:8px;margin:0}.rvlist .rby{font-size:min(14px,3.6vw);padding-inline-end:36px}.rvnotes li>i{display:none}.rvnotes li:not(.kf) .np>:last-child{padding-bottom:28px}.rvnotes li.kf{gap:6px}.rvnotes li.kf summary{gap:4px;font-size:16px}.rvnotes li.kf .np{margin-inline:0 -40px}}"
sub(G, "    fs.writeFileSync(path.join(dir, 'index.html'), secsFix(h));", "    if (e.id === 'akhta-tahara') h = must(h, '</head>', '<style>" + CSS10 + "</style></head>');\n    fs.writeFileSync(path.join(dir, 'index.html'), secsFix(h));")
# نتيجة «إعادة الأخطاء» في صفحات الطهارة وحدها، فلا يتغير كود صفحات «أحكام الصلاة»
sub(G, "  h = must(h, '</head>', `<!--ziyada--><style>", "  if (h.includes('function nSec(')) { h = must(h, \" const nx=ready[ready.indexOf(QS.e)+1];\\n const msg=\", \" const nx=ready[ready.indexOf(QS.e)+1]||nSec(QS.e);\\n const msg=\"); h = h.split('id=\"qgo\">شاهد الحلقة التالية · ').join('id=\"qgo\">${nx.href?\\'ابدأ أحكام الصلاة\\':\\'شاهد الحلقة التالية\\'} · '); }\n  h = must(h, '</head>', `<!--ziyada--><style>")
sub('src/ziyada/sila.js', "  'istinja': ['nawaqid-wudu'],\n", "  'istinja': ['nawaqid-wudu'],\n  'akhta-tahara': ['sifat-wudu'],\n")
sub('src/bahth/ibarat.js', "  // ٢٨ التيمم\n", """  // مفتاح الصلاة ١٠: أخطاء شائعة في الطهارة
  [['قص الأظافر بعد الوضوء', 'هل قص الأظفار ينقض الوضوء'], [['akhta-tahara', 'قص الأظفار بعد الوضوء:']]],
  [['الكلام أثناء الوضوء', 'تكلمت وأنا أتوضأ'], [['akhta-tahara', 'الكلام أثناء الوضوء:']]],
  [['هل الجنب نجس'], [['akhta-tahara', 'بدن الجنب:']]],
  [['مسحت ذراعي بيد مبلولة'], [['akhta-tahara', 'الفرق بين غسل العضو ومسحه:']]],
  [['الوضوء بالساعة', 'هل أخلع الساعة عند الوضوء'], [['akhta-tahara', 'الساعة في اليد:']]],
  [['كم مرة أغسل في الوضوء', 'الإسراف في ماء الوضوء'], [['akhta-tahara', 'عدد الغسلات والاقتصاد في الماء:']]],
  [['شككت بعد الوضوء', 'وسواس الوضوء'], [['akhta-tahara', 'الشك بعد الفراغ من الوضوء:']]],
  [['المناكير والوضوء', 'طلاء الأظافر والوضوء'], [['akhta-tahara', 'طلاء الأظفار:']]],
  [['مقدار المد والصاع', 'كم المد', 'كم الصاع'], [['akhta-tahara', 'ملء كفي إنسان']]],
  [['لمعة لم يصلها الماء', 'مكان جاف بعد الوضوء'], [['akhta-tahara', 'بقي في عضوك موضع']]],
  [['شككت أثناء الوضوء'], [['akhta-tahara', 'كان مجرد خاطر']]],
  [['نسيت مسح رأسي'], [['akhta-tahara', 'نسيت مسح رأسك']]],
  [['التنشيف بعد الوضوء', 'المنشفة بعد الوضوء'], [['akhta-tahara', 'هل تنشف أعضاءك']]],
  // ٢٨ التيمم
""")
W = 'src/ziyada/waraqa.js'
sub(W, "istinja: 'ts' }", "istinja: 'ts', 'akhta-tahara': 'tq ts tk' }"); sub(W, "FLOW = { istinja: 11.5 }", "FLOW = { istinja: 11.5, 'akhta-tahara': 11 }")
sub('sitemap.xml', "/arihna/tahara/istinja/</loc><lastmod>2026-12-27</lastmod></url>\n", "/arihna/tahara/istinja/</loc><lastmod>2026-12-27</lastmod></url>\n <url><loc>https://hameed9507.github.io/arihna/tahara/akhta-tahara/</loc><lastmod>2026-12-27</lastmod></url>\n")
print('\n'.join(items)); print(); print('\n--\n'.join(notes))
