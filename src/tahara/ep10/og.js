// صورة المشاركة (1200×630) للحلقة ١٠ من «مفتاح الصلاة»، بتصميم صور الحلقات السابقة نفسه
// NODE_PATH=<@napi-rs/canvas> node src/tahara/ep10/og.js <مجلد الخطوط> <ملف الخرج>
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
  // كتلة النص كلها تنزل قليلًا لتتوسط ارتفاع الصورة مع إطار المقطع
  x.save(); x.translate(0, 14);
  const w = T('أرِحنا بها', R, 98, '60px Shiar', INK), br = 'مفتاح الصلاة · أحكام الطهارة', sw = W(br, '23px Taj9'), sr = R - w - 22;
  x.fillStyle = 'rgba(240,140,60,.28)'; x.fillRect(sr - sw - 5, 88, sw + 10, 17); T(br, sr, 98, '23px Taj9', '#7A5A44');
  const no = 'الحلقة العاشرة', nw = W(no, '26px Taj9'); x.fillStyle = A; rr(R - nw - 44, 128, nw + 44, 40, 20); x.fill(); T(no, R - 22, 157, '26px Taj9', '#fff');
  // العنوان والأسطر تبدأ وتنتهي عند الحدين نفسيهما، والأسطر بخط واحد وحجم واحد (طلبه حميد 27 ديسمبر 2026)
  const ti = 'أخطاء شائعة في الطهارة'; let fs1 = 78; while (W(ti, fs1 + 'px AmiriB') > 600) fs1--; T(ti, R, 262, fs1 + 'px AmiriB', A);
  const TW = W(ti, fs1 + 'px AmiriB'), r2 = R - 24, BW = TW - 24, L = ['وقد لا تكفيك ثلاث غسلات'], y0 = 372, lh = 66;
  let fs2 = 60; while (W(L[0], fs2 + 'px Taj7') > BW) fs2 -= .25;
  const FT = fs2 + 'px Taj7', K = n => 'ـ'.repeat(Math.max(0, n));
  // تطويل خفيف موزع حتى يساوي السطر الأول الثاني ثم تُسوّى البقية بالمسافات
  const mk = n => 'قد تكفي' + K(Math.ceil(n / 3)) + 'ك غس' + K(Math.floor(n / 3)) + 'لة واح' + K(n - Math.ceil(n / 3) - Math.floor(n / 3)) + 'دة'; let n = 0; while (W(mk(n + 1), FT) <= W(L[0], FT)) n++;
  const fit = (t, y, col) => { const ws = t.split(' '), tot = ws.reduce((s, k) => s + W(k, FT), 0), gap = (BW - tot) / (ws.length - 1); let r = r2; for (const k of ws) r -= T(k, r, y, FT, col) + gap; };
  fit(mk(n), y0, INK); fit(L[0], y0 + lh, INK); T('فما الفرق؟', r2, y0 + 2 * lh, FT, A);
  x.fillStyle = A; x.fillRect(R - 6, y0 - 40, 6, 2 * lh + 56); console.log('fs', fs1, fs2, 'n', n, 'W', TW);
  x.restore();
  const im = await loadImage(path.join(ROOT, 'tahara/ep10.jpg')); x.save(); x.translate(250, 315); x.rotate(-3 * Math.PI / 180); x.scale(1.09, 1.09);
  x.shadowColor = 'rgba(60,30,10,.28)'; x.shadowBlur = 40 * S; x.shadowOffsetY = 22 * S; x.fillStyle = A; rr(-150, -259, 300, 518, 26); x.fill(); x.shadowColor = 'transparent';
  x.save(); rr(-143, -252, 286, 504, 19); x.clip(); x.imageSmoothingQuality = 'high'; x.drawImage(im, -143, -252, 286, 286 * 960 / 540); x.restore();
  // زر التشغيل أسفل الإطار حتى لا يغطي اليد ولا السؤال
  x.shadowColor = 'rgba(0,0,0,.25)'; x.shadowBlur = 20 * S; x.shadowOffsetY = 8 * S; x.fillStyle = A; x.beginPath(); x.arc(-112, 221, 23, 0, 7); x.fill(); x.shadowColor = 'transparent';
  x.fillStyle = '#fff'; x.beginPath(); x.moveTo(-118, 211); x.lineTo(-118, 231); x.lineTo(-102, 221); x.closePath(); x.fill(); x.restore();
  const o = createCanvas(1200, 630), z = o.getContext('2d'); z.imageSmoothingQuality = 'high'; z.drawImage(c, 0, 0, 1200, 630); fs.writeFileSync(OUT, o.toBuffer('image/jpeg', 90)); console.log('og', OUT);
})();
