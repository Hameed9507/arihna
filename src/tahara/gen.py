# يبني صفحة «مفتاح الصلاة: أحكام الطهارة» من صفحة السلسلة نفسها، ويضيف مدخلها في صفحة الصلاة
# python3 gen.py trial   -> tajriba/index.html و tajriba/tahara/index.html (الوسائط من /arihna/ و /arihna/tahara/)
# python3 gen.py publish -> index.html (المدخل) و tahara/index.html
import re, sys, os
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
mode = sys.argv[1] if len(sys.argv) > 1 else 'trial'
src = open(os.path.join(ROOT, 'index.html'), encoding='utf8').read()
data = open(os.path.join(os.path.dirname(__file__), 'data.js'), encoding='utf8').read()

ARROW_L = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>'
ARROW_R = ARROW_L.replace('M15 5l-7 7 7 7', 'M9 5l7 7-7 7')
DROP = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2C12 2 5 10 5 14.5a7 7 0 0 0 14 0C19 10 12 2 12 2z" fill="#0090FF"/></svg>'
STRIP_CSS = ('.tlink{display:flex;align-items:center;justify-content:center;gap:10px;max-width:460px;margin:12px auto 0;padding:5px 18px;min-height:44px;'
             'border-radius:14px;background:#E6F3FD;color:#0B4F8A;text-decoration:none;font-size:18px;border:1px solid #BFDDF5}'
             '.tlink b{font-weight:900}.tlink span{font-weight:700;color:#2F6FA3}.tlink svg{width:20px;height:20px;flex:none}')

def css_into_main_style(t, css):
    k = t.index(':root{'); e = t.index('</style>', k)
    return t[:e] + css + t[e:]

def sub(t, a, b, n=1):
    assert a in t, a[:60]
    return t.replace(a, b, n)

# ---------- prayer page: the thin entry strip after the watch button ----------
def main_page(link, extra_head=''):
    m = css_into_main_style(src, STRIP_CSS)
    m = sub(m, 'أو اختر حلقة من الأبواب<span id="swipe">، واسحب', 'أو اختر حلقة من الأبواب<span id="swipe"> واسحب')
    k = m.index('<div class="arcade" id="arcade"')
    m = m[:k] + f'<a class="tlink" href="{link}">{DROP}<b>مفتاح الصلاة</b><span>أحكام الطهارة</span>{ARROW_L}</a>\n  ' + m[k:]
    if extra_head: m = sub(m, '<meta charset="utf-8">', '<meta charset="utf-8">\n' + extra_head)
    return m

# ---------- purification page ----------
def tahara_page(back, extra_head=''):
    t = src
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
    plan = ('<p class="avail">المتاح الآن حلقتان من عشر<span id="swipe" hidden></span></p><details class="plan"><summary>خطة الحلقات العشر</summary>'
            '<h4>متاح الآن</h4><ol>' + ''.join(f'<li class="on">{x}</li>' for x in PLAN[:2]) + '</ol><h4>الحلقات القادمة</h4><ol start="3">' + ''.join(f'<li>{x}</li>' for x in PLAN[2:]) + '</ol></details>')
    t = t.replace(note, plan)
    t = css_into_main_style(t, STRIP_CSS +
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
    t = sub(t, "const HEAD='«أرِحنا بها» سلسلة في أحكام الصلاة';", "const HEAD='«أرِحنا بها» مفتاح الصلاة أحكام الطهارة';")
    t = t.replace("'arihna:'", "'tahara:'")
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
    os.makedirs(os.path.join(ROOT, 'tajriba', 'tahara'), exist_ok=True)
    open(os.path.join(ROOT, 'tajriba', 'index.html'), 'w', encoding='utf8').write(assets(main_page('tahara/', NOINDEX), '../'))
    open(os.path.join(ROOT, 'tajriba', 'tahara', 'index.html'), 'w', encoding='utf8').write(assets(tahara_page('../', NOINDEX), '../../tahara/'))
else:
    open(os.path.join(ROOT, 'index.html'), 'w', encoding='utf8').write(main_page('tahara/'))
    open(os.path.join(ROOT, 'tahara', 'index.html'), 'w', encoding='utf8').write(tahara_page('../'))
print('ok', mode)
