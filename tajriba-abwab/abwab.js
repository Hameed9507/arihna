/* تجربة الأبواب: يبدّل بين التصميم الأصلي وثلاثة نماذج دون مسّ منطق الصفحة أو بياناتها */
(function(){
'use strict';
var KEY='arihna-abwab:model';
var arcade=document.getElementById('arcade');
if(!arcade)return;
var TAHARA=/\/tahara\//.test(location.pathname);
var ORIG=new WeakMap();
var model=0;
try{var q=new URLSearchParams(location.search).get('n');model=q!=null?+q:+(localStorage.getItem(KEY)||0);}catch(e){}
if(!(model>=0&&model<=3))model=0;

var CHK='<g class="chk"><circle cx="80" cy="100" r="12" fill="#2E9E5B" stroke="#fff" stroke-width="2.5"/><path d="M74.5 100.5l3.6 3.6 6.6-7.2" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>';

function info(arc){
 var t=arc.querySelector('svg text');
 return {n:arc.dataset.id||('s'+Math.random().toString(36).slice(2,7)),num:t?t.textContent:'',ready:!arc.classList.contains('soon')};
}

/* النموذج الأول: يُضاف إلى رسم الباب الأصلي عمق وإضاءة دون تغيير شكله */
function model1(arc,svg){
 var i=info(arc),id='m1'+i.n;
 var defs='<defs><clipPath id="c'+id+'"><path d="M10 118V50Q50 -6 90 50V118Z"/></clipPath>'+
  '<linearGradient id="s'+id+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3B2416" stop-opacity=".16"/><stop offset=".45" stop-color="#3B2416" stop-opacity="0"/></linearGradient>'+
  '<linearGradient id="w'+id+'" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>'+
  '<radialGradient id="h'+id+'"><stop offset="0" stop-color="#FFD27A" stop-opacity=".75"/><stop offset="1" stop-color="#FFD27A" stop-opacity="0"/></radialGradient>'+
  '<linearGradient id="l'+id+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF6D8"/><stop offset="1" stop-color="#FFD98A"/></linearGradient></defs>';
 var face=svg.querySelector('.face');
 face.insertAdjacentHTML('afterend',
  '<path d="M10 118V50Q50 -6 90 50V118Z" fill="url(#s'+id+')"/>'+
  '<path d="M13.2 118V51Q50 1.5 86.8 51V118" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="1.2"/>'+
  '<path d="M18 118V54Q50 6 82 54V118" fill="none" stroke="var(--ac)" stroke-opacity=".32" stroke-width="1.4"/>'+
  '<g clip-path="url(#c'+id+')"><g transform="skewX(-18)"><rect class="x-sheen" x="-10" y="-10" width="34" height="140" fill="url(#w'+id+')"/></g></g>');
 svg.insertAdjacentHTML('afterbegin',defs);
 var lamp=svg.querySelector('rect[rx="6"]');
 if(lamp&&i.ready){
  lamp.insertAdjacentHTML('beforebegin','<circle class="x-halo" cx="50" cy="44" r="22" fill="url(#h'+id+')"/>');
  lamp.setAttribute('fill','url(#l'+id+')');
  lamp.insertAdjacentHTML('afterend','<path d="M44 30h12l-2-3.5h-8z" fill="var(--ac)"/><path d="M47 58h6l-3 4z" fill="var(--ac)"/><line x1="46" y1="35" x2="46" y2="53" stroke="var(--ac)" stroke-opacity=".35" stroke-width="1.2"/><line x1="54" y1="35" x2="54" y2="53" stroke="var(--ac)" stroke-opacity=".35" stroke-width="1.2"/>');
 }
 if(!i.ready)softTag(svg,'var(--soft)',72);
}

function softTag(svg,col,y){
 svg.insertAdjacentHTML('beforeend','<g><rect x="20" y="'+(y-13)+'" width="62" height="21" rx="10.5" fill="'+col+'"/><text x="51" y="'+(y+2.5)+'" text-anchor="middle" font-family="Tajawal" font-weight="900" font-size="15" fill="#fff">قريبًا</text></g>');
}

/* النموذجان الثاني والثالث: باب معماري مرسوم بالكامل بخامة حجر وعمود وقنديل */
var P_OUT='M6 118V50C6 26 28 10 50 3C72 10 94 26 94 50V118Z';
var P_MOLD='M9.6 118V50.5C9.6 28.6 30.2 13.8 50 7.2C69.8 13.8 90.4 28.6 90.4 50.5V118';
var P_REV='M17 118V54C17 35 34 22 50 16C66 22 83 35 83 54V118Z';
var P_NICHE='M23 118V57C23 41 37 30 51 25C65 30 79 41 79 57V118Z';
function model23(arc,svg,m){
 var i=info(arc),id='m'+m+i.n,R=i.ready;
 var ac=R?'var(--ac)':'var(--line)';
 var s='<svg viewBox="0 0 100 118" width="100" height="118" aria-hidden="true" style="overflow:visible"><defs>'+
 '<linearGradient id="f'+id+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:color-mix(in srgb,var(--stone) 55%,#fff)"/><stop offset=".55" style="stop-color:var(--stone)"/><stop offset="1" style="stop-color:color-mix(in srgb,var(--stone2) 80%,var(--stone))"/></linearGradient>'+
 '<linearGradient id="r'+id+'" x1="0" y1="0" x2="1" y2="0"><stop offset="0" style="stop-color:color-mix(in srgb,var(--stone2) 78%,#000)"/><stop offset=".22" style="stop-color:var(--stone2)"/><stop offset=".78" style="stop-color:var(--stone)"/><stop offset="1" style="stop-color:color-mix(in srgb,var(--stone) 60%,#fff)"/></linearGradient>'+
 '<linearGradient id="n'+id+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:color-mix(in srgb,'+(R?'var(--ac) 18%':'var(--line) 30%')+',var(--stone2))"/><stop offset=".5" style="stop-color:color-mix(in srgb,'+(R?'var(--ac) 7%':'var(--line) 12%')+',var(--arch))"/><stop offset="1" style="stop-color:color-mix(in srgb,var(--arch) 80%,#fff)"/></linearGradient>'+
 '<radialGradient id="a'+id+'" cx="50%" cy="42%" r="50%"><stop offset=".55" style="stop-color:'+ac+'" stop-opacity=".26"/><stop offset="1" style="stop-color:'+ac+'" stop-opacity="0"/></radialGradient>'+
 '<linearGradient id="t'+id+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2A160A" stop-opacity=".24"/><stop offset=".5" stop-color="#2A160A" stop-opacity="0"/></linearGradient>'+
 '<linearGradient id="c'+id+'" x1="0" y1="0" x2="1" y2="0"><stop offset="0" style="stop-color:color-mix(in srgb,var(--stone2) 80%,#000)"/><stop offset=".4" style="stop-color:color-mix(in srgb,var(--arch) 65%,#fff)"/><stop offset="1" style="stop-color:var(--stone2)"/></linearGradient>'+
 '<radialGradient id="g'+id+'" cx="50%" cy="38%" r="62%"><stop offset="0" stop-color="#FFE6A6" stop-opacity=".95"/><stop offset=".45" style="stop-color:color-mix(in srgb,'+ac+' 35%,#FFD98C)" stop-opacity=".45"/><stop offset="1" stop-color="#FFD98C" stop-opacity="0"/></radialGradient>'+
 '<radialGradient id="l'+id+'" cx="50%" cy="60%" r="70%"><stop offset="0" stop-color="#FFFBEA"/><stop offset=".55" stop-color="#FFE29A"/><stop offset="1" stop-color="#F2B648"/></radialGradient>'+
 '<linearGradient id="b'+id+'" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9C6B22"/><stop offset=".45" stop-color="#E9C67A"/><stop offset="1" stop-color="#8E5F1C"/></linearGradient>'+
 '<clipPath id="k'+id+'"><path d="'+P_NICHE+'"/></clipPath>'+
 '<clipPath id="q'+id+'"><path d="M43 37h14l-1.5 16h-11z"/></clipPath>'+
 '</defs>'+
 '<path class="face" d="M10 118V50Q50 -6 90 50V118Z"/>'+
 (m===3?'<ellipse class="d-aura" cx="50" cy="54" rx="56" ry="64" fill="url(#a'+id+')"/>':'')+'<path d="'+P_OUT+'" fill="url(#f'+id+')"/>'+
 '<path class="d-mold" d="'+P_MOLD+'" fill="none" stroke="'+ac+'"'+(R?'':' stroke-dasharray="5 4"')+'/>'+
 (m===3?'<path class="d-gold" d="'+P_MOLD+'" fill="none" stroke="#F0C35A" stroke-width="3" stroke-linecap="round"/>':'')+
 '<path d="'+P_REV+'" fill="url(#r'+id+')"/>'+
 '<path d="'+P_NICHE+'" fill="url(#n'+id+')"/>'+
 '<g clip-path="url(#k'+id+')">'+
  (R?'<ellipse class="d-glow" cx="51" cy="48" rx="34" ry="40" fill="url(#g'+id+')"/>':'')+
  '<path d="'+P_NICHE+'" fill="url(#t'+id+')"/>'+
  (R?'<ellipse class="d-pool" cx="51" cy="111" rx="24" ry="3.6" fill="#FFE2A0"/>':'')+
 '</g>'+
 /* عتبة الباب */
 '<rect x="15" y="110.5" width="70" height="3.6" rx="1" style="fill:color-mix(in srgb,var(--stone) 60%,#fff)"/>'+
 '<rect x="9" y="114" width="82" height="4" rx="1" style="fill:var(--stone2)"/>'+
 /* عمودان */
 col(13,id)+col(81.5,id);
 if(R){
  s+='<line x1="51" y1="25" x2="51" y2="31" stroke="#9C6B22" stroke-width="1.1" stroke-dasharray="1.6 1"/>'+
   '<path d="M44.6 35.2Q51 27.6 57.4 35.2Z" fill="url(#b'+id+')"/><circle cx="51" cy="29.6" r="1.1" fill="#C99A45"/>'+
   '<rect x="43.2" y="35" width="15.6" height="2.4" rx="1" fill="url(#b'+id+')"/>'+
   '<g transform="translate(1 0)">'+
    '<path d="M43 37h14l-1.5 16h-11z" style="fill:color-mix(in srgb,var(--arch) 70%,#fff)" opacity=".9"/>'+
    '<g clip-path="url(#q'+id+')"><rect class="d-fillr" x="40" y="37" width="20" height="16" fill="url(#l'+id+')"/></g>'+
    '<path d="M43 37h14l-1.5 16h-11z" fill="none" stroke="'+ac+'" stroke-width="1.3" stroke-linejoin="round"/>'+
    '<path d="M48 37.3l-.4 15.4M52 37.3l.4 15.4" stroke="'+ac+'" stroke-width=".9" stroke-opacity=".8"/>'+
   '</g>'+
   '<path d="M45.5 53h11l-5.5 6z" fill="url(#b'+id+')"/><circle cx="51" cy="60.6" r="1.2" fill="#C99A45"/>';
 }
 s+='<text x="51" y="102" text-anchor="middle" font-family="Tajawal" font-weight="900" font-size="30" fill="'+(R?'var(--ac)':'var(--soft)')+'"'+'>'+i.num+'</text>';
 if(m===3&&R&&TAHARA)s+='<ellipse class="d-rip" cx="51" cy="112" rx="32" ry="5.4" fill="#0090FF" fill-opacity=".12" stroke="#0090FF" stroke-width="2.2"/><ellipse class="d-rip r2" cx="51" cy="112" rx="32" ry="5.4" fill="none" stroke="#0090FF" stroke-width="1.8"/><ellipse class="d-rip r3" cx="51" cy="112" rx="32" ry="5.4" fill="none" stroke="#5BB8FF" stroke-width="1.4"/>';
 s+=CHK+'</svg>';
 svg.outerHTML=s;
 if(!R)softTag(arc.querySelector('svg'),'var(--soft)',74);
 if(R&&m===3)arc.classList.add('lamp');
}
function col(x,id){
 return '<rect x="'+(x-1.4)+'" y="51" width="8.3" height="3.6" rx=".8" fill="url(#c'+id+')"/>'+
  '<rect x="'+x+'" y="54.6" width="5.5" height="51.8" fill="url(#c'+id+')"/>'+
  '<rect x="'+(x-.4)+'" y="58" width="6.3" height="1.2" fill="#C99A45" opacity=".8"/>'+
  '<rect x="'+(x-1.4)+'" y="106.4" width="8.3" height="4.2" rx=".8" fill="url(#c'+id+')"/>';
}

function apply(){
 arcade.querySelectorAll('.arc').forEach(function(arc){
  var svg=arc.querySelector('svg');if(!svg)return;
  if(!ORIG.has(arc))ORIG.set(arc,svg.outerHTML);
  else{svg.outerHTML=ORIG.get(arc);svg=arc.querySelector('svg');}
  try{
   if(model===1)model1(arc,svg);
   else if(model>=2)model23(arc,svg,model);
  }catch(err){showErr(err);}
 });
 liveFill();
}
function showErr(err){
 var n=document.querySelector('.abbar .aberr');
 if(n){n.hidden=false;n.textContent='تعذّر رسم النموذج في هذا المتصفح: '+(err&&err.message||err);}
}
function setModel(m,fromUser){
 if(fromUser){
  var r=arcade.getBoundingClientRect();
  if(r.top<0||r.bottom>innerHeight){arcade.scrollIntoView({block:'center',behavior:'smooth'});}
 }
 model=m;
 document.documentElement.classList.remove('ab1','ab2','ab3');
 if(m)document.documentElement.classList.add('ab'+m);
 try{localStorage.setItem(KEY,String(m));}catch(e){}
 try{var u=new URL(location.href);u.searchParams.set('n',m);history.replaceState(history.state,'',u.pathname+u.search+u.hash);}catch(e){}
 obs.disconnect();apply();obs.observe(arcade,{childList:true});
 bar.querySelectorAll('[data-m]').forEach(function(b){b.setAttribute('aria-pressed',String(+b.dataset.m===m));});
 demo.hidden=m!==3;
}
var obs=new MutationObserver(function(){obs.disconnect();apply();obs.observe(arcade,{childList:true});});

/* إضاءة القنديل مع تقدم مشاهدة الحلقة الحالية (من الفيديو مباشرة، دون حفظ شيء جديد) */
var vid=document.getElementById('vid');
function liveFill(){
 if(model!==3||!vid)return;
 var curA=arcade.querySelector('.arc[aria-current=true]');
 arcade.querySelectorAll('.arc.lamp').forEach(function(a){if(a!==curA||a.classList.contains('done'))a.style.removeProperty('--fill');});
 if(curA&&!curA.classList.contains('done')&&vid.duration){
  curA.style.setProperty('--fill',Math.min(1,vid.currentTime/vid.duration).toFixed(3));
 }
}
if(vid){vid.addEventListener('timeupdate',liveFill);vid.addEventListener('loadedmetadata',liveFill);}
new MutationObserver(liveFill).observe(arcade,{subtree:true,attributes:true,attributeFilter:['aria-current','class']});

/* المؤثرات: تنتظر حتى يُغلق الاختبار ويظهر الباب، ثم تعمل مرة واحدة */
var pending=[],timer=0;
function door(id){return arcade.querySelector('.arc[data-id="'+(window.CSS&&CSS.escape?CSS.escape(id):id)+'"]');}
function dialogOpen(){return !!document.querySelector('.qz.on');}
function visible(el){var r=el.getBoundingClientRect(),c=arcade.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight&&r.right>c.left&&r.left<c.right;}
function queue(id,kinds){if(model!==3)return;pending.push({id:id,k:kinds});if(!timer)timer=setInterval(flush,350);}
function flush(){
 if(dialogOpen())return;
 pending=pending.filter(function(p){var d=door(p.id);if(!d)return false;if(!visible(d))return true;play(d,p.k);return false;});
 if(!pending.length){clearInterval(timer);timer=0;}
}
function play(d,kinds){
 kinds.forEach(function(k){d.classList.remove(k);void d.offsetWidth;d.classList.add(k);setTimeout(function(){d.classList.remove(k);},2100);});
}
document.addEventListener('abwab:done',function(e){if(e.detail&&e.detail.first)queue(e.detail.id,TAHARA?['fx-done','fx-rip']:['fx-done']);});
document.addEventListener('abwab:full',function(e){if(e.detail)queue(e.detail.id,['fx-full']);});

/* شريط المقارنة */
var bar=document.createElement('div');bar.className='abbar';bar.setAttribute('role','group');bar.setAttribute('aria-label','نماذج الأبواب');
bar.innerHTML='<span class="abt">الأبواب</span>'+['الأصلي','النموذج ١','النموذج ٢','النموذج ٣'].map(function(t,k){return '<button type="button" data-m="'+k+'" aria-pressed="false">'+t+'</button>';}).join('')+
 '<button type="button" class="abx" aria-label="تصغير الشريط">×</button><button type="button" class="abopen">النماذج</button><span class="aberr" hidden></span>';
var demo=document.createElement('div');demo.className='abdemo';demo.hidden=true;
demo.innerHTML='<button type="button" data-d="done">معاينة الإتمام</button><button type="button" data-d="full">معاينة الدرجة الكاملة</button>';
document.body.appendChild(demo);document.body.appendChild(bar);
bar.addEventListener('click',function(e){
 var b=e.target.closest('button');if(!b)return;
 if(b.dataset.m)setModel(+b.dataset.m,true);
 else if(b.classList.contains('abx'))bar.classList.add('min'),demo.hidden=true;
 else if(b.classList.contains('abopen'))bar.classList.remove('min'),demo.hidden=model!==3;
});
demo.addEventListener('click',function(e){
 var b=e.target.closest('button');if(!b)return;
 var d=arcade.querySelector('.arc[aria-current=true]')||arcade.querySelector('button.arc');if(!d)return;
 arcade.scrollIntoView({block:'center',behavior:'smooth'});
 setTimeout(function(){play(d,b.dataset.d==='full'?['fx-full']:(TAHARA?['fx-done','fx-rip']:['fx-done']));},450);
});
setModel(model);
})();
