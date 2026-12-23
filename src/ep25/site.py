# يضيف الحلقة ٢٥ «صلاة الاستخارة» وأسئلتها وباب الحلقة ٢٦ إلى الصفحة الرئيسية (index.html)
# ويضيف دعمًا عامًا لشيئين اختياريين: بطاقة دعاء بزر نسخ (dua في EPS)، وروابط الفتاوى (links في EPS: الرقم ← الرابط الكامل).
# الاستعمال: python3 src/ep25/site.py index.html
# اللون غامق جدًا فيختفي في الوضع الليلي، لذلك له درجة أفتح فيه: light-dark(نهار،ليل)
import sys, pathlib, json
P = pathlib.Path(sys.argv[1]); H = P.read_text(encoding='utf-8')
def js(s): return "'" + s.replace('\\', '\\\\').replace("'", "\\'").replace('\n', '\\n') + "'"
A = ' كما أفتى الشيخ ابن باز في الفتوى رقم '
ITEMS = [
 'صلاة الاستخارة سنة' + A + '٤٤٨٠',
 'تستخير إذا هممت بأمر وترددت فيه ولم يتبين لك أهو خير لك أم لا' + A + '١٣٠١٩',
 'ما عرفت أنه طاعة كصلاة الفريضة وبر الوالدين لا تستخير هل تفعله أم تتركه' + A + '٢٤٣٠٦',
 'تصلي ركعتين من غير الفريضة وتقرأ في كل ركعة الفاتحة وما تيسر من القرآن' + A + '٤٤٨٠',
 'بعد السلام تدعو بدعاء الاستخارة والأفضل أن ترفع يديك كما أفتى الشيخ ابن باز في الفتويين ١٣٦٦٢ و١٤٢٨٢ والدعاء رواه البخاري (١١٦٢)',
 'عند قولك «هذا الأمر» تذكر حاجتك بعينها' + A + '١٢٩١٩',
 'إن لم تحفظ الدعاء فاقرأه من ورقة فإن لم يتيسر لك ذلك فادع الله بما تعرف كقولك «اللهم\u00A0اقدر\u00A0لي\u00A0الخير» كما أفتى الشيخ ابن باز في الفتويين ١٩٩٢٨ و١٢٩١٩',
 'بعد الاستخارة استشر من تثق بدينه وخبرته ونصحه وامض فيما انشرح له صدرك ولا بأس أن تكرر الاستخارة إن بقيت مترددًا ولا تنتظر رؤيا في المنام كما أفتى الشيخ ابن باز في الفتاوى ١٥٢٠٤ و٢٤٣٠٦ و١٥٢٨٥',
]
NOTES = [
 'الاستخارة ليست خاصة بالزواج بل تكون في كل أمر مباح ترددت فيه كسفر أو تجارة' + A + '١١٢٨٨',
 'في آخر الدعاء تسأل الله أن يقدر لك الخير حيث كان وأن يرضيك به فإن انصرف عنك ما أردت فارض بما قدّر الله',
]
DUA = [
 'اللَّهُمَّ إِنِّي أَسْتَخِيرُكَ بِعِلْمِكَ وَأَسْتَقْدِرُكَ بِقُدْرَتِكَ وَأَسْأَلُكَ مِنْ فَضْلِكَ الْعَظِيمِ',
 'فَإِنَّكَ تَقْدِرُ وَلَا أَقْدِرُ وَتَعْلَمُ وَلَا أَعْلَمُ وَأَنْتَ عَلَّامُ الْغُيُوبِ',
 'اللَّهُمَّ إِنْ كُنْتَ تَعْلَمُ أَنَّ هَذَا الْأَمْرَ خَيْرٌ لِي فِي دِينِي وَمَعَاشِي وَعَاقِبَةِ أَمْرِي فَاقْدُرْهُ لِي وَيَسِّرْهُ لِي ثُمَّ بَارِكْ لِي فِيهِ',
 'وَإِنْ كُنْتَ تَعْلَمُ أَنَّ هَذَا الْأَمْرَ شَرٌّ لِي فِي دِينِي وَمَعَاشِي وَعَاقِبَةِ أَمْرِي فَاصْرِفْهُ عَنِّي وَاصْرِفْنِي عَنْهُ',
 'وَاقْدُرْ لِيَ الْخَيْرَ حَيْثُ كَانَ ثُمَّ أَرْضِنِي',
]
# عبارات لا تنقسم على سطرين (تُحوَّل إلى مسافات عادية عند النسخ)
for g in ['وَأَسْتَقْدِرُكَ بِقُدْرَتِكَ','مِنْ فَضْلِكَ الْعَظِيمِ','وَتَعْلَمُ وَلَا أَعْلَمُ','خَيْرٌ لِي','شَرٌّ لِي','فِي دِينِي وَمَعَاشِي وَعَاقِبَةِ أَمْرِي','وَاصْرِفْنِي عَنْهُ','فَاصْرِفْهُ عَنِّي','ثُمَّ أَرْضِنِي','هَذَا الْأَمْرَ']:
    assert any(g in l for l in DUA), g
    DUA = [l.replace(g, g.replace(' ', '\u00A0')) for l in DUA]
B = 'https://binbaz.org.sa/fatwas/'
from urllib.parse import quote
LINKS = {k: B + k + '/' + quote(v) for k, v in {
 '4480': 'صلاة-الاستخارة', '13019': 'ما-الامور-التي-تشرع-لها-الاستخارة', '24306': 'فيم-تكون-الاستخارة-وما-حكم-تكرارها',
 '13662': 'موضع-دعاء-الاستخارة', '14282': 'حكم-رفع-الايدي-في-دعاء-الاستخارة', '12919': 'كيفية-صلاة-الاستخارة-والدعاء-الوارد-فيها',
 '19928': 'حكم-قراءة-الدعاء-من-الورقة-اثناء-الصلاة', '15204': 'حكم-صلاة-الاستخارة-وكيفيتها', '15285': 'هل-يرى-المستخير-في-منامه-ما-كان-خيرا-له',
 '11288': 'علامات-انشراح-الصدر-بعد-صلاة-الاستخارة'}.items()}
QUIZ = [
 ('متى تستخير؟', ['إذا هممت بأمر وترددت فيه', 'إذا انتهى الأمر وأردت أن تعرف نتيجته', 'إذا ترددت هل تصلي الفريضة'], 'الاستخارة قبل الفعل عند التردد. وما انتهى لا يُستخار فيه والفريضة لا يُستخار في فعلها.'),
 ('ما حكم صلاة الاستخارة؟', ['سنة', 'واجبة قبل كل قرار', 'لا تُشرع إلا في الزواج'], 'هي سنة كما أفتى الشيخ ابن باز فلا تجب ولا تختص بالزواج.'),
 ('بمَ شبّه جابر بن عبد الله رضي الله عنهما تعليم النبي ﷺ أصحابه الاستخارة؟', ['بتعليمهم السورة من القرآن', 'بتعليمهم الأذان', 'بتعليمهم مناسك الحج'], '«كما يعلمنا السورة من القرآن» رواه البخاري (١١٦٢) ولم يُذكر فيه الأذان ولا الحج.'),
 ('هل تكفي صلاة الفريضة عن ركعتي الاستخارة؟', ['لا فهما من غير الفريضة', 'نعم فكل صلاة تكفي', 'نعم إن دعوت بعدها مباشرة'], 'قال ﷺ «من غير الفريضة» رواه البخاري (١١٦٢).'),
 ('أي هذه الأمور لا تستخير هل تفعله أم تتركه؟', ['بر الوالدين', 'السفر إلى بلد ترددت فيه', 'وظيفة لا تدري أتناسبك أم لا'], 'بر الوالدين طاعة معروفة فلا يُستخار في فعله. أما السفر والوظيفة عند التردد فموضع استخارة.'),
 ('ماذا تفعل عند قولك في الدعاء «هذا الأمر»؟', ['تذكر حاجتك بعينها', 'ترفع صوتك', 'تكرر العبارة ثلاثًا'], 'جاء في الحديث «ويسمي حاجته» رواه البخاري (١١٦٢) ولم يُذكر فيه رفع الصوت ولا التكرار.'),
 ('متى يقال دعاء الاستخارة كما أرشد الحديث؟', ['بعد الركعتين', 'قبل الركعتين', 'عند تكبيرة الإحرام'], '«فليركع ركعتين من غير الفريضة ثم ليقل» رواه البخاري (١١٦٢).'),
 ('ماذا تسأل الله إن كان الأمر شرًّا لك؟', ['أن يصرفه عنك ويصرفك عنه', 'أن يؤخره إلى وقت آخر', 'أن يخفف ضرره ويتمّه لك'], '«فاصرفه عني واصرفني عنه» رواه البخاري (١١٦٢).'),
 ('أردت الاستخارة ولا تحفظ دعاءها فماذا تفعل؟', ['تقرؤه من ورقة', 'تترك الاستخارة حتى تحفظه', 'تقرأ الفاتحة بدلًا منه'], 'لا مانع أن تقرأ الدعاء من ورقة إذا كنت لا تحفظه كما أفتى الشيخ ابن باز في الفتوى رقم ١٩٩٢٨.'),
 ('هل يُشترط أن يرى المستخير رؤيا في منامه؟', ['لا يُشترط ذلك', 'يُشترط في أمر الزواج', 'يُشترط في الليلة نفسها'], 'لم يُذكر في الحديث أن المستخير يرى رؤيا. وسئل الشيخ ابن باز عن ذلك فقال «لا أعرف لهذا صحة من جهة الرؤيا».'),
]
ASKL = ['أمامك قرار يحيّرك', 'زواج أو وظيفة أو سفر', 'فماذا تفعل قبل أن تمضي فيه؟']
OLD = " {id:'istikhara',n:25,title:'صلاة الاستخارة',ready:false},\n];"
assert H.count(OLD) == 1, 'door not found'
L = lambda a: '[' + ','.join(js(x) for x in a) + ']'
EP = (" {id:'istikhara',n:25,title:'صلاة الاستخارة',ask:" + js(' '.join(ASKL)) + ",askLines:" + L(ASKL) + ",share:" + js('\n'.join(ASKL)) +
      ",count:'ثماني مسائل',accent:'light-dark(#3B0066,#9D6BE3)',hook:['محتار في أمر؟','تعلّم كيف تستخير'],ready:true,sec:172,edu:'ep25-edu.mp4',poster:'ep25.jpg',\n"
      "  items:" + L(ITEMS) + ",\n  notes:" + L(NOTES) + ",src:" + js('الأحكام من فتاوى الشيخ ابن باز والحديث من صحيح البخاري.') + ",\n"
      "  dua:{title:'دعاء الاستخارة',lines:" + L(DUA) + ",src:'رواه البخاري (١١٦٢)',hint:'عند قولك «هذا الأمر» اذكر حاجتك بعينها'},\n"
      "  links:" + json.dumps(LINKS) + "},\n"
      " {id:'tilawa',n:26,title:'سجود التلاوة والشكر',ready:false},\n];")
H = H.replace(OLD, EP)
i = H.index('const QUIZ={'); j = H.index('\n};', i); assert 'istikhara:[' not in H[i:j]
H = H[:j] + ("" if H[:j].rstrip().endswith(',') else ",") + "\n istikhara:[\n" + ',\n'.join("  {q:%s,o:%s,x:%s}" % (js(q), L(o), js(x)) for q, o, x in QUIZ) + "]," + H[j:]
def once(a, b):
    global H
    assert H.count(a) == 1, (H.count(a), a[:70]); H = H.replace(a, b)
once("'الرابعة والعشرون','الخامسة والعشرون'", "'الرابعة والعشرون','الخامسة والعشرون','السادسة والعشرون'") if "'السادسة والعشرون'" not in H else None
# ===== دعم عام: روابط الفتاوى وبطاقة الدعاء =====
FX = """// رقم الفتوى رابط يفتحها في موقع الشيخ (links في EPS)
const fx=(h,e)=>e&&e.links?h.replace(/[٠-٩]{4,5}/g,d=>{const u=e.links[d.replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c))];return u?`<a class="fx" href="${u}" target="_blank" rel="noopener">${d}</a>`:d}):h;
// بطاقة دعاء بزر نسخ (dua في EPS)
const duaCard=e=>e.dua?`<div class="duac"><h3>${e.dua.title}</h3>${e.dua.lines.map(l=>`<p>${l}</p>`).join('')}<small>${e.dua.src}</small><button class="duab" type="button" data-dua><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"><rect x="8" y="8" width="12" height="13" rx="2.5"/><path d="M16 8V5.5A2.5 2.5 0 0 0 13.5 3h-7A2.5 2.5 0 0 0 4 5.5v9A2.5 2.5 0 0 0 6.5 17H8"/></svg><span>نسخ الدعاء</span></button><em>${e.dua.hint}</em></div>`:'';
document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-dua]');if(!b||!cur||!cur.dua)return;const t=cur.dua.lines.join('\\n').replace(/\\u00A0/g,' ')+'\\n\\n'+cur.dua.src,s=b.querySelector('span');
 const ok=()=>{b.classList.add('ok');s.textContent='تم نسخ الدعاء';clearTimeout(b._t);b._t=setTimeout(()=>{b.classList.remove('ok');s.textContent='نسخ الدعاء'},2200)};
 const old=()=>{const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;top:0;opacity:0';document.body.appendChild(a);a.select();try{if(document.execCommand('copy'))ok()}catch(_){}a.remove()};
 if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(t).then(ok,old);else old();});
"""
once("// ===== المراجعة =====\nfunction openReview(id){", FX + "// ===== المراجعة =====\nfunction openReview(id){")
once("<div>${fmt(glue(t))}</div></li>`).join('')}</ol><div class=\"rvnotes\"><b>تذكّر</b><ul>${e.notes.map(noteLi).join('')}</ul></div>",
     "<div>${fx(fmt(glue(t)),e)}</div></li>`).join('')}</ol>${duaCard(e)}<div class=\"rvnotes\"><b>تذكّر</b><ul>${fx(e.notes.map(noteLi).join(''),e)}</ul></div>")
once('.qcard h4{', """.duac{margin:0 0 14px;padding:14px 16px 16px;background:var(--card);border:2px solid color-mix(in srgb,var(--qa,var(--accent)) 45%,var(--line));border-radius:18px;text-align:center}
.info .duac{max-width:560px}
.duac h3{margin:0 0 6px;font:700 26px/1.4 Amiri,serif;color:light-dark(var(--qa,var(--accent)),color-mix(in srgb,var(--qa,var(--accent)) 40%,#fff))}
.duac p{margin:0 0 6px;font:700 23px/2.2 Amiri,serif;color:var(--ink);text-wrap:balance}
.duac small{display:block;margin:2px 0 12px;font:700 14.5px Tajawal;color:var(--soft)}
.duac em{display:block;margin-top:12px;font:700 15px/1.6 Tajawal;color:var(--ink)}
.duab{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:50px;padding:0 26px;border:0;border-radius:14px;background:var(--qa,var(--accent));color:#fff;font:900 17px Tajawal;cursor:pointer}
.duab svg{width:21px;height:21px}
.duab.ok{background:#1F7A45}
.pfold li:has(.fx)>span{text-wrap:balance}
.fx{color:inherit;text-decoration:underline;text-decoration-thickness:1.5px;text-underline-offset:4px}
.qcard h4{""")
# ===== بطاقة الحلقة الجديدة في أعلى الصفحة الرئيسية (تتبع آخر حلقة جاهزة فيها hook) =====
once("function paintCta(){\n", """// بطاقة الحلقة الجديدة بغلافها، في الصفحة الرئيسية وحدها
(function(){const e=ready[ready.length-1],s=document.querySelector('.start');if(!s||!e||!e.hook||!document.documentElement.hasAttribute('data-tbhome'))return;
 s.insertAdjacentHTML('afterend',`<a class="newep" href="${e.id}/" style="--c:${e.accent}"><img src="${e.poster}" alt="" width="84" height="149"><span><em>الحلقة الجديدة</em><b>${e.title}</b><strong>${e.hook[0]}</strong><small>${e.hook[1]}</small></span><i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M15.8 12 9.6 15.9V8.1z" fill="currentColor"/></svg></i></a>`);})();
function paintCta(){
""")
once('.note{text-align:center;', """.newep{display:flex;align-items:center;gap:16px;width:min(100%,460px);box-sizing:border-box;margin:20px auto 0;padding:12px 14px;border:2px solid color-mix(in srgb,var(--c) 40%,var(--line));border-radius:20px;background:var(--card);color:var(--ink);text-decoration:none;text-align:right;box-shadow:0 6px 18px rgba(60,30,10,.10)}
.newep img{flex:none;width:84px;height:149px;border-radius:10px;display:block}
.newep span{flex:1;min-width:0;display:flex;flex-direction:column;align-items:flex-start}
.newep em{padding:3px 12px 4px;border-radius:99px;background:var(--c);color:#fff;font:900 13px/1.5 Tajawal}
.newep b{font:700 25px/1.6 Amiri,serif}
.newep strong{font:900 21px/1.5 Tajawal;color:light-dark(var(--c),color-mix(in srgb,var(--c) 55%,#fff))}
.newep small{font:700 16px/1.5 Tajawal;color:var(--soft)}
.newep i{flex:none;width:44px;height:44px;border-radius:50%;background:var(--c);color:#fff;display:grid;place-items:center}
.newep i svg{width:30px;height:30px;transform:scaleX(-1)}
@media(max-width:359px){.newep i{display:none}.newep{gap:12px;padding:10px}.newep b{font-size:23px}.newep strong{font-size:19px}}
.note{text-align:center;""")
P.write_text(H, encoding='utf-8'); print('ok')
