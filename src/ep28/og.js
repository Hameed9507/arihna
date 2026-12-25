// يرسم صورة المشاركة (1200×630) للحلقة ٢٨ بتصميم src/safahat/og.py نفسه حيث لا يتوفر متصفح
// الاستعمال: NODE_PATH=<حزمة @napi-rs/canvas> node src/ep28/og.js <مجلد الخطوط> <ملف الخرج>
const { createCanvas, GlobalFonts, loadImage } = require('@napi-rs/canvas'), fs = require('fs'), path = require('path');
const F = process.argv[2], OUT = process.argv[3], ROOT = path.resolve(__dirname, '../..');
GlobalFonts.registerFromPath(path.join(F, 'Amiri-Bold.ttf'), 'AmiriB');
GlobalFonts.registerFromPath(path.join(ROOT, 'src/shiar/shiar.ttf'), 'Shiar');
GlobalFonts.registerFromPath(path.join(F, 'tajawal-arabic-700-normal.woff2'), 'Taj7');
GlobalFonts.registerFromPath(path.join(F, 'tajawal-arabic-900-normal.woff2'), 'Taj9');
const A = '#1B1BBB', INK = '#3B2416', S = 2;
(async () => {
  const c = createCanvas(1200 * S, 630 * S), x = c.getContext('2d'); x.scale(S, S); x.direction = 'rtl'; x.textBaseline = 'alphabetic';
  x.save(); x.translate(840, 126); x.scale(1440, 567); const g = x.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, '#FBF4E8'); g.addColorStop(1, '#F1E2C9'); x.fillStyle = g; x.fillRect(-2, -2, 4, 4); x.restore();
  const R = 1130, T = (t, r, y, font, col) => { x.font = font; x.fillStyle = col; x.textAlign = 'right'; x.fillText(t, r, y); return x.measureText(t).width; };
  const rr = (X, Y, W, H, r) => { x.beginPath(); x.roundRect(X, Y, W, H, r); };
  // اسم السلسلة
  const w = (x.font = '60px Shiar', x.measureText('أرِحنا بها').width);
  T('أرِحنا بها', R, 98, '60px Shiar', INK);
  x.font = '23px Taj9'; const sw = x.measureText('سلسلة في أحكام الصلاة').width, sr = R - w - 22;
  x.fillStyle = 'rgba(240,140,60,.35)'; x.fillRect(sr - sw - 4, 92, sw + 8, 11); T('سلسلة في أحكام الصلاة', sr, 98, '23px Taj9', '#7A5A44');
  // رقم الحلقة
  x.font = '26px Taj9'; const no = 'الحلقة الثامنة والعشرون', nw = x.measureText(no).width; x.fillStyle = A; rr(R - nw - 44, 130, nw + 44, 40, 20); x.fill(); T(no, R - 22, 159, '26px Taj9', '#fff');
  T('صلاة الجماعة', R, 266, '100px AmiriB', A);
  // سؤال المشاركة
  const L = ['استأذن رجل أعمى', 'النبي ﷺ أن يصلي', 'في بيته فأذن له', 'فلما انصرف دعاه', 'وسأله سؤالًا واحدًا'], q = 'فما هو هذا السؤال؟', y0 = 336, lh = 45, r2 = R - 22;
  x.fillStyle = A; x.fillRect(R - 6, y0 - 32, 6, 5 * lh + 60);
  L.forEach((t, i) => { const y = y0 + i * lh; if (t.includes(' ﷺ ')) { const [a, b] = t.split(' ﷺ '), aw = T(a, r2, y, '35px Taj7', INK), sx = r2 - aw - 9, sw = T('ﷺ', sx, y, '37px AmiriB', INK); T(b, sx - sw - 9, y, '35px Taj7', INK); } else T(t, r2, y, '35px Taj7', INK); });
  x.font = '57px AmiriB'; const qw = x.measureText(q).width, qy = y0 + 5 * lh + 17; x.fillStyle = 'rgba(224,169,59,.42)'; rr(r2 - qw - 6, qy + 3, qw + 8, 11, 5); x.fill(); T(q, r2 - 2, qy, '57px AmiriB', A);
  // إطار الغلاف
  const im = await loadImage(path.join(ROOT, 'ep28.jpg')); x.save(); x.translate(262, 315); x.rotate(-3 * Math.PI / 180); x.scale(1.07, 1.07);
  x.shadowColor = 'rgba(60,30,10,.28)'; x.shadowBlur = 40 * S; x.shadowOffsetY = 22 * S; x.fillStyle = A; rr(-150, -250, 300, 500, 26); x.fill(); x.shadowColor = 'transparent';
  x.save(); rr(-143, -243, 286, 486, 19); x.clip(); x.drawImage(im, -143, -243, 286, 286 * 960 / 540); x.restore();
  x.shadowColor = 'rgba(0,0,0,.25)'; x.shadowBlur = 20 * S; x.shadowOffsetY = 8 * S; x.fillStyle = A; x.globalAlpha = .95; x.beginPath(); x.arc(0, 205, 27, 0, 7); x.fill(); x.shadowColor = 'transparent'; x.globalAlpha = 1;
  x.fillStyle = '#fff'; x.beginPath(); x.moveTo(-6, 194); x.lineTo(-6, 216); x.lineTo(11, 205); x.closePath(); x.fill(); x.restore();
  const o = createCanvas(1200, 630), z = o.getContext('2d'); z.imageSmoothingQuality = 'high'; z.drawImage(c, 0, 0, 1200, 630); fs.writeFileSync(OUT, o.toBuffer('image/jpeg', 90)); console.log('og', OUT);
})();
