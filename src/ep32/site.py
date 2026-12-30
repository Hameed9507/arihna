# يضيف الحلقة ٣٢ «الأذان والإقامة» وأسئلتها إلى الصفحة الرئيسية (index.html)، ومعها الحلقات ذات الصلة وعبارات البحث وخريطة الموقع
# النص يُقرأ حرفيًّا من madda.json (النسخة الثالثة المعتمدة 29 ديسمبر 2026)
# الاستعمال من جذر المستودع مرة واحدة: python3 src/ep32/site.py <الثواني> ["معرف الحلقة القادمة" "اسمها"]
import pathlib, json, re, sys
S = '\u00A0'; D = json.loads(pathlib.Path('src/ep32/madda.json').read_text(encoding='utf-8')); SEC = int(sys.argv[1]); NEXT = sys.argv[2:4]
P = pathlib.Path('index.html'); H = P.read_text(encoding='utf-8')
js = lambda s: "'" + s.replace('\\', '\\\\').replace("'", "\\'").replace('\n', '\\n') + "'"
L = lambda a: '[' + ','.join(js(x) for x in a) + ']'
# عبارات لا تنقسم على سطرين
TN = ['رضي الله عنه', 'رحمه الله', 'الشيخ ابن باز', 'باز رحمه', 'رسول الله', 'أبو سعيد', 'أبو سعيد الخدري', 'مالك بن الحويرث', 'رواه البخاري (', 'رواه مسلم (', 'ومسلم (', 'صحيح مسلم', 'بلوغ المرام', 'مرة واحدة', 'لكل صلاة',
      'فرض كفاية', 'تكبيرة الإحرام', 'بين يدي', 'واللفظ له', 'يوم القيامة', 'قد قامت الصلاة', 'الله أكبر', 'حي على', 'على الصلاة»', 'على الفلاح', 'إلا الإقامة»', 'وليؤمكم أكبركم»', 'سنة الفجر', 'صلاة الفجر', 'إلا الله', 'لا إله', 'محمدًا رسول', 'فصلاته صحيحة', 'وصلاتهم صحيحة', 'فلا بأس', 'لا حرج', 'فلا حرج', 'في ذلك', 'بلا وضوء', 'أفتى بذلك', 'بيّن ذلك', 'أبعد مكان', 'إليه صوته', 'أبعد ما', 'أن يؤذن', 'ثم يصلي', 'ثم يقيم', 'لها إقامة', 'فارفع صوتك', 'وعليكم بالسكينة', 'حتى تروني»', 'أن يكبر', 'يكبر الإمام', 'وصلِّ الفريضة', 'يشفع الأذان', 'أكبرهم سنًّا', 'بمزدلفة', 'جماعة الرجال', 'عن الباقين', 'شهد له', 'له يوم', 'فما السنة', 'فماذا تفعل', 'أو آخرها', 'قم في', 'الدرس ٧', 'الدرس ١٢', 'الشرح الثاني', 'الروض المربع']
def nb(t):
    for k in TN: t = re.sub(('[ ' + S + ']').join(re.escape(w) for w in k.split(' ')), lambda m: m.group(0).replace(' ', S), t)
    return t.replace(' ﷺ', S + 'ﷺ')
B = 'أفتى بذلك الشيخ ابن باز رحمه الله'; BY = [B] * 8; BY[5] = 'بيّن ذلك الشيخ ابن باز رحمه الله'
ITEMS = [a + ': ' + b for a, b, _ in D['items']]; assert len(ITEMS) == 8   # أرقام الفتاوى للمراجعة ولا تظهر في الصفحة كما هو مبين في ملف المادة المعتمد
# فقرات بطاقات «تذكّر»: تنقسم عند النقطة، إلا ما اتصل معناه فيبقى مع ما قبله (ترتيب البطاقة من صفر: ترتيب الجمل التي تلتصق بما قبلها)
JOIN = {1: {2}, 2: {2}, 6: {1}, 7: {1, 2}, 8: {1}}
NOTES = []
for k, (h, x) in enumerate(D['notes']):
    parts = x.split('. '); out = []
    for i, p in enumerate(parts):
        if i in JOIN.get(k, ()): out[-1] += '. ' + p
        else: out.append(p)
    assert '. '.join(out) == x, x
    NOTES.append((h + '\n\n' if h else '') + '\n'.join(out))
assert len(NOTES) == 9
Q = D['quiz']; assert len(Q) == 10 and all(len(q[1]) == 3 for q in Q)
ASK = D['share']; assert len(ASK) == 3
# بطاقة السؤال أعلى الصفحة: السطران بتطويل خفيف كصورة المشاركة المعتمدة ليتساوى عرضهما
ASKL = ['تـرفــع صوتـــك بالأذان', 'ولا تــرى أحــدًا حولــــك', ASK[2]]; assert [x.replace('ـ', '') for x in ASKL] == ASK
nums = [int(x) for x in re.findall('[٠-٩]{4,5}', ' '.join(re.findall(r'رحمه الله \(([^)]*)\)', ' '.join(x for _, x in D['notes']))) + ' ٢٢٤٦٥')]
LINKS = {str(k): 'https://binbaz.org.sa/byreference/fatwas/%d' % k for k in nums}; assert len(LINKS) == 6
def once(a, b):
    global H
    assert H.count(a) == 1, (H.count(a), a[:80]); H = H.replace(a, b)
once(" {id:'adhan',n:32,title:'الأذان والإقامة',ready:false},\n];",
     " {id:'adhan',n:32,title:'الأذان والإقامة',ask:" + js(' '.join(ASK)) + ",askLines:" + L(ASKL) + ",askHl:true,askQ:true,share:" + js('\n'.join(ASK)) +
     ",count:'ثمانية أحكام',accent:'light-dark(#6322E6,#A98BFF)',hook:" + L(['<bdi>%s</bdi><br><bdi>%s</bdi>' % tuple(ASKL[:2]), ASKL[2]]) + ",hookQ:true,ready:true,sec:%d,edu:'ep32-edu.mp4',poster:'ep32.jpg',\n" % SEC +
     "  pre:" + js(nb(D['head'])) + ",by:" + L([nb(x) for x in BY]) + ",\n  items:" + L([nb(x) for x in ITEMS]) + ",\n  notes:" + L([nb(x) for x in NOTES]) + ",src:" + js(nb(D['src'])) + ",\n  links:" + json.dumps(LINKS) + "},\n" +
     (" {id:%s,n:33,title:%s,ready:false},\n" % (js(NEXT[0]), js(NEXT[1])) if NEXT else '') + "];")
i = H.index('const QUIZ={'); j = H.index('\n};', i); assert 'adhan:[' not in H[i:j]
H = H[:j] + ("" if H[:j].rstrip().endswith(',') else ",") + "\n adhan:[\n" + ',\n'.join("  {q:%s,o:%s,x:%s}" % (js(nb(q)), L([nb(z) for z in o]), js(nb(x))) for q, o, x in Q) + "]," + H[j:]
once("'الثلاثون','الحادية والثلاثون'];", "'الثلاثون','الحادية والثلاثون','الثانية والثلاثون'];")
# بطاقات «تذكّر» ذات الفقرات وسطر الإفتاء تحت كل حكم: كما في «أخطاء شائعة في الطهارة»، ولا يعملان إلا لحلقة فيها by
once("const noteLi=t=>{", "const noteP=t=>{t=glue(t);if(/^(أفتى|بيّن|ذكرها)/.test(t))return `<small>${fmt(t)}</small>`;const m=t.match(/^([^«]*)(«[^»]+»(?:[^«]*«سمعته[^»]*»)?)\\s*(رواه.*)$/);return m?`<p>${m[1]?`<em>${fmt(m[1])}</em>`:''}${fmt(m[2])}<small>${m[3]}</small></p>`:`<p class=\"kn\">${fmt(t)}</p>`};\n"
     "const noteBy=t=>{const[h,b]=t.includes('\\n\\n')?t.split('\\n\\n'):[0,t],p=`<div class=\"np\">${b.split('\\n').map(noteP).join('')}</div>`;return h?`<li class=\"kf\"><i></i><details><summary><span>${fmt(glue(h))}</span></summary>${p}</details></li>`:`<li><i></i>${p}</li>`};\nconst noteLi=t=>{")
once("<div>${fx(fmt(glue(t)),e)}</div></li>`", "<div>${fx(fmt(glue(t)),e)}${e.by?`<small class=\"rby\">${e.by[i]}</small>`:''}</div></li>`")
once("${fx(e.notes.map(t=>noteLi(", "${fx(e.notes.map(t=>e.by?noteBy(t):noteLi(")
once(".rvnotes li.kf summary::-webkit-details-marker", """.rvlist .rby{display:block;margin-top:4px;font:700 14px/1.6 Tajawal;color:var(--soft)}
.rvnotes .np{flex:1;min-width:0}
.rvnotes .np p{margin:0;color:color-mix(in srgb,var(--qa) 60%,#2b1a10);text-wrap:balance}
.rvnotes .np p+p,.rvnotes .np p+small{margin-top:7px;padding-top:7px;border-top:1px dashed var(--line)}
.rvnotes .np p.kn,.rvnotes .np em{color:var(--ink);font-style:normal}
.rvnotes .np small{display:block;margin-top:4px;font:700 14px/1.6 Tajawal;color:var(--soft)}
.rvnotes li.kf .np p{margin-block:0;margin-inline:0;font-size:16px}
.rvnotes li.kf .np p+p{margin-top:7px}
.rvnotes li.kf .np{margin-inline:-42px -4px;padding:4px 0 6px;font-size:16px}
@media(prefers-color-scheme:dark){.rvnotes .np p:not(.kn){color:color-mix(in oklab,var(--qa) 35%,var(--ink))}}
.rvnotes li.kf summary::-webkit-details-marker""")
# بطاقة «الحلقة الجديدة» في الرئيسية لهذه الحلقة وحدها: أسطر السؤال الثلاثة بخط وحجم وعرض واحد وبلا كسر (30 ديسمبر 2026)
once(".newep i{flex:none;width:44px", """.newep[href="adhan/"] strong,.newep[href="adhan/"] small{font:900 clamp(13px,calc((100vw - 234px)/9.45),22px)/1.6 Tajawal;white-space:nowrap}
.newep[href="adhan/"] bdi{word-spacing:.06em}.newep[href="adhan/"] br+bdi{word-spacing:.141em}
.newep i{flex:none;width:44px""")
P.write_text(H, encoding='utf-8')
def sub(f, a, b, n=1):
    p = pathlib.Path(f); t = p.read_text(encoding='utf-8'); assert t.count(a) == n, (f, t.count(a), a); p.write_text(t.replace(a, b), encoding='utf-8')
sub('src/safahat/gen.js', "'الثلاثون','الحادية والثلاثون']", "'الثلاثون','الحادية والثلاثون','الثانية والثلاثون']")
sub('src/safahat/og.py', "'الثلاثون','الحادية والثلاثون']", "'الثلاثون','الحادية والثلاثون','الثانية والثلاثون']")
# زر المشاركة في زاوية البطاقة على الجوال كما في «أخطاء شائعة في الطهارة»
sub('src/safahat/gen.js', "    if (e.id === 'akhta-tahara') h = must(", "    if (e.id === 'akhta-tahara' || e.id === 'adhan') h = must(")
# أسطر السؤال الثلاثة أعلى صفحة هذه الحلقة وحدها: خط واحد وحجم واحد وعرض واحد والثالث بلونه (30 ديسمبر 2026)
sub('src/safahat/gen.js', "    if (e.id === 'akhta-tahara' || e.id === 'adhan') h = must(", "    if (e.id === 'adhan') h = must(h, '</head>', '<style>.pask{font-size:20px}.pask .al{font-weight:900;word-spacing:.06em}.pask .al:nth-of-type(2){word-spacing:.141em}.pask .al:nth-of-type(3){word-spacing:0;font-size:1em!important;margin-top:0!important}</style></head>');\n    if (e.id === 'akhta-tahara' || e.id === 'adhan') h = must(")
# همزة أول الاسم لا تلامس سطر «الحلقة…» فوقها (من هذه الحلقة)
sub('src/safahat/gen.js', "${e.n>30&&/ي$/.test(t)?' style=\"padding-bottom:.2em\"':''}", "${e.n>30&&/ي$/.test(t)?' style=\"padding-bottom:.2em\"':e.n>31&&/^(ال)?[أآ]/.test(t)?' style=\"padding-top:.16em\"':''}")
sub('src/ziyada/sila.js', "  'sutra':    ['masbuq'],\n", "  'sutra':    ['masbuq'],\n  'adhan':    ['ijaba', 'safar'],\n")
sub('src/bahth/ibarat.js', "  // ٢٨ التيمم\n", """  // ٣٢ الأذان والإقامة
  [['أصلي وحدي هل أؤذن', 'الأذان لمن يصلي وحده', 'أؤذن وأنا وحدي في البر'], [['adhan', 'من كان وحده ولا مسجد بقربه']]],
  [['الأذان في السفر', 'هل نؤذن ونحن مسافرون'], [['adhan', 'الجماعة في السفر']]],
  [['فاتتني الجماعة هل أؤذن', 'هل أقيم إذا فاتتني الجماعة', 'الإقامة لمن فاتته الجماعة'], [['adhan', 'من فاتته الجماعة وقد أذن']]],
  [['نسيت الإقامة', 'نسيت الأذان', 'صليت بدون إقامة', 'صليت بدون أذان'], [['adhan', 'من نسي الأذان أو الإقامة']]],
  [['هل تقيم المرأة للصلاة', 'أذان المرأة', 'إقامة المرأة'], [['adhan', 'المرأة:']]],
  [['الأذان عند الجمع بين الصلاتين', 'كم مرة أقيم إذا جمعت'], [['adhan', 'الجمع بين الصلاتين في السفر']]],
  [['صيغة الإقامة', 'كلمات الإقامة', 'كيف أقيم الصلاة'], [['adhan', 'ما ألفاظ الإقامة']]],
  [['الأذان بدون وضوء', 'الأذان على غير وضوء'], [['adhan', 'الأذان والإقامة بلا']]],
  [['نمت عن صلاة الفجر', 'أذان الفجر بعد طلوع الشمس'], [['adhan', 'نمت عن']]],
  [['متى أقوم للصلاة عند الإقامة'], [['adhan', 'متى تقوم إذا أقيمت']]],
  [['يقيم غير المؤذن', 'المؤذن غير المقيم'], [['adhan', 'هل يقيم للصلاة غير من أذن']]],
  // ٢٨ التيمم
""")
# ملخص الحلقة وأسئلتها في وجهين: أسطر «تذكّر» متصلة كما في «أخطاء شائعة في الطهارة»
sub('src/ziyada/waraqa.js', "'akhta-tahara': 'tq ts tk' }", "'akhta-tahara': 'tq ts tk', adhan: 'tq ts tk' }"); sub('src/ziyada/waraqa.js', "'akhta-tahara': 11 }", "'akhta-tahara': 11, adhan: 10.5 }")
sub('sitemap.xml', "/arihna/sutra/</loc><lastmod>2026-12-26</lastmod></url>\n", "/arihna/sutra/</loc><lastmod>2026-12-26</lastmod></url>\n <url><loc>https://hameed9507.github.io/arihna/adhan/</loc><lastmod>2026-12-30</lastmod></url>\n")
print('\n'.join(ITEMS)); print(); print('\n--\n'.join(NOTES)); print(LINKS)
