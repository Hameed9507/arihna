// ================= EPISODE 20: صلاة الكسوف والخسوف =================
const P=PAGES;
let INR='229,116,18';
const COLS={orange:['#E57412','#FCE8D6','229,116,18'],petrol:['#1D6A80','#DCECF1','29,106,128'],eggplant:['#5B3A6E','#EAE0F0','91,58,110']};
function setColor(c){const C=COLS[c]||COLS.orange;IN=C[0];INL=C[1];INR=C[2]}
setColor('orange');

P.forEach(p=>{p.first=p.L[0][0];const l=p.L[p.L.length-1].slice(-1)[0];p.last=DISP[l]==='ﷺ'?l+3:l;p.t0=ST[p.first]-0.2});
const CARD0=EN[EN.length-1]+1.6;
P.forEach((p,i)=>{p.t1=i<P.length-1?P[i+1].t0+0.14:CARD0});
P.forEach((p,i)=>{p.tin=i?Math.max(p.t0,P[i-1].t1-0.02):p.t0});
const byId=id=>P.find(p=>p.id===id);
const NS=9,NR=8,STEPSTART=[];for(let s=1;s<=NS;s++)STEPSTART[s]=P.find(p=>p.step===s).t0+0.2;
const TITLE={1:'حكمها ومعناها',2:'وقتها',3:'النداء والجماعة',4:'صفتها',5:'القراءة فيها',6:'إذا وافق وقت فريضة',7:'إدراك الركعة',8:'بعد الصلاة'};
const TOTAL=CARD0+3.6;
const W_=(id,k=0)=>ST[byId(id).L.flat()[k]];
const E_=id=>EN[byId(id).last];
const on=(t,t0,d=0.35)=>clamp((t-t0+0.1)/d,0,1);
const during=(t,a,b)=>on(t,a)*clamp((b-t)/0.3,0,1);
const pg=(t,id)=>during(t,byId(id).t0+0.1,byId(id).t1);
function stepAt(t){let s=0;for(let k=1;k<=NS;k++)if(t>=STEPSTART[k]-0.2)s=k;return s}
function mir(X,fn){g.save();g.translate(2*X,0);g.scale(-1,1);const r=fn();g.restore();return r}
function tinted(col,far,fn){const b=BODY,f=FAR;BODY=col;FAR=far;const r=fn();BODY=b;FAR=f;return r}
// figure faces right (mirrored) so the near hand is the right hand
function fig(pose,X,s,a=1,o={}){if(a<=0)return;if(o.rug!==false){g.save();g.translate(X,GY);g.scale(s,1);g.translate(-X,-GY);prayRug(X,1,a);g.restore()}
 mir(X,()=>drawFig(typeof pose==='string'?POS[pose]:pose,X,s,a,{heart:o.heart===undefined?0.3:o.heart}))}
const blend=(a,b,u)=>u<=0?POS[a]:u>=1?POS[b]:mixPose(POS[a],POS[b],ease(u));
function tile(x,y,w,h,top,label,on_,a,col=IN){if(a<=0)return;g.save();g.globalAlpha=a;g.shadowColor='rgba(60,40,30,0.14)';g.shadowBlur=18;g.shadowOffsetY=6;g.fillStyle=on_?col:'#FFFDF8';rr(x-w/2,y,w,h,26);g.fill();g.shadowColor='transparent';g.strokeStyle=col;g.lineWidth=4;rr(x-w/2,y,w,h,26);g.stroke();
 const c=on_?'#FFFFFF':INK;const big=/^[٠-٩]+$/.test(top);if(top)txt(top,x,y+h*(big?0.32:0.3),big?`900 ${Math.min(70,w*0.3)}px Kufi`:`900 ${Math.min(46,w*0.2)}px Taj`,c,1);
 label.split('|').forEach((l,i,A)=>txt(l,x,y+h*(top?(A.length>1?0.6:0.7):(A.length>1?0.36:0.52))+i*44,`900 ${Math.min(38,Math.max(30,w*0.15))}px Taj`,c,1));g.restore()}
function itile(x,y,w,h,lit,a){if(a<=0)return;g.save();g.globalAlpha=a;g.shadowColor='rgba(60,40,30,0.14)';g.shadowBlur=18;g.shadowOffsetY=6;g.fillStyle=lit?INL:'#FFFDF8';rr(x-w/2,y,w,h,26);g.fill();g.shadowColor='transparent';g.strokeStyle=IN;g.lineWidth=lit?6:4;rr(x-w/2,y,w,h,26);g.stroke();g.restore()}
function check(x,y,r,a,col='#2F7D4F',tk='#FFFFFF'){if(a<=0)return;g.save();g.globalAlpha=a;g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.strokeStyle=tk;g.lineWidth=r*0.22;g.lineCap='round';g.lineJoin='round';g.beginPath();g.moveTo(x-r*.42,y+r*.02);g.lineTo(x-r*.1,y+r*.34);g.lineTo(x+r*.45,y-r*.3);g.stroke();g.restore()}
function arrowL(x0,x1,y,a,col=IN){if(a<=0)return;g.save();g.globalAlpha=a;seg(g,[x0,y],[x1,y],8,col);seg(g,[x1+20,y-18],[x1,y],8,col);seg(g,[x1+20,y+18],[x1,y],8,col);g.restore()}
function glow(x,y,r,a,rgb=INR){if(a<=0)return;const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,`rgba(${rgb},${0.6*a})`);gr.addColorStop(1,`rgba(${rgb},0)`);g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
function soundArcs(x,y,a,t,dir=1){if(a<=0)return;g.save();g.strokeStyle=IN;g.lineCap='round';g.lineWidth=7;for(let k=0;k<3;k++){const p=((t||0)*0.9+k/3)%1;g.globalAlpha=a*(1-p)*0.9;g.beginPath();const r=24+p*70;g.arc(x,y,r,dir<0?Math.PI*0.78:-Math.PI*0.22,dir<0?Math.PI*1.22:Math.PI*0.22);g.stroke()}g.restore()}
function arch(x,y,w,h,col,fill,lw=8){g.beginPath();g.moveTo(x-w/2,y);g.lineTo(x-w/2,y-h+w/2);g.arc(x,y-h+w/2,w/2,Math.PI,0);g.lineTo(x+w/2,y);if(fill){g.fillStyle=fill;g.fill()}g.strokeStyle=col;g.lineWidth=lw;g.stroke()}
// ---------- small icons ----------
const CRC=document.createElement('canvas');CRC.width=CRC.height=240;
function crescent(x,y,r,a){if(a<=0)return;const c=CRC.getContext('2d');c.clearRect(0,0,240,240);c.fillStyle='#F2C14E';c.beginPath();c.arc(120,120,r,0,7);c.fill();c.globalCompositeOperation='destination-out';c.beginPath();c.arc(120+r*0.48,120-r*0.22,r*0.9,0,7);c.fill();c.globalCompositeOperation='source-over';
 g.save();g.globalAlpha=a;g.drawImage(CRC,x-120,y-120);g.restore()}
function sunIcon(x,y,r,a){if(a<=0)return;g.save();g.globalAlpha=a;glow(x,y,r*2.2,0.7,'255,200,110');g.fillStyle='#F4A83D';g.beginPath();g.arc(x,y,r,0,7);g.fill();g.restore()}
function phoneIcon(x,y,s,a){if(a<=0)return;g.save();g.globalAlpha=a;g.translate(x,y);g.scale(s,s);g.fillStyle='#3A2414';rr(-34,-58,68,116,14);g.fill();g.fillStyle='#FFF6EA';rr(-27,-48,54,92,8);g.fill();
 g.fillStyle=IN;rr(-20,-40,40,12,4);g.fill();g.fillStyle='rgba(58,36,20,0.35)';for(let k=0;k<3;k++)rr(-20,-20+k*16,40-k*8,7,3),g.fill();
 g.strokeStyle='#3A2414';g.lineWidth=3;g.beginPath();g.arc(12,26,11,0,7);g.stroke();seg(g,[12,26],[12,19],3,'#3A2414');seg(g,[12,26],[17,28],3,'#3A2414');g.restore()}
// ---------- SYMBOL: the sun, a partial eclipse, eight arcs that light one per ruling ----------
const SC=document.createElement('canvas');SC.width=SC.height=600;
function sunSym(x,y,r,cover,lit,a,o={}){if(a<=0)return;g.save();g.globalAlpha=a;
 const bright=1-0.55*cover;glow(x,y,r*2.6,0.75*bright,'255,198,110');
 const c=SC.getContext('2d');c.clearRect(0,0,600,600);const cx=300,cy=300;
 const gr=c.createRadialGradient(cx-r*0.25,cy-r*0.25,r*0.1,cx,cy,r);gr.addColorStop(0,'#FFE9A6');gr.addColorStop(1,'#F2A33A');c.fillStyle=gr;c.beginPath();c.arc(cx,cy,r,0,7);c.fill();
 if(cover>0.001){const d=2*r*(1-cover);c.save();c.beginPath();c.arc(cx,cy,r,0,7);c.clip();c.fillStyle='#6A5146';c.beginPath();c.arc(cx+d*0.86,cy-d*0.5,r*1.03,0,7);c.fill();
  const rim=c.createRadialGradient(cx+d*0.86,cy-d*0.5,r*0.9,cx+d*0.86,cy-d*0.5,r*1.03);rim.addColorStop(0,'rgba(255,220,150,0)');rim.addColorStop(1,'rgba(255,220,150,0.35)');c.fillStyle=rim;c.beginPath();c.arc(cx+d*0.86,cy-d*0.5,r*1.03,0,7);c.fill();c.restore()}
 g.drawImage(SC,x-300,y-300);
 if(o.arcs!==false){const R=r+38;for(let k=0;k<8;k++){const a0=-Math.PI/2+k*Math.PI/4+0.09,a1=a0+Math.PI/4-0.18;const l=clamp(lit-k,0,1);
  g.lineCap='round';g.lineWidth=13;g.strokeStyle='rgba(205,180,150,0.55)';g.beginPath();g.arc(x,y,R,a0,a1);g.stroke();
  if(l>0){g.strokeStyle=IN;g.beginPath();g.arc(x,y,R,a0,a0+(a1-a0)*l);g.stroke();if(o.pulse===k){g.globalAlpha=a*0.5*(0.5+0.5*Math.sin((o.t||0)*6));g.lineWidth=24;g.beginPath();g.arc(x,y,R,a0,a1);g.stroke();g.globalAlpha=a}}}}
 g.restore()}
const litAt=t=>{let n=0;for(let k=1;k<=NR;k++)n+=clamp((t-STEPSTART[k]-0.3)/0.6,0,1);return t>=STEPSTART[9]?8:n};
function coverAt(t){const q0=W_('q',0);let c=0.3*ease((t-q0)/1.6)+0.25*clamp((t-STEPSTART[1])/(STEPSTART[4]-STEPSTART[1]),0,1);
 const k0=W_('8a',7),k1=E_('8a');return c*(1-ease((t-k0)/(k1-k0)))}
// ---------- mosque wall with mihrab (on the right, the qiblah) ----------
function qiblaWall(x,yb,s,a){if(a<=0)return;g.save();g.globalAlpha=a;g.fillStyle='rgba(60,40,20,0.10)';g.beginPath();g.ellipse(x,yb+4,180*s,12*s,0,0,7);g.fill();
 g.fillStyle='#E9D3AE';rr(x-150*s,yb-420*s,300*s,420*s,12*s);g.fill();arch(x,yb,150*s,300*s,'#C9A676','#FFF3DC',8*s);
 g.fillStyle=IN;rr(x-160*s,yb-436*s,320*s,18*s,6*s);g.fill();g.restore()}
// ---------- prayer with keyframes, calm: at least two seconds a posture ----------
function keyframes(L){const K=[];let last=-1e9;for(const [c,p] of L){const tt=Math.max(c,last+2.0);K.push([tt,p]);last=tt}return K}
function poseAt(t,K){if(t<K[0][0])return POS[K[0][1]];let i=0;while(i+1<K.length&&K[i+1][0]<=t)i++;if(i===0)return POS[K[0][1]];return blend(K[i-1][1],K[i][1],(t-K[i][0])/0.8)}
let K4,K7a,K7b;
function initKF(){const s9=W_('4d',9);
 K4=keyframes([[STEPSTART[4]-0.3,'DOWN'],[W_('4b',0),'TAKBIR'],[W_('4b',2),'CHEST'],[W_('4b',6),'RUKU'],[W_('4c',1),'CHEST'],[W_('4d',1),'RUKU'],[W_('4d',7),'CHEST'],[s9,'SUJUD'],[s9+2.4,'JALSA'],[s9+4.8,'SUJUD'],[s9+7.2,'CHEST']]);
 K7a=keyframes([[STEPSTART[7]-0.3,'CHEST'],[W_('7a',3),'RUKU']]);
 K7b=keyframes([[W_('7b',6),'TAKBIR'],[W_('7b',6)+2.0,'RUKU'],[Math.max(W_('7b',11),W_('7b',6)+3.8)+0.5,'CHEST']])}
// ruku bars: each rak'ah has two, each shorter than the one before
function rukuRow(y,lab,ws,lit,a,o={}){if(a<=0)return;g.save();g.globalAlpha=a;g.fillStyle='#FFFDF8';rr(110,y-40,860,80,30);g.fill();g.strokeStyle=IN;g.lineWidth=3;rr(110,y-40,860,80,30);g.stroke();g.restore();
 txt(lab,860,y+2,'900 34px Taj',INK,a);let x=720;ws.forEach((w,k)=>{const l=clamp(lit-k,0,1);g.save();g.globalAlpha=a;g.fillStyle='#F3E7D8';rr(x-w,y-20,w,40,20);g.fill();if(l>0){g.globalAlpha=a*l;glow(x-w/2,y,w*0.7,0.35);g.fillStyle=IN;rr(x-w,y-20,w,40,20);g.fill()}g.restore();txt('ركوع',x-w/2,y+2,'900 26px Taj',l>0.5?'#FFFFFF':SUB,a);x-=w+26})}
// ---------- stage ----------
const SX=540,SY=1290,SR=100;
function drawStage(t){const s=stepAt(t),end=clamp((CARD0+0.2-t)/0.4,0,1);
 const cov=coverAt(t),lit=litAt(t);
 g.save();g.fillStyle=`rgba(70,45,30,${0.10*cov})`;g.fillRect(0,0,W,H);g.restore();
 seg(g,[0,GY],[W,GY],3,'rgba(120,80,50,0.22)');
 const sA=k=>clamp((t-STEPSTART[k]+0.3)/0.45,0,1)*(k<NS?clamp((STEPSTART[k+1]-0.25-t)/0.3,0,1):end);
 // symbol: big in the opening, smaller afterwards; hidden whenever someone prays
 const hide=(s===4||s===7)?1:Math.max(pg(t,'3b'),s===3?0:0);
 if(s===0){const a0=clamp((STEPSTART[1]-0.25-t)/0.3,0,1);sunSym(540,1180,150,cov,0,a0,{arcs:t>byId('a1').t0});
  const q=a0*pg(t,'qq');if(q>0){tile(740,700,300,150,'','ركوع واحد؟',0,q*on(t,W_('qq',10),0.4));tile(340,700,300,150,'','ركوعان؟',0,q*on(t,W_('qq',10)+0.4,0.4))}
  badge('ثمانية أحكام',540,GY+70,a0*on(t,W_('a1',2)),40);return}
 const sa=(1-hide)*end*(s===5?on(t,STEPSTART[5]+0.2,0.5):s===8?on(t,STEPSTART[8]+0.2,0.5):1);if(sa>0){const pk=s>=1&&s<=8?s-1:-1;sunSym(SX,SY,SR,cov,lit,sa,{pulse:on(t,STEPSTART[s]+0.3,1)<1?pk:-1,t})}
 let a;
 // ----- 1: a confirmed sunnah; two signs -----
 if((a=sA(1))>0){badge('سنة مؤكدة',540,1040,a*on(t,W_('1a',2)),40);check(700,1040,28,a*on(t,W_('1a',3),0.4))}
 // ----- 2: when it is seen in the town, not a forecast -----
 if((a=sA(2))>0){const y=905,w=360,h=232;const t1=a*on(t,W_('2a',2),0.4);
  if(t1>0){g.save();g.globalAlpha=t1;g.fillStyle=on(t,W_('2a',2))>0.5?INL:'#FFFDF8';rr(740-w/2,y,w,h,28);g.fill();g.strokeStyle=IN;g.lineWidth=4;rr(740-w/2,y,w,h,28);g.stroke();g.restore();
   sunSym(740,y+76,44,0.45,0,t1,{arcs:false});txt('شوهد الكسوف',740,y+h-74,'900 32px Taj',IN,t1);txt('في البلد',740,y+h-32,'900 32px Taj',IN,t1);check(740+w/2-22,y+22,26,t1)}
  const t2=a*on(t,W_('2b',3),0.4);if(t2>0){g.save();g.globalAlpha=t2;g.fillStyle='#FFFDF8';rr(340-w/2,y,w,h,28);g.fill();g.strokeStyle='#B9A58F';g.lineWidth=4;rr(340-w/2,y,w,h,28);g.stroke();g.restore();
   phoneIcon(340,y+80,0.9,t2);txt('خبر الموعد',340,y+h-74,'900 32px Taj',INK,t2);txt('وحده لا يكفي',340,y+h-32,'900 32px Taj',INK,t2)}}
 // ----- 3: the call, no adhan or iqamah; in congregation in the mosque -----
 if((a=sA(3))>0){const p1=a*pg(t,'3a');
  tile(830,900,250,160,'','الصلاة|جامعة',on(t,W_('3a',2))>0.5,p1*on(t,W_('3a',2),0.4));tile(540,900,250,160,'لا','أذان',false,p1*on(t,W_('3a',5),0.4));tile(250,900,250,160,'لا','إقامة',false,p1*on(t,W_('3a',7),0.4));
  const p2=a*pg(t,'3b');if(p2>0){qiblaWall(930,GY,0.62,p2);fig('CHEST',700,0.5,p2,{heart:0.4,rug:false});tinted('#7A4626','#5C3219',()=>[540,380,220].forEach(x=>fig('CHEST',x,0.48,p2,{heart:0.15,rug:false})));
   carpet(150,820,p2);badge('جماعة',540,1010,p2*on(t,W_('3b',3)),36)}}
 // ----- 4: two rak'ahs, two recitations and two rukus in each, each shorter -----
 if((a=sA(4))>0){const ra=a*(1-on(t,byId('4f').t0,0.4));
  const r1=(t>=K4[3][0]?1:0)+(t>=K4[5][0]?1:0),r2=on(t,W_('4e',12),0.5)+on(t,W_('4e',12)+0.8,0.5);
  const fr=clamp((t-K4[3][0])/0.6,0,1)+clamp((t-K4[5][0])/0.6,0,1);
  rukuRow(1040,'الركعة الأولى',[190,140],fr,ra*on(t,byId('4b').t0));rukuRow(1130,'الركعة الثانية',[110,80],r2,ra*on(t,byId('4e').t0+0.2));
  fig(poseAt(t,K4),540,0.6,a,{heart:0.4});
  const fa=a*on(t,byId('4f').t0+0.1);if(fa>0){tile(740,800,300,150,'','ركوع واحد؟',0,fa);const lt=on(t,W_('4f',3),0.4);const pul=0.75+0.25*Math.sin(t*5);glow(340,875,220,fa*lt*pul);tile(340,800,300,150,'','ركوعان؟',lt>0.5,fa);check(340+128,812,26,fa*lt);
   badge('جواب السؤال',340,990,fa*lt,32,'#FFFFFF',IN)}}
 // ----- 5: aloud, by night and by day -----
 if((a=sA(5))>0){const y=840,w=300,h=210;
  itile(320,y,w,h,on(t,W_('5a',5))>0.5,a*on(t,W_('5a',5),0.4));sunIcon(320,y+80,36,a*on(t,W_('5a',5),0.4));txt('نهارًا',320,y+h-40,'900 36px Taj',on(t,W_('5a',5))>0.5?IN:INK,a*on(t,W_('5a',5),0.4));
  itile(760,y,w,h,on(t,W_('5a',4))>0.5,a*on(t,W_('5a',4),0.4));crescent(760,y+80,38,a*on(t,W_('5a',4),0.4));txt('ليلًا',760,y+h-40,'900 36px Taj',on(t,W_('5a',4))>0.5?IN:INK,a*on(t,W_('5a',4),0.4));
  soundArcs(540,y+100,a*on(t,W_('5a',1)),t,1);soundArcs(540,y+100,a*on(t,W_('5a',1)),t,-1)}
 // ----- 6: the obligatory prayer first, then the eclipse prayer if it remains -----
 if((a=sA(6))>0){const y=880,w=330,h=200;const p1=a*pg(t,'6a');
  if(p1>0){tile(740,y,w,h,'','',0,p1*on(t,W_('6a',4),0.4));crescent(740,y+74,34,p1*on(t,W_('6a',4),0.4));txt('وقت العشاء',740,y+h-44,'900 34px Taj',INK,p1*on(t,W_('6a',4),0.4));
   tile(340,y,w,h,'','',0,p1*on(t,W_('6a',9),0.4));sunIcon(340,y+74,30,p1*on(t,W_('6a',9),0.4));txt('وقت العصر',340,y+h-44,'900 34px Taj',INK,p1*on(t,W_('6a',9),0.4))}
  const p2=a*on(t,byId('6b').t0+0.1);if(p2>0){tile(760,y,w,h,'١','الفريضة أولًا',true,p2);arrowL(570,520,y+h/2,p2*on(t,ST[byId('6b').last]-0.3));tile(320,y,w,h,'٢','صلاة الكسوف|إن بقي',false,p2*on(t,ST[byId('6b').last]-0.3,0.4))}}
 // ----- 7: the rak'ah is caught with the first ruku -----
 if((a=sA(7))>0){const A1=a*clamp((byId('7b').t0+0.2-t)/0.3,0,1);
  if(A1>0){fig(poseAt(t,K7a),780,0.56,A1,{heart:0.3});fig(poseAt(t,K7a),360,0.56,A1,{heart:0.45});badge('الإمام',780,GY+82,A1,34);badge('أنت',360,GY+82,A1,34,GOLD);
   const l=on(t,W_('7a',4),0.4);badge('الركوع الأول',780,1150,A1*l,30,'#FFFFFF',IN);check(360,1180,28,A1*on(t,E_('7a'),0.4))}
  const A2=a*on(t,byId('7b').t0+0.1);if(A2>0){const salam=on(t,Math.max(W_('7b',11),W_('7b',6)+3.8),1.0);
   fig('RUKU',780,0.56,A2*(1-salam),{heart:0.3});badge('الإمام',780,GY+82,A2*(1-salam),34);badge('الركوع الثاني',780,1150,A2*(1-salam)*on(t,W_('7b',5),0.4),30,'#FFFFFF',IN);
   const m=A2*on(t,W_('7b',6),0.4);fig(poseAt(t,K7b),360,0.56,m,{heart:0.45});badge('أنت',360,GY+82,m,34,GOLD);
   const b=A2*on(t,W_('7b',13),0.4);if(b>0){g.save();g.globalAlpha=b;g.fillStyle='#FFFDF8';rr(120,1010,480,80,30);g.fill();g.strokeStyle=IN;g.lineWidth=3;rr(120,1010,480,80,30);g.stroke();g.restore();
    txt('ركعة كاملة',505,1052,'900 30px Taj',INK,b);const l1=on(t,W_('7b',15),0.4),l2=on(t,W_('7b',15)+0.6,0.4);[[350,110,l1],[215,90,l2]].forEach(([x,w,l])=>{g.save();g.globalAlpha=b;g.fillStyle=l>0.5?IN:'#F3E7D8';rr(x-w/2,1032,w,40,20);g.fill();g.restore();txt('ركوع',x,1053,'900 24px Taj',l>0.5?'#FFFFFF':SUB,b)})}
   check(360,1180,28,A2*on(t,E_('7b')+0.05,0.4))}}
 // ----- 8: not repeated; takbir, du'a, dhikr and charity until it clears -----
 if((a=sA(8))>0){const y=1000,w=210,h=130;[['التكبير',10,885],['الدعاء',11,655],['الذكر',12,425],['الصدقة',13,195]].forEach(([l,k,x])=>tile(x,y,w,h,'',l,on(t,W_('8a',k))>0.5,a*on(t,W_('8a',k),0.4)));
  badge('لا تُعاد الصلاة',540,950,a*during(t,W_('8a',6),W_('8a',10)),30,'#FFFFFF',INK)}
}
// ---------- static title pill (not spoken) ----------
function drawTitle(t){const s=stepAt(t);const T_=TITLE[s];if(!T_)return;const fa=clamp((CARD0-t)/0.3,0,1)*clamp((t-STEPSTART[s]+0.1)/0.3,0,1)*(s<NS?clamp((STEPSTART[s+1]-0.25-t)/0.3,0,1):1);if(fa<=0)return;
 const y=479;g.font='900 46px Taj';const w=g.measureText(T_).width;g.save();g.globalAlpha=fa;g.fillStyle=INL;rr(540-w/2-40,y-38,w+80,76,38);g.fill();g.restore();txt(T_,540,y+2,'900 46px Taj',IN,fa)}
// ---------- COVER ----------
function drawCover(t,a){if(a<=0)return;g.save();g.globalAlpha=a;
 const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#F6EFE8');gr.addColorStop(1,'#F2E3CB');g.fillStyle=gr;g.fillRect(0,0,W,H);
 g.fillStyle='rgba(70,45,30,0.05)';g.fillRect(0,0,W,H);
 g.fillStyle='rgba(255,255,255,0.18)';g.fillRect(0,GY,W,H-GY);g.drawImage(GRAIN,0,0);
 const br=1+0.012*Math.sin(t*3);g.save();g.translate(540,215);g.scale(br,br);txt('أرِحنا بها',0,0,'700 190px Amiri',IN,1);g.restore();
 txt('رواه أبو داود',540,385,'700 32px Taj',SUB,1);
 g.font='900 64px Taj';const sw=g.measureText('سلسلة في أحكام الصلاة').width;g.fillStyle='rgba(240,150,70,0.38)';rr(540-sw/2-14,498,sw+28,30,15);g.fill();
 txt('سلسلة في أحكام الصلاة',540,483,'900 64px Taj',INK,1);
 txt('الحلقة العشرون',540,592,'900 42px Taj',SUB,1);
 g.font='900 64px Taj';const cw=g.measureText('صلاة الكسوف والخسوف').width+150;g.shadowColor='rgba(60,40,30,0.3)';g.shadowBlur=24;g.shadowOffsetY=8;g.fillStyle=IN;rr(540-cw/2,640,cw,108,54);g.fill();g.shadowColor='transparent';
 txt('صلاة الكسوف والخسوف',540,696,'900 64px Taj','#FFFFFF',1);
 txt('صفتها وأهم أحكامها',540,800,'900 40px Taj',INK,1);
 g.font='900 32px Taj';const nw=g.measureText('نسخة تعليمية').width+50;g.strokeStyle=IN;g.lineWidth=3;g.fillStyle='#FFFFFF';rr(540-nw/2,850,nw,58,29);g.fill();g.stroke();txt('نسخة تعليمية',540,880,'900 32px Taj',IN,1);
 seg(g,[0,GY],[W,GY],3,'rgba(120,80,50,0.22)');sunSym(720,1110,118,0.42,0,1,{arcs:false});drawFig(POS.DOWN,300,0.56,1,{heart:0.5});
 g.restore()}
// ---------- CLOSING ----------
const NEXT='صلاة الجنازة';
function drawCard(t){const a=clamp((t-CARD0)/0.5,0,1);if(a<=0)return;g.save();g.globalAlpha=a;
 txt('الحلقة القادمة',540,560,'900 52px Taj',SUB,1);
 g.font='900 62px Taj';const cw=g.measureText(NEXT).width+120;g.shadowColor='rgba(60,40,30,0.25)';g.shadowBlur=20;g.shadowOffsetY=6;g.fillStyle=IN;rr(540-cw/2,630,cw,128,64);g.fill();g.shadowColor='transparent';txt(NEXT,540,697,'900 62px Taj','#FFFFFF',1);g.restore()}
// ---------- RENDER ----------
const IBNBAZ='أفتى بذلك الشيخ ابن باز';
const ATTR=[['q','q','القصة في صحيح البخاري'],['1a','1b',IBNBAZ],['2a','2b','الشيخ ابن باز والموسوعة الفقهية'],['3a','3a','النداء في صحيح البخاري والموسوعة الفقهية'],['3b','3b','الموسوعة الفقهية'],
 ['4a','4e','الصفة في صحيح البخاري'],['4f','4f','أصح ما ورد في صفتها كما قال الشيخ ابن باز'],['5a','5a',IBNBAZ],['6a','6b',IBNBAZ],['7a','7b',IBNBAZ],['8a','8a',IBNBAZ]];
function render(T){
 if(!GRAIN){makeGrain();precompute()}
 const t=T;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.clearRect(0,0,W,H);
 drawBG(t);const s=stepAt(t);
 if(s>0&&s<=NR){const fa=clamp((CARD0-t)/0.3,0,1)*(s===1?clamp((t-byId('a1').t1-0.05)/0.25,0,1):1),ap=eob((t-Math.max(STEPSTART[s]-0.2,s===1?byId('a1').t1+0.05:0))/0.45);
  g.save();g.translate(540,280);g.scale(0.7+0.3*ap,0.7+0.3*ap);txt(ar(s),0,0,'900 140px Kufi',IN,clamp(ap,0,1)*fa);g.restore();txt('من ٨',540,385,'900 38px Taj',SUB,fa)}
 drawTitle(t);
 drawStage(t);
 for(const p of P){if(t<p.t0||t>p.t1+0.1)continue;const y0=p.step===0?300:560;drawPage(p,t,y0)}
 let src=null,sa=0;for(const p of P){if(p.src&&t>=ST[p.last]+0.25&&t<p.t1+0.05){src=p.src;sa=clamp((t-ST[p.last]-0.25)/0.3,0,1)*clamp((p.t1+0.05-t)/0.3,0,1)}}
 const by=1630;
 if(src){txt(src,540,by,'700 34px Taj',SUB,sa)}
 else for(const [a,b,tx] of ATTR){const v=during(t,byId(a).t0+0.3,byId(b).t1);if(v>0)txt(tx,540,by,'700 34px Taj',SUB,v)}
 drawCover(t,t<OFF?1:clamp(1-(t-OFF)/0.35,0,1));
 drawCard(t);
}
window.render=render;window.TOTAL=TOTAL;window.setColor=setColor;window.INFO={ST:ST,EN:EN,STEPSTART,CARD0,TOTAL,PAGES:PAGES.map(p=>[p.id,p.t0,p.t1]),
 SWISH:P.filter(p=>p.k==='t').map(p=>p.t0+0.2),PAPER:P.filter(p=>p.k==='d').map(p=>p.t0+0.2),
 TAPS:(initKF(),[...K4.slice(1),...K7b].map(k=>k[0]))};
const BG=[[0,'#F7EFE4','#EEDDC2'],[STEPSTART[1],'#F8F1E6','#F0E0C6'],[STEPSTART[2],'#FBF4E8','#F2E4CB'],[STEPSTART[3],'#F6F1EA','#EDE2D2'],[STEPSTART[4],'#F8F2EA','#EEE4D6'],[STEPSTART[5],'#F5F2EC','#EAE3DA'],[STEPSTART[6],'#F8F1E8','#EFE2D0'],[STEPSTART[7],'#F6F3EA','#ECE5D5'],[STEPSTART[8],'#F9F3E6','#F1E4CC'],[STEPSTART[9],'#FBF5EA','#F3E7D2']];
function hex(c){if(c[0]!=='#')return c.match(/[\d.]+/g).slice(0,3).map(Number);return [parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)]}
function mixc(a,b,t){const A=hex(a),B=hex(b);return 'rgb('+A.map((v,i)=>Math.round(lerp(v,B[i],t))).join(',')+')'}
function carpet(x0,x1,a,y=GY){if(a<=0)return;g.save();g.globalAlpha=a;g.fillStyle='#B5483F';rr(x0,y-8,x1-x0,14,6);g.fill();g.fillStyle='rgba(255,230,190,0.55)';for(let x=x0+16;x<x1-10;x+=34)g.fillRect(x,y-4,14,4);g.restore()}
let GRAIN=null;
function makeGrain(){const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');const im=x.createImageData(W,H);const r=rng(7);for(let i=0;i<im.data.length;i+=4){const v=r()*255;im.data[i]=im.data[i+1]=im.data[i+2]=v;im.data[i+3]=10}x.putImageData(im,0,0);GRAIN=c}
function drawBG(t){let i=0;while(i+1<BG.length&&BG[i+1][0]<=t)i++;let top=BG[i][1],bot=BG[i][2];
 if(i>0){const u=ease((t-BG[i][0])/0.9);top=mixc(BG[i-1][1],BG[i][1],u);bot=mixc(BG[i-1][2],BG[i][2],u)}
 const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,top);gr.addColorStop(1,bot);g.fillStyle=gr;g.fillRect(0,0,W,H);
 const gw=g.createRadialGradient(560,1180,0,560,1180,620);gw.addColorStop(0,'rgba(255,214,160,0.30)');gw.addColorStop(1,'rgba(255,214,160,0)');g.fillStyle=gw;g.fillRect(0,0,W,H);
 g.fillStyle='rgba(255,255,255,0.16)';g.fillRect(0,GY,W,H-GY);
 g.drawImage(GRAIN,0,0)}
