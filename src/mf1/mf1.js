// ================= مفتاح الصلاة ١: شروط الوضوء =================
const P=PAGES;
IN='#007BE0';INL='#DDEFFC';const WAT='#0090FF',WATL='#CFE7FA';let INR='0,144,255';
const GOLDD='#B9822A',KEYL='#F5DFA6';
P.forEach(p=>{p.first=p.L[0][0];const l=p.L[p.L.length-1].slice(-1)[0];p.last=DISP[l]==='ﷺ'?l+3:l;p.t0=ST[p.first]-0.2});
const CARD0=EN[EN.length-1]+1.4;
P.forEach((p,i)=>{p.t1=i<P.length-1?P[i+1].t0+0.14:CARD0});
P.forEach((p,i)=>{p.tin=i?Math.max(p.t0,P[i-1].t1-0.02):p.t0});
const byId=id=>P.find(p=>p.id===id);
const NS=11,NR=10,STEPSTART=[];for(let s=1;s<=NS;s++)STEPSTART[s]=P.find(p=>p.step===s).t0+0.2;
const TOTAL=CARD0+3.4;
const W_=(id,k=0)=>ST[byId(id).L.flat()[k]];
const E_=id=>EN[byId(id).last];
const on=(t,t0,d=0.35)=>clamp((t-t0+0.1)/d,0,1);
const during=(t,a,b)=>on(t,a)*clamp((b-t)/0.3,0,1);
const pg=(t,id)=>during(t,byId(id).t0+0.1,byId(id).t1);
function stepAt(t){let s=0;for(let k=1;k<=NS;k++)if(t>=STEPSTART[k]-0.2)s=k;return s}
function mir(X,fn){g.save();g.translate(2*X,0);g.scale(-1,1);const r=fn();g.restore();return r}
function tinted(col,far,fn){const b=BODY,f=FAR;BODY=col;FAR=far;const r=fn();BODY=b;FAR=f;return r}
// figure faces right (mirrored) so the near hand is the right hand; returns the near hand in world coords
function fig(pose,X,s,a=1,o={}){if(a<=0)return null;const r=mir(X,()=>drawFig(typeof pose==='string'?POS[pose]:pose,X,s,a,{heart:o.heart===undefined?0.3:o.heart}));const h=r.M(r.S.AN[1]);return [2*X-h[0],h[1]]}
function glow(x,y,r,a,rgb=INR){if(a<=0)return;const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,`rgba(${rgb},${0.55*a})`);gr.addColorStop(1,`rgba(${rgb},0)`);g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
function check(x,y,r,a,col='#2F7D4F',tk='#FFFFFF'){if(a<=0)return;g.save();g.globalAlpha=a;g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.strokeStyle=tk;g.lineWidth=r*0.22;g.lineCap='round';g.lineJoin='round';g.beginPath();g.moveTo(x-r*.42,y+r*.02);g.lineTo(x-r*.1,y+r*.34);g.lineTo(x+r*.45,y-r*.3);g.stroke();g.restore()}
function cross(x,y,r,a,col='#B8473A'){if(a<=0)return;g.save();g.globalAlpha=a;g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.strokeStyle='#FFF';g.lineWidth=r*0.22;g.lineCap='round';g.beginPath();g.moveTo(x-r*.36,y-r*.36);g.lineTo(x+r*.36,y+r*.36);g.moveTo(x+r*.36,y-r*.36);g.lineTo(x-r*.36,y+r*.36);g.stroke();g.restore()}
function arrowL(x0,x1,y,a,col=IN){if(a<=0)return;g.save();g.globalAlpha=a;seg(g,[x0,y],[x1,y],8,col);seg(g,[x1+20,y-18],[x1,y],8,col);seg(g,[x1+20,y+18],[x1,y],8,col);g.restore()}
function card(x,y,w,h,a,lit=false,col=IN){if(a<=0)return;g.save();g.globalAlpha=a;g.shadowColor='rgba(30,60,90,0.14)';g.shadowBlur=18;g.shadowOffsetY=6;g.fillStyle=lit?INL:'#FFFFFF';rr(x-w/2,y,w,h,26);g.fill();g.shadowColor='transparent';g.strokeStyle=col;g.lineWidth=lit?5:3.5;rr(x-w/2,y,w,h,26);g.stroke();g.restore()}
// ---------- icons ----------
function drop(x,y,s,a,col=WAT){if(a<=0)return;g.save();g.globalAlpha=a;g.translate(x,y);g.scale(s,s);g.fillStyle=col;g.beginPath();g.moveTo(0,-72);g.bezierCurveTo(0,-72,-48,-8,-48,20);g.arc(0,20,48,Math.PI,0,true);g.bezierCurveTo(48,-8,0,-72,0,-72);g.fill();
 g.strokeStyle='rgba(255,255,255,0.85)';g.lineWidth=7;g.lineCap='round';g.beginPath();g.arc(0,20,30,Math.PI*0.62,Math.PI*0.95);g.stroke();g.restore()}
function mosque(x,y,s,a){if(a<=0)return;g.save();g.globalAlpha=a;g.translate(x,y);g.scale(s,s);g.fillStyle=WAT;
 rr(-90,-40,180,80,8);g.fill();g.beginPath();g.arc(0,-40,62,Math.PI,0);g.fill();rr(-4,-124,8,26,3);g.fill();
 rr(96,-150,30,190,6);g.fill();g.beginPath();g.arc(111,-150,17,Math.PI,0);g.fill();
 g.fillStyle='#FFFFFF';arch(0,40,46,62,'#FFFFFF','#FFFFFF',1);g.restore()}
function arch(x,y,w,h,col,fill,lw=8){g.beginPath();g.moveTo(x-w/2,y);g.lineTo(x-w/2,y-h+w/2);g.arc(x,y-h+w/2,w/2,Math.PI,0);g.lineTo(x+w/2,y);if(fill){g.fillStyle=fill;g.fill()}g.strokeStyle=col;g.lineWidth=lw;g.stroke()}
function lamp(x,y,s,a,lit){if(a<=0)return;g.save();g.globalAlpha=a;g.translate(x,y);g.scale(s,s);if(lit>0)glow(0,10,150,lit,'255,196,90');
 seg(g,[0,-110],[0,-60],4,'#8A6A4A');g.fillStyle=GOLDD;rr(-26,-62,52,14,5);g.fill();g.fillStyle=lit>0.3?'#FFE6A6':'#EFE3CC';g.beginPath();g.moveTo(-40,-48);g.lineTo(40,-48);g.lineTo(26,50);g.lineTo(-26,50);g.closePath();g.fill();
 g.strokeStyle=GOLDD;g.lineWidth=6;g.stroke();g.fillStyle=GOLDD;rr(-30,50,60,14,5);g.fill();if(lit>0.3){g.fillStyle='#FFB547';g.beginPath();g.ellipse(0,8,9,18,0,0,7);g.fill()}g.restore()}
function hourglass(x,y,s,a,p){if(a<=0)return;g.save();g.globalAlpha=a;g.translate(x,y);g.scale(s,s);g.fillStyle=GOLDD;rr(-70,-112,140,16,6);g.fill();rr(-70,96,140,16,6);g.fill();
 g.strokeStyle='#8A6A4A';g.lineWidth=6;g.beginPath();g.moveTo(-54,-96);g.lineTo(54,-96);g.lineTo(8,0);g.lineTo(54,96);g.lineTo(-54,96);g.lineTo(-8,0);g.closePath();g.fillStyle='rgba(255,255,255,0.7)';g.fill();g.stroke();
 g.fillStyle='#E7C27A';const top=1-p;g.beginPath();g.moveTo(-46*top,-10-80*top);g.lineTo(46*top,-10-80*top);g.lineTo(4,-6);g.lineTo(-4,-6);g.fill();g.beginPath();g.moveTo(-48,92);g.lineTo(48,92);g.lineTo(48*(1-p*0.6),92-70*p);g.lineTo(-48*(1-p*0.6),92-70*p);g.fill();g.restore()}
function ewer(x,y,s,a){if(a<=0)return;g.save();g.globalAlpha=a;g.translate(x,y);g.scale(s,s);g.fillStyle='#C98A3E';g.beginPath();g.ellipse(0,20,62,72,0,0,7);g.fill();rr(-22,-80,44,40,10);g.fill();g.fillStyle='#A86D2B';rr(-30,-90,60,16,6);g.fill();
 g.strokeStyle='#C98A3E';g.lineWidth=14;g.lineCap='round';g.beginPath();g.moveTo(-50,10);g.quadraticCurveTo(-96,-10,-112,-60);g.stroke();g.lineWidth=11;g.beginPath();g.arc(62,8,38,-1.2,1.2);g.stroke();
 drop(-118,-20,0.22,1);drop(-122,22,0.16,0.8);g.restore()}
function stones(x,y,s,a){if(a<=0)return;g.save();g.globalAlpha=a;g.translate(x,y);g.scale(s,s);g.fillStyle='#A9A29A';[[-70,40,34,24],[0,46,40,26],[66,40,30,22]].forEach(([u,v,rx,ry])=>{g.beginPath();g.ellipse(u,v,rx,ry,0.2,0,7);g.fill()});
 g.fillStyle='#FFFFFF';g.strokeStyle='#B8C9D6';g.lineWidth=4;rr(-58,-70,116,70,12);g.fill();g.stroke();g.fillStyle='#F7F9FB';g.beginPath();g.moveTo(-22,-70);g.quadraticCurveTo(0,-112,22,-70);g.fill();g.stroke();g.restore()}
function padlock(x,y,s,a){if(a<=0)return;g.save();g.globalAlpha=a;g.translate(x,y);g.scale(s,s);g.strokeStyle='#6E5A49';g.lineWidth=10;g.beginPath();g.arc(0,-20,24,Math.PI,0);g.stroke();g.fillStyle='#8C7158';rr(-34,-20,68,52,10);g.fill();g.fillStyle='#3A2414';g.beginPath();g.arc(0,2,7,0,7);g.fill();g.restore()}
function finger(x,y,s,a,layer,t){if(a<=0)return;g.save();g.globalAlpha=a;g.translate(x,y);g.scale(s,s);g.fillStyle='#8A5A36';rr(-46,-90,92,260,46);g.fill();g.fillStyle='#F1D9C4';rr(-30,-76,60,74,24);g.fill();
 if(layer>0){g.globalAlpha=a*layer;g.fillStyle='#C2185B';rr(-33,-80,66,80,26);g.fill();g.fillStyle='rgba(255,255,255,0.35)';rr(-20,-70,10,40,5);g.fill();g.globalAlpha=a}
 const ph=((t||0)*0.9)%1;[-14,14].forEach((u,k)=>{const q=(ph+k*0.5)%1;const yy=-230+140*Math.min(q*1.4,1);drop(u,yy,0.2,layer>0?(q<0.72?1:Math.max(0,1-(q-0.72)*4)):1)});
 if(layer>0){g.strokeStyle=WAT;g.lineWidth=4;g.lineCap='round';g.beginPath();g.moveTo(-40,-96);g.lineTo(-58,-110);g.moveTo(40,-96);g.lineTo(58,-110);g.stroke()}g.restore()}
function blob(x,y,s,a,col,seed){if(a<=0)return;g.save();g.globalAlpha=a;g.translate(x,y);g.scale(s,s);const r=rng(seed);g.fillStyle=col;g.beginPath();for(let k=0;k<=10;k++){const an=k/10*Math.PI*2,rad=58+r()*20;const px=Math.cos(an)*rad*1.25,py=Math.sin(an)*rad*0.8;k?g.lineTo(px,py):g.moveTo(px,py)}g.closePath();g.fill();g.restore()}
function minaret(x,y,s,a,t){if(a<=0)return;g.save();g.globalAlpha=a;g.translate(x,y);g.scale(s,s);g.fillStyle=WAT;rr(-22,-150,44,170,6);g.fill();g.fillStyle=IN;rr(-34,-96,68,14,5);g.fill();g.fillStyle=WAT;g.beginPath();g.arc(0,-150,24,Math.PI,0);g.fill();rr(-3,-188,6,20,2);g.fill();
 g.strokeStyle=IN;g.lineCap='round';g.lineWidth=7;for(let k=0;k<3;k++){const p=((t||0)*0.8+k/3)%1;g.globalAlpha=a*(1-p);[1,-1].forEach(d=>{g.beginPath();g.arc(0,-120,40+p*60,d>0?-0.5:Math.PI-0.5,d>0?0.5:Math.PI+0.5);g.stroke()})}g.restore()}
function miniRug(x,y,s,a){if(a<=0)return;g.save();g.globalAlpha=a;g.translate(x,y);g.scale(s,s);g.fillStyle='#9E3A2E';rr(-60,-90,120,180,10);g.fill();g.strokeStyle='rgba(255,230,200,0.6)';g.lineWidth=4;rr(-46,-76,92,152,6);g.stroke();arch(0,-6,60,70,'rgba(255,230,200,0.7)',null,4);g.restore()}
function bubble(x,y,s,a,x_){if(a<=0)return;g.save();g.globalAlpha=a;g.translate(x,y);g.scale(s,s);g.fillStyle='#FFFFFF';g.strokeStyle='#9FB3C4';g.lineWidth=4;rr(-90,-60,180,100,40);g.fill();g.stroke();g.beginPath();g.moveTo(40,38);g.lineTo(70,74);g.lineTo(10,40);g.fillStyle='#FFFFFF';g.fill();
 g.fillStyle='rgba(58,36,20,0.35)';for(let k=0;k<3;k++){rr(-58+k*44,-14,30,10,5);g.fill()}g.restore();if(x_>0)cross(x+80*s,y-60*s,26,a*x_)}
// ---------- SYMBOL: the key with ten teeth ----------
const TH=[48,32,58,40,52,34,60,44,30,54];
function keySym(x,y,s,lit,a,o={}){if(a<=0)return;g.save();g.globalAlpha=a;g.translate(x,y);if(o.rot)g.rotate(o.rot);g.scale(o.flip?-s:s,s);
 const all=o.full||0;if(all>0)glow(0,20,420,0.8*all,'0,144,255');
 // teeth (k=0 nearest the bow, on the right)
 for(let k=0;k<10;k++){const tx=128-k*42,h=TH[k];const l=clamp(lit-k,0,1);
  if(o.missing===k){g.save();if(o.big){g.globalAlpha=a*0.9;g.strokeStyle='#C0503F';g.lineWidth=5;g.beginPath();g.arc(tx,10+h/2,h*0.95,0,7);g.stroke()}g.setLineDash([8,7]);g.strokeStyle='#C0503F';g.lineWidth=o.big?6:4;g.globalAlpha=a*(0.6+0.4*Math.sin((o.t||0)*7));rr(tx-14,14,28,h,6);g.stroke();g.restore();continue}
  g.fillStyle=o.plain?GOLD:KEYL;rr(tx-14,10,28,h+4,6);g.fill();
  if(l>0){g.save();g.globalAlpha=a*l;glow(tx,10+h/2,60,0.9);g.fillStyle=WAT;rr(tx-14,10,28,h+4,6);g.fill();g.restore()}
  if(o.pulse===k){g.save();g.globalAlpha=a*0.45*(0.5+0.5*Math.sin((o.t||0)*6));g.strokeStyle=WAT;g.lineWidth=6;rr(tx-20,6,40,h+14,9);g.stroke();g.restore()}}
 // shaft and tip
 g.fillStyle=GOLD;rr(-280,-17,460,34,14);g.fill();g.fillStyle='rgba(255,255,255,0.35)';rr(-270,-12,440,8,4);g.fill();
 // bow
 g.fillStyle=GOLD;g.beginPath();g.arc(232,0,70,0,7);g.fill();g.globalCompositeOperation='destination-out';g.beginPath();g.arc(240,0,32,0,7);g.fill();g.globalCompositeOperation='source-over';
 g.strokeStyle=GOLDD;g.lineWidth=5;g.beginPath();g.arc(232,0,70,0,7);g.stroke();g.beginPath();g.arc(240,0,32,0,7);g.stroke();
 g.fillStyle=GOLDD;rr(160,-24,24,48,6);g.fill();
 g.restore()}
const litAt=t=>{let n=0;for(let k=1;k<=NR;k++)n+=clamp((t-STEPSTART[k]-0.3)/0.6,0,1);return t>=STEPSTART[11]?10:n};
// ---------- mosque door (closed) ----------
function door(x,yb,s,a){if(a<=0)return;g.save();g.globalAlpha=a;g.fillStyle='rgba(30,60,90,0.10)';g.beginPath();g.ellipse(x,yb+4,190*s,12*s,0,0,7);g.fill();
 g.fillStyle='#EADFC9';rr(x-190*s,yb-640*s,380*s,640*s,12*s);g.fill();
 arch(x,yb,300*s,540*s,'#D9822B','#A8703C',14*s);g.strokeStyle='#8E5A2E';g.lineWidth=4*s;for(let u=-90;u<=90;u+=60){g.beginPath();g.moveTo(x+u*s,yb);g.lineTo(x+u*s,yb-(u===-90||u===90?380:460)*s);g.stroke()}
 g.fillStyle=GOLDD;g.beginPath();g.arc(x-96*s,yb-250*s,12*s,0,7);g.fill();g.fillStyle='#3A2414';g.beginPath();g.arc(x-96*s,yb-250*s,6*s,0,7);g.fill();rr(x-99*s,yb-250*s,6*s,18*s,2);g.fill();g.restore()}
// ---------- poses ----------
POS.REACH=Object.assign({},POS.DOWN,{hN:[-150,330],pal:180});
POS.CHILD=Object.assign({},POS.DOWN);
// ---------- stage ----------
const KX=540,KY=990,KS=0.58;
function drawStage(t){const s=stepAt(t),end=clamp((CARD0+0.2-t)/0.4,0,1);
 const lit=litAt(t);
 const sA=k=>clamp((t-STEPSTART[k]+0.3)/0.45,0,1)*(k<NS?clamp((STEPSTART[k+1]-0.25-t)/0.3,0,1):end);
 if(s===0){const a0=clamp((STEPSTART[1]-0.25-t)/0.3,0,1);
  // opening: a key short of one tooth does not turn
  const qa=a0*clamp((byId('rs').t0+0.2-t)/0.3,0,1);
  const zin=on(t,W_('q',7),0.4)*clamp((W_('q',10)-t)/0.4,0,1);
  if(qa>0){const dim=1-0.75*zin;door(760,GY,0.8,qa*dim);
   const tryT=W_('q',5),rot=t>tryT&&t<tryT+1.6?0.07*Math.sin((t-tryT)*14)*clamp((tryT+1.6-t)/0.4,0,1):0;
   const h=fig('REACH',430,0.56,qa*dim,{heart:0.2});if(h)keySym(h[0]+80,h[1],0.3,0,qa*dim,{missing:6,flip:1,rot,t});
   if(zin>0){g.save();g.globalAlpha=zin;g.fillStyle='rgba(255,255,255,0.65)';rr(90,880,900,320,40);g.fill();g.restore();keySym(560,1010,1.15,0,zin,{missing:6,t,big:1});
    badge('ينقصه سنّ واحد',540,1150,zin,34,'#FFFFFF','#C0503F')}}
  // the hadith: purification is the key
  const ha=a0*during(t,byId('d1').t0+0.1,byId('a1').t0+0.1);
  if(ha>0){drop(760,1180,1.1,ha*on(t,W_('d1',2),0.4));arrowL(600,540,1190,ha*on(t,W_('d1',2)+0.3,0.4));keySym(320,1190,0.6,0,ha*on(t,W_('d1',2)+0.5,0.4),{plain:1})}
  // ten conditions: the key with ten teeth, none lit yet
  const ka=a0*on(t,byId('a1').t0+0.1);if(ka>0){keySym(540,1150,0.75,0,ka);badge('عشرة شروط',540,1350,ka*on(t,W_('a1',8),0.4),40)}
  return}
 // the key, smaller, between the words and the scene
 const ka=end*(s===4&&(pg(t,'4r')+pg(t,'4d'))>0?1:1);
 keySym(KX,s===NS?1180:KY,s===NS?0.68:KS,lit,ka,{pulse:s<=NR&&on(t,STEPSTART[s]+0.3,1)<1?s-1:-1,t,full:s===NS?on(t,STEPSTART[NS],0.8):0});
 let a;const Y=1150;
 if((a=sA(1))>0){card(540,Y,380,300,a*on(t,W_('1a',1),0.4),true);mosque(540,Y+190,0.95,a*on(t,W_('1a',1),0.4))}
 if((a=sA(2))>0){card(540,Y,380,300,a*on(t,W_('2a',1),0.4),true);lamp(540,Y+170,1.0,a*on(t,W_('2a',1),0.4),on(t,W_('2a',1)+0.3,0.6))}
 if((a=sA(3))>0){const b=a*on(t,W_('3a',1),0.4);fig('DOWN',640,0.56,a,{heart:0.25});tinted('#7A4626','#5C3219',()=>fig('DOWN',420,0.36,b,{heart:0.6}));glow(420,GY-130,120,b*0.5)}
 if((a=sA(4))>0){const hid=Math.max(pg(t,'4r'),pg(t,'4d'));const fa=a*(1-hid);
  fig('DOWN',540,0.6,fa,{heart:0.4+0.6*on(t,W_('4a',1),0.6)});
  const b=fa*pg(t,'4b');if(b>0){badge('القلب',360,1240,b*on(t,W_('4b',1),0.4),34);bubble(760,1180,0.9,b*on(t,W_('4b',2),0.4),on(t,W_('4b',4),0.4))}}
 if((a=sA(5))>0){const p1=a*pg(t,'5a'),p2=a*pg(t,'5b');const aa=Math.max(p1,p2);
  if(aa>0){const x0=880,x1=200,y=1300,f=clamp((t-STEPSTART[5])/(E_('5b')-STEPSTART[5]+0.6),0,1);
   g.save();g.globalAlpha=aa;seg(g,[x0,y],[x1,y],16,'#D6E6F2');seg(g,[x0,y],[lerp(x0,x1,f),y],16,WAT);g.fillStyle=WAT;g.beginPath();g.arc(x0,y,20,0,7);g.fill();g.fillStyle=f>0.98?WAT:'#D6E6F2';g.beginPath();g.arc(x1,y,20,0,7);g.fill();g.restore();
   drop(lerp(x0,x1,f),y-70,0.45,aa);txt('أول الوضوء',x0,y+64,'900 34px Taj',INK,aa);txt('تمامه',x1,y+64,'900 34px Taj',INK,aa);
   badge('دون نية قطع',540,1200,p2*on(t,W_('5b',3),0.4),34,'#FFFFFF',IN);check(x1,y,20,aa*on(t,E_('5b'),0.4))}}
 if((a=sA(6))>0){const p1=a*on(t,W_('6a',1),0.4);hourglass(540,1290,1.0,p1*(1-0.4*on(t,W_('6b',8),0.4)),clamp((t-W_('6a',1))/(W_('6b',3)-W_('6a',1)+0.6),0,1));
  check(660,1190,28,a*on(t,W_('6b',3)+0.2,0.4));badge('إلا صاحب الحدث الدائم',540,1460,a*on(t,W_('6b',8),0.4),34,'#FFFFFF',IN)}
 if((a=sA(7))>0){const p1=a*pg(t,'7a');
  if(p1>0){card(760,Y,340,300,p1*on(t,W_('7a',1),0.4),on(t,W_('7a',1))>0.5);ewer(760,Y+130,0.72,p1*on(t,W_('7a',1),0.4));txt('بالماء',760,Y+262,'900 34px Taj',IN,p1*on(t,W_('7a',1),0.4));
   card(320,Y,340,300,p1*on(t,W_('7a',3),0.4),on(t,W_('7a',3))>0.5);stones(320,Y+130,0.8,p1*on(t,W_('7a',3),0.4));txt('بحجارة أو مناديل',320,Y+262,'900 32px Taj',IN,p1*on(t,W_('7a',3),0.4))}
  const n=a*on(t,byId('7b').t0+0.1,0.5);if(n>0){const y=1120;g.save();g.globalAlpha=n;g.shadowColor='rgba(30,60,90,0.14)';g.shadowBlur=20;g.shadowOffsetY=6;g.fillStyle='#FFFFFF';rr(110,y,860,330,30);g.fill();g.shadowColor='transparent';g.strokeStyle=WATL;g.lineWidth=4;rr(110,y,860,330,30);g.stroke();g.restore();
   badge('ملاحظة',540,y,n,30,IN,'#FFFFFF');
   ['الاستجمار مسح موضع الخارج','بحجارة أو مناديل طاهرة','ثلاث مسحات فأكثر','حتى ينقى المحل'].forEach((l,i)=>txt(l,540,y+76+i*66,i===0?'900 42px Taj':'700 42px Taj',i===0?IN:INK,n))}}
 if((a=sA(8))>0){const p1=a*on(t,W_('8a',4),0.4);const p2=a*on(t,W_('8b',0),0.4);
  card(760,Y,340,300,p1,true);drop(760,Y+150,1.15,p1);check(760+120,Y+40,28,p1);txt('ماء طهور',760,Y+266,'900 34px Taj',IN,p1);
  card(320,Y,340,300,p2,false,'#9C8B7A');drop(320,Y+150,1.15,p2,'#7FB8E6');padlock(370,Y+190,0.9,p2);txt('مغصوب',320,Y+266,'900 34px Taj',INK,p2);badge('يحرم',320,Y-6,p2*on(t,W_('8b',3),0.4),30,'#B8473A','#FFFFFF')}
 if((a=sA(9))>0){const p1=a*pg(t,'9a');if(p1>0){finger(540,1340,1.05,p1,on(t,W_('9a',1),0.5),t);badge('يمنع وصول الماء',800,1300,p1*on(t,W_('9a',3),0.4),32,'#FFFFFF',IN)}
  const p2=a*on(t,byId('9b').t0+0.1,0.4);if(p2>0){const xs=[860,540,220];
   [[xs[0],'العجين',0],[xs[1],'الطين',1],[xs[2],'الطلاء',2]].forEach(([x,l,k])=>{const b=p2*on(t,W_('9b',k),0.4);card(x,Y,280,280,b,on(t,W_('9b',k))>0.5);
    if(l==='العجين')blob(x,Y+130,0.9,b,'#EFD7A6',3);else if(l==='الطين')blob(x,Y+130,0.9,b,'#8A6A4A',9);else finger(x,Y+118,0.42,b,1,t);txt(l,x,Y+246,'900 34px Taj',INK,b)})}}
 if((a=sA(10))>0){const y=1130,w=280,h=300;const b1=a*on(t,W_('10a',1),0.4),b2=a*on(t,W_('10c',0),0.4),b3=a*on(t,W_('10d',0),0.4);
  card(860,y,w,h,b1,true);minaret(860,y+220,0.8,b1,t);txt('دخل الوقت',860,y+262,'900 34px Taj',IN,b1);
  arrowL(705,670,y+h/2,b2);card(540,y,w,h,b2,on(t,W_('10c',0))>0.5);drop(540,y+140,1.0,b2);txt('يتوضأ',540,y+262,'900 34px Taj',IN,b2);
  arrowL(385,350,y+h/2,b3);card(220,y,w,h,b3,on(t,W_('10d',3))>0.5);miniRug(220,y+130,0.85,b3);txt('يصلي في الوقت',220,y+262,'900 32px Taj',IN,b3);
  badge('حدث دائم',860,y-8,a*on(t,W_('10a',4),0.4)*clamp((byId('10c').t0-t)/0.3,0,1),30,'#FFFFFF',IN)}
 if((a=sA(11))>0){}
}
// ---------- COVER ----------
function drawCover(t,a){if(a<=0)return;g.save();g.globalAlpha=a;
 drawBG(0,true);
 const br=1+0.012*Math.sin(t*3);g.save();g.translate(540,205);g.scale(br,br);txt('أرِحنا بها',0,0,'700 180px Amiri',IN,1);g.restore();
 txt('رواه أبو داود',540,360,'700 32px Taj',SUB,1);
 g.font='900 72px Taj';const sw=g.measureText('مفتاح الصلاة').width;g.fillStyle='rgba(0,144,255,0.26)';rr(540-sw/2-14,462,sw+28,32,16);g.fill();
 txt('مفتاح الصلاة',540,446,'900 72px Taj',INK,1);
 txt('أحكام الطهارة',540,535,'900 46px Taj',IN,1);
 txt('الحلقة الأولى',540,618,'900 40px Taj',SUB,1);
 g.font='900 64px Taj';const cw=g.measureText('شروط الوضوء').width+150;g.shadowColor='rgba(30,60,90,0.3)';g.shadowBlur=24;g.shadowOffsetY=8;g.fillStyle=IN;rr(540-cw/2,660,cw,108,54);g.fill();g.shadowColor='transparent';
 txt('شروط الوضوء',540,716,'900 64px Taj','#FFFFFF',1);
 g.font='900 32px Taj';const nw=g.measureText('نسخة تعليمية').width+50;g.strokeStyle=IN;g.lineWidth=3;g.fillStyle='#FFFFFF';rr(540-nw/2,800,nw,58,29);g.fill();g.stroke();txt('نسخة تعليمية',540,830,'900 32px Taj',IN,1);
 door(760,GY,0.8,1);const h=fig('REACH',430,0.56,1,{heart:0.5});if(h)keySym(h[0]+80,h[1],0.3,10,1,{flip:1});
 g.restore()}
// ---------- CLOSING ----------
const NEXT='فروض الوضوء';
function drawCard(t){const a=clamp((t-CARD0)/0.5,0,1);if(a<=0)return;g.save();g.globalAlpha=a;
 txt('الحلقة القادمة',540,560,'900 52px Taj',SUB,1);
 g.font='900 62px Taj';const cw=g.measureText(NEXT).width+120;g.shadowColor='rgba(30,60,90,0.25)';g.shadowBlur=20;g.shadowOffsetY=6;g.fillStyle=IN;rr(540-cw/2,630,cw,128,64);g.fill();g.shadowColor='transparent';txt(NEXT,540,697,'900 62px Taj','#FFFFFF',1);g.restore();
 keySym(540,1000,0.68,10,a,{full:1})}
// ---------- RENDER ----------
const IBNBAZ='أفتى بذلك الشيخ ابن باز',COUNT='كما عدّها الشيخ ابن باز في الدروس المهمة';
const ATTR=[['a1','a1','الدروس المهمة لعامة الأمة للشيخ ابن باز'],['1a','3a',COUNT],['4a','4a',COUNT],['4b','4b',IBNBAZ],['5a','6b',COUNT],['7a','7c',IBNBAZ],['8a','8b',COUNT],['9a','10d',IBNBAZ]];
function render(T){
 if(!GRAIN){makeGrain();precompute()}
 const t=T;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.clearRect(0,0,W,H);
 drawBG(t);const s=stepAt(t);
 if(s>0&&s<=NR){const fa=clamp((CARD0-t)/0.3,0,1),ap=eob((t-(STEPSTART[s]-0.2))/0.45);
  g.save();g.translate(540,270);g.scale(0.7+0.3*ap,0.7+0.3*ap);txt(ar(s),0,0,'900 140px Kufi',IN,clamp(ap,0,1)*fa);g.restore();txt('من ١٠',540,380,'900 38px Taj',SUB,fa)}
 drawStage(t);
 for(const p of P){if(t<p.t0||t>p.t1+0.1)continue;const y0=p.step===0?300:(p.step===NS?560:480);drawPage(p,t,y0)}
 let src=null,sa=0;for(const p of P){if(p.src&&t>=ST[p.last]+0.25&&t<p.t1+0.05){src=p.src;sa=clamp((t-ST[p.last]-0.25)/0.3,0,1)*clamp((p.t1+0.05-t)/0.3,0,1)}}
 const by=1650;
 if(src){txt(src,540,by,'700 34px Taj',SUB,sa)}
 else for(const [a,b,tx] of ATTR){const v=during(t,byId(a).t0+0.3,byId(b).t1);if(v>0)txt(tx,540,by,'700 34px Taj',SUB,v)}
 drawCover(t,t<OFF?1:clamp(1-(t-OFF)/0.35,0,1));
 drawCard(t);
}
window.render=render;window.TOTAL=TOTAL;window.INFO={ST:ST,EN:EN,STEPSTART,CARD0,TOTAL,PAGES:PAGES.map(p=>[p.id,p.t0,p.t1]),
 SWISH:P.filter(p=>p.k==='t').map(p=>p.t0+0.2),PAPER:P.filter(p=>p.k==='d').map(p=>p.t0+0.2)};
const BG=[[0,'#F2F9FE','#D7ECFA']];for(let s=1;s<=NS;s++){const v=s%3;BG.push([STEPSTART[s],['#F3FAFE','#F0F8FD','#F5FAFD'][v],['#D9EEFB','#D3E9F8','#DCEEF8'][v]])}
function hex(c){if(c[0]!=='#')return c.match(/[\d.]+/g).slice(0,3).map(Number);return [parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)]}
function mixc(a,b,t){const A=hex(a),B=hex(b);return 'rgb('+A.map((v,i)=>Math.round(lerp(v,B[i],t))).join(',')+')'}
let GRAIN=null;
function makeGrain(){const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');const im=x.createImageData(W,H);const r=rng(7);for(let i=0;i<im.data.length;i+=4){const v=r()*255;im.data[i]=im.data[i+1]=im.data[i+2]=v;im.data[i+3]=9}x.putImageData(im,0,0);GRAIN=c}
// the section's mark: one thin still wave between the scene and the source strip
function wave(a=1){g.save();g.globalAlpha=a;g.beginPath();g.moveTo(0,GY+6);for(let x=0;x<=W;x+=6)g.lineTo(x,GY+6+7*Math.sin(x/72));g.lineTo(W,H);g.lineTo(0,H);g.closePath();g.fillStyle='rgba(255,255,255,0.42)';g.fill();
 g.beginPath();for(let x=0;x<=W;x+=6){const y=GY+6+7*Math.sin(x/72);x?g.lineTo(x,y):g.moveTo(x,y)}g.strokeStyle='rgba(0,144,255,0.55)';g.lineWidth=4;g.stroke();g.restore()}
function drawBG(t,cover){let i=0;while(i+1<BG.length&&BG[i+1][0]<=t)i++;let top=BG[i][1],bot=BG[i][2];
 if(i>0){const u=ease((t-BG[i][0])/0.9);top=mixc(BG[i-1][1],BG[i][1],u);bot=mixc(BG[i-1][2],BG[i][2],u)}
 const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,top);gr.addColorStop(1,bot);g.fillStyle=gr;g.fillRect(0,0,W,H);
 const gw=g.createRadialGradient(560,1150,0,560,1150,640);gw.addColorStop(0,'rgba(255,255,255,0.55)');gw.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gw;g.fillRect(0,0,W,H);
 wave();g.drawImage(GRAIN,0,0)}
