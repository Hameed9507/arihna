// صورة المشاركة (1200×630) للحلقة ٩ من «مفتاح الصلاة»، بتصميم صور الحلقات السابقة نفسه
// NODE_PATH=<@napi-rs/canvas> node src/tahara/ep9/og.js <مجلد الخطوط> <ملف الخرج>
const { createCanvas, GlobalFonts, loadImage } = require('@napi-rs/canvas'), fs = require('fs'), path = require('path');
const F = process.argv[2], OUT = process.argv[3], ROOT = path.resolve(__dirname, '../../..');
GlobalFonts.registerFromPath(path.join(F, 'Amiri-Bold.ttf'), 'AmiriB');
GlobalFonts.registerFromPath(path.join(ROOT, 'src/shiar/shiar.ttf'), 'Shiar');
GlobalFonts.registerFromPath(path.join(F, 'tajawal-arabic-700-normal.woff2'), 'Taj7');
GlobalFonts.registerFromPath(path.join(F, 'tajawal-arabic-900-normal.woff2'), 'Taj9');
const A = '#0063E6', INK = '#3B2416', S = 2;
(async () => {
  const c = createCanvas(1200 * S, 630 * S), x = c.getContext('2d'); x.scale(S, S); x.direction = 'rtl'; x.textBaseline = 'alphabetic';
  x.save(); x.translate(840, 126); x.scale(1440, 567); const g = x.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, '#FBF4E8'); g.addColorStop(1, '#F1E2C9'); x.fillStyle = g; x.fillRect(-2, -2, 4, 4); x.restore();
  const R = 1130, W = (t, f) => { x.font = f; return x.measureText(t).width; }, T = (t, r, y, f, col) => { x.font = f; x.fillStyle = col; x.textAlign = 'right'; x.fillText(t, r, y); return x.measureText(t).width; };
  const rr = (X, Y, w, h, r) => { x.beginPath(); x.roundRect(X, Y, w, h, r); };
  const w = T('أرِحنا بها', R, 98, '60px Shiar', INK), br = 'مفتاح الصلاة · أحكام الطهارة', sw = W(br, '23px Taj9'), sr = R - w - 22;
  x.fillStyle = 'rgba(240,140,60,.35)'; x.fillRect(sr - sw - 4, 92, sw + 8, 11); T(br, sr, 98, '23px Taj9', '#7A5A44');
  const no = 'الحلقة التاسعة', nw = W(no, '26px Taj9'); x.fillStyle = A; rr(R - nw - 44, 130, nw + 44, 40, 20); x.fill(); T(no, R - 22, 159, '26px Taj9', '#fff');
  const ti = 'الاستنجاء وإزالة النجاسة'; let fs1 = 78; while (W(ti, fs1 + 'px AmiriB') > 640) fs1--; T(ti, R, 262, fs1 + 'px AmiriB', A);
  const L = ['بال طفلك على سجاد البيت', 'ولا تستطيع غسل السجاد كله'], q = 'فكيف تطهّره؟', y0 = 376, lh = 60, r2 = R - 24;
  x.fillStyle = A; x.fillRect(R - 6, y0 - 38, 6, 2 * lh + 98);
  L.forEach((t, i) => T(t, r2, y0 + i * lh, '44px Taj7', INK));
  const qw = W(q, '66px AmiriB'), qy = y0 + 2 * lh + 34; x.fillStyle = 'rgba(0,144,255,.24)'; rr(r2 - qw - 6, qy + 4, qw + 8, 12, 6); x.fill(); T(q, r2 - 2, qy, '66px AmiriB', A);
  const im = await loadImage(path.join(ROOT, 'tahara/ep9.jpg')); x.save(); x.translate(250, 315); x.rotate(-3 * Math.PI / 180); x.scale(1.09, 1.09);
  x.shadowColor = 'rgba(60,30,10,.28)'; x.shadowBlur = 40 * S; x.shadowOffsetY = 22 * S; x.fillStyle = A; rr(-150, -259, 300, 518, 26); x.fill(); x.shadowColor = 'transparent';
  x.save(); rr(-143, -252, 286, 504, 19); x.clip(); x.imageSmoothingQuality = 'high'; x.drawImage(im, -143, -252, 286, 286 * 960 / 540); x.restore();
  // زر التشغيل أسفل الإطار حتى لا يغطي الثوب ولا السؤال
  x.shadowColor = 'rgba(0,0,0,.25)'; x.shadowBlur = 20 * S; x.shadowOffsetY = 8 * S; x.fillStyle = A; x.beginPath(); x.arc(-112, 221, 23, 0, 7); x.fill(); x.shadowColor = 'transparent';
  x.fillStyle = '#fff'; x.beginPath(); x.moveTo(-118, 211); x.lineTo(-118, 231); x.lineTo(-102, 221); x.closePath(); x.fill(); x.restore();
  const o = createCanvas(1200, 630), z = o.getContext('2d'); z.imageSmoothingQuality = 'high'; z.drawImage(c, 0, 0, 1200, 630); fs.writeFileSync(OUT, o.toBuffer('image/jpeg', 90)); console.log('og', OUT);
})();
