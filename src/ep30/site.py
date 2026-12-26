# يضيف الحلقة ٣٠ «إجابة المؤذن» وأسئلتها إلى الصفحة الرئيسية (index.html)
# ومعها: الحلقات ذات الصلة، وعبارات البحث، وخريطة الموقع، وبطاقة «تذكّر» التي تُفتح بالضغط.
# النص من madda.json وquiz.txt (المعتمد 26 ديسمبر 2026)
# الاستعمال: python3 src/ep30/site.py   (من جذر المستودع، مرة واحدة)
import pathlib, json
P = pathlib.Path('index.html'); H = P.read_text(encoding='utf-8')
M = json.loads(pathlib.Path('src/ep30/madda.json').read_text(encoding='utf-8'))
def js(s): return "'" + s.replace('\\', '\\\\').replace("'", "\\'").replace('\n', '\\n') + "'"
ITEMS, NOTES = M['items'], M['notes']
R = 'https://binbaz.org.sa/byreference/fatwas/'
LINKS = {k: R + k for k in '20402 23673 15242 3935 15589 23694 8195 13268 3943 17023'.split()}
def quiz():
    t = pathlib.Path('src/ep30/quiz.txt').read_text(encoding='utf-8').strip().split('\n\n'); R = []
    for b in t:
        L = b.split('\n'); assert len(L) == 5 and L[4].startswith('الشرح: '), L
        R.append((L[0].split('. ', 1)[1], [x[2:] for x in L[1:4]], L[4][7:]))
    assert len(R) == 10; return R
QUIZ = quiz()
S = '\u00A0'
# عبارات لا تنقسم على سطرين
def nb(t):
    for k in ['رضي الله عنهما', 'رضي الله عنه', 'الشيخ ابن باز', 'رواه مسلم (', 'رواه البخاري (', 'رواه أبو داود (', 'حي على الصلاة', 'حي على الفلاح', 'مثل ما يقول', 'مثل ما قال',
              'الدرجة الرفيعة', 'الدعوة التامة', 'الصلاة القائمة', 'الأذان والإقامة', 'وصححه الألباني', 'لا يرد الدعاء', 'صحيح مسلم', 'صحيح البخاري', 'الفتوى رقم']: t = t.replace(k, k.replace(' ', S))
    return t.replace(' ﷺ', S + 'ﷺ')
QUIZ = [(nb(q), [nb(x) for x in o], nb(x)) for q, o, x in QUIZ]
ITEMS = [nb(x) for x in ITEMS]; NOTES = [nb(x) for x in NOTES]
ASKL = ['دعاء قصير بعد الأذان من قاله', 'حلت له شفاعة النبي ﷺ يوم القيامة', 'فهل تحفظه كما ورد؟']  # أسطر متقاربة العرض وكل سطر عبارة تامة
SHARE = 'دعاء قصير بعد الأذان\nمن قاله حلت له شفاعة النبي ﷺ يوم القيامة\nفهل تحفظه كما ورد؟'
L = lambda a: '[' + ','.join(js(x) for x in a) + ']'
def once(a, b):
    global H
    assert H.count(a) == 1, (H.count(a), a[:70]); H = H.replace(a, b)
NB = lambda s: nb(s).replace(' و٣٨٥ و٣٨٦', S + 'و٣٨٥' + S + 'و٣٨٦').replace(' و٥٢٤ و٥٢٨', S + 'و٥٢٤' + S + 'و٥٢٨')
once(" {id:'ijaba',n:30,title:'إجابة المؤذن',ready:false},\n];",
     " {id:'ijaba',n:30,title:'إجابة المؤذن',ask:" + js(' '.join(ASKL)) + ",askLines:" + L(ASKL) + ",askHl:true,askQ:true,share:" + js(SHARE) +
     ",count:'ستة أحكام',accent:'light-dark(#C03000,#F08A62)',hook:['كلمات من قالها من قلبه','دخل الجنة'],hookQ:true,ready:true,sec:174,edu:'ep30-edu.mp4',poster:'ep30.jpg',\n"
     "  items:" + L(ITEMS) + ",\n  notes:" + L(NOTES) + ",src:" + js(NB(M['src'])) + ",\n"
     "  links:" + json.dumps(LINKS) + "},\n {id:'sutra',n:31,title:'سترة المصلي',ready:false},\n];")
i = H.index('const QUIZ={'); j = H.index('\n};', i); assert 'ijaba:[' not in H[i:j]
H = H[:j] + ("" if H[:j].rstrip().endswith(',') else ",") + "\n ijaba:[\n" + ',\n'.join("  {q:%s,o:%s,x:%s}" % (js(q), L(o), js(x)) for q, o, x in QUIZ) + "]," + H[j:]
once("'التاسعة والعشرون'];", "'التاسعة والعشرون','الثلاثون'];")
# بطاقة «تذكّر» التي تُفتح بالضغط: نصها ثلاثة أسطر (العنوان، ثم التمهيد، ثم الحديث). وكل جملة من الحديث في سطر دون تغيير لفظه
once("const noteLi=t=>{t=glue(t);",
     "const noteLi=t=>{if(t.includes('\\n')){const[h,p,d]=t.split('\\n');return noteLi(d).replace('<li class=\"hd\"><i></i><span>',()=>`<li class=\"hd kf\"><i></i><details><summary>${fmt(glue(h))}</summary><p>${fmt(glue(p))}</p><span>`).replace('</span></li>','</span></details></li>').replace(/\\s(?=ثم\\sقال\\s)/g,'<br>');}t=glue(t);")
# ما بعد التخريج من فتوى أو توجيه يظهر في سطر وحده بحجم النص لا بحجم المصدر
once(".replace(/\\.\\s(?=ومعنى)/,'<br>')}</small>", ".replace(/\\.\\s(?=ومعنى)/,'<br>').replace(/\\.\\s((?:ويقال\\sعند|فأجب\\s).*)$/,'</small><em class=\"by af\">$1</em><small hidden>')}</small>")
once(".rvnotes li.hd small{", ".rvnotes li.hd .af{display:block;margin-top:6px}\n.rvnotes li.kf{align-items:flex-start}\n.rvnotes li.kf i{margin-top:6px}\n.rvnotes li.kf details{flex:1;min-width:0}\n.rvnotes li.kf summary{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:44px;cursor:pointer;list-style:none;font-weight:900}\n.rvnotes li.kf summary::-webkit-details-marker{display:none}\n.rvnotes li.kf summary::after{content:'';flex:none;width:10px;height:10px;margin:0 4px 5px;border:solid var(--qa);border-width:0 3px 3px 0;transform:rotate(45deg);transition:transform .25s}\n.rvnotes li.kf details[open]>summary::after{transform:rotate(-135deg);margin-bottom:-5px}\n.rvnotes li.kf summary:focus-visible{outline:3px solid var(--ink);outline-offset:2px;border-radius:8px}\n.rvnotes li.kf p{margin:2px 0 8px}\n.rvnotes li.kf .by{display:block;margin-bottom:4px;font-weight:900}\n.rvnotes li.hd small{")
P.write_text(H, encoding='utf-8')
def sub(f, a, b):
    p = pathlib.Path(f); t = p.read_text(encoding='utf-8'); assert t.count(a) == 1, (f, t.count(a), a); p.write_text(t.replace(a, b), encoding='utf-8')
sub('src/safahat/gen.js', "'التاسعة والعشرون']", "'التاسعة والعشرون','الثلاثون']")
sub('src/safahat/og.py', "'التاسعة والعشرون']", "'التاسعة والعشرون','الثلاثون']")
sub('src/safahat/gen.js', "I: e.items || [], N: e.notes || [],", "I: e.items || [], N: (e.notes || []).map(t => t.replace(/\\n/g, ' · ')),")
sub('src/ziyada/waraqa.js', "e.notes.map(t => `<li>${T(t)}</li>`)", "e.notes.map(t => `<li>${T(t).replace(/\\n/g, '<br>')}</li>`)")
sub('src/ziyada/client.js', "li.classList.add('zhit');", "const kd=li.querySelector('details');if(kd)kd.open=true;li.classList.add('zhit');")
sub('src/ziyada/sila.js', "  'tahiyya':  ['jamaah', 'nahy'],\n", "  'tahiyya':  ['ijaba', 'nahy'],\n  'ijaba':    ['tahiyya', 'jamaah'],\n")
sub('src/bahth/ibarat.js', "  // ٢٨ التيمم\n", """  // ٣٠ إجابة المؤذن
  [['ماذا أقول عند حي على الصلاة', 'ماذا أقول عند حي على الفلاح', 'كيف أردد مع المؤذن', 'الترديد مع المؤذن'], [['ijaba', 'من سمع المؤذن استُحب']]],
  [['ماذا أقول عند الصلاة خير من النوم'], [['ijaba', 'إذا قال المؤذن في أذان الفجر']]],
  [['دعاء بعد الأذان', 'دعاء الأذان', 'دعاء الوسيلة'], [['ijaba', 'الدعاء بعد الأذان كما في'], ['ijaba', 'إذا فرغ المؤذن']]],
  [['الدرجة الرفيعة'], [['ijaba', 'زيادة «الدرجة']]],
  [['أذن وأنا أقرأ القرآن'], [['ijaba', 'من سمع الأذان وهو يقرأ']]],
  [['فاتني أول الأذان'], [['ijaba', 'من فاته شيء من أول الأذان']]],
  [['أذن وأنا أصلي'], [['ijaba', 'من سمع الأذان وهو في الصلاة']]],
  [['أكثر من مؤذن', 'أسمع أكثر من مسجد'], [['ijaba', 'من سمع أكثر من مؤذن']]],
  [['الأذان من الراديو', 'أذان المذياع', 'أذان التلفزيون'], [['ijaba', 'الأذان من المذياع']]],
  [['هل أردد مع الإقامة', 'قد قامت الصلاة'], [['ijaba', 'يُستحب أن يجيب السامع الإقامة']]],
  [['الكلام وقت الأذان', 'أتكلم والمؤذن يؤذن'], [['ijaba', 'الكلام أثناء الأذان']]],
  // ٢٨ التيمم
""")
sub('sitemap.xml', "/arihna/tahiyya/</loc><lastmod>2026-12-25</lastmod></url>\n", "/arihna/tahiyya/</loc><lastmod>2026-12-25</lastmod></url>\n <url><loc>https://hameed9507.github.io/arihna/ijaba/</loc><lastmod>2026-12-26</lastmod></url>\n")
print('ok')
