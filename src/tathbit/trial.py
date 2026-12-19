# نسخة التجربة لميزة «أضف الموقع إلى جوالك»
# python3 src/tathbit/trial.py  ← ينسخ الصفحتين الأم من الموقع الحي إلى tajriba/ ثم يبني صفحات الحلقات (gen.js trial) ثم يضيف الميزة
# لا يغيّر شيئًا خارج tajriba/
import os, subprocess
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
NOINDEX = '<meta name="robots" content="noindex">'
for sub, asset in (('', '../'), ('tahara/', '../../tahara/')):
    t = open(os.path.join(ROOT, sub, 'index.html'), encoding='utf8').read()
    assert t.count("const ASSET='';") == 1
    t = t.replace("const ASSET='';", "const ASSET='%s';" % asset)
    if 'name="robots"' not in t:
        t = t.replace('<meta charset="utf-8">', '<meta charset="utf-8">\n' + NOINDEX, 1)
    os.makedirs(os.path.join(ROOT, 'tajriba', sub), exist_ok=True)
    open(os.path.join(ROOT, 'tajriba', sub, 'index.html'), 'w', encoding='utf8').write(t)
subprocess.run(['node', os.path.join(ROOT, 'src/safahat/gen.js'), 'trial'], check=True)
subprocess.run(['node', os.path.join(ROOT, 'src/tathbit/apply.js'), 'trial'], check=True)
