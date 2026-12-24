# نسخة التجربة لميزة «أضف الموقع إلى جوالك»
# python3 src/tathbit/trial.py  ← ينسخ الصفحتين الأم من الموقع الحي إلى tajriba-jadid/ ثم يبني صفحات الحلقات (gen.js trial) ثم يضيف الميزة
# لا يغيّر شيئًا خارج tajriba-jadid/
import os, subprocess
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
NOINDEX = '<meta name="robots" content="noindex">'
for sub, asset in (('', '../'), ('tahara/', '../../tahara/')):
    t = open(os.path.join(ROOT, sub, 'index.html'), encoding='utf8').read()
    assert t.count("const ASSET='';") == 1
    t = t.replace("const ASSET='';", "const ASSET='%s';" % asset)
    t = t.replace('<img src="${e.poster}" alt="" width="84"', '<img src="${ASSET+e.poster}" alt="" width="84"')  # صورة «الحلقة الجديدة» في التجربة
    if 'name="robots"' not in t:
        t = t.replace('<meta charset="utf-8">', '<meta charset="utf-8">\n' + NOINDEX, 1)
    os.makedirs(os.path.join(ROOT, 'tajriba-jadid', sub), exist_ok=True)
    open(os.path.join(ROOT, 'tajriba-jadid', sub, 'index.html'), 'w', encoding='utf8').write(t)
subprocess.run(['node', os.path.join(ROOT, 'src/safahat/gen.js'), 'trial'], check=True)
# شريط ظاهر أعلى كل صفحة تجربة، حتى لا يُنشر رابطها للناس بالخطأ كما حدث في باركود ديسمبر 2026
STRIP = '<div style="background:#B3261E;color:#fff;text-align:center;font:700 15px/1.6 Tajawal,sans-serif;padding:6px 12px">نسخة تجربة لا تُنشر · <a href="/arihna/" style="color:#fff">افتح الموقع الأصلي</a></div>'
for d, _, fs in os.walk(os.path.join(ROOT, 'tajriba-jadid')):
    if 'index.html' in fs:
        p = os.path.join(d, 'index.html'); t = open(p, encoding='utf8').read()
        open(p, 'w', encoding='utf8').write(t.replace('<body>', '<body>\n' + STRIP, 1))
