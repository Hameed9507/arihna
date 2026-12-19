// يضيف ميزة «أضف الموقع إلى جوالك» إلى صفحات أرحنا بها
// node src/tathbit/apply.js trial  ← في tajriba/ فقط (يُشغَّل من src/tathbit/trial.py بعد gen.js)
// node src/tathbit/apply.js live   ← في الموقع المنشور بعد «انشر» (بعد gen.js live)
const fs = require('fs'), path = require('path'), clean = require('./unapply.js');
const ROOT = path.resolve(__dirname, '../..');
const MODE = process.argv[2] === 'live' ? 'live' : 'trial';
const OUT = MODE === 'trial' ? path.join(ROOT, 'tajriba') : ROOT;
const BASE = MODE === 'trial' ? '/arihna/tajriba/' : '/arihna/';
const T = MODE === 'trial' ? '-t' : '';
const V = require('crypto').createHash('md5').update(fs.readFileSync(path.join(__dirname, 'client.js')) + fs.readFileSync(path.join(__dirname, 'style.css'))).digest('hex').slice(0, 8);

// ===== الملفات الثابتة: الأيقونات وملف التطبيق وعامل الخدمة =====
const TD = path.join(OUT, 'tathbit');
fs.mkdirSync(TD, { recursive: true });
for (const f of ['icon-192.png', 'icon-512.png', 'maskable-512.png', 'apple-touch-icon.png'])
  fs.copyFileSync(path.join(__dirname, 'icons', f), path.join(TD, f));
fs.writeFileSync(path.join(OUT, 'manifest.webmanifest'), JSON.stringify({
  id: BASE, name: 'أرحنا بها', short_name: 'أرحنا بها', description: 'سلسلة في أحكام الصلاة',
  lang: 'ar', dir: 'rtl', start_url: BASE, scope: BASE, display: 'standalone',
  background_color: '#F7EEDF', theme_color: '#F7EEDF',
  icons: [
    { src: 'tathbit/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
    { src: 'tathbit/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
    { src: 'tathbit/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
  ]
}, null, 1));
fs.writeFileSync(path.join(OUT, 'sw.js'), fs.readFileSync(path.join(__dirname, 'sw.js'), 'utf8'));

const MINI = '<path d="M151 60V43Q160 31 169 43V60Z" fill="#C9822B"/><rect x="158.4" y="45" width="3.2" height="4.4" rx=".8" fill="#FFE7A8"/>' +
  '<text x="160" y="77" font-size="10.5" font-weight="700" text-anchor="middle" fill="#3B2416">أرحنا بها</text>' +
  '<rect x="131" y="85" width="58" height="14" rx="7" fill="#BA5530"/>' +
  [0, 1, 2, 3].map(i => `<rect x="121" y="${109 + i * 18}" width="78" height="13" rx="4.5" fill="#FFFBF4" stroke="#E3D2B6" stroke-width=".8"/><circle cx="191" cy="${115.5 + i * 18}" r="3.2" fill="#E6CD9E"/>`).join('');
const CFG = {
  name: 'أرحنا بها', shortName: 'أرحنا بها', root: BASE, url: 'https://hameed9507.github.io' + BASE,
  icon: BASE + 'tathbit/icon-192.png', prefix: 'arihna' + T + ':', store: ['arihna' + T + ':', 'tahara' + T + ':'], tag: 'ARH1:',
  back: 'عُد إلى حلقاتك بلمسة', unit: 'الحلقات', gc: 'tathbit', howTitle: 'كيف تستفيد منها', video: '',
  how: [
    ['ابدأ بالأولى', 'كل حلقة تبني على التي قبلها فابدأ بالأولى.'],
    ['شاهد الحلقة', 'شاهد الحلقة وتابع النص أمامك.'],
    ['راجع الحلقة', 'راجع أهم ما في الحلقة قبل الاختبار.'],
    ['اختبر نفسك', 'بعد كل حلقة أسئلة تعرف بها ما حفظت وما يحتاج إلى مراجعة.'],
    ['للمعلّمين', 'اعرض الحلقة على طلابك ثم اطبع ورقة العمل واحتفظ بنموذج الإجابة للتصحيح.']
  ],
  art: { kind: 'door', door: '#C9822B', doorBg: '#F7EEDF', dot: '#C9822B', ring: '#C9822B', screen: '#F7EEDF',
    tiles: ['#D8DEE7', '#E3D9CC', '#D3DCE4', '#E2D8E3', '#D9E3D6', '#E7E0D2'], mini: MINI },
  homeAfter: '#prog', quizBox: '#qbody', skip: ['arihna' + T + ':tsec']
};
const CFGJS = 'window.TCFG=' + JSON.stringify(CFG) +
  ";TCFG.quizSpot=function(b){var r=b.querySelector('.qres');return r?[r,null]:null};\n";
fs.writeFileSync(path.join(TD, 'tathbit.js'), CFGJS + fs.readFileSync(path.join(__dirname, 'client.js'), 'utf8'));
fs.writeFileSync(path.join(TD, 'tathbit.css'),
  ':root{--tbi:var(--ink);--tbs:var(--soft);--tbc:var(--card);--tbl:var(--line);--tbb:var(--bg2);--tba:var(--btn,var(--accent,#BA5530));--tbh:var(--btn,var(--accent,#BA5530))}\n' +
  '.tb-card,.tb-sh,.tmenu,.tb-toast{font-family:Tajawal,system-ui,sans-serif}.tb-hd h3,.tmenu>h3{font-family:Amiri,serif}.tb-hd h3{font-size:24px}\n' +
  fs.readFileSync(path.join(__dirname, 'style.css'), 'utf8'));

// ===== فتح التطبيق المثبّت على آخر قسم زاره الشخص (الصلاة أو الطهارة) =====
// يعمل عند فتح التطبيق من أيقونته فقط: أول صفحة في الجلسة هي رئيسية الصلاة بلا # وآخر قسم مسجّل هو الطهارة
// الإضافتان الثانيتان (فتح آخر قسم وزر الإضافة في صفحات الحلقات) في التجربة فقط حتى يوجد الملف v2-live
const V2 = MODE === 'trial' || fs.existsSync(path.join(__dirname, 'v2-live'));
const LASTSEC = !V2 ? '' : `<script>(function(){try{var B='${BASE}',K='arihna${T}:tsec',S='arihna${T}:tlaunch',p=location.pathname,` +
  `sa=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true,sec=p.indexOf(B+'tahara/')===0?'tahara':'salah',` +
  `first=!sessionStorage.getItem(S);sessionStorage.setItem(S,'1');` +
  `if(sa&&first&&sec==='salah'&&(p===B||p===B+'index.html')&&!location.hash&&localStorage.getItem(K)==='"tahara"'){location.replace(B+'tahara/');return}` +
  `localStorage.setItem(K,JSON.stringify(sec))}catch(e){}})();</script>`;

// ===== القائمة الدائمة في موضع «كيف تستفيد منها» =====
const IPLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>';
const IADD = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M12 8.5v6M9 11.5h6"/></svg>';
const ICH = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const MENU = '<div class="tmenu"><h3>كيف تستفيد منها</h3><div class="tmlist">' +
  `<button class="tmi" type="button" data-tb="how"><span class="tmic">${IPLAY}</span><span class="tmt"><b>شاهد طريقة الاستفادة</b><small>شاهد الشرح أو اقرأ الخطوات</small></span><span class="tmch">${ICH}</span></button>` +
  `<button class="tmi" type="button" data-tb="add"><span class="tmic">${IADD}</span><span class="tmt"><b>أضف الموقع إلى جوالك</b><small>لتجده بين تطبيقاتك</small></span><span class="tb-new">جديد</span><span class="tmch">${ICH}</span></button>` +
  '</div></div>';

// ===== سطر المعلّمين بجوار ورقة العمل =====
const TEACH = '<p class="tteach"><b>للمعلّمين</b><span>اطبع ورقة العمل لطلابك</span><span>واحتفظ بنموذج الإجابة للتصحيح</span></p>';

let n = 0;
const walk = d => fs.readdirSync(d, { withFileTypes: true }).forEach(x => {
  const f = path.join(d, x.name);
  if (x.isDirectory()) { if (x.name === 'waraqa' || x.name === 'tathbit' || (MODE === 'live' && /^(tajriba|src|img|\.git)/.test(x.name))) return; return walk(f); }
  if (x.name !== 'index.html') return;
  const isMother = f === path.join(OUT, 'index.html') || f === path.join(OUT, 'tahara', 'index.html');
  let h = clean(fs.readFileSync(f, 'utf8'), isMother ? (f === path.join(OUT, 'index.html') ? 'salah' : 'tahara') : null);
  const rel = path.relative(path.dirname(f), OUT).split(path.sep).join('/');
  const r = rel ? rel + '/' : '';
  const head = `<!--tathbit--><link rel="manifest" href="${r}manifest.webmanifest"><link rel="icon" type="image/png" href="${r}tathbit/icon-192.png"><link rel="apple-touch-icon" href="${r}tathbit/apple-touch-icon.png"><meta name="apple-mobile-web-app-title" content="أرحنا بها"><meta name="theme-color" content="#F7EEDF" media="(prefers-color-scheme: light)"><meta name="theme-color" content="#1E1712" media="(prefers-color-scheme: dark)"><link rel="stylesheet" href="${r}tathbit/tathbit.css?v=${V}">${LASTSEC}<!--/tathbit-->\n`;
  if (h.split('</head>').length !== 2 || h.split('</body>').length !== 2) throw new Error('head/body: ' + f);
  h = h.replace('</head>', () => head + '</head>');
  h = h.replace('</body>', () => `<!--tathbit--><script src="${r}tathbit/tathbit.js?v=${V}" defer></script><!--/tathbit-->\n</body>`);
  // الصفحتان الأم: علامة الرئيسية والقائمة في موضع «كيف تستفيد منها»
  const howRe = /<details class="howto">[\s\S]*?<\/details>/;
  if (isMother) {
    if (!howRe.test(h)) throw new Error('howto: ' + f);
    h = h.replace(howRe, () => '<!--tathbit-->' + MENU + '<!--/tathbit-->');
    if (!h.includes('<html lang="ar" dir="rtl"')) throw new Error('html tag: ' + f);
    h = h.replace('<html lang="ar" dir="rtl"', '<html lang="ar" dir="rtl" data-tbhome');
  }
  // صفحات الحلقات: سطر المعلّمين بعد أزرار الحلقة
  const W = '<span>ورقة عمل للطباعة</span></a></div>';
  if (!isMother && h.includes(W)) h = h.replace(W, () => W + '<!--tathbit-->' + TEACH + '<!--/tathbit-->');
  // صفحات الحلقات: زر «أضف الموقع إلى جوالك» بجانب «شارك عبر واتساب»
  const SH = '<span>شارك الحلقة</span></button>';
  if (V2 && !isMother && h.includes(SH)) h = h.replace(SH, () => SH + '<!--tathbit--><button class="tbadd" type="button" data-tb="add">' + IADD + '<span>أضف الموقع إلى جوالك</span></button><!--/tathbit-->');
  fs.writeFileSync(f, h); n++;
});
walk(OUT);
console.log('tathbit:', n, 'pages,', MODE);
