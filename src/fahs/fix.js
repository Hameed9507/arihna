// إصلاحات فحص 26 ديسمبر 2026 وألوان الليل: كانت مكتوبة في الصفحات الناتجة وحدها، فكان gen.js يمحوها عند كل بناء.
// نصها كما نُشر في blocks.json، وهنا موضع كل واحد. يستعمله gen.js: strip قبل البناء ثم add بعد إضافة «أضف الموقع إلى جوالك».
// node src/fahs/fix.js live|trial  ← يعيد وضعها على الصفحات المبنية (تكراره لا يضيف شيئًا)
const fs = require('fs'), path = require('path');
const B = JSON.parse(fs.readFileSync(path.join(__dirname, 'blocks.json'), 'utf8'));
const ALLB = Object.values(B).sort((a, b) => b.length - a.length);
const strip = h => ALLB.reduce((x, b) => x.split(b + '\n').join('').split(b).join(''), h);
// حلقات اسمها الترتيبي أو وصفها طويل: النقطة قبل عدد الأحكام لا تبدأ سطرًا على الجوال الصغير
const NUQTA = { imam: 'nuqta', istikhara: 'nuqta', janaza: 'nuqta', tarawih: 'nuqta', tilawa: 'nuqta', sutra: 'nuqta', sunan: 'nuqta_sunan' };
function add(h, sub, id) { // id فارغ للصفحة الأم
  h = strip(h);
  let head, body = [];
  if (sub) { head = id ? ['adad', 'marc_tahara'] : ['abwab_tahara', 'adad', 'bidaya_tahara']; body = ['layl_tahara']; }
  else {
    head = id ? ['adad', NUQTA[id], id === 'janaza' ? 'usra_janaza' : id === 'sifa' ? null : 'usra'] : ['bidaya_salah'];
    body = id === 'sifa' ? ['usra_sifa', 'layl'] : ['layl'];
    if (id && NUQTA[id]) h = h.replace(/(<div class="epno"><span>[^<]*<\/span> <span>)· /, '$1<i class="nq">· </i>');
  }
  // نص «اسحب» يخص الصفحة الأم للطهارة وحدها
  if (sub && id) h = h.replace('<span id="swipe" hidden>اسحب لترى بقية الحلقات</span>', '<span id="swipe" hidden></span>');
  const put = L => L.filter(Boolean).map(k => { if (!B[k]) throw new Error('fahs: ' + k); return B[k] + '\n'; }).join('');
  if (h.split('</head>').length !== 2 || h.split('</body>').length !== 2) throw new Error('fahs head/body');
  return h.replace('</head>', () => put(head) + '</head>').replace('</body>', () => put(body) + '</body>');
}
module.exports = { strip, add };
if (require.main === module) {
  const root = path.join(__dirname, '../..', process.argv[2] === 'live' ? '' : 'tajriba-jadid'), man = path.join(__dirname, '../safahat');
  let n = 0;
  for (const [sub, m] of [['', 'salah'], ['tahara', 'tahara']])
    for (const id of ['', ...JSON.parse(fs.readFileSync(path.join(man, `manifest-${m}.json`), 'utf8')).map(x => x.id)]) {
      const f = path.join(root, sub, id, 'index.html'), t = fs.readFileSync(f, 'utf8'), u = add(t, sub, id);
      if (u !== t) fs.writeFileSync(f, u); n++;
    }
  console.log('fahs:', n, 'pages');
}
