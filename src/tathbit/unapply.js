// يزيل ما أضافته ميزة «أضف الموقع إلى جوالك» من صفحة ويعيد «كيف تستفيد منها» الأصلية
// يستعمله gen.js قبل بناء صفحات الحلقات من الصفحتين الأم، ويستعمله apply.js قبل إعادة الإضافة
const fs = require('fs'), path = require('path');
const HOWTO = { salah: 'howto-salah.html', tahara: 'howto-tahara.html' };
module.exports = function clean(html, which) {
  let h = html;
  if (which && h.includes('<!--tathbit--><div class="tmenu">')) {
    const orig = fs.readFileSync(path.join(__dirname, HOWTO[which]), 'utf8');
    h = h.replace(/<!--tathbit--><div class="tmenu">[\s\S]*?<!--\/tathbit-->/, () => orig);
  }
  return h.replace(/<!--tathbit-->[\s\S]*?<!--\/tathbit-->\n?/g, '').replace(' data-tbhome', '');
};
