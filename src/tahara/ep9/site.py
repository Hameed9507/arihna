# يضيف الحلقة ٩ «الاستنجاء وإزالة النجاسة» إلى data.js ثم الأسطر نفسها إلى tahara/index.html (لا يُستعمل gen.py publish)
# النص يُقرأ حرفيًّا من madda.txt (النسخة الثانية المعتمدة 27 ديسمبر 2026). يُشغَّل مرة واحدة من جذر المستودع.
import pathlib, re
S = '\u00A0'; M = pathlib.Path('src/tahara/ep9/madda.txt').read_text(encoding='utf8')
rd = lambda f: pathlib.Path(f).read_text(encoding='utf8'); wr = lambda f, t: pathlib.Path(f).write_text(t, encoding='utf8')
js = lambda s: "'" + s.replace('\\', '\\\\').replace("'", "\\'").replace('\n', '\\n') + "'"
L = lambda a: '[' + ','.join(js(x) for x in a) + ']'
def sec(a, b): i = M.index(a) + len(a); return M[i:M.index(b, i)].strip()
FN = r' \((?:[0-9]+(?: و)?|وشرح الروض المربع| ?وشرح الروض المربع)+\)'   # أرقام الفتاوى للمراجعة ولا تظهر في الصفحة
def nb(t):
    for k in ['رضي الله عنها', 'رضي الله عنه', 'الشيخ ابن باز', 'رحمه الله', 'رسول الله', 'رواه البخاري (', 'رواه مسلم (', 'فتح الباري', 'لابن حجر', 'أم قيس', 'ابن حجر', 'بنت محصن', 'ثلاث مرات', 'خمس سنوات']: t = t.replace(k, k.replace(' ', S))
    return t.replace('رحمه' + S + 'الله', 'رحمه' + S + 'الله').replace('الشيخ' + S + 'ابن' + S + 'باز رحمه', 'الشيخ' + S + 'ابن' + S + 'باز' + S + 'رحمه').replace(' ﷺ', S + 'ﷺ')
num = lambda t: [x.split('. ', 1)[1] for x in t.split('\n') if re.match(r'^[٠-٩]+\. ', x)]
items = [re.sub(FN + '$', '', x) for x in num(sec('للمراجعة. ويظهر في الموقع تحت كل حكم: أفتى بذلك الشيخ ابن باز رحمه الله)', 'تذكّر\n'))]
assert len(items) == 8 and not any(re.search('[0-9]', x) for x in items), items
B = 'أفتى بذلك الشيخ ابن باز رحمه الله'
raw = num(sec('\nتذكّر\n', '\nالمصادر\n')); assert len(raw) == 7
notes = []
for x in raw:
    x = re.sub(FN + '$', '', x); m = re.match(r'^\(بطاقة تُفتح بالضغط عنوانها: (.*?)\) (.*)$', x)
    head, body = (m[1], m[2]) if m else (None, x)
    # كل جملة تامة في سطر: تُحذف النقطة التي بينها فقط ولا يتغير لفظ
    parts = [p for p in re.split(r'\. ', body)]
    notes.append(('\n\n'.join([head] + parts)) if head else '\n'.join(parts))
assert not any(re.search('[0-9]', x) for x in notes), notes
src = sec('\nالمصادر\n', '\nحلقة ذات صلة')
Q = []
for b in re.split(r'\n\n', sec('والخيارات تُخلط عند العرض)\n', '\nنصوص أضيفت')):
    l = b.strip().split('\n'); assert len(l) == 5 and l[4].startswith('الشرح: '), l
    Q.append((l[0].split('. ', 1)[1].replace('...', '…'), [o[2:] for o in l[1:4]], l[4][7:]))
assert len(Q) == 10
ask = sec('\nسؤال المشاركة\n', '\nعنوان قسم').split('\n'); assert len(ask) == 3
head = sec('عنوان قسم المراجعة\n', '\nالمراجعة (')
import sys; SEC = int(sys.argv[1])
entry = (" {id:'istinja',n:9,title:'الاستنجاء وإزالة النجاسة',ask:" + js(' '.join(ask)) + ",askLines:" + L(ask) + ",askQ:true,share:" + js('\n'.join(ask)) +
  ",count:'ثمانية أحكام',accent:'#0063E6',btn:'#0058CC',ready:true,sec:%d,edu:'ep9-edu.mp4',poster:'ep9.jpg',\n" % SEC +
  "  head:" + js(nb(head)) + ",by:" + js(nb(B)) + ",\n  items:" + L([nb(x) for x in items]) + ",\n  notes:" + L([nb(x) for x in notes]) + ",\n  src:" + js(nb(src)) + "},\n"
  " {id:'akhta-tahara',n:10,title:'أخطاء شائعة في الطهارة',ready:false},\n")
quiz = " 'istinja':[\n" + ''.join("  {q:%s,o:%s,x:%s},\n" % (js(nb(q)), L([nb(z) for z in o]), js(nb(x))) for q, o, x in Q) + " ],\n"
for f in ['src/tahara/data.js', 'tahara/index.html']:
    t = rd(f); assert "id:'istinja'" not in t; i = t.index('const EPS=['); j = t.index('\n];', i) + 1; t = t[:j] + entry + t[j:]
    i = t.index('const QUIZ={'); j = t.index('\n};', i) + 1; assert t[:j].rstrip().endswith(','); t = t[:j] + quiz + t[j:]; wr(f, t)
def sub(f, a, b, n=1): t = rd(f); assert t.count(a) == n, (f, t.count(a), a[:60]); wr(f, t.replace(a, b))
H = 'tahara/index.html'
sub(H, 'المتاح الآن ثماني حلقات من عشر', 'المتاح الآن تسع حلقات من عشر')
sub(H, '<li class="on">التيمم</li></ol><h4>الحلقات القادمة</h4><ol start="9"><li>الاستنجاء وإزالة النجاسة</li>', '<li class="on">التيمم</li><li class="on">الاستنجاء وإزالة النجاسة</li></ol><h4>الحلقات القادمة</h4><ol start="10">')
# «تذكّر»: بطاقة من عدة أسطر، وبطاقة تُفتح بالضغط (كما في «أحكام الصلاة»)، وسطر الفتوى تحت كل حكم. ما ليس فيه سطر جديد يبقى كما كان
sub(H, "const noteLi=t=>{t=glue(t);", "const noteP=t=>{t=glue(t);if(/^(أفتى|وهذا\\sالمعنى)/.test(t))return `<small>${fmt(t)}</small>`;const m=t.match(/^([^«]*)(«[^»]+»)\\s*(رواه.*)$/);return m?`<p>${m[1]?`<em>${fmt(m[1])}</em>`:''}${fmt(m[2])}<small>${m[3]}</small></p>`:`<p class=\"kn\">${fmt(t)}</p>`};\nconst noteLi=t=>{if(t.includes('\\n\\n')){const[h,...b]=t.split('\\n\\n');return `<li class=\"kf\"><i></i><details><summary><span>${fmt(glue(h))}</span></summary><div class=\"np\">${b.map(noteP).join('')}</div></details></li>`;}if(t.includes('\\n'))return `<li><i></i><div class=\"np\">${t.split('\\n').map(noteP).join('')}</div></li>`;t=glue(t);")
sub(H, "<div>${fmt(glue(t))}</div></li>`).join('')}</ol><div class=\"rvnotes\">", "<div>${fmt(glue(t))}${e.by?`<small class=\"rby\">${e.by}</small>`:''}</div></li>`).join('')}</ol><div class=\"rvnotes\">")
sub(H, ".rvnotes li.hd small{", """.rvlist .rby{display:block;margin-top:4px;font:700 14px/1.6 Tajawal;color:var(--soft)}
.rvnotes .np{flex:1;min-width:0}
.rvnotes .np p{margin:0;color:color-mix(in srgb,var(--qa) 60%,#2b1a10);text-wrap:balance}
.rvnotes .np p+p{margin-top:7px;padding-top:7px;border-top:1px dashed var(--line)}
.rvnotes .np p.kn,.rvnotes .np em{color:var(--ink);font-style:normal}
.rvnotes .np small{display:block;margin-top:4px;font:700 14px/1.6 Tajawal;color:var(--soft)}
.rvnotes li.kf{align-items:flex-start}
.rvnotes li.kf i{margin-top:6px}
.rvnotes li.kf details{flex:1;min-width:0}
.rvnotes li.kf summary{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:44px;cursor:pointer;list-style:none;font-weight:900;color:var(--ink)}
.rvnotes li.kf summary::-webkit-details-marker{display:none}
.rvnotes li.kf summary::after{content:'';flex:none;width:10px;height:10px;margin:0 4px 5px;border:solid var(--qa);border-width:0 3px 3px 0;transform:rotate(45deg);transition:transform .25s}
.rvnotes li.kf details[open]>summary::after{transform:rotate(-135deg);margin-bottom:-5px}
.rvnotes li.kf summary:focus-visible{outline:3px solid var(--ink);outline-offset:2px;border-radius:8px}
.rvnotes li.kf .np{margin-inline:-42px -4px;padding:4px 0 6px;font-size:16px}
@media(prefers-color-scheme:dark){.rvnotes .np p:not(.kn){color:color-mix(in oklab,var(--qa) 35%,var(--ink))}}
.rvnotes li.hd small{""")
# عشرة أبواب على الحاسوب لا يسعها عرض 640، والعنوان لا ينزل على إطارها
sub('tahara/index.html', '.arcade{width:min(640px,calc(100vw - 40px));margin-inline:auto}', '.arcade{width:min(900px,calc(100vw - 40px));margin-inline:auto}')
sub('tahara/index.html', '</style>\n<!--bahth-->', '/* الأبواب العشرة ظاهرة كلها على الحاسوب، والعنوان لا ينزل على إطارها */@media(min-width:760px){.phead .marc{margin-top:26px}}\n</style>\n<!--bahth-->')
# باب الحلقة المفتوحة وسط الشريط على اللابتوب (من هذه الحلقة، والسابقة تنتظر إذن حميد)
sub('src/safahat/gen.js', 'e.n>30&&!si?', '(si?e.n>8:e.n>30)?')
sub('src/ziyada/sila.js', "  'tayammum': ['ghusl', 'nawaqid-wudu'],\n", "  'tayammum': ['ghusl', 'nawaqid-wudu'],\n  'istinja': ['nawaqid-wudu'],\n")
sub('src/bahth/ibarat.js', "  // ٢٨ التيمم\n", """  // مفتاح الصلاة ٩: الاستنجاء وإزالة النجاسة
  [['بول على ثوبي', 'نجاسة على الثوب'], [['istinja', 'الثوب والبدن:']]],
  [['التحرز من البول'], [['istinja', 'الحذر من البول:']]],
  [['بول الرضيع', 'بول الصبي', 'طفلي بال علي'], [['istinja', 'الصبي الذي لم يتغذَّ بالطعام:']]],
  [['بول البنت الرضيعة', 'بول الطفلة'], [['istinja', 'إذا تغذى الصبي بالطعام:']]],
  [['بول على السجاد', 'تطهير السجاد', 'كيف أطهر الموكيت'], [['istinja', 'السجاد والموكيت:']]],
  [['هل أستنجي من الريح', 'هل أستنجي بعد النوم', 'متى يجب الاستنجاء'], [['istinja', 'متى يجب الاستنجاء:']]],
  [['الاستنجاء بالمناديل', 'الاستجمار'], [['istinja', 'بماذا يكون الاستنجاء:']]],
  [['الاستنجاء باليد اليمنى'], [['istinja', 'اليد في الاستنجاء:']]],
  [['أشك في خروج قطرات بول', 'وسواس البول'], [['istinja', 'شككت هل خرجت منك']]],
  [['صليت وعلى ثوبي نجاسة', 'اكتشفت نجاسة بعد الصلاة'], [['istinja', 'صليت ثم رأيت على ثوبك']]],
  [['ثوب نجس في الغسالة', 'غسل النجاسة في الغسالة'], [['istinja', 'غسلت ثوبًا نجسًا']]],
  // ٢٨ التيمم
""")
sub('sitemap.xml', "/arihna/tahara/tayammum/</loc><lastmod>2026-12-23</lastmod></url>\n", "/arihna/tahara/tayammum/</loc><lastmod>2026-12-23</lastmod></url>\n <url><loc>https://hameed9507.github.io/arihna/tahara/istinja/</loc><lastmod>2026-12-27</lastmod></url>\n")
print('\n'.join(items)); print(); print('\n--\n'.join(notes)); print(src); print(ask, head)
