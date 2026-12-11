// يولّد رمز QR لكل حلقة منشورة (رابطها الدائم) مرة واحدة، ويحفظه في src/ziyada/qr/<id>.svg
// الاستعمال: NODE_PATH=<مجلد فيه الحزمة qrcode> node src/ziyada/qr.js
const fs = require('fs'), path = require('path'), QR = require('qrcode');
const ROOT = path.resolve(__dirname, '../..');
const SITE = 'https://hameed9507.github.io/arihna/';
function grab(html, name) { const i = html.indexOf('const ' + name + '='); let j = i + name.length + 7, d = 0, q = null;
  for (let k = j; k < html.length; k++) { const c = html[k]; if (q) { if (c === '\\') { k++; continue; } if (c === q) q = null; continue; }
    if (c === "'" || c === '"' || c === '`') { q = c; continue; } if (c === '[' || c === '{') d++; else if (c === ']' || c === '}') { d--; if (!d) return Function('return ' + html.slice(j, k + 1))(); } } }
(async () => {
  for (const [src, sub] of [['index.html', ''], ['tahara/index.html', 'tahara/']]) {
    for (const e of grab(fs.readFileSync(path.join(ROOT, src), 'utf8'), 'EPS').filter(x => x.ready)) {
      const f = path.join(__dirname, 'qr', e.id + '.svg');
      if (fs.existsSync(f)) continue;
      fs.writeFileSync(f, await QR.toString(SITE + sub + e.id + '/', { type: 'svg', margin: 0, errorCorrectionLevel: 'M', color: { dark: '#000000', light: '#ffffff' } }));
      console.log('qr', e.id);
    }
  }
})();
