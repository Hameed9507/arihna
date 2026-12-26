// ===== إضافات النقاط ٤ و٥ و٦ (src/ziyada) =====
// يُدرج المولّد هذا داخل سكربت الصفحة نفسه فيستعمل دوالها (doShare وrenderQ وshowMisses…) دون تغييرها.
function ZSH(){return '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5" r="3" fill="currentColor"/><circle cx="6" cy="12" r="3" fill="currentColor"/><circle cx="18" cy="19" r="3" fill="currentColor"/><path d="M8.6 10.7l6.8-4M8.6 13.3l6.8 4" stroke="currentColor" stroke-width="2"/></svg>'}
const zQW=n=>n===1?'سؤال واحد':n===2?'سؤالان':n<=10?AD(n)+' أسئلة':AD(n)+' سؤالًا';
// ٤ شارك هذه المسألة: النص المعتمد كما هو ثم رابط الحلقة إلى موضع البند
const zMsg=(e,t,key)=>'من حلقة «'+e.title+'» في سلسلة «أرِحنا بها»:\n\n'+t+'\n\nالتفصيل ومصدره في الحلقة:\n'+epUrl(e)+'#'+key;
function zRev(e){
 const add=(li,t,key)=>{if(!li||!t||li.querySelector('.zsh'))return;const b=document.createElement('button');b.type='button';b.className='zsh';b.setAttribute('aria-label','شارك هذه المسألة');b.innerHTML=ZSH();
  b.addEventListener('click',ev=>{ev.stopPropagation();doShare(zMsg(e,t,key));GC('musharaka/'+e.id+'/'+key,'مشاركة مسألة: '+e.title);});li.appendChild(b);};
 $('rvbody').querySelectorAll('.rvlist>li').forEach((li,i)=>add(li,e.items[i],'b'+(i+1)));
 $('rvbody').querySelectorAll('.rvnotes li').forEach((li,i)=>add(li,(e.notes||[])[i],'t'+(i+1)));
}
// فتح الحلقة على بند بعينه (#b3 بند #t2 تذكّر): تُفتح المراجعة ويُبرز البند
function zHit(kind,i){
 const li=$('rvbody').querySelectorAll(kind==='b'?'.rvlist>li':'.rvnotes li')[i-1];if(!li)return;
 const kd=li.querySelector('details');if(kd)kd.open=true;li.classList.add('zhit');setTimeout(()=>li.scrollIntoView({block:'center',behavior:'smooth'}),350);
}
// ٥ راجع ما أخطأت فيه: إعادة الأسئلة التي فاتتك وحدها
function zMiss(){
 const m=QS.qs.filter((q,k)=>!QS.res[k]);if(!m.length)return;
 const nav=$('qbody').querySelector('.qmiss .nav');if(!nav)return;
 const b=document.createElement('button');b.type='button';b.className='btn';b.id='qre';b.innerHTML='أعد ما أخطأت فيه <small class="zn">('+zQW(m.length)+')</small>';
 b.addEventListener('click',()=>zRetry(m));
 const g=$('qgo2');if(g)g.classList.add('outline');
 nav.prepend(b);
}
function zRetry(m){
 const e=QS.e,full=QS.full||QS.qs.length,base=(QS.sub?(QS.base||0):0)+QS.score;QS={e,i:0,score:0,res:[],sub:1,full,base,qs:m.map(q=>({...q,ord:shuf(q.o.map((_,k)=>k))}))};
 $('qtitle').innerHTML=`<small>أعد ما أخطأت فيه</small>${e.title}`;
 GC('iada/'+e.id,'إعادة الأخطاء: '+e.title);
 renderQ();
}
function zSubRes(){
 const n=QS.qs.length,s=QS.score,C=2*Math.PI*78;QS.i=n;dots();
 const F=QS.full||n,T=Math.min(F,(QS.base||0)+s);
 const nx=ready[ready.indexOf(QS.e)+1];
 const msg=s===n?['ما شاء الله أحسنت','أجبت الآن عن الأسئلة التي فاتتك كلها إجابة صحيحة']:['أحسنت المحاولة','راجع ما بقي ثم أعده'];
 $('qbody').innerHTML=`<div class="qres"><div class="ring"><svg viewBox="0 0 180 180"><circle class="bgc" cx="90" cy="90" r="78"/><circle class="fg" id="qring" cx="90" cy="90" r="78" stroke-dasharray="${C}" stroke-dashoffset="${C}"/></svg><div class="sc"><span id="qcount">${AD(0)}</span><small>من ${AD(F)}</small></div></div><p class="zfix">${s===n?'صحّحت ما فاتك':'بقي عليك '+zQW(n-s)}</p><h4>${msg[0]}</h4><p>${msg[1]}</p><div class="nav">${s<n?'<button class="btn" type="button" id="qmiss">راجع أخطاءك</button>':''}${nx?`<button class="btn${s<n?' outline':''}" type="button" id="qgo">شاهد الحلقة التالية · ${nx.title}</button>`:''}<button class="btn${s<n||nx?' ghost':''}" type="button" id="qagain">أعد الاختبار كاملًا</button><button class="btn ghost" type="button" id="qwatch">${nx?'أعد مشاهدة الحلقة':'شاهد الحلقة'}</button></div></div>`;
 zSoon(nx);
 requestAnimationFrame(()=>requestAnimationFrame(()=>{$('qring').style.strokeDashoffset=C*(1-T/F);}));
 const t0=performance.now(),dur=1100;
 (function tick(t){const p=Math.max(0,Math.min(1,(performance.now()-t0)/dur));$('qcount').textContent=AD(Math.round(T*(1-Math.pow(1-p,3))));if(p<1)requestAnimationFrame(tick);else if(s===n)burst($('qring'),true);})(t0);
 $('qagain').addEventListener('click',()=>openQuiz(QS.e.id));
 $('qwatch').addEventListener('click',watchAgain);
 if($('qmiss'))$('qmiss').addEventListener('click',showMisses);
 if($('qgo'))$('qgo').addEventListener('click',()=>watchNext(nx));
 setTimeout(()=>{const f=$('qmiss')||$('qgo')||$('qagain');f.focus({preventScroll:true});},100);
}
// ٦ الحلقة التالية: إن لم تُنشر بعد يُذكر اسمها تحت النتيجة
function zSoon(nx){
 zQanat();
 if(nx)return;const up=EPS.find(x=>x.n===QS.e.n+1&&!x.ready);if(!up)return;
 const nav=$('qbody').querySelector('.qres .nav');if(!nav)return;
 const p=document.createElement('p');p.className='zsoon';p.innerHTML='الحلقة القادمة بإذن الله <b>'+up.title+'</b>';nav.before(p);
}
if(typeof PAGE==='string'){const m=H0.match(/^(b|t)(\d+)$/);if(m&&cur.notes){try{history.replaceState(null,'',location.pathname+location.search);}catch(_){}routed=location.hash;openReview(cur.id);zHit(m[1],+m[2]);}}

// قناة «مفاتيح السعادة» على الواتساب: سطر هادئ تحت نتيجة الاختبار
function zQanat(){
 const r=$('qbody').querySelector('.qres');if(!r||r.querySelector('.zqanat'))return;
 const a=document.createElement('a');a.className='zqanat';a.href='https://whatsapp.com/channel/0029VbBbxweBFLgVYGaeFb2l';a.target='_blank';a.rel='noopener';
 a.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.2c-4.9 0-8.8 3.6-8.8 8.1 0 1.7.6 3.3 1.6 4.6L4 20.6l4.9-1.5c.9.3 2 .5 3.1.5 4.9 0 8.8-3.6 8.8-8.2S16.9 3.2 12 3.2z" fill="currentColor"/><path d="M8.2 10.4h7.6M8.2 13.4h5" stroke="#fff" stroke-width="1.7" stroke-linecap="round"/></svg><span><b>قناة مفاتيح السعادة<br>على الواتساب</b><small>تصلك فيها الحلقات الجديدة<br>أولًا بأول</small></span>';
 a.addEventListener('click',()=>GC('qanat/'+QS.e.id,'قناة الواتساب: '+QS.e.title));
 r.appendChild(a);
}
// أسطر متوازنة: حرف الجر والكلمات القصيرة تبقى مع ما بعدها فلا تقف «على» أو «في» آخر السطر، ولا ينقسم «أم سلمة» أو «ابن باز» على سطرين
(function(){
 const W='على|في|من|إلى|عن|لا|لم|لن|أن|إن|إلا|إذا|ثم|كما|قد|هل|يا|بل|أو|ما|مع|حتى|كل|أم|أبو|أبي|ابن|بن|بنت|عبد|رضي|رحمه|الشيخ';
 const R=new RegExp('(^|[\\s«(])('+W+') (?=\\S)','g'),R2=/(الله) (عنه|عنها|عنهما|عنهم)(?=$|[\s.،؟!»)])/g,SKIP=/^(SCRIPT|STYLE|TEXTAREA|INPUT|CODE|PRE|SVG)$/i;
 const fix=n=>{
  if(n.nodeType===3){const t=n.nodeValue;if(t.indexOf(' ')<0)return;const u=t.replace(R,'$1$2\u00A0').replace(R,'$1$2\u00A0').replace(R2,'$1\u00A0$2').replace(/ (ﷺ)/g,'\u00A0$1');if(u!==t)n.nodeValue=u;return;}
  if(n.nodeType!==1||SKIP.test(n.nodeName))return;
  for(let c=n.firstChild;c;c=c.nextSibling)fix(c);
 };
 fix(document.body);
 new MutationObserver(ms=>ms.forEach(m=>m.type==='characterData'?fix(m.target):m.addedNodes.forEach(fix))).observe(document.body,{childList:true,subtree:true,characterData:true});
})();
