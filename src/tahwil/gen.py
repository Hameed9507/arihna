# رابط /arihna/tajriba/ وصل إلى الناس في باركود منشور (23 ديسمبر 2026)، فصار تحويلًا دائمًا إلى الموقع الأصلي.
# نسخة التجربة الآن في tajriba-jadid/ ولا يُبنى شيء في tajriba/ بعد اليوم.
# python3 src/tahwil/gen.py  ← يكتب صفحة تحويل مكان كل صفحة في tajriba/ (الحلقة ← الحلقة نفسها، مع نقل تقدّم الزائر)
import os, re
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..')); T = os.path.join(ROOT, 'tajriba')
JS = """(function(){try{var m=[];for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i),r=/^(arihna|tahara)-t:(.*)$/.exec(k);if(r&&r[2]!=='tathbit')m.push([k,r[1]+':'+r[2]]);}
m.forEach(function(p){if(localStorage.getItem(p[1])===null)localStorage.setItem(p[1],localStorage.getItem(p[0]));});}catch(e){}
location.replace(location.pathname.replace('/tajriba/','/')+location.search+location.hash);})();"""
n = 0
for d, _, fs in os.walk(T):
    if 'index.html' not in fs: continue
    rel = os.path.relpath(d, T).replace(os.sep, '/'); rel = '' if rel == '.' else rel + '/'
    live = os.path.join(ROOT, rel, 'index.html')
    if not os.path.exists(live): live, rel = os.path.join(ROOT, 'index.html'), ''
    h = open(live, encoding='utf8').read().split('</head>')[0]
    meta = '\n'.join(re.findall(r'<title>.*?</title>|<meta (?:property="og:|name="twitter:|name="description")[^>]*>', h))
    url = 'https://hameed9507.github.io/arihna/' + rel
    open(os.path.join(d, 'index.html'), 'w', encoding='utf8').write(f'''<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<script>{JS}</script>
<noscript><meta http-equiv="refresh" content="0;url={url}"></noscript>
<link rel="canonical" href="{url}">
{meta}
<style>body{{margin:0;min-height:100vh;display:grid;place-items:center;background:#F7EEDF;font:700 20px/1.8 Tajawal,sans-serif;text-align:center}}a{{color:#BC552E}}</style>
</head>
<body><p><a href="{url}">افتح موقع «أرِحنا بها»</a></p></body>
</html>
'''); n += 1
print('tahwil:', n)
