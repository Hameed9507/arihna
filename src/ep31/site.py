# يضيف الحلقة ٣١ «سترة المصلي» وأسئلتها إلى الصفحة الرئيسية (index.html)
# ومعها: الحلقة ذات الصلة، وعبارات البحث، وخريطة الموقع، وبطاقة «تذكّر» متعددة الفقرات.
# النص من madda.json وquiz.txt (المعتمد 26 ديسمبر 2026)
# الاستعمال: python3 src/ep31/site.py   (من جذر المستودع، مرة واحدة)
import pathlib, json
P = pathlib.Path('index.html'); H = P.read_text(encoding='utf-8')
M = json.loads(pathlib.Path('src/ep31/madda.json').read_text(encoding='utf-8'))
def js(s): return "'" + s.replace('\\', '\\\\').replace("'", "\\'").replace('\n', '\\n') + "'"
ITEMS, NOTES = M['items'], M['notes']
R = 'https://binbaz.org.sa/byreference/fatwas/'
LINKS = {k: R + k for k in '4466 4034 4037 4041 12220 2786 20732 13064 22272 22103 10588'.split()}
def quiz():
    t = pathlib.Path('src/ep31/quiz.txt').read_text(encoding='utf-8').strip().split('\n\n'); R = []
    for b in t:
        L = b.split('\n'); assert len(L) == 5 and L[4].startswith('الشرح: '), L
        R.append((L[0].split('. ', 1)[1], [x[2:] for x in L[1:4]], L[4][7:]))
    assert len(R) == 10; return R
QUIZ = quiz()
S = '\u00A0'
# عبارات لا تنقسم على سطرين
def nb(t):
    for k in ['رضي الله عنهما', 'رضي الله عنه', 'الشيخ ابن باز', 'ابن عباس', 'ابن عمر', 'سهل بن سعد', 'رسول الله', 'رواه مسلم (', 'رواه البخاري (', 'رواه أبو داود (', 'الفتوى رقم', 'الفتويين رقم', 'الفتاوى رقم',
              'ثلاثة أذرع', 'الأذرع الثلاثة', 'متر ونصف', 'مؤخرة الرحل', 'ومؤخرة الرحل', 'بين يديه', 'بين يدي', 'بلوغ المرام', 'لسان العرب', 'سجود السهو', 'سنة مؤكدة', 'ممر الشاة', 'أبو النضر', 'أبو داود', 'أبي داود',
              'نور على الدرب', 'ابن عثيمين', 'الدرر السنية', 'لابن منظور', 'طرف السجاد', 'سجاد المسجد', 'عمود المسجد', 'ناهزت الاحتلام', 'وناهزت الاحتلام', 'باب سترة المصلي',
              '«ماذا عليه»', 'نحو متر ونصف', 'لا بينه وبينها', 'أمام المأمومين', 'شيئًا قائمًا', 'تيسرت له', 'بالتي هي أحسن', 'فإنما هو شيطان»', 'ذلك علي أحد»', 'ذلك في السفر»', 'ممر الشاة»', 'يدي الإمام', 'يدي المصلي', 'سترة له']: t = t.replace(k, k.replace(' ', S))
    t = t.replace('يدي' + ' المصلي', 'يدي' + S + 'المصلي').replace('يدي' + ' الإمام', 'يدي' + S + 'الإمام').replace('نحو متر' + S, 'نحو' + S + 'متر' + S)
    for d in '٤٤٦٦ ٤٠٣٤ ٤٠٣٧ ٤٠٤١ ١٢٢٢٠ ٢٧٨٦ ٢٠٧٣٢ ١٣٠٦٤ ٢٢٢٧٢ ٢٢١٠٣ ١٠٥٨٨'.split(): t = t.replace('رقم ' + d, 'رقم' + S + d)
    return t.replace(' ﷺ', S + 'ﷺ')
QUIZ = [(nb(q), [nb(x) for x in o], nb(x)) for q, o, x in QUIZ]
ITEMS = [nb(x) for x in ITEMS]; NOTES = [nb(x) for x in NOTES]
ASKL = ['تصلي في المسجد', 'وأمامك طرف السجاد', 'والناس يمرون بين يديك', 'فهل طرف السجاد سترة لك؟']  # أسطر متقاربة العرض وكل سطر عبارة تامة
SHARE = 'تصلي في المسجد وأمامك طرف السجاد\nوالناس يمرون بين يديك\nفهل طرف السجاد سترة لك؟'
L = lambda a: '[' + ','.join(js(x) for x in a) + ']'
def once(a, b):
    global H
    assert H.count(a) == 1, (H.count(a), a[:70]); H = H.replace(a, b)
once(" {id:'sutra',n:31,title:'سترة المصلي',ready:false},\n];",
     " {id:'sutra',n:31,title:'سترة المصلي',ask:" + js(' '.join(ASKL)) + ",askLines:" + L(ASKL) + ",askHl:true,askQ:true,share:" + js(SHARE) +
     ",count:'ستة أحكام',accent:'light-dark(#5C4B00,#CDB14A)',hook:['أمامك من يصلي','هل تمر أم تنتظر؟'],hookQ:true,ready:true,sec:151,edu:'ep31-edu.mp4',poster:'ep31.jpg',\n"
     "  items:" + L(ITEMS) + ",\n  notes:" + L(NOTES) + ",src:" + js(nb(M['src'])) + ",\n"
     "  links:" + json.dumps(LINKS) + "},\n {id:'adhan',n:32,title:'الأذان والإقامة',ready:false},\n];")
i = H.index('const QUIZ={'); j = H.index('\n};', i); assert 'sutra:[' not in H[i:j]
H = H[:j] + ("" if H[:j].rstrip().endswith(',') else ",") + "\n sutra:[\n" + ',\n'.join("  {q:%s,o:%s,x:%s}" % (js(q), L(o), js(x)) for q, o, x in QUIZ) + "]," + H[j:]
once("'الثلاثون'];", "'الثلاثون','الحادية والثلاثون'];")
# بطاقة «تذكّر» متعددة الفقرات: العنوان ثم فقراتها، وبين كل اثنتين سطر فارغ في النص
once("const noteLi=t=>{if(t.includes('\\n')){", "const noteLi=t=>{if(t.includes('\\n\\n')){const[h,...b]=t.split('\\n\\n');return `<li class=\"hd kf\"><i></i><details><summary><span>${fmt(glue(h))}</span></summary>${b.map(x=>{const r=noteLi(x);return `<div class=\"kp${r.startsWith('<li class=\"hd\"')?'':' kn'}\">${r.replace(/^<li[^>]*><i><\\/i>|<\\/li>$/g,'').replace(/«(?!ماذا|فليقاتله)[^<]*(?:<span class=\"saw\">ﷺ<\\/span>[^<]*)*»/,'<span class=\"hq\">$&</span>')}</div>`}).join('')}</details></li>`;}if(t.includes('\\n')){")
# ما بعد التخريج من بيان المعنى يظهر في سطر وحده بحجم النص لا بحجم المصدر
once("((?:ويقال\\sعند|فأجب\\s).*)$/,'</small><em class=\"by af\">$1</em><small hidden>')", "((?:ويقال\\sعند|فأجب\\s|وقوله\\sﷺ|ومؤخرة\\sالرحل).*)$/,(m,a)=>`</small><em class=\"by af\">${fmt(a)}</em><small hidden>`)")
once(".rvnotes li.kf summary::-webkit-details-marker", ".rvnotes li.kf .kp{margin-inline:-42px -4px;font-size:16px;padding:8px 0}\n.rvnotes li.kf .kp+.kp{border-top:1px dashed var(--line)}\n.rvnotes li.kf .kn span,.rvnotes li.kf summary span{color:var(--ink)}\n.rvnotes li.kf .hq{display:block;text-wrap:pretty}\n.rvnotes li.kf summary::-webkit-details-marker")
P.write_text(H, encoding='utf-8')
def sub(f, a, b):
    p = pathlib.Path(f); t = p.read_text(encoding='utf-8'); assert t.count(a) == 1, (f, t.count(a), a); p.write_text(t.replace(a, b), encoding='utf-8')
sub('src/safahat/gen.js', "'الثلاثون']", "'الثلاثون','الحادية والثلاثون']")
# نقطتا الياء في آخر العنوان لا تنزلان على شريط الأبواب
sub('src/safahat/gen.js', "<h1>${saw(noLone(t))}</h1>", "<h1${e.n>30&&/ي$/.test(t)?' style=\"padding-bottom:.2em\"':''}>${saw(noLone(t))}</h1>")
sub('src/safahat/og.py', "'الثلاثون']", "'الثلاثون','الحادية والثلاثون']")
sub('src/safahat/gen.js', "t.replace(/\\n/g, ' · ')", "t.replace(/\\n+/g, ' · ')")
# باب الحلقة المفتوحة يظهر في وسط شريط الأبواب على اللابتوب أيضًا (من هذه الحلقة، والسابقة تنتظر إذن حميد)
sub('src/safahat/gen.js', "if(c)a.scrollLeft=c.offsetLeft-a.clientWidth/2+c.clientWidth/2;}", "if(c)${e.n>30&&!si?'{var x=a.getBoundingClientRect(),y=c.getBoundingClientRect();a.scrollLeft+=y.left+y.width/2-x.left-x.width/2}':'a.scrollLeft=c.offsetLeft-a.clientWidth/2+c.clientWidth/2;'}}")
sub('src/ziyada/waraqa.js', "T(t).replace(/\\n/g, '<br>')", "T(t).replace(/\\n+/g, '<br>')")
sub('src/ziyada/sila.js', "  'ijaba':    ['tahiyya', 'jamaah'],\n", "  'ijaba':    ['tahiyya', 'jamaah'],\n  'sutra':    ['masbuq'],\n")
sub('src/bahth/ibarat.js', "  // ٢٨ التيمم\n", """  // ٣١ سترة المصلي
  [['المرور أمام المصلي', 'المرور بين يدي المصلي', 'مررت أمام من يصلي'], [['sutra', 'المصلي لا يجوز بل يسلك'], ['sutra', 'من كانت أمامه سترة فالمرور']]],
  [['المرور أمام المأمومين', 'أمر بين الصفوف'], [['sutra', 'سترة الإمام سترة لمن خلفه']]],
  [['حكم السترة', 'صليت بدون سترة', 'هل السترة واجبة'], [['sutra', 'اتخاذ السترة سنة']]],
  [['طرف السجاد سترة', 'ارتفاع السترة', 'بماذا أستتر في الصلاة'], [['sutra', 'السنة أن تكون السترة شيئ']]],
  [['كم أقترب من السترة'], [['sutra', 'الدنو من السترة سنة']]],
  [['كم ثلاثة أذرع بالمتر', 'كم الذراع'], [['sutra', 'الذراع ما بين طرف المرفق']]],
  [['لم أجد سترة'], [['sutra', 'من كان إمامًا أو يصلي وحده']]],
  [['سترة المسبوق'], [['sutra', 'إذا سلّم الإمام وقام المسبوق']]],
  [['السترة في الزحام'], [['sutra', 'من صلى في زحام']]],
  [['المرور من جنب المصلي'], [['sutra', 'المرور من جنب المصلي']]],
  [['طفل يمر أمامي وأنا أصلي', 'أحد يمر أمامي وأنا أصلي', 'كيف أمنع من يمر أمامي'], [['sutra', 'ماذا تفعل إذا أراد أحد']]],
  // ٢٨ التيمم
""")
sub('sitemap.xml', "/arihna/ijaba/</loc><lastmod>2026-12-26</lastmod></url>\n", "/arihna/ijaba/</loc><lastmod>2026-12-26</lastmod></url>\n <url><loc>https://hameed9507.github.io/arihna/sutra/</loc><lastmod>2026-12-26</lastmod></url>\n")
print('ok')
