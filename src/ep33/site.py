# يضيف الحلقة ٣٣ «مواقيت الصلاة» وأسئلتها إلى الصفحة الرئيسية (index.html)، ومعها الحلقات ذات الصلة وعبارات البحث وخريطة الموقع
# النص يُقرأ حرفيًّا من madda.json (النسخة الرابعة: الثالثة المعتمدة 31 ديسمبر 2026 مع صيغة بطاقة الشفق المعتمدة 1 يناير 2027)
# الاستعمال من جذر المستودع مرة واحدة: python3 src/ep33/site.py <الثواني> <معرف الحلقة القادمة> <اسمها>
import pathlib, json, re, sys
S = '\u00A0'; D = json.loads(pathlib.Path('src/ep33/madda.json').read_text(encoding='utf-8')); SEC = int(sys.argv[1]); NEXT = sys.argv[2:4]; ID = 'mawaqit'
P = pathlib.Path('index.html'); H = P.read_text(encoding='utf-8')
js = lambda s: "'" + s.replace('\\', '\\\\').replace("'", "\\'").replace('\n', '\\n') + "'"
L = lambda a: '[' + ','.join(js(x) for x in a) + ']'
# عبارات لا تنقسم على سطرين
TN = ['تطلع الشمس»', 'للشيخ ابن عثيمين', 'الشيء نفسه', 'ليل ونهار', 'الأخيرة في «تذكّر»', 'الصلاة على وقتها', 'بمقدار طوله', 'رضي الله عنهما', 'رضي الله عنه', 'رحمه الله', 'الشيخ ابن باز', 'الشيخ ابن عثيمين', 'الشيخ السعدي', 'باز رحمه', 'عثيمين رحمه', 'السعدي رحمه', 'رسول الله', 'ابن مسعود', 'عبد الله بن عمرو', 'عبد الله بن مسعود', 'رواه البخاري (', 'رواه مسلم (', 'ومسلم (', 'واللفظ له',
      'الفجر الصادق', 'الفجر الكاذب', 'الشفق الأحمر', 'نصف الليل', 'منتصف الوقت', 'وقت الفجر', 'وقت الظهر', 'وقت العصر', 'وقت المغرب', 'وقت العشاء', 'وقت الصلاة', 'دخول الوقت', 'قرص الشمس', 'تصفر الشمس', 'طلوع الفجر', 'طلوع الشمس', 'غروب الشمس', 'وطلوع الفجر', 'جهة الغرب', 'جهة الشرق', 'وسط السماء', 'أول وقتها', 'في أول', 'قبل الغروب', 'بعد الغروب',
      'على وقتها»', 'سبيل الله»', 'في سبيل', 'بر الوالدين', 'ثم أي', 'إلى الله', 'الله تعالى', 'فلا إثم', 'إثم عليه', 'لا تصح', 'لا يلزمها', 'ولا يلزمها', 'بغير عذر', 'أربع وعشرين ساعة', 'أربعًا وعشرين ساعة', 'عشرون سنتيمترًا', 'مترًا وعشرين', 'الساعة السادسة', 'الساعة الخامسة', 'الساعة الرابعة', 'الحادية عشرة', 'الثانية عشرة', 'إحدى عشرة', 'ساعات ونصف', 'عشر ساعات', 'خمس ساعات', 'ثلث الليل', 'شدة الحر', 'فيح جهنم»', 'أفتى بذلك', 'بيّن ذلك', 'الشرح الممتع', 'في بلدك', 'مركز إسلامي', 'أهل العلم', 'يُقدر', 'تفسير السعدي', 'السؤال ١٣٦']
# الآية بالرسم الإملائي المشكول كآيات الحلقات السابقة في الموقع: علامات الرسم العثماني لا تظهر في خط الصفحة (مربعات فارغة)
AYA = ('﴿إِنَّ ٱلصَّلَوٰةَ كَانَتۡ عَلَى ٱلۡمُؤۡمِنِينَ كِتَٰبٗا مَّوۡقُوتٗا﴾', '﴿إِنَّ الصَّلَاةَ كَانَتْ عَلَى الْمُؤْمِنِينَ كِتَابًا مَّوْقُوتًا﴾')
assert AYA[0] in D['notes'][0][1]; D['notes'][0][1] = D['notes'][0][1].replace(*AYA)
def nb(t):
    for k in TN: t = re.sub(r'(?<![\u0621-\u0652])' + ('[ ' + S + ']').join(re.escape(w) for w in k.split(' ')), lambda m: m.group(0).replace(' ', S), t)
    return t.replace(' ﷺ', S + 'ﷺ')
ITEMS = [a + (' ' if a.endswith('؟') else ': ') + b for a, b, _ in D['items']]; assert len(ITEMS) == 9   # أرقام الفتاوى للمراجعة ولا تظهر في الصفحة كما في ملف المادة المعتمد
BY = ['أفتى بذلك الشيخ ابن باز رحمه الله'] * 9
# فقرات بطاقات «تذكّر»: تنقسم عند النقطة، إلا ما اتصل معناه فيبقى مع ما قبله (ترتيب البطاقة من صفر: ترتيب الجمل التي تلتصق بما قبلها)
JOIN = {3: {2}, 4: {2, 4}, 5: {1, 3}, 6: {3}, 8: {1, 2}}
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
# بطاقة السؤال أعلى الصفحة: تطويل خفيف في السطر الثالث كصورة المشاركة المعتمدة ليتساوى عرض الأسطر
ASKL = [ASK[0], ASK[1], 'فكيـف تعـرف وقت الصـلاة؟']; assert [x.replace('ـ', '') for x in ASKL] == ASK
nums = sorted({int(x) for x in re.findall('[٠-٩]{4,5}', ' '.join(re.findall(r'ابن باز رحمه الله \(([^)]*)\)', ' '.join(x for _, x in D['notes']))))})
LINKS = {str(k): 'https://binbaz.org.sa/byreference/fatwas/%d' % k for k in nums}; assert len(LINKS) == 6, LINKS
def once(a, b):
    global H
    assert H.count(a) == 1, (H.count(a), a[:80]); H = H.replace(a, b)
once(" {id:'mawaqit',n:33,title:'مواقيت الصلاة',ready:false},\n];",
     " {id:'mawaqit',n:33,title:'مواقيت الصلاة',ask:" + js(' '.join(ASK)) + ",askLines:" + L(ASKL) + ",askHl:true,askQ:true,share:" + js('\n'.join(ASK)) +
     ",count:'تسعة أحكام',accent:'light-dark(#C80067,#FF8CC0)',hook:" + L(['<bdi>%s</bdi><br><bdi>%s</bdi>' % tuple(ASKL[:2]), ASKL[2]]) + ",hookQ:true,ready:true,sec:%d,edu:'ep33-edu.mp4',poster:'ep33.jpg',\n" % SEC +
     "  pre:" + js(nb(D['head'])) + ",by:" + L([nb(x) for x in BY]) + ",\n  items:" + L([nb(x) for x in ITEMS]) + ",\n  notes:" + L([nb(x) for x in NOTES]) + ",src:" + js(nb(D['src'])) + ",\n  links:" + json.dumps(LINKS) + "},\n" +
     " {id:%s,n:34,title:%s,ready:false},\n];" % (js(NEXT[0]), js(NEXT[1])))
i = H.index('const QUIZ={'); j = H.index('\n};', i); assert 'mawaqit:[' not in H[i:j]
H = H[:j] + ("" if H[:j].rstrip().endswith(',') else ",") + "\n mawaqit:[\n" + ',\n'.join("  {q:%s,o:%s,x:%s}" % (js(nb(q)), L([nb(z) for z in o]), js(nb(x))) for q, o, x in Q) + "]," + H[j:]
once("'الثانية والثلاثون'];", "'الثانية والثلاثون','الثالثة والثلاثون'];")
# بطاقة «الحلقة الجديدة» في الرئيسية: أسطر السؤال الثلاثة بخط وحجم وعرض واحد وبلا كسر
m = re.search(r'\.newep\[href="adhan/"\] strong.*?\n\.newep\[href="adhan/"\] bdi.*?\n', H, re.S); assert m
WS = json.loads(pathlib.Path('src/ep33/ws.json').read_text()) # تباعد الكلمات بالإم لكل سطر، مقيس في المتصفح
H = H.replace(m.group(0), """.newep[href="mawaqit/"] strong,.newep[href="mawaqit/"] small{font:900 clamp(11px,calc((100vw - 234px)/12),20px)/1.6 Tajawal;white-space:nowrap}
.newep[href="mawaqit/"] bdi{word-spacing:%sem}.newep[href="mawaqit/"] br+bdi{word-spacing:%sem}.newep[href="mawaqit/"] small{word-spacing:%sem}
""" % tuple(WS))
P.write_text(H, encoding='utf-8')
def sub(f, a, b, n=1):
    p = pathlib.Path(f); t = p.read_text(encoding='utf-8'); assert t.count(a) == n, (f, t.count(a), a); p.write_text(t.replace(a, b), encoding='utf-8')
for f in ('src/safahat/gen.js', 'src/safahat/og.py'): sub(f, "'الثانية والثلاثون']", "'الثانية والثلاثون','الثالثة والثلاثون']")
# أسطر السؤال الثلاثة أعلى صفحة هذه الحلقة: خط واحد وحجم واحد وعرض واحد والثالث بلونه، وزر المشاركة في زاوية البطاقة على الجوال
sub('src/safahat/gen.js', "    if (e.id === 'akhta-tahara' || e.id === 'adhan') h = must(", "    if (e.id === 'mawaqit') h = must(h, '</head>', '<style>.pask{font-size:20px}.pask .al{font-weight:900;word-spacing:%sem}.pask .al:nth-of-type(2){word-spacing:%sem}.pask .al:nth-of-type(3){word-spacing:%sem;font-size:1em!important;margin-top:0!important}.rvnotes .np small+p{margin-top:7px;padding-top:7px;border-top:1px dashed var(--line)}</style></head>');\n    if (e.id === 'akhta-tahara' || e.id === 'adhan' || e.id === 'mawaqit') h = must(" % tuple(WS))
sub('src/ziyada/sila.js', "  'adhan':    ['ijaba', 'safar'],\n", "  'adhan':    ['ijaba', 'safar'],\n  'mawaqit':  ['qada', 'nahy', 'qiyam'],\n")
sub('src/bahth/ibarat.js', "  // ٢٨ التيمم\n", re.sub(r"'mawaqit', '([^']*)'", lambda m: "'mawaqit', '" + nb(m.group(1)) + "'", """  // ٣٣ مواقيت الصلاة
  [['متى يدخل وقت الفجر', 'متى ينتهي وقت الفجر', 'متى يخرج وقت الفجر'], [['mawaqit', 'وقت الفجر:']]],
  [['متى يدخل وقت الظهر', 'متى ينتهي وقت الظهر'], [['mawaqit', 'وقت الظهر:']]],
  [['متى يدخل وقت العصر', 'متى ينتهي وقت العصر', 'تأخير العصر إلى الغروب', 'أخرت العصر'], [['mawaqit', 'وقت العصر:']]],
  [['متى يدخل وقت المغرب', 'متى ينتهي وقت المغرب'], [['mawaqit', 'وقت المغرب:']]],
  [['متى يدخل وقت العشاء', 'متى ينتهي وقت العشاء', 'آخر وقت العشاء', 'العشاء بعد نصف الليل'], [['mawaqit', 'وقت العشاء:']]],
  [['صليت قبل الأذان', 'صليت قبل دخول الوقت', 'صليت قبل الوقت'], [['mawaqit', 'من صلى قبل دخول الوقت']]],
  [['كيف أعرف دخول الوقت', 'كيف أعرف وقت الصلاة'], [['mawaqit', 'كيف تعرف دخول الوقت']]],
  [['هل تنتظر المرأة الإقامة', 'صلاة المرأة في البيت قبل الإقامة'], [['mawaqit', 'المرأة في بيتها']]],
  [['الصلاة في بلاد نهارها طويل', 'بلاد لا تغيب فيها الشمس'], [['mawaqit', 'البلاد التي يطول']]],
  [['الفجر الكاذب', 'الفجر الصادق'], [['mawaqit', 'كيف تفرق بين الفجر']]],
  [['كيف أحسب نصف الليل', 'متى نصف الليل'], [['mawaqit', 'كيف تحسب نصف الليل']]],
  [['استيقظت قبل الشروق', 'صحيت قبل طلوع الشمس بدقائق'], [['mawaqit', 'استيقظت ولم يبق']]],
  [['لا يغيب الشفق', 'تأخر العشاء في الصيف', 'جمع العشاء مع المغرب في أوروبا'], [['mawaqit', 'يتأخر غياب الشفق']]],
  // ٢٨ التيمم
"""))
# ملخص هذه الحلقة أطول من وجه واحد فتكون الأحكام في صفحة و«تذكّر» في صفحة بعدها بخط مقروء
sub('src/ziyada/waraqa.js', "return sm.getBoundingClientRect().height+ft.getBoundingClientRect().height+16}", '''${e.id === 'mawaqit' ? "var z=sm.querySelector('.tz').getBoundingClientRect(),m=sm.getBoundingClientRect();return Math.max(z.top-m.top,m.bottom-z.top+ft.getBoundingClientRect().height+16)}" : "return sm.getBoundingClientRect().height+ft.getBoundingClientRect().height+16}"}''')
sub('src/ziyada/waraqa.js', " .sum{break-before:page}\n}", " .sum{break-before:page}\n${e.id === 'mawaqit' ? ' .tz{break-before:page;margin-top:0}\\n' : ''}}")
sub('src/ziyada/waraqa.js', "adhan: 'tq ts tk' }", "adhan: 'tq ts tk', mawaqit: 'tq tk' }"); sub('src/ziyada/waraqa.js', "adhan: 10.5 }", "adhan: 10.5, mawaqit: 10.5 }")
sub('sitemap.xml', "/arihna/adhan/</loc><lastmod>2026-12-30</lastmod></url>\n", "/arihna/adhan/</loc><lastmod>2026-12-30</lastmod></url>\n <url><loc>https://hameed9507.github.io/arihna/mawaqit/</loc><lastmod>2027-01-01</lastmod></url>\n")
print('\n'.join(ITEMS)); print(); print('\n--\n'.join(NOTES)); print(LINKS)
