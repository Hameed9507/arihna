// النقطة ١٢: ورقة عمل A4 لكل حلقة تُبنى من النص المعتمد نفسه (أسئلة الاختبار وبنود المراجعة و«تذكّر»).
// ملونة بلون الحلقة الداكن وخطوط الموقع وتبقى واضحة إذا طُبعت أو صُوّرت بالأبيض والأسود:
// الخلفية بيضاء واللون في اللمسات فقط ولا يعتمد ظهور شيء على طباعة الخلفيات.
// ورقة الطالب: الأسئلة ثم ملخص الحلقة (يمكن إلغاؤه عند الطباعة فيختفي معه رمز QR). نموذج الإجابة للمعلم.
// ترتيب الخيارات ثابت لكل سؤال ونموذج الإجابة يُستخرج من الترتيب المطبوع نفسه.
const AD = s => String(s).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const LET = ['أ', 'ب', 'ج', 'د', 'هـ'];
function seed(s) { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
function order(id, k, n) {
  let r = seed(id + ':' + k); const a = [...Array(n).keys()];
  for (let i = n - 1; i > 0; i--) { r = Math.imul(r ^ (r >>> 15), 2246822507) >>> 0; const j = r % (i + 1); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
// أوراق يزيد فيها سطر أو سؤال على صفحته فتُضيّق فراغاتها وحدها: tq الأسئلة و ts الملخص و tk نموذج الإجابة
const TIGHT = { jumuah: 'tq', qada: 'tq', tayammum: 'ts tk', usra: 'tk', istinja: 'ts', 'akhta-tahara': 'tq ts tk', adhan: 'tq ts tk', mawaqit: 'tq tk' };
// ملخص طويل: أسطر «تذكّر» متصلة بنقطة بينها كما في المادة المعتمدة، وخطه يبدأ أصغر قليلًا حتى يتسع له وجه واحد
const FLOW = { istinja: 11.5, 'akhta-tahara': 11, adhan: 10.5, mawaqit: 10.5 };
module.exports = function waraqa({ e, quiz, brand, epLabel, url, back, qr, glue, dark, orn }) {
  const T = t => esc(glue(t).replace(/«[^»]{1,32}»/g, m => m.replace(/ /g, '\u00A0'))).replace(/ﷺ/g, '<span class="saw">ﷺ</span>');
  const opc = q => { const m = Math.max(...q.o.map(x => x.length)); return m <= 16 && q.o.length > 2 ? 'g' + q.o.length : 'w'; };
  const qs = quiz.map((q, k) => ({ q, ord: order(e.id, k, q.o.length) }));
  const n = qs.length, site = '<bdi dir="ltr" class="url">' + esc(url.replace('https://', '').replace(/\/$/, '')) + '</bdi>';
  const head = sub => `<header class="hd"><div class="br"><b>أرِحنا بها</b><span>${esc(brand)}</span><span class="sb">${sub}</span></div><figure class="qr">${qr}<figcaption>امسح الرمز لمشاهدة الحلقة</figcaption></figure></header>
<div class="tt"><small>${esc(epLabel)}</small><h1>${T(e.title)}</h1>${orn}</div>`;
  const stu = `<section class="sheet stu">${head('ورقة عمل')}
<div class="who"><span class="f fn"><span>الاسم:</span><i></i></span><span class="f"><span>الفصل:</span><i></i></span><span class="f"><span>التاريخ:</span><i></i></span><span class="f fg"><span>الدرجة:</span><i></i><span class="nw">من ${AD(n)}</span></span></div>
<h2><span class="n1">أولًا: </span>ضع دائرة حول حرف الإجابة الصحيحة</h2>
<ol class="qs">${qs.map(({ q, ord }, k) => `<li><b class="n">${AD(k + 1)}</b><div><p>${T(q.q)}</p><ul class="op ${opc(q)}">${ord.map((o, j) => `<li><span class="l">${LET[j]}</span>${T(q.o[o])}</li>`).join('')}</ul></div></li>`).join('')}</ol>
<div class="sum">
<h2>ثانيًا: ملخص الحلقة${e.count ? ` <small>(${esc(e.count)})</small>` : ''}</h2>
<ol class="it">${(e.items || []).map((t, k) => `<li><b>${AD(k + 1)}</b><span>${T(t)}</span></li>`).join('')}</ol>
${(e.notes || []).length ? `<div class="tz"><h3>تذكّر</h3><ul>${e.notes.map(t => `<li>${T(t).replace(/(.)\n+/g, (m, c) => FLOW[e.id] ? c + (c === '؟' ? ' ' : '. ') : c + '<br>')}</li>`).join('')}</ul></div>` : ''}
${e.src ? `<p class="src">${esc(AD(e.src))}</p>` : ''}</div>
<footer class="ft">إعداد: حميد بن علي هزازي · ${site}</footer></section>`;
  const key = `<section class="sheet key">${head('نموذج الإجابة للمعلم')}
<div class="kk" aria-label="مفتاح الإجابات">${qs.map(({ ord }, k) => `<span><i>${AD(k + 1)}</i><b>${LET[ord.indexOf(0)]}</b></span>`).join('')}</div>
<ol class="ky">${qs.map(({ q, ord }, k) => `<li><b class="n">${AD(k + 1)}</b><div><p class="kq">${T(q.q)}</p><p class="ka"><span class="l">${LET[ord.indexOf(0)]}</span>${T(q.o[0])}</p>${q.x ? `<p class="kx">${T(q.x).replace(/&lt;br&gt;/g, '<br>')}</p>` : ''}</div></li>`).join('')}</ol>
<footer class="ft">إعداد: حميد بن علي هزازي · ${site}</footer></section>`;
  const PR = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M6 9V3h12v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M6 14h12v7H6z"/></svg>';
  const pageTitle = esc(e.title + ' · أرِحنا بها');
  return `<!DOCTYPE html>
<html lang="ar" dir="rtl" style="--a:${dark}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex">
<title>ورقة عمل: ${esc(e.title)} | أرِحنا بها</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Tajawal:wght@500;700;900&display=swap">
<style>
*{box-sizing:border-box}
html{-webkit-text-size-adjust:100%}
body{margin:0;background:#ECE6DC;color:#111;font:500 13pt/1.7 Tajawal,sans-serif}
.bar{position:sticky;top:0;z-index:2;display:flex;flex-wrap:wrap;gap:8px 10px;justify-content:center;align-items:flex-start;padding:10px;background:#fff;border-bottom:3px solid var(--a)}
.bar button,.bar a{display:inline-flex;align-items:center;gap:8px;min-height:46px;padding:8px 16px;border-radius:12px;border:2px solid var(--a);background:#fff;color:var(--a);font:900 16px Tajawal;text-decoration:none;cursor:pointer}
.bar button.main{background:var(--a);color:#fff}
.bar svg{width:20px;height:20px}
.bar label{display:inline-flex;align-items:center;gap:6px;font:700 15px Tajawal;color:#333;min-height:40px;cursor:pointer}
.bar input{width:20px;height:20px;accent-color:var(--a)}
.bar .grp{display:flex;flex-direction:column;align-items:center}
.sheet{width:min(210mm,100%);min-height:297mm;margin:14px auto;padding:15mm 16mm;background:#fff;box-shadow:0 2px 14px rgba(0,0,0,.15)}
@media(max-width:600px){.sheet{padding:7mm 6mm;min-height:0}body{font-size:12.5pt}}
.hd{display:flex;align-items:center;justify-content:space-between;gap:12px;padding-bottom:5px;border-bottom:2px solid var(--a)}
@font-face{font-family:Shiar;font-weight:700;src:url(data:font/woff2;base64,${require('fs').readFileSync(require('path').join(__dirname, '../shiar/shiar.woff2'), 'base64')}) format('woff2')}
.br b{display:block;position:relative;top:-1.4mm;font:700 25pt/1.1 Shiar,Amiri,serif;color:var(--a)}
.br span{display:block;font:700 11pt/1.4 Tajawal;color:#333}
.br .sb{color:var(--a);font-weight:900}
.qr{margin:0;text-align:center;flex:none}
.qr svg{width:21mm;height:21mm;display:block;margin:0 auto}
.qr figcaption{font:700 8pt Tajawal;color:#333;margin-top:2px}
.tt{text-align:center;margin:5px 0 0}
.tt small{display:block;font:700 11pt Tajawal;color:#333}
.tt h1{font:700 20pt/1.2 Amiri,serif;margin:0;color:var(--a)}
.orn{display:block;width:52mm;height:auto;margin:0 auto}
.who{margin:0 0 2px;font:700 12pt Tajawal}
.who p{display:flex;align-items:flex-end;gap:6px;margin:1px 0}
.who i{flex:1;border-bottom:1.5px dotted #000;height:7mm}
.who{display:flex;flex-wrap:wrap;column-gap:6mm;row-gap:1mm}.who .f{display:flex;align-items:flex-end;gap:5px;flex:1 1 40%}.who .fn{flex:1 1 55%}.who .f:nth-child(2){flex:0 1 35%}
@media screen and (max-width:600px){.who .fn{flex-basis:100%}.who .f:nth-child(2){flex:1 1 40%}}.who .fg i{flex:0 0 16mm}.who .nw{white-space:nowrap}
h2{font:900 14pt Tajawal;margin:6px 0 3px;padding:0 0 3px;color:var(--a);border-bottom:1.5px solid var(--a);text-wrap:balance;break-after:avoid}
h2 small{font-weight:700;color:#333}
.qs,.ky,.it{list-style:none;margin:0;padding:0}
.qs>li,.ky>li{display:flex;gap:9px;padding:calc(2px + (var(--qf,13.5) - 13.5) * 2.2px) 0;border-bottom:1px solid #D8D8D8;break-inside:avoid}
.n{flex:none;width:7mm;height:7mm;border:1.8px solid var(--a);color:var(--a);border-radius:50%;display:grid;place-items:center;font:900 11pt Tajawal;margin-top:2px}
.qs p{text-wrap:balance;margin:0;font:900 calc(var(--qf,13.5) * 1pt)/1.45 Tajawal;color:#000;text-wrap:pretty}
.op{list-style:none;margin:0;padding:0;display:grid;column-gap:5mm;row-gap:0}
.op.w{display:flex;flex-wrap:wrap;column-gap:6mm}.op.g3{grid-template-columns:repeat(3,1fr)}.op.g4{grid-template-columns:repeat(4,1fr)}.op.g1{grid-template-columns:1fr}
@media screen and (max-width:600px){.op.g3,.op.g4{grid-template-columns:1fr 1fr}}
.op li{display:flex;gap:1mm;align-items:baseline;font:500 calc((var(--qf,13.5) - .5) * 1pt)/1.45 Tajawal}
.l{flex:none;font:900 calc((var(--qf,13.5) - .5) * 1pt) Tajawal;color:#000;min-width:7mm;text-align:center}
.pb{break-before:page;height:0}
.it{columns:2;column-gap:9mm}
.it li{display:flex;gap:6px;break-inside:avoid;padding:calc(1px + (var(--sf,12.5) - 12.5) * 2px) 0;font:500 calc(var(--sf,12.5) * 1pt)/1.45 Tajawal;text-wrap:pretty}
.it b{flex:none;min-width:6mm;color:var(--a);font-weight:900}
.tz{margin-top:6px;border:1.8px solid var(--a);border-radius:3mm;padding:4px 12px 7px;break-inside:avoid}
.tz h3{margin:0 0 2px;font:700 calc((var(--sf,12.5) + 3.5) * 1pt) Amiri,serif;color:var(--a)}
.tz ul{margin:0;padding-inline-start:18px}
.tz li{font:500 calc(var(--sf,12.5) * 1pt)/1.5 Tajawal;text-wrap:pretty}
.src{text-wrap:pretty;font:500 10.5pt/1.45 Tajawal;color:#333;margin:8px 0 0}
.ft .url{white-space:nowrap;font-family:Tajawal}
.ft{text-wrap:balance;margin-top:8px;padding-top:5px;border-top:1px solid #555;font:500 10pt Tajawal;text-align:center;color:#333}
.kq{text-wrap:balance;margin:0;font:900 11.5pt/1.5 Tajawal}
.ka{text-wrap:balance;margin:1px 0 0;display:flex;gap:2mm;align-items:baseline;font:900 11.5pt/1.5 Tajawal;color:var(--a)}
.ka .l{color:var(--a)}
.kx{margin:0;font:500 10pt/1.4 Tajawal;color:#333;text-wrap:pretty}
.kk{display:flex;flex-wrap:wrap;justify-content:center;gap:0;margin:6px 0 4px;border:1.5px solid var(--a);border-radius:2mm;overflow:hidden}
.kk span{flex:1 0 8%;display:flex;flex-direction:column;text-align:center;border-inline-start:1px solid #CFCFCF}
.kk span:first-child{border-inline-start:0}
.kk i{font:700 10pt Tajawal;font-style:normal;color:#333;border-bottom:1px solid #CFCFCF;padding:1px 0}
.kk b{font:900 13pt Tajawal;color:var(--a);padding:1px 0}
.key .ky>li{padding:2px 0}.key .tt h1{font-size:17pt}.key .qr svg{width:17mm;height:17mm}.key .br b{font-size:21pt;padding-top:.36em}.key .hd{padding-bottom:0}.key .orn{display:none}
${TIGHT[e.id] ? `.tq .qs>li{padding:1px 0}.tq .qs p,.tq .op li{line-height:1.3}.tq .who{row-gap:0}.tq .op.g4{display:flex;flex-wrap:wrap;column-gap:6mm}.tq .n{margin-top:0}
.ts .it li{line-height:1.36}.ts .tz li{line-height:1.38}.ts .src{line-height:1.35;margin-top:5px}.ts .ft{margin-top:5px;padding-top:3px}
.tk .key .ky>li{padding:1px 0}.tk .kq,.tk .ka{line-height:1.32}.tk .ka{margin:0}.tk .kx{line-height:1.27}.tk .key .n{margin-top:0}.tk .key .kk{margin:4px 0 2px}.tk .key .ft{margin-top:5px;padding-top:3px}
` : ''}.saw{font-family:Amiri,serif}
@media(max-width:600px){.it{columns:1}}
.stu.one .it{columns:1}
body.mz .sheet{width:186mm!important;padding:0!important;min-height:0!important;margin:0!important;box-shadow:none}body.mz .bar{display:none}body.mz .stu:not(.one) .it{columns:2}
body.nosum .stu .sum,body.nosum .stu .qr,body.nosum .stu .n1{display:none}.stu .orn{display:none}
@media screen and (max-width:600px){.bar{position:static}}
@page{size:A4;margin:11mm 12mm 13mm;@bottom-center{content:"الصفحة " counter(page,arabic-indic) " من " counter(pages,arabic-indic);font:500 9pt Tajawal;color:#333}@top-center{content:"${pageTitle}";font:500 9pt Tajawal;color:#333}}
@page:first{@top-center{content:none}}
@media print{
 body{background:#fff}
 .bar{display:none}
 .sheet{width:auto;min-height:0;margin:0;padding:0;box-shadow:none}
 body.p-stu .key,body.p-key .stu{display:none}
 .sheet+.sheet{break-before:page}
 .stu:not(.one) .it{columns:2}
 .sum{break-before:page}
${e.id === 'mawaqit' ? ' .tz{break-before:page;margin-top:0}\n' : ''}}
</style>
</head>
<body${TIGHT[e.id] ? ` class="${TIGHT[e.id]}"` : ''}>
<nav class="bar"><div class="grp"><button class="main" type="button" data-p="stu">${PR}اطبع ورقة الطالب</button><label><input type="checkbox" id="sum" checked>تضمين ملخص الحلقة</label></div><button type="button" data-p="key">${PR}اطبع نموذج الإجابة</button><a href="${back}">عودة للحلقة</a></nav>
${stu}
${key}
<script>(function(){var s=document.getElementById('sum'),st=document.querySelector('.stu'),PH=273*96/25.4-16;
/* تملأ كل صفحة نفسها: يكبر خط الأسئلة ثم خط الملخص حتى تمتلئ الصفحة ولا يتجاوزها */
function fit(){var b=document.body;b.classList.add('mz');var t=st.getBoundingClientRect().top,q=st.querySelector('.qs'),sm=st.querySelector('.sum'),ft=st.querySelector('.ft');
function h1(){return (b.classList.contains('nosum')?ft.getBoundingClientRect().bottom:q.getBoundingClientRect().bottom)-t}function h2(){${e.id === 'mawaqit' ? "var z=sm.querySelector('.tz').getBoundingClientRect(),m=sm.getBoundingClientRect();return Math.max(z.top-m.top,m.bottom-z.top+ft.getBoundingClientRect().height+16)}" : "return sm.getBoundingClientRect().height+ft.getBoundingClientRect().height+16}"}
var f=13.5;st.style.setProperty('--qf',f);if(h1()<=PH){while(f<16){st.style.setProperty('--qf',f+.25);if(h1()>PH)break;f+=.25}}st.style.setProperty('--qf',f);
var g=${FLOW[e.id] || 12.5};st.classList.remove('one');st.style.setProperty('--sf',g);if(h2()<=PH){while(g<18){var ng=g+.25;st.style.setProperty('--sf',ng);st.classList.toggle('one',ng>=14.5);if(h2()>PH)break;g=ng}}st.style.setProperty('--sf',g);st.classList.toggle('one',g>=14.5);
b.classList.remove('mz')}
function nos(){document.body.classList.toggle('nosum',!s.checked);fit();}s.addEventListener('change',nos);document.body.classList.toggle('nosum',!s.checked);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);else fit();addEventListener('beforeprint',fit);
document.querySelectorAll('[data-p]').forEach(function(b){b.addEventListener('click',function(){document.body.classList.remove('p-stu','p-key');document.body.classList.add('p-'+b.dataset.p);var go=function(){setTimeout(function(){window.print();},60);};if(document.fonts&&document.fonts.ready)document.fonts.ready.then(go);else go();});});
addEventListener('afterprint',function(){document.body.classList.remove('p-stu','p-key');});})();</script>
</body>
</html>
`;
};
