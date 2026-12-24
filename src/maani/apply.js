// يبني صفحة «معاني ما تقوله في صلاتك» وبطاقتها في الصفحة الرئيسية
// node src/maani/apply.js trial  ← في tajriba-jadid/ فقط (بعد src/tathbit/trial.py)
// node src/maani/apply.js live   ← في الموقع المنشور بعد «انشر»
// نصوص البطاقات المعتمدة في data.js، ورابط «صفة الصلاة» يضيفه src/safahat/gen.js إذا وُجدت maani/index.html
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '../..'), LIVE = process.argv[2] === 'live';
const OUT = LIVE ? ROOT : path.join(ROOT, 'tajriba-jadid'), D = path.join(OUT, 'maani');
const rd = f => fs.readFileSync(path.join(__dirname, f), 'utf8');
const BASE = 'https://hameed9507.github.io/arihna/' + (LIVE ? '' : 'tajriba-jadid/');
fs.mkdirSync(path.join(D, 'fonts'), { recursive: true });
for (const f of ['fonts/naskh-700.woff2', 'fonts/amiri-700.woff2', 'og.jpg', 'icon.svg']) fs.copyFileSync(path.join(__dirname, f), path.join(D, f));
const put = { ROBOTS: LIVE ? '' : '<meta name="robots" content="noindex">\n', OG: BASE + 'maani/og.jpg', CSS: rd('style.css'),
  JS: rd('fig.js') + rd('data.js') + rd('page.js'), GC: LIVE ? '<script data-goatcounter="https://hameed9507.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>\n' : '' };
fs.writeFileSync(path.join(D, 'index.html'), rd('page.html').replace(/__([A-Z]+)__/g, (m, k) => put[k]));
// بطاقة الدخول: ملف واحد يضيف نفسه بعد بطاقة الحلقة الجديدة
const FF = "@font-face{font-family:MNaskh;font-weight:700;font-display:swap;src:url(maani/fonts/naskh-700.woff2) format('woff2')}";
const css = FF + rd('entry.css').replace(/'Noto Naskh Arabic'/g, 'MNaskh').trim();
const js = `(function(){var a=document.querySelector('.newep')||document.querySelector('.start');if(!a||document.querySelector('.mn'))return;var s=document.createElement('style');s.textContent=${JSON.stringify(css)};document.head.appendChild(s);a.insertAdjacentHTML('afterend',${JSON.stringify(rd('entry.html').trim())})})();\n` + rd('fig.js') + rd('entry.src.js');
fs.writeFileSync(path.join(D, 'entry.js'), js);
const V = require('crypto').createHash('md5').update(js).digest('hex').slice(0, 8);
const f = path.join(OUT, 'index.html');
let h = fs.readFileSync(f, 'utf8').replace(/<!--raisiya--><script src="maani[\s\S]*?<!--\/raisiya-->\n?/g, '');
const A = '<!--tathbit--><script src="tathbit/tathbit.js';
if (h.split(A).length !== 2) throw new Error('anchor');
h = h.replace(A, () => `<!--raisiya--><script src="maani/entry.js?v=${V}"></script><!--/raisiya-->\n` + A);
// في التجربة: صورة الحلقة الجديدة من مكانها في الموقع المنشور
if (!LIVE) h = h.replace('<img src="${e.poster}"', '<img src="../${e.poster}"');
fs.writeFileSync(f, h);
console.log('maani:', LIVE ? 'live' : 'trial', fs.statSync(path.join(D, 'index.html')).size, 'bytes');
