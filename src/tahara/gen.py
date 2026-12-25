# يبني صفحة «مفتاح الصلاة: أحكام الطهارة» من صفحة السلسلة نفسها، ويضيف مدخلها في صفحة الصلاة
# python3 gen.py trial   -> tajriba-jadid/index.html و tajriba-jadid/tahara/index.html (الوسائط من /arihna/ و /arihna/tahara/)
# python3 gen.py publish -> index.html (المدخل) و tahara/index.html
import re, sys, os
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
mode = sys.argv[1] if len(sys.argv) > 1 else 'trial'
STRIP_CSS_OLD = ('.tlink{display:flex;align-items:center;justify-content:center;gap:10px;max-width:460px;margin:12px auto 0;padding:5px 18px;min-height:44px;'
                 'border-radius:14px;background:#E6F3FD;color:#0B4F8A;text-decoration:none;font-size:18px;border:1px solid #BFDDF5}'
                 '.tlink b{font-weight:900}.tlink span{font-weight:700;color:#2F6FA3}.tlink svg{width:20px;height:20px;flex:none}')
src = open(os.path.join(ROOT, 'index.html'), encoding='utf8').read()
# remove what src/safahat/gen.js injected into the prayer page (search lens, credit ornament, extras); it injects them again after this script
src = re.sub(r'<!--(bahth|raisiya|ziyada)-->.*?<!--/\1-->\n?', '', src, flags=re.S)
src = re.sub(r'/\*z\*/.*?/\*/z\*/', '', src, flags=re.S)
# remove what an earlier run injected into the prayer page (strip, sections card and their styles)
src = re.sub(r'<a class="tlink" href="tahara/">.*?</a>\n  ', '', src, flags=re.S)
src = re.sub(r'<!--secs-->.*?<!--/secs-->\n?', '', src, flags=re.S)
src = re.sub(r'/\*secs\*/.*?/\*/secs\*/', '', src, flags=re.S)
src = src.replace(STRIP_CSS_OLD, '')
data = open(os.path.join(os.path.dirname(__file__), 'data.js'), encoding='utf8').read()

ARROW_L = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>'
ARROW_R = ARROW_L.replace('M15 5l-7 7 7 7', 'M9 5l7 7-7 7')
DROP = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2C12 2 5 10 5 14.5a7 7 0 0 0 14 0C19 10 12 2 12 2z" fill="#0090FF"/></svg>'
STRIP_CSS = ('.tlink{display:flex;align-items:center;justify-content:center;gap:10px;max-width:460px;margin:12px auto 0;padding:5px 18px;min-height:44px;'
             'border-radius:14px;background:#E6F3FD;color:#0B4F8A;text-decoration:none;font-size:18px;border:1px solid #BFDDF5}'
             '.tlink b{font-weight:900}.tlink span{font-weight:700;color:#2F6FA3}.tlink svg{width:20px;height:20px;flex:none}')

SRC_STRIP_CSS_PLACEHOLDER = None
def css_into_main_style(t, css):
    k = t.index(':root{'); e = t.index('</style>', k)
    return t[:e] + css + t[e:]

def sub(t, a, b, n=1):
    assert a in t, a[:60]
    return t.replace(a, b, n)

# ---------- prayer page: the thin entry strip after the watch button ----------
def ar_num(n):
    return str(n).translate(str.maketrans('0123456789', '٠١٢٣٤٥٦٧٨٩'))
def count_line(n, total=None):
    if total:
        tw = {10: 'عشر', 9: 'تسع'}.get(total, ar_num(total))
        if n == 1: return 'حلقة واحدة من ' + tw
        if n == 2: return 'حلقتان من ' + tw
        W = {3: 'ثلاث', 4: 'أربع', 5: 'خمس', 6: 'ست', 7: 'سبع', 8: 'ثماني', 9: 'تسع', 10: 'عشر'}
        return W.get(n, ar_num(n)) + ' حلقات من ' + tw
    return ar_num(n) + (' حلقات' if 3 <= n <= 10 else ' حلقة')
def ready_count(t):
    a = t.index('const EPS=['); b = t.index('\n];', a)
    return t[a:b].count('ready:true')
MINARET = ('<svg viewBox="0 0 24 24" aria-hidden="true">'
  '<g class="wv" fill="none" stroke="#C07A3A" stroke-width="1.5" stroke-linecap="round">'
  '<path class="w1" d="M16.6 5.6a3 3 0 0 1 0 4.4M7.4 5.6a3 3 0 0 0 0 4.4"/>'
  '<path class="w2" d="M18.8 3.8a5.6 5.6 0 0 1 0 8M5.2 3.8a5.6 5.6 0 0 0 0 8"/></g>'
  '<rect x="9.2" y="11.6" width="5.6" height="10.4" fill="#E8B86D"/>'
  '<rect x="7.6" y="10.2" width="8.8" height="1.8" rx=".7" fill="#9A4A1C"/>'
  '<rect x="10.2" y="6.8" width="3.6" height="3.6" fill="#E8B86D"/>'
  '<path d="M9.8 7c0-1.5 1.4-2 2.2-3.2.8 1.2 2.2 1.7 2.2 3.2z" fill="#9A4A1C"/><path d="M12 3.8V2.4" stroke="#9A4A1C" stroke-width="1.2" stroke-linecap="round"/>'
  '<path d="M11 22v-3.4a1 1 0 0 1 2 0V22z" fill="#FFF4DC"/><path d="M3 22h18" stroke="#9A4A1C" stroke-width="2" stroke-linecap="round"/></svg>')
DROP_ANIM = ('<svg viewBox="0 0 24 24" aria-hidden="true" style="overflow:visible">'
  '<ellipse class="rp" cx="12" cy="21.2" rx="3.4" ry="1.1" fill="none" stroke="#0090FF" stroke-width="1.3"/>'
  '<g class="dp"><path d="M12 2C12 2 5 10 5 14.5a7 7 0 0 0 14 0C19 10 12 2 12 2z" fill="#0090FF" transform="translate(2.4 .2) scale(.8)"/></g></svg>')
SECS_CSS = ('/*secs*/.secs{margin:22px auto 0;max-width:720px;background:var(--card);border:1px solid var(--line);border-radius:18px;padding:14px 16px 16px}'
            '.secs h3{margin:0 0 12px;font-size:20px;font-weight:900;text-align:center}'
            '.secrow{display:grid;grid-template-columns:1fr;gap:10px}@media(min-width:600px){.secrow{grid-template-columns:1fr 1fr}}'
            '.sec{display:flex;align-items:center;gap:12px;min-height:64px;padding:10px 14px;border-radius:14px;border:1.5px solid var(--line);text-decoration:none;color:var(--ink);-webkit-tap-highlight-color:transparent}'
            '.sec .si{display:flex;flex:none}.sec .si svg{width:40px;height:40px}.sec .st{flex:1;display:flex;flex-direction:column;line-height:1.35}'
            '.sec b{font-weight:900;font-size:18px}.sec small{font-weight:700;font-size:14px;color:var(--soft)}'
            '.sec.cur{background:var(--bg2)}.sec .tag{font-weight:700;font-size:13px;padding:4px 10px;border-radius:999px;background:var(--line);white-space:nowrap}'
            '.sec.go{border-color:var(--gocol);background:var(--card)}.sec.go b{color:var(--gocol)}.sec.go .arr{display:flex;color:var(--gocol)}.sec.go .arr svg{width:22px;height:22px}'
            '.sec .rp{opacity:0}.sec .wv .w1{opacity:.55}.sec .wv .w2{opacity:.3}'
            '.sec .dp,.sec .rp,.sec .wv path,.sec .arr svg{transform-box:fill-box}.sec .dp{transform-origin:50% 100%}.sec .rp{transform-origin:50% 50%}.sec .wv path{transform-origin:50% 50%}'
            '.secs.play .sec.go .dp{animation:dpf 1.8s ease-in-out 3}.secs.play .sec.go .rp{animation:rpl 1.8s ease-out 3}'
            '.secs.play .sec.go .w1{animation:wv 1.8s ease-out 3}.secs.play .sec.go .w2{animation:wv 1.8s ease-out .35s 3}.secs.play .sec.go .arr svg{animation:nud 1.8s ease-in-out 3}'
            '@keyframes dpf{0%{transform:translateY(-10px);opacity:0}18%{opacity:1}46%{transform:translateY(0) scale(1,1)}54%{transform:translateY(0) scale(1.1,.88)}64%,100%{transform:translateY(0) scale(1,1);opacity:1}}'
            '@keyframes rpl{0%,46%{transform:scale(.4);opacity:0}52%{opacity:.95}100%{transform:scale(2.3);opacity:0}}'
            '@keyframes wv{0%{transform:scale(.7);opacity:0}30%{opacity:1}75%,100%{transform:scale(1.12);opacity:0}}'
            '@keyframes nud{0%,20%,70%,100%{transform:translateX(0)}42%{transform:translateX(-5px)}}'
            '@media(prefers-reduced-motion:reduce){.secs .sec *{animation:none!important}}'
            '.sec.go:focus-visible{outline:3px solid var(--gocol);outline-offset:2px}@media(hover:hover){.sec.go:hover{box-shadow:0 4px 14px rgba(0,0,0,.08)}}/*/secs*/')
SECS_JS = ('<script>(function(){var n=document.querySelector(".secs"),g=n&&n.querySelector(".sec.go");if(!n||!g)return;'
  'try{if(matchMedia("(prefers-reduced-motion: reduce)").matches)return}catch(e){}'
  'var t=0,last=0;function play(){var now=Date.now();if(n.classList.contains("play"))return;last=now;n.classList.add("play");clearTimeout(t);t=setTimeout(function(){n.classList.remove("play")},5600)}'
  'g.addEventListener("pointerenter",play);g.addEventListener("touchstart",play,{passive:true});'
  'if("IntersectionObserver" in window){new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting&&(!last||Date.now()-last>20000))play()})},{threshold:.6}).observe(n)}else{play()}'
  '})()</script>')
def sections_card(cur, n_salah, n_tahara, total_tahara, href_other):
    salah = ('أحكام الصلاة', count_line(n_salah), MINARET)
    tahara = ('أحكام الطهارة', count_line(n_tahara, total_tahara), DROP_ANIM)
    def item(sec, current, col):
        name, cnt, icon = sec
        if current:
            return f'<div class="sec cur" aria-current="page"><span class="si">{icon}</span><span class="st"><b>{name}</b><small>{cnt}</small></span><span class="tag">القسم الحالي</span></div>'
        return f'<a class="sec go" href="{href_other}" style="--gocol:{col}"><span class="si">{icon}</span><span class="st"><b>{name}</b><small>{cnt}</small></span><span class="arr">{ARROW_L}</span></a>'
    return ('<!--secs--><nav class="secs" aria-label="أقسام السلسلة"><h3>أقسام السلسلة</h3><div class="secrow">'
            + item(tahara, cur == 'tahara', '#0063E6') + item(salah, cur == 'salah', '#9A4A1C') + '</div></nav>' + SECS_JS + '<!--/secs-->\n')
# ---------- «تنزيل الحلقة» link under each episode (trial, or publish with --dl) ----------
DL_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M6.5 10L12 15.5 17.5 10" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 18.5V20a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-1.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>'
def add_download(t):
    if 'id="dlep"' in t: return t
    t = sub(t, '<span>نسخ الرابط</span></button></div>', '<span>نسخ الرابط</span></button><a id="dlep" href="#" download>' + DL_ICON + '<span>تنزيل الحلقة</span></a></div>')
    t = sub(t, '.eshare{display:flex;justify-content:center;gap:22px;margin:12px 0 0}', '.eshare{display:flex;flex-wrap:wrap;justify-content:center;column-gap:16px;row-gap:0;margin:12px 0 0}')
    t = sub(t, '.eshare button{display:inline-flex;', '.eshare a{text-decoration:none}.eshare button,.eshare a{display:inline-flex;')
    t = sub(t, '.eshare button svg{', '.eshare button svg,.eshare a svg{')
    t = sub(t, '.eshare button:focus-visible{', '.eshare button:focus-visible,.eshare a:focus-visible{')
    t = sub(t, "const ASSET='';", "const ASSET='';const DLN='أرحنا بها';")
    t = sub(t, " vid.src=ASSET+cur.edu; vid.poster=ASSET+cur.poster;", " vid.src=ASSET+cur.edu; vid.poster=ASSET+cur.poster; $('dlep').href=ASSET+cur.edu; $('dlep').download=DLN+' '+cur.n+' '+cur.title+'.mp4';")
    t = sub(t, "$('copyep').addEventListener('click',e=>copyText(epUrl(cur),e.currentTarget));", "$('copyep').addEventListener('click',e=>copyText(epUrl(cur),e.currentTarget));\n$('dlep').addEventListener('click',()=>GC('tanzil/'+cur.id,'تنزيل '+cur.title));")
    return t
if mode == 'trial' or '--dl' in sys.argv:
    src = add_download(src)
EPS_ROW = '<div class="eps" id="eps"></div>\n'
TOTAL_TAHARA = 10

def main_page(link, extra_head=''):
    m = css_into_main_style(src, SECS_CSS)
    if 'أو اختر حلقة من الأبواب<span id="swipe">، واسحب' in m:
        m = m.replace('أو اختر حلقة من الأبواب<span id="swipe">، واسحب', 'أو اختر حلقة من الأبواب<span id="swipe"> واسحب')
    card = sections_card('salah', ready_count(src), ready_count(data), TOTAL_TAHARA, link)
    m = sub(m, EPS_ROW, EPS_ROW + '  ' + card)
    if extra_head: m = sub(m, '<meta charset="utf-8">', '<meta charset="utf-8">\n' + extra_head)
    return m

# ---------- purification page ----------
def tahara_page(back, extra_head=''):
    t = src
    # اسم مختصر للحلقة في شريط الحلقات إن وُجد (arc) حتى لا يلتف الاسم الطويل على أسطر كثيرة
    t = sub(t, '${svg}<b>${e.title}</b></button>', '${svg}<b>${e.arc||e.title}</b></button>')
    t = sub(t, '--bg:light-dark(#F7EEDF,#1E1712);--bg2:light-dark(#EFE2CC,#2A2019);--card:light-dark(#FFFBF4,#2B211A);',
               '--bg:light-dark(#EEF7FD,#121B22);--bg2:light-dark(#DDEEFA,#18242E);--card:light-dark(#FFFFFF,#1B2832);')
    t = sub(t, '--soft:light-dark(#7A5A44,#C9B39C);--line:light-dark(#E3D2B6,#3E3127);', '--soft:light-dark(#5E6F7E,#B9C7D3);--line:light-dark(#CFE2F0,#2E3E4B);')
    t = sub(t, '--stone:light-dark(#E6CD9E,#5A4632);--stone2:light-dark(#D9B57A,#7A5E40);--arch:light-dark(#F8EEDC,#241B15)',
               '--stone:light-dark(#BFDDF5,#2E4A60);--stone2:light-dark(#8CC4EE,#3D6382);--arch:light-dark(#F4FAFE,#16212A)')
    t = t.replace('rgba(240,140,60,.38)', 'rgba(0,144,255,.26)')
    # titles and link previews
    t = sub(t, '<title>أرحنا بها</title>', '<title>مفتاح الصلاة أحكام الطهارة | أرِحنا بها</title>')
    t = sub(t, 'content="سلسلة في أحكام الصلاة: شاهد الحلقة وراجعها واختبر نفسك"', 'content="حلقات قصيرة في الطهارة مع مراجعة واختبار لكل حلقة"')
    t = sub(t, '<meta property="og:title" content="«أرِحنا بها» سلسلة في أحكام الصلاة">', '<meta property="og:title" content="«مفتاح الصلاة» أحكام الطهارة | أرِحنا بها">')
    t = sub(t, '<meta property="og:description" content="شاهد الحلقة وراجعها واختبر نفسك">', '<meta property="og:description" content="حلقات قصيرة في الطهارة مع مراجعة واختبار لكل حلقة">')
    t = t.replace('https://hameed9507.github.io/arihna/og.jpg', 'https://hameed9507.github.io/arihna/tahara/og.jpg')
    t = sub(t, '<meta property="og:url" content="https://hameed9507.github.io/arihna/">', '<meta property="og:url" content="https://hameed9507.github.io/arihna/tahara/">')
    if extra_head: t = sub(t, '<meta charset="utf-8">', '<meta charset="utf-8">\n' + extra_head)
    # header
    t = sub(t, '<header class="band" style="padding-bottom:0">\n <div class="wrap">',
               '<header class="band" style="padding-bottom:0;padding-top:10px">\n <div class="wrap">\n  <nav class="back"><a href="' + back + '">' + ARROW_R + 'حلقات أحكام الصلاة</a></nav>')
    t = sub(t, '<div class="sub">سلسلة في أحكام الصلاة</div>', '<div class="sub">مفتاح الصلاة</div><div class="sub2">أحكام الطهارة</div>')
    t = sub(t, '<p class="hadith">«يا بلال أقم الصلاة أرحنا بها»</p>', '<p class="hadith">«مفتاح الصلاة الطهور»</p>')
    # under the arches: what is ready now, and the plan of nine
    PLAN = ['شروط الوضوء', 'فروض الوضوء', 'صفة الوضوء', 'نواقض الوضوء', 'المسح على الخفين والجوارب', 'الغسل', 'الحيض والنفاس', 'التيمم', 'الاستنجاء وإزالة النجاسة', 'أخطاء شائعة في الطهارة']
    note = re.search(r'<p class="note">.*?</p>', t).group(0)
    nr = ready_count(data)
    AV = {1: 'حلقة واحدة', 2: 'حلقتان', 3: 'ثلاث حلقات', 4: 'أربع حلقات', 5: 'خمس حلقات', 6: 'ست حلقات', 7: 'سبع حلقات', 8: 'ثماني حلقات', 9: 'تسع حلقات', 10: 'عشر حلقات'}
    plan = ('<p class="avail">المتاح الآن ' + AV[nr] + ' من عشر<span id="swipe" hidden></span></p><details class="plan"><summary>خطة الحلقات العشر</summary>'
            '<h4>متاح الآن</h4><ol>' + ''.join(f'<li class="on">{x}</li>' for x in PLAN[:nr]) + '</ol><h4>الحلقات القادمة</h4><ol start="' + str(nr + 1) + '">' + ''.join(f'<li>{x}</li>' for x in PLAN[nr:]) + '</ol></details>')
    t = t.replace(note, plan)
    t = sub(t, EPS_ROW, EPS_ROW + '  ' + sections_card('tahara', ready_count(src), ready_count(data), TOTAL_TAHARA, back))
    t = css_into_main_style(t, SECS_CSS +
        'h1{font-size:clamp(48px,10vw,84px)!important}.sub{font-size:clamp(18px,3vw,22px)!important;margin:14px 0 0!important}'
        '.sub2{font-weight:900;font-size:clamp(32px,5.4vw,44px);line-height:1.25;color:#0063E6;margin:0 0 8px}'
        '.back{display:flex;justify-content:flex-start;max-width:1180px;margin:0 auto 4px}.back a{display:inline-flex;align-items:center;gap:6px;color:#0063E6;font-weight:700;font-size:16px;text-decoration:none;padding:6px 2px}.back svg{width:16px;height:16px}'
        '.arow{width:100%}.arc{flex:1 1 0;width:auto}@media(min-width:1100px){.arcade{width:min(640px,calc(100vw - 40px));margin-inline:auto}.arc b{font-size:15px}}'
        '.avail{color:var(--soft);font-weight:700;margin:6px 0 0}.plan{max-width:520px;margin:6px auto 0;text-align:right;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:8px 16px}'
        '.plan summary{cursor:pointer;font-weight:900;color:#0063E6;text-align:center}.plan h4{margin:10px 0 2px;font-size:15px;color:var(--soft)}'
        '.plan ol{margin:4px 0 4px;padding-inline-start:26px;list-style:arabic-indic}.plan li.on{font-weight:900;color:#0063E6}'
        '.rvhead{margin:0 0 10px;font-weight:900;color:var(--soft);text-align:center}')
    # data: episodes and quiz
    a = t.index('const EPS=['); b = t.index('\n];', a) + 3
    d_eps = data[:data.index('const QUIZ={')].strip()
    t = t[:a] + d_eps + t[b:]
    q = t.index('const QUIZ={'); e = t.index('\n};', q) + 3
    t = t[:q] + data[data.index('const QUIZ={'):].strip() + t[e:]
    # the review heading names the source of the count
    t = sub(t, "$('rvbody').innerHTML=`<ol class=\"rvlist\">", "$('rvbody').innerHTML=`${e.head?`<p class=\"rvhead\">${e.head}</p>`:''}<ol class=\"rvlist\">")
    # share header, progress storage and private counters are the section's own
    # msg: a full share message for one episode, {link} becomes its page address
    t = sub(t, "const epMsg=e=>(e.share||e.ask)?", "const epMsg=e=>e.msg?e.msg.replace('{link}',epUrl(e)):(e.share||e.ask)?")
    t = sub(t, "const HEAD='«أرِحنا بها» سلسلة في أحكام الصلاة';", "const HEAD='«أرِحنا بها» مفتاح الصلاة أحكام الطهارة';")
    t = t.replace("'arihna:'", "'tahara:'").replace("const DLN='أرحنا بها';", "const DLN='مفتاح الصلاة';")
    t = t.replace("GC('itmam/", "GC('tahara/itmam/").replace("GC('mushahada/", "GC('tahara/mushahada/").replace("GC('ikhtibar/", "GC('tahara/ikhtibar/")
    t = re.sub(r"GC\('(?!tahara/)([a-z]+)/", r"GC('tahara/\1/", t)
    t = t.replace("'https://hameed9507.github.io/arihna/'", "'https://hameed9507.github.io/arihna/tahara/'")
    t = t.replace("encodeURIComponent('/arihna/')", "encodeURIComponent('/arihna/tahara/')")
    return t

NOINDEX = '<meta name="robots" content="noindex">'
def assets(t, pre):
    for k in ("edu:'", "poster:'", "fast:'"):
        t = t.replace(k + 'ep', k + pre + 'ep')
    return t
if mode == 'trial':
    os.makedirs(os.path.join(ROOT, 'tajriba-jadid', 'tahara'), exist_ok=True)
    open(os.path.join(ROOT, 'tajriba-jadid', 'index.html'), 'w', encoding='utf8').write(assets(main_page('tahara/', NOINDEX), '../'))
    open(os.path.join(ROOT, 'tajriba-jadid', 'tahara', 'index.html'), 'w', encoding='utf8').write(assets(tahara_page('../', NOINDEX), '../../tahara/'))
else:
    open(os.path.join(ROOT, 'index.html'), 'w', encoding='utf8').write(main_page('tahara/'))
    open(os.path.join(ROOT, 'tahara', 'index.html'), 'w', encoding='utf8').write(tahara_page('../'))
print('ok', mode)
