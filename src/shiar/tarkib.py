# يركّب خط شعار «أرِحنا بها» (الكسرة المرفوعة) في مصادر الموقع. مرة واحدة من جذر المستودع: python3 src/shiar/tarkib.py
# بعده: gen.js يأخذ الخط من الصفحة الأم، وورقة العمل وصورة المشاركة تقرآنه من src/shiar/
import base64, pathlib
B = base64.b64encode(pathlib.Path('src/shiar/shiar.woff2').read_bytes()).decode()
FACE = "/*shiar*/@font-face{font-family:Shiar;font-weight:700;src:url(data:font/woff2;base64,%s) format('woff2')}\n" % B
def sub(f, *pairs):
    p = pathlib.Path(f); t = p.read_text(encoding='utf-8')
    for a, b in pairs:
        assert t.count(a) == 1, (f, t.count(a), a); t = t.replace(a, b)
    p.write_text(t, encoding='utf-8')
H = 'h1{font:700 clamp(56px,12vw,112px)/1.3 Amiri,serif;margin:0 0 2px'
for f in ('index.html', 'tahara/index.html'): sub(f, ('\n' + H, '\n' + FACE + H.replace('Amiri', 'Shiar,Amiri')))
sub('src/safahat/gen.js', ('.pbrand b{font:700 30px/1.1 Amiri,serif', '.pbrand b{font:700 30px/1.1 Shiar,Amiri,serif'))
sub('src/ziyada/waraqa.js', ('.br b{display:block;font:700 25pt/1.1 Amiri,serif',
    "@font-face{font-family:Shiar;font-weight:700;src:url(data:font/woff2;base64,${require('fs').readFileSync(require('path').join(__dirname, '../shiar/shiar.woff2'), 'base64')}) format('woff2')}\n.br b{display:block;font:700 25pt/1.1 Shiar,Amiri,serif"))
sub('src/safahat/og.py', ('.ser{{font:700 60px/1.2 Amiri,serif', '@font-face{{font-family:Shiar;font-weight:700;src:url({(pathlib.Path(__file__).resolve().parents[1] / 'shiar/shiar.woff2').as_uri()})}}\n.ser{{font:700 60px/1.2 Shiar,Amiri,serif'))
