# يضيف الحلقة ٢٩ «تحية المسجد» وأسئلتها إلى الصفحة الرئيسية (index.html)
# ومعها: الحلقات ذات الصلة، وعبارات البحث، وخريطة الموقع. النص من madda.json وquiz.txt (المعتمد 25 ديسمبر 2026)
# الاستعمال: python3 src/ep29/site.py   (من جذر المستودع، مرة واحدة)
import pathlib, json
from urllib.parse import quote
P = pathlib.Path('index.html'); H = P.read_text(encoding='utf-8')
M = json.loads(pathlib.Path('src/ep29/madda.json').read_text(encoding='utf-8'))
def js(s): return "'" + s.replace('\\', '\\\\').replace("'", "\\'").replace('\n', '\\n') + "'"
ITEMS, NOTES = M['items'], M['notes']
R = 'https://binbaz.org.sa/byreference/fatwas/'
LINKS = {k: R + k for k in '14822 13512 4640 15219 20412 11060 16821 4384 7587 5137 9024 19950 4397 14259 3989 12196'.split()}
def quiz():
    t = pathlib.Path('src/ep29/quiz.txt').read_text(encoding='utf-8').strip().split('\n\n'); R = []
    for b in t:
        L = b.split('\n'); assert len(L) == 5 and L[4].startswith('الشرح: '), L
        R.append((L[0].split('. ', 1)[1], [x[2:] for x in L[1:4]], L[4][7:]))
    assert len(R) == 10; return R
QUIZ = quiz()
# عبارات لا تنقسم على سطرين في الأسئلة (صفحة الاختبار لا تمر على keep في الموقع)
def nb(t):
    for k in ['رضي الله عنهما','رضي الله عنه','الشيخ ابن باز','أبا قتادة','أبو قتادة','رواه مسلم (','تحية المسجد','تجوز فيهما','وتجوز فيهما']: t = t.replace(k, k.replace(' ', '\u00A0'))
    return t.replace(' ﷺ', '\u00A0ﷺ')
QUIZ = [(nb(q), [nb(x) for x in o], nb(x)) for q, o, x in QUIZ]
NOTES = [n.replace('الناس» بينهم', 'الناس»\u00A0بينهم').replace('فيهما» خففهما', 'فيهما»\u00A0خففهما').replace('«حي على الصلاة»', '«حي\u00A0على\u00A0الصلاة»').replace('«حي على الفلاح»', '«حي\u00A0على\u00A0الفلاح»').replace('الفتوى رقم', 'الفتوى\u00A0رقم').replace('مثل ما يقول', 'مثل\u00A0ما\u00A0يقول') for n in NOTES]
ASKL = ['دخلت المسجد وجلست ثم تذكرت', 'أنك لم تصلِّ تحية المسجد', 'فهل تقوم أم تبقى جالسًا؟']  # أسطر متقاربة العرض وكل سطر عبارة تامة
SHARE = 'دخلت المسجد وجلست\nثم تذكرت أنك لم تصلِّ تحية المسجد\nفهل تقوم أم تبقى جالسًا؟'
L = lambda a: '[' + ','.join(js(x) for x in a) + ']'
def once(a, b):
    global H
    assert H.count(a) == 1, (H.count(a), a[:70]); H = H.replace(a, b)
NB = lambda s: s.replace(' و٧١٤ و٨٧٥', '\u00A0و٧١٤\u00A0و٨٧٥').replace('الدرر السنية', 'الدرر\u00A0السنية').replace('للهرري (', 'للهرري\u00A0(')
once(" {id:'tahiyya',n:29,title:'تحية المسجد',ready:false},\n];",
     " {id:'tahiyya',n:29,title:'تحية المسجد',ask:" + js(' '.join(ASKL)) + ",askLines:" + L(ASKL) + ",askHl:true,askQ:true,share:" + js(SHARE) +
     ",count:'ستة أحكام',accent:'light-dark(#005F73,#4BA9BD)',hook:['جلست قبل أن تصليها','فهل تقوم أم تبقى؟'],hookQ:true,ready:true,sec:178,edu:'ep29-edu.mp4',poster:'ep29.jpg',\n"
     "  items:" + L(ITEMS) + ",\n  notes:" + L(NOTES) + ",src:" + js(NB(M['src'])) + ",\n"
     "  links:" + json.dumps(LINKS) + "},\n {id:'ijaba',n:30,title:'إجابة المؤذن',ready:false},\n];")
i = H.index('const QUIZ={'); j = H.index('\n};', i); assert 'tahiyya:[' not in H[i:j]
H = H[:j] + ("" if H[:j].rstrip().endswith(',') else ",") + "\n tahiyya:[\n" + ',\n'.join("  {q:%s,o:%s,x:%s}" % (js(q), L(o), js(x)) for q, o, x in QUIZ) + "]," + H[j:]
once("'الثامنة والعشرون'];", "'الثامنة والعشرون','التاسعة والعشرون'];")
# «ومعنى…» بعد التخريج في سطر وحده
once("${fmt(m[2])}<small>${m[3]}</small>", "${fmt(m[2])}<small>${m[3].replace(/\\.\\s(?=ومعنى)/,'<br>')}</small>")
P.write_text(H, encoding='utf-8')
def sub(f, a, b):
    p = pathlib.Path(f); t = p.read_text(encoding='utf-8'); assert t.count(a) == 1, (f, t.count(a), a); p.write_text(t.replace(a, b), encoding='utf-8')
sub('src/safahat/gen.js', "'الثامنة والعشرون']", "'الثامنة والعشرون','التاسعة والعشرون']")
sub('src/safahat/og.py', "'الثامنة والعشرون']", "'الثامنة والعشرون','التاسعة والعشرون']")
sub('src/ziyada/sila.js', "  'jamaah':   ['masbuq', 'usra'],\n", "  'jamaah':   ['masbuq', 'usra'],\n  'tahiyya':  ['jamaah', 'nahy'],\n")
sub('src/bahth/ibarat.js', "  // ٢٨ التيمم\n", """  // ٢٩ تحية المسجد
  [['نسيت تحية المسجد', 'جلست قبل ما أصلي تحية المسجد'], [['tahiyya', 'من جلس قبل أن يصلي']]],
  [['دخلت المسجد والمؤذن يؤذن'], [['tahiyya', 'من دخل والمؤذن يؤذن']]],
  [['هل تكفي سنة الفجر عن تحية المسجد', 'صليت السنة في البيت'], [['tahiyya', 'من دخل المسجد بعد دخول وقت الفجر']]],
  [['دخلت والناس يصلون'], [['tahiyya', 'من دخل والناس يصلون الفريضة']]],
  [['أقيمت الصلاة وأنا أصلي السنة'], [['tahiyya', 'إذا دخلت المسجد وقد بدأ المؤذن']]],
  [['دعاء دخول المسجد', 'دعاء الخروج من المسجد'], [['tahiyya', 'إذا دخلت المسجد فقل']]],
  [['تحية المسجد الحرام'], [['tahiyya', 'من دخل المسجد الحرام']]],
  [['تحية المسجد في مصلى الدوام'], [['tahiyya', 'المصلى المؤقت']]],
  // ٢٨ التيمم
""")
sub('sitemap.xml', "/arihna/jamaah/</loc><lastmod>2026-12-25</lastmod></url>\n", "/arihna/jamaah/</loc><lastmod>2026-12-25</lastmod></url>\n <url><loc>https://hameed9507.github.io/arihna/tahiyya/</loc><lastmod>2026-12-25</lastmod></url>\n")
print('ok')
