// يولّد صفحة مستقلة لكل حلقة جاهزة من الصفحة الأم نفسها (index.html أو tahara/index.html)
// الاستعمال: node src/safahat/gen.js trial   ← يبني في tajriba-jadid/
//            node src/safahat/gen.js live    ← يبني في جذر الموقع (بعد «انشر»)
// لا يغيّر الصفحتين الأم، ويأخذ البيانات (EPS وQUIZ) منهما فلا يتكرر نص معتمد في مكان آخر.
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '../..');
const MODE = process.argv[2] === 'live' ? 'live' : 'trial';
const SITE = 'https://hameed9507.github.io/arihna/';

const ORDW = ['الأولى','الثانية','الثالثة','الرابعة','الخامسة','السادسة','السابعة','الثامنة','التاسعة','العاشرة','الحادية عشرة','الثانية عشرة','الثالثة عشرة','الرابعة عشرة','الخامسة عشرة','السادسة عشرة','السابعة عشرة','الثامنة عشرة','التاسعة عشرة','العشرون','الحادية والعشرون','الثانية والعشرون','الثالثة والعشرون','الرابعة والعشرون','الخامسة والعشرون','السادسة والعشرون','السابعة والعشرون','الثامنة والعشرون','التاسعة والعشرون','الثلاثون','الحادية والثلاثون','الثانية والثلاثون','الثالثة والثلاثون'];
const AD = s => String(s).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const KEEP = ['رضي الله عنهما','رضي الله عنها','رضي الله عنه','رسول الله','الشيخ ابن باز','اللجنة الدائمة','ذي الحجة','صلاة الكسوف','صلاة العيد','صلاة الجمعة'];
const GLUE = /(?:(?<=[\s\u00A0])|^)(لا|في|إلى|على|عن|من|حتى|أن|أو|ثم|قبل|بعد|حين|عند|التي|الذين|ولا|ولو|وفي|وإلى|ومن|وعلى|وأن|وحتى|إن|وإن|فإن|إذا|وإذا|مع|أي|كما|أما|وأما|يوم|قال|غير|فما|فهل|فكم|فماذا|هل|ما|كم|أم|أنك|بأنه|مثل|صلاة|يبدو) /g;
const glue = t => KEEP.reduce((s, k) => s.split(k).join(k.replace(/ /g, '\u00A0')), t)
  .replace(/(\S+) (عشر|عشرة) (\S+)/g, '$1\u00A0$2\u00A0$3').replace(/\s+(ﷺ|بن)(?=[\s»،.:]|$)/g, '\u00A0$1').replace(GLUE, '$1\u00A0');
const saw = s => esc(glue(String(s))).replace(/ﷺ/g, '<span class="saw">ﷺ</span>');
// عنوان الحلقة: لا تبقى كلمة وحدها في سطر — حتى ثلاث كتل سطر واحد، وأكثر من ذلك تلتصق أول كتلتين وآخر كتلتين
const noLone = s => { const u = glue(String(s)).split(' '); if (u.length <= 3) return u.join('\u00A0'); const mid = u.slice(2, -2).join(' '); return u.slice(0, 2).join('\u00A0') + ' ' + (mid ? mid + ' ' : '') + u.slice(-2).join('\u00A0'); };

const SECTIONS = [
  { src: 'index.html', sub: '', brand: 'سلسلة في أحكام الصلاة', browse: 'تصفّح حلقات السلسلة كلها', siteLabel: 'أرِحنا بها' },
  { src: 'tahara/index.html', sub: 'tahara/', brand: 'مفتاح الصلاة · أحكام الطهارة', browse: 'تصفّح حلقات أحكام الطهارة كلها', siteLabel: 'مفتاح الصلاة | أرِحنا بها' },
];

function grab(html, name) {
  const i = html.indexOf('const ' + name + '=');
  if (i < 0) throw new Error('missing ' + name);
  let j = i + ('const ' + name + '=').length, depth = 0, q = null;
  for (let k = j; k < html.length; k++) {
    const c = html[k];
    if (q) { if (c === '\\') { k++; continue; } if (c === q) q = null; continue; }
    if (c === "'" || c === '"' || c === '`') { q = c; continue; }
    if (c === '[' || c === '{') depth++;
    else if (c === ']' || c === '}') { depth--; if (depth === 0) return Function('return ' + html.slice(j, k + 1))(); }
  }
  throw new Error('unterminated ' + name);
}

function must(html, a, b) {
  if (!html.includes(a)) throw new Error('anchor not found: ' + a.slice(0, 60));
  return html.replace(a, () => b);
}

const CHEV = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const GRID = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/></svg>';
// رقم الفتوى رابط كامل يفتحها في موقع الشيخ (links في EPS)، وبطاقة الدعاء (dua في EPS)
const fx = (h, e) => e.links ? h.replace(/[٠-٩]{4,5}/g, d => { const u = e.links[d.replace(/[٠-٩]/g, c => '٠١٢٣٤٥٦٧٨٩'.indexOf(c))]; return u ? `<a class="fx" href="${u}" target="_blank" rel="noopener">${d}</a>` : d; }) : h;
const COPY = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"><rect x="8" y="8" width="12" height="13" rx="2.5"/><path d="M16 8V5.5A2.5 2.5 0 0 0 13.5 3h-7A2.5 2.5 0 0 0 4 5.5v9A2.5 2.5 0 0 0 6.5 17H8"/></svg>';
const AR_R = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const AR_L = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';

const CSS = `
/* ===== الصفحة المستقلة للحلقة ===== */
header.band,#list,.howwrap,.info .titlerow{display:none!important}
.pbar{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px max(4vw,14px);border-bottom:1px solid var(--line);background:var(--bg)}
.pbrand{display:flex;align-items:baseline;gap:8px;color:var(--ink);text-decoration:none;min-width:0}
.pbrand b{font:700 30px/1.1 Shiar,Amiri,serif;flex:none}
.pbrand small{font:700 13px/1.3 Tajawal;color:var(--soft);white-space:nowrap}
.phead .epno span{white-space:nowrap}
@media(max-width:420px){.pbrand b{font-size:26px}.pbrand small{font-size:12px}.pall{font-size:13px;padding:6px 10px;gap:5px}.pbar{padding-inline:12px}}
@media(max-width:359px){.pbrand small{display:none}}
.pall{display:inline-flex;align-items:center;gap:6px;flex:none;font:700 14px Tajawal;color:var(--soft);text-decoration:none;border:1px solid var(--line);background:var(--card);border-radius:999px;padding:7px 12px;min-height:40px}
.pall svg{width:16px;height:16px}
.phead{text-align:center;padding-bottom:0!important}
.phead .titlerow{display:flex;align-items:center;gap:12px;max-width:720px;margin:0 auto}
.phead .tt{flex:1;min-width:0}
.phead a.arrow{text-decoration:none}
.phead .arrow.off{visibility:hidden}
.phead h1{font:700 clamp(38px,6vw,58px)/1.2 Amiri,serif;margin:0;text-wrap:balance}
.pask{margin:14px auto 0;max-width:460px;background:var(--card);border:1px solid var(--line);border-inline-start:5px solid var(--accent);border-radius:14px;padding:10px 16px;font:700 17px/1.65 Tajawal;text-wrap:balance}
.pask .kw{font:700 1.8em/1 Amiri,serif;color:#D9541A;background:linear-gradient(transparent 58%,rgba(240,140,60,.28) 58% 90%,transparent 90%);padding:0 5px;margin-inline-end:2px}
.pask .al{white-space:nowrap}
.pask .aw{color:var(--accent)}
button.pall{cursor:pointer}
.pall.on{background:var(--accent);color:#fff;border-color:var(--accent)}
.drw{position:fixed;inset:0;z-index:60;background:var(--bg);overflow:auto;overscroll-behavior:contain}
.drw[hidden]{display:none}
.drw .pbar{position:sticky;top:0;z-index:1}
.dwrap{max-width:900px;margin:0 auto;padding:14px 14px 34px}
.dwrap h2{font:700 28px/1.3 Amiri,serif;margin:4px 4px 0;color:var(--ink)}
.dsub{font:700 13.5px/1.6 Tajawal;color:var(--soft);margin:2px 4px 14px}
.dgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,180px),1fr));gap:10px}
.dec{display:flex;align-items:center;gap:10px;background:var(--card);border:1px solid var(--line);border-inline-start:5px solid var(--c);border-radius:14px;padding:8px 10px;min-height:58px;text-decoration:none;color:var(--ink);font:inherit;text-align:start;cursor:pointer;width:100%}
.dec b{width:30px;height:30px;flex:none;border-radius:50%;background:var(--c);color:#fff;display:grid;place-items:center;font:900 14px Tajawal}
.dec span{font:700 14.5px/1.4 Tajawal;text-wrap:balance}
.dec small{display:block;font:900 11.5px Tajawal;color:var(--c)}
.dec.cur{background:color-mix(in srgb,var(--c) 14%,var(--card));box-shadow:0 0 0 2px var(--c) inset}
.dec.wide{grid-column:1/-1}
.dsec{margin:18px 4px 8px;font:900 15px Tajawal;color:var(--soft)}
.dhome2{display:flex;align-items:center;justify-content:center;gap:10px;margin:2px 0 14px;min-height:52px;border-radius:14px;background:var(--card);border:1.5px solid var(--accent);color:var(--accent);font:900 16px Tajawal;text-decoration:none}
.dhome2 svg{width:22px;height:22px}
.dec{position:relative}
.dec.done::after{content:"";position:absolute;top:-7px;left:-6px;width:22px;height:22px;border-radius:50%;border:2px solid #fff;background:#2E9E5B url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M5 12.5l4.5 4.5L19 7.5' fill='none' stroke='%23fff' stroke-width='3.4' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/12px no-repeat}
.marc{margin:12px calc(-1 * max(4vw,14px)) 2px}
.marc .arcade{margin:0 auto;max-width:900px;padding:0 8px}
.marc .arc{width:92px;padding:8px 4px;gap:3px;border-inline-start-width:7px}
.marc .arc:last-child{border-inline-end-width:7px}
.marc .arow{border-top-width:9px;border-bottom-width:8px;background:linear-gradient(var(--stone) 0 8px,transparent 8px)}
.marc .arc svg{width:70%}
.marc .arc b{font-size:12.5px;min-height:2.6em;line-height:1.3}
.marc .arc:not([aria-current=true]){opacity:.62}
.marc .arc .new{display:none}
.phead .titlerow>a.arrow{position:relative;margin-bottom:16px}
.phead .titlerow>a.arrow::after{content:attr(data-l);position:absolute;top:100%;left:50%;transform:translateX(-50%);margin-top:3px;font:900 11.5px Tajawal;color:var(--accent);white-space:nowrap}
.phead .titlerow>.arrow.off{margin-bottom:16px}
.stepchip small{font:700 14px Tajawal;color:var(--soft);margin-inline-start:8px}
.drw [data-close]:focus:not(:focus-visible){outline:none}
.dhome{display:block;text-align:center;margin:20px 0 0;font:700 14.5px Tajawal;color:var(--soft);text-decoration:none}
@media(max-width:400px){.dgrid{grid-template-columns:1fr 1fr}}
#watch{padding-top:18px;padding-bottom:14px}
footer{padding-top:14px;padding-bottom:22px}
.credit{background:linear-gradient(90deg,light-dark(var(--btn),color-mix(in srgb,var(--accent) 65%,#fff)),light-dark(var(--accent),color-mix(in srgb,var(--accent) 40%,#fff)));-webkit-background-clip:text;background-clip:text;-webkit-text-stroke:.6px light-dark(color-mix(in srgb,var(--btn) 55%,transparent),color-mix(in srgb,var(--accent) 40%,transparent))}
.orn{display:block;width:min(78%,300px);height:auto;margin:6px auto 0}
@media(max-width:700px){
.phead .titlerow{display:grid;grid-template-columns:44px 1fr 44px;grid-template-areas:"pv no nx" "tt tt tt";align-items:center;gap:4px 8px}
.phead .tt{display:contents}
.phead .titlerow>.arrow:first-child{grid-area:pv}.phead .titlerow>.arrow:last-child{grid-area:nx}
.phead .arrow{width:42px;height:42px}
.phead .epno{grid-area:no}
.phead h1{grid-area:tt;white-space:nowrap;font-size:48px}
.phead .epno{font-size:14.5px}
}
@media(max-width:400px){.phead .titlerow{grid-template-columns:38px 1fr 38px;gap:4px 4px}.phead .arrow{width:38px;height:38px}.phead .epno{font-size:13.5px}
}
.longt .esteps .btn.rev{font-size:14.5px;padding-inline:10px;gap:8px}
/* عنوان طويل جدًا: لا يصل نص الزر إلى أيقونته */
.xlongt .esteps .btn.rev{padding-inline-end:46px;text-wrap:balance}
@media(min-width:601px){.mbr{display:none}}
.pfold{margin:22px 0 0;background:var(--card);border:1px solid var(--line);border-radius:18px;text-align:start}
.pfold summary{list-style:none;cursor:pointer;display:flex;align-items:center;gap:8px;white-space:nowrap;padding:12px 16px;min-height:52px;font:900 18px Tajawal}
.pfold summary::-webkit-details-marker{display:none}
.pfold summary i{width:7px;height:22px;border-radius:4px;background:var(--accent);flex:none}
.pfold summary small{font:700 15px Tajawal;color:var(--soft)}
@media(max-width:900px) and (min-width:700px){.pfold summary{font-size:17px;gap:6px;padding:12px 12px}.pfold summary small{font-size:13px}}
.pfold summary svg{width:20px;height:20px;margin-inline-start:auto;color:var(--accent);flex:none;transition:transform .25s}
.pfold[open] summary svg{transform:rotate(180deg)}
.pfold ol{list-style:none;margin:0;padding:0 16px 12px;counter-reset:p}
.pfold li{display:flex;gap:10px;align-items:flex-start;padding:8px 0;border-top:1px dashed var(--line);font:700 15.5px/1.6 Tajawal;text-wrap:pretty}
.pfold li b{color:var(--accent);font-weight:900;min-width:1.6em;flex:none}
.info .duac,.eshare+.duac{margin-top:22px}
.pfold:focus-within summary,.pfold summary:focus-visible{outline:none}
.ppre{margin:0 16px 8px;padding:10px 12px;border-radius:12px;background:color-mix(in srgb,var(--accent) 7%,var(--card));font:700 15px/1.7 Tajawal;text-wrap:pretty}
.pstrip .sgrid{display:grid;grid-template-columns:1fr 1fr;gap:10px;padding:2px 12px 14px}
.scard{margin:0;display:flex;flex-direction:column;background:var(--bg);border:1px solid var(--line);border-radius:14px;overflow:hidden}
.scard img{display:block;width:100%;height:auto;aspect-ratio:1;object-fit:cover;background:var(--bg2)}
.scard figcaption{padding:8px 10px 10px;text-align:start}
.scard b{display:flex;gap:6px;align-items:flex-start;font:900 15px/1.55 Tajawal;color:var(--btn,var(--accent))}
.scard b em{font-style:normal}
.scard b span{flex:none;width:22px;height:22px;margin-top:2px;border-radius:50%;background:var(--btn,var(--accent));color:#fff;display:grid;place-items:center;font:900 12px Tajawal}
.scard small{display:block;margin-top:3px;font:700 14px/1.6 Tajawal;color:var(--ink)}
@media(max-width:360px){.pstrip .sgrid{gap:8px;padding-inline:8px}.scard figcaption{padding:7px 8px 9px}.scard b{font-size:14px}.scard small{font-size:13px}}
.pfold summary:focus-visible{box-shadow:inset 0 0 0 3px var(--ink);border-radius:18px}
.pbrowse{display:flex;align-items:center;justify-content:center;gap:10px;width:min(100%,340px);margin:18px auto 0;min-height:50px;border-radius:14px;font:900 16px Tajawal;text-decoration:none;color:var(--ink);background:var(--bg2);border:1px solid var(--line)}
.pbrowse svg{width:22px;height:22px}
@media(min-width:701px){.pbrowse{margin-inline:0}.pfold{max-width:560px}}
`;

// سؤال الحلقة على الجوال: يُقسم عند الفاصلة الأقرب إلى الوسط، فلا تنقطع عبارة
// وفي «أحكام الطهارة» يُقسم عندها على اللابتوب أيضًا (اعتمده حميد 12 ديسمبر 2026)
// وإن لم تكن فيه فاصلة قُسم قبل «فهل» ونحوها، وبقيت الكلمة في أول السطر الثاني
// كلمة مقتبسة في أول السؤال مثل «دعهما» تبرز بلون وخط مختلفين كما في صورة المشاركة (طلبه حميد 14 ديسمبر 2026)
const askKw = h => h.replace(/^(«[^»]+»)\s*/, '<span class="kw">$1</span><br>');
// أسطر السؤال المحددة سلفًا (askLines) حتى لا ينكسر السطر وسط عبارة على أي شاشة (طلبه حميد 14 ديسمبر 2026)
// {{كلمة}} داخل سطر السؤال تبرز بلون الحلقة بالخط نفسه وحجمه (طلبه حميد 18 ديسمبر 2026، الحلقة السادسة من الطهارة)
const askMark = x => String(x).split(/(\{\{.+?\}\})/).map(p => p.startsWith('{{') ? `<span class="aw">${saw(p.slice(2, -2))}</span>` : saw(p)).join('');
// askQ: السطر الأخير (السؤال) بلون الحلقة وأكبر قليلًا (اعتمده حميد 25 ديسمبر 2026، الحلقة ٢٨)
const askLinesHtml = (L, q) => L.map((x, i) => `<span class="al"${q && i === L.length - 1 ? ' style="display:inline-block;margin-top:5px;font-weight:900;font-size:1.16em;color:var(--accent)"' : ''}>${i === 0 && /^«[^»]+»$/.test(x) ? `<span class="kw">${x}</span>` : askMark(x)}</span>`).join('<br>');
function askHtml(a, always) { return askKw(askHtml0(a, always)); }
function askHtml0(a, always) {
  const cs = [...a.matchAll(/، | (?=ف(?:هل|ما|ماذا|كيف|متى|كم) )/g)].map(m => [m.index, m[0].length]);
  if (!cs.length) return saw(a);
  const [c, n] = cs.reduce((b, x) => Math.abs(x[0] - a.length / 2) < Math.abs(b[0] - a.length / 2) ? x : b);
  return saw(a.slice(0, c + n - 1)) + (always ? '<br> ' : '<br class="mbr"> ') + saw(a.slice(c + n));
}

const COUNTS = SECTIONS.map(S => grab(fs.readFileSync(path.join(ROOT, S.src), 'utf8'), 'EPS').filter(e => e.ready).length);
const OTHER = [ // القسم الآخر في قائمة «كل الحلقات»: الرابط من مجلد الحلقة، والاسم، واللون
  { href: '../tahara/', name: 'مفتاح الصلاة: أحكام الطهارة', color: '#0063E6', idx: 1 },
  { href: '../../', name: 'أحكام الصلاة', color: '#E0663A', idx: 0 },
];
const fmtDur = t => { if (!t) return ''; t = Math.floor(t); const m = Math.floor(t / 60), x = t % 60;
  const S = x === 0 ? '' : x === 1 ? 'ثانية' : x === 2 ? 'ثانيتان' : x <= 10 ? AD(x) + ' ثوانٍ' : AD(x) + ' ثانية';
  if (!m) return S; const M = m === 1 ? 'دقيقة' : m === 2 ? 'دقيقتان' : m <= 10 ? AD(m) + ' دقائق' : AD(m) + ' دقيقة';
  return S ? M + ' و' + S : M; };
const AWORD = n => n === 1 ? 'حلقة واحدة' : n === 2 ? 'حلقتان' : n <= 10 ? AD(n) + ' حلقات' : AD(n) + ' حلقة';
const HOME = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"><path d="M3 11l9-7 9 7"/><path d="M5 10v10h5v-6h4v6h5V10"/></svg>';
const X = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';

// ===== البحث عن الأحكام (src/bahth) =====
// يُبنى ملف واحد bahth.js فيه نص المراجعة المعتمد للقسمين والعبارات الدارجة، ويُضاف إلى كل صفحة.
// ما يُضاف إلى الصفحتين الأم يكون بين <!--bahth--> و<!--/bahth-->، ويُحذف قبل توليد صفحات الحلقات.
const unT = require('../tathbit/unapply.js'); // ميزة «أضف الموقع إلى جوالك»: تُزال قبل البناء ثم يعيدها apply.js في آخر الملف
const FAHS = require('../fahs/fix.js'); // إصلاحات 26 ديسمبر وألوان الليل: تُزال قبل البناء ثم تعاد في آخر الملف
const unB = h => FAHS.strip(h).replace(/<!--(bahth|raisiya|ziyada)-->[\s\S]*?<!--\/\1-->\n?/g, '').replace(/\/\*z\*\/[\s\S]*?\/\*\/z\*\//g, '');
const ORN = '<svg class="orn" viewBox="0 0 320 40" aria-hidden="true"><defs><linearGradient id="orng" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="320" y2="0"><stop offset="0" style="stop-color:var(--accent);stop-opacity:0"/><stop offset=".5" style="stop-color:var(--accent);stop-opacity:.9"/><stop offset="1" style="stop-color:var(--accent);stop-opacity:0"/></linearGradient></defs><path d="M10 26H132M188 26H310" stroke="url(#orng)" stroke-width="2" stroke-linecap="round"/><path d="M142 32V20Q160 2 178 20V32" fill="none" stroke="var(--accent)" stroke-width="2.4" stroke-linejoin="round"/><rect x="155.5" y="18" width="9" height="11" rx="2.5" fill="#FFE7A8" stroke="var(--accent)" stroke-width="1.8"/><circle cx="136" cy="26" r="2.2" fill="var(--accent)"/><circle cx="184" cy="26" r="2.2" fill="var(--accent)"/></svg>';
const LENS = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg>';
const SXBTN = `<button class="sxo" type="button" data-sx aria-expanded="false" aria-controls="sx" aria-label="ابحث عن حكم"><i>${LENS}</i>ابحث</button>`;
const SXCSS = fs.readFileSync(path.join(ROOT, 'src/bahth/style.css'), 'utf8');
const OUTROOT = MODE === 'trial' ? path.join(ROOT, 'tajriba-jadid') : ROOT;
const SXV = (function buildSearch() {
  const E = [];
  SECTIONS.forEach((S, si) => {
    grab(unB(fs.readFileSync(path.join(ROOT, S.src), 'utf8')), 'EPS').filter(e => e.ready).forEach(e => E.push({
      id: e.id, n: e.n, t: e.title, c: e.count || '', a: e.accent, b: e.btn || e.accent, s: e.src ? AD(e.src) : '', u: S.sub + e.id + '/',
      l: (si ? 'مفتاح الصلاة' : 'أحكام الصلاة') + ' · الحلقة ' + ORDW[e.n - 1], I: e.items || [], N: (e.notes || []).map(t => t.replace(/\n+/g, ' · ')),
    }));
  });
  const ids = new Set(E.map(e => e.id));
  if (ids.size !== E.length) throw new Error('bahth: duplicate episode id');
  const P = require(path.join(ROOT, 'src/bahth/ibarat.js')).map(([phr, tgs]) => [phr, tgs.map(([id, snip]) => {
    const e = E.find(x => x.id === id); if (!e) throw new Error('bahth: no episode ' + id);
    if (snip === '*') return [id, '*'];
    const ex = snip[0] === '=', s = ex ? snip.slice(1) : snip, hits = [];
    e.I.forEach((t, k) => { if (ex ? t === s : t.includes(s)) hits.push('i' + k); });
    e.N.forEach((t, k) => { if (ex ? t === s : t.includes(s)) hits.push('n' + k); });
    const txt = k => (k[0] === 'i' ? e.I : e.N)[+k.slice(1)];
    if (hits.length > 1 && hits.every(k => txt(k) === txt(hits[0]))) hits.length = 1; // بند و«تذكّر» بنص واحد
    if (hits.length !== 1) throw new Error(`bahth: «${phr[0]}» → ${id} «${snip}» matched ${hits.length}`);
    return [id, hits[0]];
  })]);
  const js = fs.readFileSync(path.join(ROOT, 'src/bahth/client.js'), 'utf8').replace('__DATA__', () => JSON.stringify({ e: E, p: P }));
  fs.mkdirSync(OUTROOT, { recursive: true });
  fs.writeFileSync(path.join(OUTROOT, 'bahth.js'), js);
  console.log('bahth.js:', E.length, 'episodes,', P.reduce((a, p) => a + p[0].length, 0), 'phrases');
  return require('crypto').createHash('md5').update(js + SXCSS).digest('hex').slice(0, 8);
})();
// ===== إضافات النقاط ٤ و٥ و٦ و١٣ (src/ziyada) =====
// تُدرج في الصفحتين الأم وصفحات الحلقات إدراجًا فقط: الكود بين /*z*/ و/*/z*/ والشكل بين <!--ziyada--> و<!--/ziyada-->
const ZJS = fs.readFileSync(path.join(ROOT, 'src/ziyada/client.js'), 'utf8');
const ZCSS = fs.readFileSync(path.join(ROOT, 'src/ziyada/style.css'), 'utf8');
if (/\/\*\/z\*\/|<\/script|<!--/.test(ZJS)) throw new Error('ziyada: forbidden sequence in client.js');
function ziyada(h) {
  const after = (a, add) => { if (h.split(a).length !== 2) throw new Error('ziyada anchor: ' + a.slice(0, 60)); h = h.replace(a, () => a + '/*z*/' + add + '/*/z*/'); };
  const before = (a, add) => { if (h.split(a).length !== 2) throw new Error('ziyada anchor: ' + a.slice(0, 60)); h = h.replace(a, () => '/*z*/' + add + '/*/z*/' + a); };
  before("ovEnter(e.id+'-review');", 'zRev(e);');
  after("$('qagain2').addEventListener('click',()=>openQuiz(QS.e.id));", 'zMiss();');
  after('function result(){', 'if(QS.sub){zSubRes();return;}');
  before("requestAnimationFrame(()=>requestAnimationFrame(()=>{$('qring')", 'zSoon(nx);');
  after("if(H0.endsWith('-review'))openReview(H0.slice(0,-7));", '\n' + ZJS);
  if (h.includes('function nSec(')) { h = must(h, " const nx=ready[ready.indexOf(QS.e)+1];\n const msg=", " const nx=ready[ready.indexOf(QS.e)+1]||nSec(QS.e);\n const msg="); h = h.split('id="qgo">شاهد الحلقة التالية · ').join('id="qgo">${nx.href?\'ابدأ أحكام الصلاة\':\'شاهد الحلقة التالية\'} · '); }
  h = must(h, '</head>', `<!--ziyada--><style>\n${ZCSS}</style><!--/ziyada-->\n</head>`);
  return h;
}
// عدد الحلقات في بطاقة «أقسام السلسلة» يُحسب من الحلقات الجاهزة عند كل توليد حتى لا يبقى عدد قديم
const TWN = {3:'ثلاث',4:'أربع',5:'خمس',6:'ست',7:'سبع',8:'ثماني',9:'تسع',10:'عشر'};
const tahLine = n => n === 10 ? 'عشر حلقات كاملة' : n === 1 ? 'حلقة واحدة من عشر' : n === 2 ? 'حلقتان من عشر' : (TWN[n] || AD(n)) + ' حلقات من عشر';
const secsFix = h => h.replace(/(<b>أحكام الصلاة<\/b><small>)[^<]*(<\/small>)/g, (m, a, b) => a + AWORD(COUNTS[0]) + b)
  .replace(/(<b>أحكام الطهارة<\/b><small>)[^<]*(<\/small>)/g, (m, a, b) => a + tahLine(COUNTS[1]) + b);
// ===== موقع «معاني ما تقوله في صلاتك» المستقل (مصدره في مستودع hameed9507.github.io/src/maani) =====
// أيقونة صغيرة مقابل «ابحث» في الرئيسية، ورابط صغير في صفحة صفة الصلاة. MAANI_LIVE تصير true بعد «انشر»
const MAANI_LIVE = true, MAANI = MODE === 'trial' || MAANI_LIVE, MAANI_URL = MODE === 'trial' ? '/tajriba-jadid/maani/' : '/maani/';
const MAANIICO = `<!--raisiya--><a class="sxo mni" href="${MAANI_URL}" aria-label="معاني ما تقوله في صلاتك"><i><img src="${MAANI_URL}icon.svg" alt="" width="38" height="38"></i><span>معاني<br>الصلاة</span><svg class="mna" viewBox="0 0 36 66" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path class="l" pathLength="1" d="M29 62C13 53 18 31 18 8"/><path class="h" d="M8.500 17.500 18 7l9.500 10.500"/></svg></a><script>(function(){var a=document.querySelector('.mni'),k='arihna:maani',t=location.pathname.indexOf('tajriba')>0;try{if(!t&&localStorage.getItem(k))return}catch(e){}a.classList.add('mnp');if(!t)a.addEventListener('click',function(){a.classList.remove('mnp');try{localStorage.setItem(k,'1')}catch(e){}})})()</script><style>.sxo.mni{inset-inline:max(3vw,12px) auto!important;width:max-content;justify-content:flex-start;text-align:center;text-decoration:none;color:light-dark(#0C5C66,#7FC9D2);transition:transform .15s}.mni i{overflow:hidden;border:0;border-radius:12px;background:#053F4B;box-shadow:inset 0 0 0 2px #E2AE45;position:relative}.mni i::after{content:'';position:absolute;inset:0;border:2px solid #E2AE45;border-radius:12px}.mni img{display:block}.mni span{line-height:1.2}.mni:active{transform:scale(.93)}.sxo svg.mna{display:none;position:absolute;top:100%;left:50%;width:28px!important;height:50px!important;margin:5px 0 0 -14px;color:#C47A0A;pointer-events:none}@media(max-width:350px){.sxo svg.mna{width:20px!important;height:36px!important;margin-left:0}}.sxo.mnp svg.mna{display:block}@keyframes mnl{0%{stroke-dashoffset:0;opacity:1}9%{stroke-dashoffset:0;opacity:0}10%{stroke-dashoffset:1;opacity:0}13%{opacity:1}45%,100%{stroke-dashoffset:0;opacity:1}}@keyframes mnh{0%{opacity:1}9%,36%{opacity:0}46%,100%{opacity:1}}@keyframes mnu{0%,48%,64%,80%,100%{transform:none}56%,72%{transform:translateY(-5px)}}@media(prefers-reduced-motion:no-preference){.mnp .mna{animation:mnu 2.8s 1s ease-in-out 3}.mnp .l{stroke-dasharray:1 1;animation:mnl 2.8s 1s ease-out 3}.mnp .h{animation:mnh 2.8s 1s ease-out 3}}</style><!--/raisiya-->\n`;
const MAANILINK = `   <a class="mnl" href="${MAANI_URL}"><img src="${MAANI_URL}icon.svg" alt="" width="46" height="46"><span><b>معاني ما تقوله في صلاتك</b><small>كلمات تقولها كل يوم فهل تعرف معناها؟</small></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></a><style>.mnl{display:flex;align-items:center;gap:12px;width:min(100%,460px);box-sizing:border-box;margin:16px auto 0;padding:9px 12px;border-radius:18px;background:#FFFDF6;box-shadow:0 0 0 1.5px #E2AE45;color:#053F4B;text-decoration:none;text-align:right}.mnl img{flex:none;border-radius:11px}.mnl span{flex:1;min-width:0}.mnl b{display:block;font:700 22px/1.5 Amiri,serif;white-space:nowrap}.mnl small{display:block;font:700 14.5px/1.5 Tajawal;color:#476063;white-space:nowrap}.mnl>svg{flex:none;width:20px;height:20px}.mnl:focus-visible{outline:3px solid #B9741A;outline-offset:3px}@media(max-width:350px){.mnl b{font-size:19px}.mnl small{font-size:13px}.mnl{gap:9px;padding:8px 10px}}</style>
`;
const SILA = require(path.join(ROOT, 'src/ziyada/sila.js'));
const ALL = {};
SECTIONS.forEach((S, si) => grab(unB(fs.readFileSync(path.join(ROOT, S.src), 'utf8')), 'EPS').forEach(e => { ALL[e.id] = { e, si }; }));
for (const [k, v] of Object.entries(SILA)) { if (!ALL[k]) throw new Error('sila: no episode ' + k); v.forEach(x => { if (!ALL[x]) throw new Error('sila: no episode ' + x); if (x === k) throw new Error('sila: self ' + k); }); }
const relHtml = (id, si) => {
  const L = (SILA[id] || []).map(x => ALL[x]).filter(x => x && x.e.ready).slice(0, 2);
  if (!L.length) return '';
  const href = x => x.si === si ? `../${x.e.id}/` : (si ? `../../${x.e.id}/` : `../tahara/${x.e.id}/`);
  return `   <section class="zrel" aria-label="حلقات ذات صلة"><h3 class="zrelh"><i></i>حلقات ذات صلة</h3><div class="zrelg">${L.map((x, k) => `<a class="zrc" href="${href(x)}" style="--c:${x.e.accent};--i:${k}"><b>${AD(x.e.n)}</b><span><strong>${saw(x.e.title)}</strong>${x.si !== si ? `<small>${x.si ? 'أحكام الطهارة' : 'أحكام الصلاة'}</small>` : ''}${x.e.ask ? `<em class="zask">${saw(x.e.ask)}</em>` : ''}</span><span class="zgo">شاهد${AR_L}</span></a>`).join('')}</div>
<script>(function(){var s=document.currentScript.parentNode;try{if(matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window))return}catch(e){return}s.classList.add('zw');new IntersectionObserver(function(es,o){es.forEach(function(e){if(e.isIntersecting){s.classList.add('in');o.disconnect()}})},{threshold:.4}).observe(s)})();</script></section>\n`;
};

// ===== النقطة ١١: بطاقة الفرق بين الركن والواجب والسنة =====
const FARQ = require(path.join(ROOT, 'src/ziyada/farq.js'));
FARQ.on.concat(FARQ.cols.map(c => c.ep)).forEach(x => { if (!ALL[x]) throw new Error('farq: no episode ' + x); });
// عبارات لا تنقسم على سطرين في الإضافات الجديدة
const NBP = ['تكبيرة الإحرام','تكبيرات الانتقال','سجود السهو','للسهو','التشهد الأول','التشهد الأخير','دعاء الاستفتاح','رفع اليدين','ابن عثيمين','ابن باز','البخاري ومسلم','الموسوعة الفقهية','نور على الدرب','الدروس المهمة','عند النسيان','عند التعمد'];
const nbp = t => NBP.reduce((x, k) => x.split(k).join(k.replace(/ /g, '\u00A0')), String(t));
const sawn = t => saw(nbp(t));
// لون داكن مقروء من لون الحلقة (تباين ٤٫٦ على الأقل مع الأبيض)، للنص الملون وللطباعة
const HEX = c => (String(c).match(/#[0-9a-fA-F]{6}/) || [c])[0]; // لون النهار من light-dark(نهار،ليل)
const DARK = (hex, T = 4.6) => {
  hex = HEX(hex);
  const c = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
  const L = a => { const l = a.map(v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }); return .2126 * l[0] + .7152 * l[1] + .0722 * l[2]; };
  let k = 1, d = c;
  while ((1.05) / (L(d) + .05) < T && k > .2) { k -= .02; d = c.map(v => Math.round(v * k)); }
  return '#' + d.map(v => v.toString(16).padStart(2, '0')).join('');
};
const ZCH = '<svg class="zc1" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg><svg class="zc2" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>';
const zHead = name => `<button class="zfh" type="button" aria-expanded="false"><span class="zfn0">${name}</span><span class="zfa" aria-hidden="true"><em>اقرأ</em>${ZCH}</span></button>`;
const farqHtml = (id, si) => {
  if (FARQ.on.indexOf(id) < 0) return '';
  const col = (c, k) => { const x = ALL[c.ep].e;
    return `<div class="zfc" style="--c:${x.accent};--cd:${DARK(x.accent)}">${zHead(c.name)}<div class="zfp"><div>${FARQ.rows.map((r, j) => `<div class="zr" style="--i:${j}"><b>${r}</b><span>${sawn(c.cells[j])}</span></div>`).join('')}<div class="zr zfl" style="--i:3">${c.ep === id ? '<span class="zhere">أنت في هذه الحلقة</span>' : `<a href="../${c.ep}/">شاهد حلقة ${saw(x.title)} ${AR_L}</a>`}</div></div></div></div>`; };
  return `   <section class="zfarq" aria-label="${FARQ.title}"><h3 class="zrelh"><i></i>${FARQ.title}</h3><p class="zfsub">${saw(FARQ.sub).replace(/«[^»]+»/, m => `<span class="nw">${m}</span>`)}</p><div class="zfg">${FARQ.cols.map(col).join('')}<div class="zfc zrule">${zHead(FARQ.ruleTitle)}<div class="zfp"><div><div class="zr" style="--i:0"><p>${sawn(FARQ.ruleIntro)}</p><p class="zq">«${sawn(FARQ.rule)}»</p><small>${nbp(FARQ.ruleBy)}</small></div><div class="zr zfn" style="--i:1"><b>تنبيه للمأموم</b>${sawn(FARQ.note)}</div></div></div></div></div>
<script>(function(){var s=document.currentScript.parentNode,all=[].slice.call(s.querySelectorAll('.zfc'));function wide(){return s.querySelector('.zfg').clientWidth>=600}all.forEach(function(c,k){var h=c.querySelector('.zfh'),p=c.querySelector('.zfp');p.id='zfp'+k;h.setAttribute('aria-controls',p.id)});function lab(c){var o=c.classList.contains('open');c.querySelector('.zfh em').textContent=o?'إغلاق':(wide()&&!c.classList.contains('zrule')?'قارن':'اقرأ')}function set(c,o){c.classList.toggle('open',o);c.querySelector('.zfh').setAttribute('aria-expanded',o);lab(c)}all.forEach(function(c){c.querySelector('.zfh').addEventListener('click',function(){var o=!c.classList.contains('open'),rule=c.classList.contains('zrule');if(wide()){if(rule)set(c,o);else all.forEach(function(x){if(!x.classList.contains('zrule'))set(x,o)})}else all.forEach(function(x){set(x,x===c?o:false)})})});function relab(){all.forEach(lab)}relab();addEventListener('resize',relab)})();</script></section>\n`;
};
// ===== النقطة ١٢: ورقة العمل =====
const WARAQA = require(path.join(ROOT, 'src/ziyada/waraqa.js'));
const PRN = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M6 9V3h12v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M6 14h12v7H6z"/></svg>';

const sxHead = `<!--bahth--><style>\n${SXCSS}</style><!--/bahth-->\n`;
const sxTail = rel => `<!--bahth--><script src="${rel}bahth.js?v=${SXV}"></script><!--/bahth-->\n`;

let built = 0;
for (const [si, S] of SECTIONS.entries()) {
  const html = unB(unT(fs.readFileSync(path.join(ROOT, S.src), 'utf8'), S.sub ? 'tahara' : 'salah'));
  const EPS = grab(html, 'EPS'), QZ = grab(html, 'QUIZ');
  const ready = EPS.filter(e => e.ready);
  const outBase = MODE === 'trial' ? path.join(ROOT, 'tajriba-jadid', S.sub) : path.join(ROOT, S.sub);
  const pageUrlBase = (MODE === 'trial' ? SITE + 'tajriba-jadid/' : SITE) + S.sub;
  const liveUrlBase = SITE + S.sub;
  // مسار الملفات من مجلد الحلقة إلى مجلد المقاطع الأصلي
  const assetPrefix = MODE === 'trial' ? (S.sub ? '../../../tahara/' : '../../') : '../';
  const manifest = [];

  ready.forEach((e, i) => {
    const prev = ready[i - 1], next = ready[i + 1];
    const t = e.title, url = pageUrlBase + e.id + '/';
    const desc = (e.ask ? e.ask + ' ' : '') + 'شاهد حلقة «' + t + '» وراجعها واختبر نفسك.';
    let h = html;

    // ===== الرأس: عنوان الحلقة ووصفها وصورتها =====
    h = h.replace(/<title>[^<]*<\/title>/, `<title>${esc(t)} | ${esc(S.siteLabel)}</title>`);
    h = h.replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(desc)}">`);
    h = h.replace(/<meta property="og:type" content="[^"]*">/, '<meta property="og:type" content="video.other">');
    h = h.replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${esc(t)} | ${esc(S.siteLabel)}">`);
    h = h.replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${esc(e.ask || desc)}">`);
    h = h.replace(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${url}">`);
    h = h.replace(/<meta property="og:image" content="[^"]*">/, `<meta property="og:image" content="${url}og.jpg${e.ogv ? "?v=" + e.ogv : ""}">`);
    h = h.replace(/<meta name="twitter:image" content="[^"]*">/, `<meta name="twitter:image" content="${url}og.jpg${e.ogv ? "?v=" + e.ogv : ""}">`);
    h = h.replace('<html lang="ar" dir="rtl">', `<html lang="ar" dir="rtl"${t.length >= 16 ? ` class="longt${t.length >= 22 ? ' xlongt' : ''}"` : ''} style="--accent:${e.accent};--btn:${e.btn || e.accent}">`);
    if (MODE === 'trial') { if (!h.includes('name="robots"')) h = h.replace('<meta charset="utf-8">', '<meta charset="utf-8">\n<meta name="robots" content="noindex">'); }
    else h = h.replace('</title>', `</title>\n<link rel="canonical" href="${liveUrlBase + e.id}/">`);
    h = must(h, '</style>', CSS + '</style>');
    h = must(h, '</head>', sxHead + '</head>');
    h = must(h, '</body>', sxTail(S.sub ? '../../' : '../') + '</body>');

    // ===== الجسم: شريط علوي ورأس الحلقة قبل المشغّل =====
    const arrow = (x, cls, label, svg) => x
      ? `<a class="arrow" href="../${x.id}/" data-l="${label.replace('الحلقة ', '')}" aria-label="${label}: ${esc(x.title)}">${svg}</a>`
      : `<span class="arrow off" aria-hidden="true">${svg}</span>`;
    const top = `<nav class="pbar" aria-label="السلسلة"><a class="pbrand" href="../"><b>أرِحنا بها</b><small>${S.brand}</small></a><span class="pacts">${SXBTN}<button class="pall" type="button" data-drw aria-expanded="false" aria-controls="drw">${GRID}كل الحلقات</button></span></nav>
<div class="band phead"><div class="wrap"><div class="titlerow">${arrow(prev, '', 'الحلقة السابقة', AR_R)}<div class="tt"><div class="epno"><span>الحلقة ${ORDW[e.n - 1].replace(/ /g, '\u00A0')}</span>${e.count ? ` <span>· ${esc(e.count)}</span>` : ''}</div><h1${e.n>30&&/ي$/.test(t)?' style="padding-bottom:.2em"':e.n>31&&/^(ال)?[أآ]/.test(t)?' style="padding-top:.16em"':''}>${saw(noLone(t))}</h1></div>${si && !next && e === EPS[EPS.length - 1] ? `<a class="arrow" href="../../shurut/" data-l="التالية" aria-label="الحلقة التالية: شروط الصلاة">${AR_L}</a>` : arrow(next, '', 'الحلقة التالية', AR_L)}</div><div class="marc"><div class="arcade" id="arcade" aria-label="حلقات السلسلة"></div></div>${e.ask ? `<p class="pask">${e.askLines ? askLinesHtml(e.askLines, e.askQ) : askHtml(e.ask, S.sub === 'tahara/')}</p>` : ''}</div></div>
<script>(function(){var h=document.querySelector('.phead h1');if(!h)return;function fit(){h.style.fontSize='';var s=parseFloat(getComputedStyle(h).fontSize);while(h.scrollWidth>h.clientWidth+1&&s>26){s-=1;h.style.setProperty('font-size',s+'px','important');}}fit();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);addEventListener('resize',fit);})();</script>
`;
    const O = OTHER[si];
    const cards = ready.map(x => x.id === e.id
      ? `<button type="button" class="dec cur" data-id="${x.id}" data-close style="--c:${x.accent}"><b>${AD(x.n)}</b><span>${saw(x.title)}<small>أنت هنا</small></span></button>`
      : `<a class="dec" data-id="${x.id}" href="../${x.id}/" style="--c:${x.accent}"><b>${AD(x.n)}</b><span>${saw(x.title)}</span></a>`).join('');
    const drw = `<div class="drw" id="drw" hidden role="dialog" aria-modal="true" aria-label="حلقات السلسلة"><div class="pbar"><span class="pbrand"><b>أرِحنا بها</b><small>${S.brand}</small></span><button class="pall on" type="button" data-close>${X}عودة للحلقة</button></div>
<div class="dwrap"><h2>${si ? 'حلقات أحكام الطهارة' : 'حلقات السلسلة'}</h2><p class="dsub">اختر حلقة أو اضغط «عودة للحلقة» لترجع حيث كنت</p><a class="dhome2" href="../">${HOME}${si ? 'الصفحة الرئيسية لأحكام الطهارة' : 'الصفحة الرئيسية للسلسلة'}</a><div class="dgrid">${cards}</div>
<p class="dsec">أقسام السلسلة</p><div class="dgrid"><a class="dec wide" href="${O.href}" style="--c:${O.color}"><b>${AD(COUNTS[O.idx])}</b><span>${O.name}<small>${AWORD(COUNTS[O.idx])}</small></span></a></div>
</div></div>
<script>(function(){var d=document.getElementById('drw'),sy=0;function op(ev){sy=scrollY;var dn=[];try{dn=JSON.parse(localStorage.getItem('${si ? 'tahara' : 'arihna'}:done')||'[]')}catch(_){}d.querySelectorAll('.dec[data-id]').forEach(function(x){x.classList.toggle('done',dn.indexOf(x.dataset.id)>-1)});d.hidden=false;document.body.style.overflow='hidden';document.querySelectorAll('[data-drw]').forEach(function(b){b.setAttribute('aria-expanded','true')});var cu=d.querySelector('.dec.cur');if(cu){var r=cu.getBoundingClientRect();d.scrollTop=Math.max(0,r.top-d.clientHeight/2+r.height/2);}if(ev&&ev.detail===0){var c=d.querySelector('[data-close]');if(c)c.focus({preventScroll:true});}}
function cl(){d.hidden=true;document.body.style.overflow='';scrollTo(0,sy);document.querySelectorAll('[data-drw]').forEach(function(b){b.setAttribute('aria-expanded','false')});}
document.querySelectorAll('[data-drw]').forEach(function(b){b.addEventListener('click',op)});function ctr(){var a=document.getElementById('arcade'),c=a&&a.querySelector('.arc[aria-current=true]');if(c)${(si?e.n>8:e.n>30)?'{var x=a.getBoundingClientRect(),y=c.getBoundingClientRect();a.scrollLeft+=y.left+y.width/2-x.left-x.width/2}':'a.scrollLeft=c.offsetLeft-a.clientWidth/2+c.clientWidth/2;'}}addEventListener('load',ctr);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(ctr);d.querySelectorAll('[data-close]').forEach(function(b){b.addEventListener('click',cl)});addEventListener('keydown',function(ev){if(ev.key==='Escape'&&!d.hidden)cl();});})();</script>
`;
    h = must(h, '<main>', top + '<main>');
    h = must(h, '<footer>', drw + '<footer>');
    h = h.replace('<h1>أرِحنا بها</h1>', '<p class="h1">أرِحنا بها</p>');
    h = must(h, '<div class="arcade" id="arcade" aria-label="حلقات السلسلة"></div>', '');
    h = must(h, '<div class="stepchip"><span>١</span>شاهد الحلقة</div>', `<div class="stepchip"><span>١</span>شاهد الحلقة${e.sec ? `<small>${fmtDur(e.sec)}</small>` : ''}</div>`);
    h = must(h, '<section class="band" id="list"', '<section class="band" id="list" hidden');
    h = must(h, '<section class="band">\n <div class="wrap">\n  <details class="howto">', '<section class="band howwrap" hidden>\n <div class="wrap">\n  <details class="howto">');

    // سطر «تُضاف الحلقات الجديدة…» يخص الصفحة الرئيسية، فلا يظهر في صفحة الحلقة
    if (!si) h = must(h, 'تُضاف الحلقات الجديدة إلى هذه الصفحة تباعًا والرابط لا يتغير.</footer>', '</footer>');
    // زخرفة القوس تحت الاسم، بلون الحلقة
    h = must(h, '<div class="credit">إعداد: حميد بن علي هزازي</div>', '<div class="credit">إعداد: حميد بن علي هزازي</div>' + ORN);

    // ===== ما في هذه الحلقة (مطوية) وزر تصفح الحلقات =====
    const items = (e.items || []).map((x, k) => `<li><b>${AD(k + 1)}</b><span>${fx(saw(x), e)}</span></li>`).join('');
    // شريط صور اختياري (e.strip) مطوي حتى يُضغط، و| في العنوان أو السطر فاصل سطر بالمعنى
    const br = x => String(x).split('|').map(saw).join('<br>');
    const strip = e.strip && e.strip.items && e.strip.items.length ? `   <details class="pfold pstrip"><summary><i></i>${saw(e.strip.title)}${CHEV}</summary><div class="sgrid">${e.strip.items.map((x, k) => `<figure class="scard"><img src="${assetPrefix}${x.img}" alt="${esc(x.t.replace(/\|/g, ' ') + ': ' + x.d.replace(/\|/g, ' '))}" width="600" height="600" loading="lazy" decoding="async"><figcaption><b><span>${AD(k + 1)}</span><em>${br(x.t)}</em></b><small>${br(x.d)}</small></figcaption></figure>`).join('')}</div></details>
` : '';
    const dua = e.dua ? `   <div class="duac"><h3>${esc(e.dua.title)}</h3>${e.dua.lines.map(l => `<p>${esc(l)}</p>`).join('')}<small>${esc(e.dua.src)}</small><button class="duab" type="button" data-dua>${COPY}<span>نسخ الدعاء</span></button><em>${saw(e.dua.hint)}</em></div>\n` : '';
    const fold = dua + strip + `   <details class="pfold"><summary><i></i>ما في هذه الحلقة${e.count ? ` <small>(${esc(e.count)})</small>` : ''}${CHEV}</summary>${e.pre ? `<p class="ppre">${saw(e.pre)}</p>` : ''}<ol>${items}</ol></details>
` + '<!--ziyada-->\n' + farqHtml(e.id, si) + (e.id === 'sifa' && MAANI ? MAANILINK : '') + relHtml(e.id, si) + '<!--/ziyada-->\n' + `   <button class="pbrowse" type="button" data-drw aria-controls="drw">${GRID}${S.browse}</button>
`;
    const k1 = h.indexOf('   <div class="eshare">'); if (k1 < 0) throw new Error('eshare');
    const k2 = h.indexOf('\n', k1) + 1;
    h = h.slice(0, k2) + fold + h.slice(k2);

    // ===== السكربت: الحلقة ثابتة، والانتقال إلى غيرها بصفحتها =====
    // اسم الكتاب بين «» لا ينقسم على سطرين في سطر المصدر
    h = must(h, "$('src').textContent=e.src?AD(e.src):'';", "$('src').textContent=e.src?AD(e.src).replace(/«[^»]+»/g,m=>m.replace(/ /g,'\\u00A0')):'';");
    h = must(h, "const ASSET='';", `const ASSET='${assetPrefix}';const PAGE='${e.id}';`);
    h = h.replace(/const BASE=[^\n]*\n/, "const BASE=new URL('../',location.href).href;\n");
    if (!/const epUrl=[^\n]*\n/.test(h)) throw new Error('epUrl');
    h = h.replace(/const epUrl=[^\n]*\n/, () => "const epUrl=e=>BASE+e.id+'/';\n");
    h = must(h, 'function select(id,autoplay,flash){\n', "function select(id,autoplay,flash){\n if(id!==PAGE&&ready.some(x=>x.id===id)){location.href=BASE+id+'/';return;}\n");
    h = must(h, "try{history.replaceState(null,'','#'+cur.id);}catch(_){}", "try{history.replaceState(null,'',location.pathname);}catch(_){}");
    h = must(h, "select(H0.replace(/-(quiz|review)$/,'')||ctaEp.id,false);", 'select(PAGE,false);');
    h = h.replace("if(H0&&ready.some(e=>e.id===H0))setTimeout(()=>$('watch').scrollIntoView({block:'start'}),0);", '');
    // لا تُضاف علامة # إلى رابط الحلقة عند فتحها
    h = must(h, "if(location.hash!=='#'+e.id&&(autoplay||location.hash)){", "if(false){");

    h = must(h, '<span>تنزيل الحلقة</span></a></div>', `<span>تنزيل الحلقة</span></a><a id="waraqa" href="waraqa/">${PRN}<span>ورقة عمل للطباعة</span></a></div>`);
    h = ziyada(h);
    const dir = path.join(outBase, e.id);
    if (QZ[e.id]) {
      const qf = path.join(ROOT, 'src/ziyada/qr', e.id + '.svg');
      if (!fs.existsSync(qf)) throw new Error('waraqa: QR missing for ' + e.id + ' (run src/ziyada/qr.js)');
      fs.mkdirSync(path.join(dir, 'waraqa'), { recursive: true });
      fs.writeFileSync(path.join(dir, 'waraqa', 'index.html'), WARAQA({ e, quiz: QZ[e.id], brand: S.brand, epLabel: (si ? 'أحكام الطهارة' : 'أحكام الصلاة') + ' · الحلقة ' + ORDW[e.n - 1], url: liveUrlBase + e.id + '/', back: '../', qr: fs.readFileSync(qf, 'utf8'), glue: t => glue(nbp(t)), dark: DARK(e.accent, 6.2), orn: ORN.replace(/var\(--accent\)/g, 'var(--a)').replace('#FFE7A8', '#fff') }));
    }
    fs.mkdirSync(dir, { recursive: true });
    if (e.id === 'adhan') h = must(h, '</head>', '<style>.pask{font-size:20px}.pask .al{font-weight:900;word-spacing:.06em}.pask .al:nth-of-type(2){word-spacing:.141em}.pask .al:nth-of-type(3){word-spacing:0;font-size:1em!important;margin-top:0!important}</style></head>');
    if (e.id === 'mawaqit') h = must(h, '</head>', '<style>.pask{font-size:20px}.pask .al{font-weight:900;word-spacing:0.02em}.pask .al:nth-of-type(2){word-spacing:0.065em}.pask .al:nth-of-type(3){word-spacing:0.078em;font-size:1em!important;margin-top:0!important}.rvnotes .np small+p{margin-top:7px;padding-top:7px;border-top:1px dashed var(--line)}</style></head>');
    if (e.id === 'akhta-tahara' || e.id === 'adhan' || e.id === 'mawaqit') h = must(h, '</head>', '<style>.pfold li{text-wrap:balance}@media(max-width:600px){.rvlist li,.rvnotes li{position:relative}.rvlist li .zsh,.rvnotes li:not(.kf) .zsh{position:absolute;inset-inline-end:8px;bottom:8px;margin:0}.rvlist .rby{font-size:min(14px,3.6vw);padding-inline-end:36px}.rvnotes li>i{display:none}.rvnotes li:not(.kf) .np>:last-child{padding-bottom:28px}.rvnotes li.kf{gap:6px}.rvnotes li.kf summary{gap:4px;font-size:16px}.rvnotes li.kf .np{margin-inline:0 -40px}}</style></head>');
    fs.writeFileSync(path.join(dir, 'index.html'), secsFix(h));
    manifest.push({ id: e.id, n: e.n, title: t, ask: e.ask || '', askLines: e.askLines || null, askHl: !!e.askHl, accent: HEX(e.accent), poster: path.join(ROOT, S.sub, e.poster.split('?')[0]), out: path.join(dir, 'og.jpg'), section: S.sub ? 'tahara' : 'salah' });
    built++;
  });
  fs.writeFileSync(path.join(__dirname, 'manifest-' + (S.sub ? 'tahara' : 'salah') + '.json'), JSON.stringify(manifest, null, 1));
}
// ===== العدسة في الصفحتين الأم: في زاوية الرأس =====
for (const S of SECTIONS) {
  const f = path.join(OUTROOT, S.sub, 'index.html');
  let h = unB(unT(fs.readFileSync(f, 'utf8'), S.sub ? 'tahara' : 'salah'));
  h = must(h, '</head>', sxHead + '</head>');
  const m = h.match(/<header class="band"[^>]*>\n/); if (!m) throw new Error('header');
  h = h.replace(m[0], () => m[0] + '<!--bahth-->' + SXBTN + '<!--/bahth-->\n' + (!S.sub && MAANI ? MAANIICO : ''));
  // اسم المعد في الرئيسية بلون الحلقة الحالية، وتحته زخرفة القوس، كما في صفحات الحلقات
  h = must(h, '</head>', '<!--raisiya--><style>\n.credit{background:linear-gradient(90deg,light-dark(var(--btn,var(--accent)),color-mix(in srgb,var(--accent) 65%,#fff)),light-dark(var(--accent),color-mix(in srgb,var(--accent) 40%,#fff)));-webkit-background-clip:text;background-clip:text;-webkit-text-stroke:.6px light-dark(color-mix(in srgb,var(--btn,var(--accent)) 55%,transparent),color-mix(in srgb,var(--accent) 40%,transparent))}\n.orn{display:block;width:min(78%,300px);height:auto;margin:6px auto 10px}\nfooter{text-wrap:balance}\n</style><!--/raisiya-->\n</head>');
  h = must(h, '<div class="credit">إعداد: حميد بن علي هزازي</div>', '<div class="credit">إعداد: حميد بن علي هزازي</div><!--raisiya-->' + ORN + '<!--/raisiya-->');
  h = must(h, '</body>', sxTail(S.sub ? '../' : '') + '</body>');
  h = ziyada(h);
  fs.writeFileSync(f, secsFix(h));
}
// نسخة التجربة تحفظ التقدّم بمفاتيح خاصة بها حتى لا تختلط بتقدّم الموقع المنشور على الجهاز نفسه
if (MODE === 'trial') {
  const walk = d => fs.readdirSync(d, { withFileTypes: true }).forEach(x => {
    const f = path.join(d, x.name);
    if (x.isDirectory()) return walk(f);
    if (!/\.(html|js)$/.test(x.name)) return;
    const t = fs.readFileSync(f, 'utf8'), u = t.replace(/'(arihna|tahara):/g, "'$1-t:");
    if (u !== t) fs.writeFileSync(f, u);
  });
  walk(path.join(ROOT, 'tajriba-jadid'));
}
console.log('pages:', built, 'mode:', MODE);
// ===== إعادة ميزة «أضف الموقع إلى جوالك» على الصفحات المبنية =====
if (fs.existsSync(path.join(ROOT, 'src/tathbit/apply.js'))) require('child_process').execFileSync(process.execPath, [path.join(ROOT, 'src/tathbit/apply.js'), MODE], { stdio: 'inherit' });
require('child_process').execFileSync(process.execPath, [path.join(ROOT, 'src/fahs/fix.js'), MODE], { stdio: 'inherit' });
