// ================= EPISODE 16: قيام الليل =================
const P=PAGES;
P.forEach((p,i)=>{p.first=p.L[0][0];p.last=p.L[p.L.length-1].slice(-1)[0];p.t0=ST[p.first]-0.2});
const CARD0=EN[EN.length-1]+1.5;
P.forEach((p,i)=>{p.t1=i<P.length-1?P[i+1].t0:CARD0});
const byId=id=>P.find(p=>p.id===id);
const NS=8,NR=7,STEPSTART=[];for(let s=1;s<=NS;s++)STEPSTART[s]=P.find(p=>p.step===s).t0+0.2;
const TOTAL=CARD0+3.5;
const W_=(id,k=0)=>ST[byId(id).L.flat()[k]];
const on=(t,t0,d=0.35)=>clamp((t-t0+0.1)/d,0,1);
const during=(t,a,b)=>on(t,a)*clamp((b-t)/0.3,0,1);
function stepAt(t){let s=0;for(let k=1;k<=NS;k++)if(t>=STEPSTART[k]-0.2)s=k;return s}
function mir(X,fn){g.save();g.translate(2*X,0);g.scale(-1,1);const r=fn();g.restore();return r}
function fig(pose,X,s,a=1,o={}){if(a<=0)return;if(o.rug!==false){g.save();g.translate(X,GY);g.scale(s,1);g.translate(-X,-GY);prayRug(X,1,a);g.restore()}
 mir(X,()=>drawFig(typeof pose==='string'?POS[pose]:pose,X,s,a,{heart:o.heart===undefined?0.3:o.heart}))}
const blend=(a,b,u)=>u<=0?POS[a]:u>=1?POS[b]:mixPose(POS[a],POS[b],ease(u));
function tile(x,y,w,h,top,label,on_,a,col=IN){if(a<=0)return;g.save();g.globalAlpha=a;g.shadowColor='rgba(60,40,20,0.14)';g.shadowBlur=18;g.shadowOffsetY=6;g.fillStyle=on_?col:'#FFFDF8';rr(x-w/2,y,w,h,26);g.fill();g.shadowColor='transparent';g.strokeStyle=col;g.lineWidth=4;rr(x-w/2,y,w,h,26);g.stroke();
 const c=on_?'#FFFFFF':INK;const big=/^[٠-٩]+$/.test(top);txt(top,x,y+h*(big?0.36:0.34),big?`900 ${Math.min(76,w*0.3)}px Kufi`:`900 ${Math.min(56,w*0.24)}px Taj`,c,1);label.split('|').forEach((l,i,A)=>txt(l,x,y+h*(A.length>1?0.62:0.72)+i*44-(A.length-1)*10,`700 ${Math.min(38,Math.max(32,w*0.16))}px Taj`,c,1));g.restore()}
function cross(x,y,r,a){if(a<=0)return;g.save();g.globalAlpha=a;g.fillStyle='#FFFDF8';g.beginPath();g.arc(x,y,r,0,7);g.fill();const c='#B23B34';g.strokeStyle=c;g.lineWidth=6;g.beginPath();g.arc(x,y,r,0,7);g.stroke();seg(g,[x-r*.4,y-r*.4],[x+r*.4,y+r*.4],10,c);seg(g,[x+r*.4,y-r*.4],[x-r*.4,y+r*.4],10,c);g.restore()}
function check(x,y,r,a,col='#2F7D4F',tk='#FFFFFF'){if(a<=0)return;g.save();g.globalAlpha=a;g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.strokeStyle=tk;g.lineWidth=r*0.22;g.lineCap='round';g.lineJoin='round';g.beginPath();g.moveTo(x-r*.42,y+r*.02);g.lineTo(x-r*.1,y+r*.34);g.lineTo(x+r*.45,y-r*.3);g.stroke();g.restore()}
function arrowL(x0,x1,y,a,col=IN){if(a<=0)return;g.save();g.globalAlpha=a;seg(g,[x0,y],[x1,y],8,col);seg(g,[x1+20,y-18],[x1,y],8,col);seg(g,[x1+20,y+18],[x1,y],8,col);g.restore()}
function glow(x,y,r,a,rgb='227,195,90'){if(a<=0)return;const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,`rgba(${rgb},${0.6*a})`);gr.addColorStop(1,`rgba(${rgb},0)`);g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
// ---------- crescent (cut on an offscreen canvas, so it works on any background) ----------
const CRC=document.createElement('canvas');CRC.width=CRC.height=240;
function crescent(x,y,r,a){if(a<=0)return;const c=CRC.getContext('2d');c.clearRect(0,0,240,240);c.fillStyle='#FFE9A8';c.beginPath();c.arc(120,120,r,0,7);c.fill();c.globalCompositeOperation='destination-out';c.beginPath();c.arc(120+r*0.48,120-r*0.22,r*0.9,0,7);c.fill();c.globalCompositeOperation='source-over';
 g.save();g.globalAlpha=a;glow(x,y,r*2.4,0.8,'255,226,150');g.drawImage(CRC,x-120,y-120);g.restore()}
// ---------- symbol: a prayer rug unrolling, seven woven bands ----------
const RW=250,RH=430;
function rugSym(x,yb,lit,unroll,a,s=1,o={}){if(a<=0)return;g.save();g.globalAlpha=a;g.translate(x,yb);g.scale(s,s);
 const top=-RH-26,u=clamp(unroll,0,1),bodyH=RH*u;
 crescent(0,top-78,34,o.moon===undefined?1:o.moon);
 // rod
 g.fillStyle='#9C7A52';rr(-RW/2-26,top-14,RW+52,16,8);g.fill();
 if(bodyH>2){g.save();g.beginPath();g.rect(-RW/2-4,top,RW+8,bodyH+2);g.clip();
  g.shadowColor='rgba(70,40,20,0.22)';g.shadowBlur=20;g.shadowOffsetX=6;g.fillStyle='#8E3B2F';rr(-RW/2,top,RW,RH,10);g.fill();g.shadowColor='transparent';
  g.strokeStyle='#D9B77A';g.lineWidth=5;rr(-RW/2+14,top+14,RW-28,RH-28,6);g.stroke();
  // mihrab arch
  const ax=0,ay=top+54,aw=RW-84;g.strokeStyle=lit>=7?IN2:'#D9B77A';g.lineWidth=5;g.beginPath();g.moveTo(-aw/2,ay+120);g.lineTo(-aw/2,ay+aw/2);g.arc(ax,ay+aw/2,aw/2,Math.PI,0);g.lineTo(aw/2,ay+120);g.stroke();
  // seven bands
  for(let k=0;k<7;k++){const y=top+196+k*28;const l=clamp(lit-k,0,1);
   g.fillStyle='#B0584A';rr(-RW/2+30,y,RW-60,13,6);g.fill();
   if(l>0){const pul=o.pulse===k?0.65+0.35*Math.sin((o.t||0)*6):1;g.globalAlpha=a*l;glow(0,y+6,110,0.55*pul);g.fillStyle=IN2;rr(-RW/2+30,y,RW-60,13,6);g.fill();g.globalAlpha=a}}
  g.restore()}
 // fringe or roll
 if(u>=0.999){g.strokeStyle='#D9B77A';g.lineWidth=4;for(let fx=-RW/2+12;fx<=RW/2-12;fx+=16){g.beginPath();g.moveTo(fx,top+RH);g.lineTo(fx,top+RH+18);g.stroke()}}
 else{const ry=top+bodyH;g.fillStyle='#7A3026';rr(-RW/2-6,ry-14,RW+12,34,17);g.fill();g.strokeStyle='#D9B77A';g.lineWidth=3;rr(-RW/2-6,ry-14,RW+12,34,17);g.stroke()}
 g.restore()}
// ---------- night bar: from Isha (right) to Fajr (left), the last third glowing ----------
function nightBar(x0,x1,y,u,last,a){if(a<=0)return;g.save();g.globalAlpha=a;
 const L=x0-x1,xi=x0-L*0.12;g.fillStyle='rgba(255,253,248,0.95)';rr(x1-30,y-26,L+60,52,26);g.fill();g.strokeStyle=IN;g.lineWidth=4;rr(x1-30,y-26,L+60,52,26);g.stroke();
 const xe=Math.min(xi,lerp(xi,x1,u));if(u>0){g.fillStyle='rgba(62,78,122,0.85)';rr(xe-6,y-15,xi-xe+12,30,15);g.fill()}
 for(const f of [1/3,2/3]){const x=x0-L*f;seg(g,[x,y-40],[x,y+40],4,'rgba(62,78,122,0.55)')}
 seg(g,[xi,y-34],[xi,y+34],6,'#3E4E7A');badge('العشاء',xi,y-78,a,30,'#3E4E7A');
 if(last>0){const xa=x0-L*2/3;const pul=0.75+0.25*Math.sin(((window.__t||0))*5);g.globalAlpha=a*last;glow((xa+x1)/2,y,200,0.7*pul);g.fillStyle=IN;rr(x1-22,y-22,xa-x1+28,44,22);g.fill();g.globalAlpha=a;txt('الثلث الأخير',(xa+x1)/2,y+2,'900 28px Taj','#FFFFFF',last)}
 const an=Math.PI*u,R=L/2,cx=(x0+x1)/2;crescent(cx+R*Math.cos(an)*0.92,y-120-70*Math.sin(an),30,1);
 g.restore();tile(x0,y+60,190,110,'المغرب','',0,a,'#3E4E7A');tile(x1,y+60,190,110,'الفجر','',0,a,'#3E4E7A')}
// ---------- rak'ah dots: pairs, the witr and a crossed second witr ----------
function dotsRow(cx,y,seq,lit,a,o={}){if(a<=0)return;g.save();g.globalAlpha=a;
 const r=22,gp=10,gap=44;let wsum=0;const ww=seq.map(k=>k==='p'?r*4+gp:r*2.6);wsum=ww.reduce((x,y)=>x+y,0)+gap*(seq.length-1);
 let x=cx+wsum/2;
 seq.forEach((k,i)=>{const l=clamp(lit-i,0,1);const w=ww[i];const xc=x-w/2;
  if(k==='p'){for(const dx of [-(r+gp/2),r+gp/2]){g.fillStyle='#FFFDF8';g.beginPath();g.arc(xc+dx,y,r,0,7);g.fill();g.strokeStyle='#8A6A48';g.lineWidth=3;g.stroke();if(l>0){g.globalAlpha=a*l;g.fillStyle='#7A5A3A';g.beginPath();g.arc(xc+dx,y,r,0,7);g.fill();g.globalAlpha=a}}
   if(l>0&&o.pairLbl){g.globalAlpha=a*l;seg(g,[xc-r*2,y+38],[xc+r*2,y+38],4,'rgba(122,90,58,0.6)');g.globalAlpha=a}}
  else{const R=r*1.3;if(l>0){g.globalAlpha=a*l;if(k==='w')glow(xc,y,R*3,o.wpulse||0.8);g.fillStyle=k==='w'?IN:'#FFFDF8';g.beginPath();g.arc(xc,y,R,0,7);g.fill();g.strokeStyle=k==='w'?IN:'#B23B34';g.lineWidth=4;g.setLineDash(k==='x'?[8,8]:[]);g.stroke();g.setLineDash([]);
    if(k==='w'&&o.wlbl)txt(o.wlbl,xc,y+R+38,'900 32px Taj',IN,l);
    if(k==='x'){cross(xc,y,R,a*l*(o.xa===undefined?1:o.xa))}g.globalAlpha=a}}
  x-=w+gap});
 g.restore()}
// ---------- calm prayer: two seconds per posture ----------
const SEQ=['CHEST','RUKU','CHEST','SUJUD','JALSA','SUJUD','TASH'];
function prayer(t,t0,t1,X,s,a){if(a<=0)return;if(t<t0){fig('CHEST',X,s,a);return}const dur=Math.max(2.0,(t1-t0)/SEQ.length);const c=t-t0;const k=Math.min(SEQ.length-1,Math.floor(c/dur)),f=clamp((c-k*dur)/0.8,0,1);fig(k===0?'CHEST':blend(SEQ[k-1],SEQ[k],f),X,s,a)}
function blanket(x0,x1,top,a){if(a<=0)return;g.save();g.globalAlpha=a;g.fillStyle=INL;g.strokeStyle=IN;g.lineWidth=4;g.beginPath();g.moveTo(x0,GY-70);g.bezierCurveTo(x0+10,top,x0+(x1-x0)*0.4,top-12,x0+(x1-x0)*0.6,top+8);g.bezierCurveTo(x0+(x1-x0)*0.8,top+24,x1-20,top+20,x1,GY-70);g.closePath();g.fill();g.stroke();
 g.strokeStyle='rgba(184,144,26,0.30)';g.lineWidth=3;for(let k=1;k<4;k++){const x=x0+(x1-x0)*k/4;g.beginPath();g.moveTo(x,top+20);g.lineTo(x+6,GY-74);g.stroke()}g.restore()}
function nightWindow(a,day){if(a<=0)return;g.save();g.globalAlpha=a;const sky=day?['#FAD7B5','#FFF3DE']:['#C9CDE6','#ECEAF6'];const gr=g.createLinearGradient(0,WT,0,WT+WH);gr.addColorStop(0,sky[0]);gr.addColorStop(1,sky[1]);
 g.save();winPath();g.fillStyle=gr;g.fill();g.clip();if(day)sunDisc(WX-30,WT+150,44,1);else crescent(WX+30,WT+120,40,1);
 g.fillStyle='rgba(214,180,140,0.55)';g.beginPath();g.moveTo(WX-WW/2,WT+WH);g.quadraticCurveTo(WX-40,WT+WH-70,WX+WW/2,WT+WH-30);g.lineTo(WX+WW/2,WT+WH);g.fill();g.restore();
 seg(g,[WX,WT+20],[WX,WT+WH],6,'#C9A676');seg(g,[WX-WW/2,WT+WH*0.55],[WX+WW/2,WT+WH*0.55],6,'#C9A676');winPath();g.strokeStyle='#C9A676';g.lineWidth=14;g.stroke();g.fillStyle='#C9A676';rr(WX-WW/2-24,WT+WH,WW+48,24,8);g.fill();g.restore()}
const RX=150,RS=0.8;
function drawStage(t){window.__t=t;const s=stepAt(t),end=clamp((CARD0+0.2-t)/0.4,0,1);
 const litNow=s>=1&&s<=7?(s-1)+clamp((t-STEPSTART[s]+0.2)/0.6,0,1):(s>7?7:0);
 // ----- opening -----
 if(s===0){const a1=byId('a1').t0+0.2;const sc=clamp((a1-t)/0.4,0,1);
  if(sc>0){nightWindow(sc,false);bed(sc);sitter(340,sc);phone(t,0,sc,880);
   const q=on(t,byId('q').t0+0.2);tile(760,690,250,160,'؟','قبل النوم',0,sc*q*on(t,W_('q',2)));tile(420,690,250,160,'؟','آخر الليل',0,sc*q*on(t,W_('q',9)))}
  const w=on(t,a1,0.5);if(w>0){const u=ease((t-a1)/1.4);rugSym(540,GY-30,clamp((t-W_('a1',3))/1.6*7,0,7),u,w,1.25);badge('سبع مسائل',540,GY+80,w*on(t,W_('a1',4)),40)}
  return}
 const sA=k=>clamp((t-STEPSTART[k]+0.3)/0.45,0,1)*(k<NS?clamp((STEPSTART[k+1]-0.25-t)/0.3,0,1):end);
 let a;
 // ----- 1: its virtue -----
 if((a=sA(1))>0){rugSym(RX,GY-20,litNow,1,a,RS,{pulse:0,t});fig('CHEST',640,0.66,a,{heart:0.3+0.5*on(t,W_('1d',8),0.8)})}
 // ----- 2: its time -----
 if((a=sA(2))>0){const q0=byId('2q').t0+0.15;const bar=a*clamp((q0-t)/0.3,0,1);
  const u=clamp((t-W_('2a',0))/ (W_('2a',10)+0.8-W_('2a',0)),0,1);
  if(bar>0)nightBar(900,180,1080,ease(u),on(t,W_('2c',1),0.6),bar);
  fig('JALSA',600,0.66,a)}
 // ----- 3: how to pray -----
 if((a=sA(3))>0){const q0=byId('3q').t0+0.15;const d=a*clamp((q0-t)/0.3,0,1);
  if(d>0){const L=clamp((t-W_('3a',0))/1.4*3,0,3);dotsRow(540,1010,['p','p','p'],L,d,{pairLbl:1});badge('تسليم بعد كل ركعتين',540,1090,d*on(t,W_('3a',5)),34,'#7A5A3A')}
  prayer(t,STEPSTART[3]+0.4,byId('3d').t1-0.6,640,0.62,a)}
 // ----- 4: how many -----
 if((a=sA(4))>0){rugSym(RX,GY-20,litNow,1,a,RS,{pulse:3,t});
  const b=a*during(t,byId('4b').t0+0.15,byId('4c').t0+0.15);
  if(b>0){tile(800,890,220,170,'١١','ركعة',on(t,W_('4b',6))>0.5,b*on(t,W_('4b',5)));badge('أو',600,975,b*on(t,W_('4b',8)),40,'#FFFFFF',INK);tile(400,890,220,170,'١٣','ركعة',on(t,W_('4b',10))>0.5,b*on(t,W_('4b',9)));badge('مع الوتر',600,1100,b*on(t,W_('4b',12)),36)}
  const tl=a*on(t,byId('4a').t0+0.2)*clamp((byId('4b').t0+0.3-t)/0.3,0,1);badge('ما تيسر',600,990,tl*on(t,W_('4a',6)),52);
  const c=a*on(t,byId('4c').t0+0.15);if(c>0){tile(600,890,280,170,'١','ركعة الوتر',1,c*on(t,W_('4c',4)));check(760,890,34,c*on(t,W_('4c',5)))}
  fig('CHEST',700,0.62,a)}
 // ----- 5: end with witr -----
 if((a=sA(5))>0){const L=clamp((t-STEPSTART[5])/1.6*4,0,4)+on(t,W_('5a',4),0.5);const pul=0.75+0.25*Math.sin(t*5);
  dotsRow(540,1030,['p','p','p','p','w'],L,a,{wlbl:'آخر صلاتك',wpulse:pul});
  fig(t<W_('5a',4)?'JALSA':blend('JALSA','TASH',(t-W_('5a',4))/0.8),640,0.6,a)}
 // ----- 6: when to pray witr (answer to the opening question) -----
 if((a=sA(6))>0){const c0=byId('6c').t0+0.15;const q=a*clamp((c0-t)/0.3,0,1);
  if(q>0){const l1=on(t,W_('6a',7),0.4),l2=on(t,W_('6b',8),0.4);
   const k=clamp((t-STEPSTART[6]+0.2)/2.4,0,1);const pul=(0.5-0.5*Math.cos(k*4*Math.PI))*(1-k*0.4);if(k<1)glow(540,1010,300,pul);
   badge('جواب السؤال',540,925,q,40);
   {const l2_=on(t,W_('6b',8),0.4);if(l2_>0)glow(400,1060,190,0.8*(0.75+0.25*Math.sin(t*5))*l2_*q)}
   tile(760,975,260,170,l1>0.5?'':'؟','قبل النوم',l1>0.5,q);tile(400,975,260,170,l2>0.5?'':'؟','آخر الليل',l2>0.5,q);
   if(l1>0){check(760,1030,30,q*l1,'#FFFFFF',IN);badge('إن خشيت ألا تستيقظ',760,1195,q*l1,30,'#FFFFFF',INK)}
   if(l2>0){check(400,1030,30,q*l2,'#FFFFFF',IN);badge('أفضل لمن رجا القيام',400,1195,q*l2,30,'#2F7D4F')}}
  const d=a*on(t,c0);if(d>0){const L=1+on(t,W_('6c',0)+0.3)*0+clamp((t-W_('6c',9))/1.0*2,0,2)+on(t,W_('6d',2),0.4);
   dotsRow(540,1000,['p','w','p','p','x'],1+on(t,W_('6c',0),0.4)+clamp((t-W_('6c',9))/1.0*2,0,2)+on(t,W_('6d',1),0.4),d,{wlbl:'وترك الأول',xa:on(t,W_('6d',2),0.4)})}
  fig('JALSA',640,0.6,a)}
 // ----- 7: if you missed it -----
 if((a=sA(7))>0){const e0=byId('7e').t0+0.15,q0=byId('7q').t0+0.15;const win=a*clamp((e0-t)/0.3,0,1);
  if(win>0){nightWindow(win,true);const sl=win*clamp((byId('7b').t0+0.4-t)/0.4,0,1);bed(sl);sleeper(sl);
   const pr=win*on(t,byId('7b').t0+0.3);if(pr>0){fig('CHEST',430,0.66,pr);badge('يستحب',430,GY+84,pr*on(t,W_('7b',0)),34,'#3E4E7A');badge('الضحى',430,860,pr*on(t,W_('7c',2)),40)}}
  const tl=a*during(t,e0,q0);if(tl>0){tile(780,880,250,170,'٣','في الليل',0,tl*on(t,W_('7e',5)));arrowL(625,505,965,tl*on(t,W_('7e',7)));tile(320,880,250,170,'٤','في الضحى',1,tl*on(t,W_('7e',10)));badge('تزيد ركعة',550,1110,tl*on(t,W_('7e',10)+0.4),34)}
  const f=a*on(t,e0);if(f>0)fig('CHEST',640,0.62,f)}
 // ----- 8: closing -----
 if((a=sA(8))>0){rugSym(300,GY-20,7,1,a,0.95,{pulse:-1});fig('CHEST',720,0.66,a,{heart:0.4+0.4*on(t,W_('8b',3),0.8)})}
}
// ---------- COVER ----------
function drawCover(t,a){if(a<=0)return;g.save();g.globalAlpha=a;
 const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#EEF0F8');gr.addColorStop(1,'#F5E9D6');g.fillStyle=gr;g.fillRect(0,0,W,H);
 glow(540,1250,600,0.55,'255,214,150');
 g.fillStyle='rgba(255,255,255,0.18)';g.fillRect(0,GY,W,H-GY);seg(g,[0,GY],[W,GY],3,'rgba(120,80,50,0.25)');g.drawImage(GRAIN,0,0);
 const br=1+0.012*Math.sin(t*3);g.save();g.translate(540,215);g.scale(br,br);txt('أرِحنا بها',0,0,'700 190px Amiri',IN,1);g.restore();
 txt('رواه أبو داود',540,385,'700 32px Taj',SUB,1);
 g.font='900 64px Taj';const sw=g.measureText('سلسلة في أحكام الصلاة').width;g.fillStyle='rgba(240,150,70,0.38)';rr(540-sw/2-14,498,sw+28,30,15);g.fill();
 txt('سلسلة في أحكام الصلاة',540,483,'900 64px Taj',INK,1);
 txt('الحلقة السادسة عشرة',540,592,'900 42px Taj',SUB,1);
 g.font='900 66px Taj';const cw=g.measureText('قيام الليل').width+140;g.shadowColor='rgba(110,80,10,0.3)';g.shadowBlur=24;g.shadowOffsetY=8;g.fillStyle=IN;rr(540-cw/2,640,cw,108,54);g.fill();g.shadowColor='transparent';
 txt('قيام الليل',540,696,'900 66px Taj','#FFFFFF',1);
 txt('سبع مسائل في صلاة الليل',540,800,'900 40px Taj',INK,1);
 g.font='900 32px Taj';const nw=g.measureText('نسخة تعليمية').width+50;g.strokeStyle=IN;g.lineWidth=3;g.fillStyle='#FFFFFF';rr(540-nw/2,850,nw,58,29);g.fill();g.stroke();txt('نسخة تعليمية',540,880,'900 32px Taj',IN,1);
 rugSym(270,GY-20,7,1,1,0.95,{pulse:-1});fig('CHEST',700,0.8,1,{heart:0.6});
 g.restore()}
// ---------- CLOSING ----------
const NEXT='صلاة الجمعة وآدابها';
function drawCard(t){const a=clamp((t-CARD0)/0.5,0,1);if(a<=0)return;g.save();g.globalAlpha=a;
 const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#F2F2F8');gr.addColorStop(1,'#F3E7D2');g.fillStyle=gr;g.fillRect(0,0,W,H);g.drawImage(GRAIN,0,0);
 txt('الحلقة القادمة',540,610,'900 52px Taj',SUB,1);
 g.font='900 66px Taj';const cw=g.measureText(NEXT).width+110;g.fillStyle=IN;rr(540-cw/2,690,cw,128,64);g.fill();txt(NEXT,540,757,'900 66px Taj','#FFFFFF',1);
 rugSym(540,GY-30,7,1,a,1.0,{pulse:-1});g.restore()}
// ---------- RENDER ----------
const ATTR=[['2a','2c','الليل من المغرب إلى الفجر كما أفتى الشيخ ابن باز'],['4b','4c','أفتى بذلك الشيخ ابن باز'],['6a','6b','المعنى من حديث رواه مسلم'],['6c','6d','أفتى بذلك الشيخ ابن باز'],['7a','7e','أفتى بذلك الشيخ ابن باز']];
const TITLE={1:'فضل قيام الليل',2:'وقت قيام الليل',3:'كيف تصلي؟',4:'كم ركعة تصلي؟',5:'اختم صلاتك بالوتر',6:'متى توتر؟',7:'إذا فاتك قيام الليل'};
function render(T){
 if(!GRAIN){makeGrain();precompute()}
 const t=T;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.clearRect(0,0,W,H);
 drawBG(t);const s=stepAt(t);
 if(s>0){const fa=clamp((CARD0-t)/0.3,0,1),ap=eob((t-STEPSTART[s]+0.2)/0.45);
  if(s<=NR){g.save();g.translate(540,280);g.scale(0.7+0.3*ap,0.7+0.3*ap);txt(ar(s),0,0,'900 140px Kufi',IN,clamp(ap,0,1)*fa);g.restore();txt('من ٧',540,385,'900 38px Taj',SUB,fa);
   const ta=clamp((t-STEPSTART[s]+0.1)/0.4,0,1)*fa;const tx=TITLE[s];g.save();g.globalAlpha=ta;g.font='900 46px Taj';const cw=g.measureText(tx).width+80;g.fillStyle=INL;rr(540-cw/2,440,cw,76,38);g.fill();g.restore();txt(tx,540,479,'900 46px Taj',IN,ta)}
  else badge('الخلاصة',540,330,clamp(ap,0,1)*fa,46)}
 for(const p of P){if(t<p.t0||t>p.t1+0.1)continue;const y0=p.step===0?300:(p.step===8?470:560);drawPage(p,t,y0)}
 drawStage(t);
 let src=null,sa=0;for(const p of P){if(p.src&&t>=ST[p.last]+0.25&&t<p.t1+0.05){src=p.src;sa=clamp((t-ST[p.last]-0.25)/0.3,0,1)*clamp((p.t1+0.05-t)/0.3,0,1)}}
 if(src)txt(src,540,1710,'700 34px Taj',SUB,sa);
 else for(const [a,b,tx] of ATTR){const v=during(t,byId(a).t0+0.3,byId(b).t1);if(v>0)txt(tx,540,1710,'700 34px Taj',SUB,v)}
 drawCover(t,t<OFF?1:clamp(1-(t-OFF)/0.35,0,1));
 drawCard(t);
}
window.render=render;window.TOTAL=TOTAL;window.INFO={ST:ST,EN:EN,STEPSTART,CARD0,TOTAL,PAGES:PAGES.map(p=>[p.id,p.t0,p.t1])};
const BG=[[0,'#EEF0F8','#F4E9DA'],[STEPSTART[1],'#FBF5E6','#F1E3C6'],[STEPSTART[2],'#EEF1F8','#E6E3F0'],[STEPSTART[3],'#FDF8EA','#F3E7CC'],[STEPSTART[4],'#F6F2E8','#EADFC8'],[STEPSTART[5],'#FBF3E0','#F2E1BD'],[STEPSTART[6],'#EFF0F7','#E5E2EE'],[STEPSTART[7],'#FFF6E4','#FBE6C4'],[STEPSTART[8],'#FBF4E3','#F0E2C2']];
function hex(c){return [parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)]}
function mixc(a,b,t){const A=hex(a),B=hex(b);return 'rgb('+A.map((v,i)=>Math.round(lerp(v,B[i],t))).join(',')+')'}
let GRAIN=null;
function makeGrain(){const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');const im=x.createImageData(W,H);const r=rng(7);for(let i=0;i<im.data.length;i+=4){const v=r()*255;im.data[i]=im.data[i+1]=im.data[i+2]=v;im.data[i+3]=10}x.putImageData(im,0,0);GRAIN=c}
function drawBG(t){let i=0;while(i+1<BG.length&&BG[i+1][0]<=t)i++;let top=BG[i][1],bot=BG[i][2];
 if(i>0){const u=ease((t-BG[i][0])/0.9);top=mixc(BG[i-1][1],BG[i][1],u);bot=mixc(BG[i-1][2],BG[i][2],u)}
 const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,top);gr.addColorStop(1,bot);g.fillStyle=gr;g.fillRect(0,0,W,H);
 const gw=g.createRadialGradient(560,1180,0,560,1180,620);gw.addColorStop(0,'rgba(255,214,160,0.30)');gw.addColorStop(1,'rgba(255,214,160,0)');g.fillStyle=gw;g.fillRect(0,0,W,H);
 g.fillStyle='rgba(255,255,255,0.16)';g.fillRect(0,GY,W,H-GY);
 g.strokeStyle='rgba(120,80,50,0.25)';g.lineWidth=3;g.beginPath();g.moveTo(0,GY);g.lineTo(W,GY);g.stroke();
 g.setLineDash([22,16]);g.strokeStyle='rgba(120,80,50,0.20)';g.lineWidth=2;g.beginPath();g.moveTo(0,GY+42);g.lineTo(W,GY+42);g.stroke();g.setLineDash([]);
 g.drawImage(GRAIN,0,0)}
