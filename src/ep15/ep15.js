// ================= EPISODE 15: أوقات النهي =================
const P=PAGES;
P.forEach((p,i)=>{p.first=p.L[0][0];p.last=p.L[p.L.length-1].slice(-1)[0];p.t0=ST[p.first]-0.2});
const CARD0=EN[EN.length-1]+1.5;
P.forEach((p,i)=>{p.t1=i<P.length-1?P[i+1].t0:CARD0});
const byId=id=>P.find(p=>p.id===id);
const NS=6,NR=3,STEPSTART=[];for(let s=1;s<=NS;s++)STEPSTART[s]=P.find(p=>p.step===s).t0+0.2;
const TOTAL=CARD0+3.5;
const W_=(id,k=0)=>ST[byId(id).L.flat()[k]];
const on=(t,t0,d=0.35)=>clamp((t-t0+0.1)/d,0,1);
const during=(t,a,b)=>on(t,a)*clamp((b-t)/0.3,0,1);
const pg=(t,id,id2)=>during(t,byId(id).t0+0.15,byId(id2||id).t1);
function stepAt(t){let s=0;for(let k=1;k<=NS;k++)if(t>=STEPSTART[k]-0.2)s=k;return s}
function mir(X,fn){g.save();g.translate(2*X,0);g.scale(-1,1);const r=fn();g.restore();return r}
// figure faces right (near hand = right hand), as approved in ep 10 onward
function fig(pose,X,s,a=1,o={}){if(a<=0)return;if(o.rug!==false){g.save();g.translate(X,GY);g.scale(s,1);g.translate(-X,-GY);prayRug(X,1,a);g.restore()}
 mir(X,()=>drawFig(typeof pose==='string'?POS[pose]:pose,X,s,a,{heart:o.heart===undefined?0.3:o.heart}))}
const blend=(a,b,u)=>u<=0?POS[a]:u>=1?POS[b]:mixPose(POS[a],POS[b],ease(u));
function tile(x,y,w,h,top,label,on_,a,col=IN){if(a<=0)return;g.save();g.globalAlpha=a;g.shadowColor='rgba(60,40,20,0.14)';g.shadowBlur=18;g.shadowOffsetY=6;g.fillStyle=on_?col:'#FFFDF8';rr(x-w/2,y,w,h,26);g.fill();g.shadowColor='transparent';g.strokeStyle=col;g.lineWidth=4;rr(x-w/2,y,w,h,26);g.stroke();
 const c=on_?'#FFFFFF':INK;txt(top,x,y+h*0.34,`900 ${Math.min(56,w*0.24)}px Taj`,c,1);label.split('|').forEach((l,i,A)=>txt(l,x,y+h*(A.length>1?0.6:0.68)+i*44-(A.length-1)*10,`700 ${Math.min(38,Math.max(32,w*0.16))}px Taj`,c,1));g.restore()}
function cross(x,y,r,a){if(a<=0)return;g.save();g.globalAlpha=a;g.fillStyle='#FFFDF8';g.beginPath();g.arc(x,y,r,0,7);g.fill();const c='#B23B34';g.strokeStyle=c;g.lineWidth=6;g.beginPath();g.arc(x,y,r,0,7);g.stroke();seg(g,[x-r*.4,y-r*.4],[x+r*.4,y+r*.4],10,c);seg(g,[x+r*.4,y-r*.4],[x-r*.4,y+r*.4],10,c);g.restore()}
function check(x,y,r,a,col='#2F7D4F'){if(a<=0)return;g.save();g.globalAlpha=a;g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.strokeStyle='#FFFFFF';g.lineWidth=r*0.22;g.lineCap='round';g.lineJoin='round';g.beginPath();g.moveTo(x-r*.42,y+r*.02);g.lineTo(x-r*.1,y+r*.34);g.lineTo(x+r*.45,y-r*.3);g.stroke();g.restore()}
// ---------- symbol: an arched horizon window; the sun's path with three marked zones ----------
const ZN=[[Math.PI,Math.PI+0.42],[1.5*Math.PI-0.2,1.5*Math.PI+0.2],[2*Math.PI-0.42,2*Math.PI]];
function horizonWin(x,y,lit,sunU,a,s=1,o={}){if(a<=0)return;g.save();g.globalAlpha=a;g.translate(x,y);g.scale(s,s);
 const w=280,h=470,r=w/2;const path=(m)=>{g.beginPath();g.moveTo(-r+m,0);g.lineTo(-r+m,-h+r);g.arc(0,-h+r,r-m,Math.PI,0);g.lineTo(r-m,0);g.closePath()};
 g.shadowColor='rgba(70,45,25,0.18)';g.shadowBlur=22;g.shadowOffsetX=6;g.fillStyle='#E4C9A0';path(-18);g.fill();g.shadowColor='transparent';
 const hz=-150;const sky=g.createLinearGradient(0,-h,0,hz);sky.addColorStop(0,'#E9DDF4');sky.addColorStop(1,'#FFF3DE');g.save();path(4);g.fillStyle=sky;g.fill();g.clip();
 const R=112,cx=0;
 // sun path
 g.setLineDash([6,12]);g.strokeStyle='rgba(150,110,70,0.55)';g.lineWidth=4;g.beginPath();g.arc(cx,hz,R,Math.PI,2*Math.PI);g.stroke();g.setLineDash([]);
 for(let k=0;k<3;k++){const l=clamp(lit-k,0,1);if(l<=0)continue;const pulse=o.pulse===k?0.5+0.5*Math.sin((o.t||0)*6):1;
  g.globalAlpha=a*l;g.strokeStyle=IN;g.lineWidth=14;g.lineCap='round';g.beginPath();g.arc(cx,hz,R,ZN[k][0]+0.03,ZN[k][1]-0.03);g.stroke();
  const m=(ZN[k][0]+ZN[k][1])/2;const gr=g.createRadialGradient(cx+R*Math.cos(m),hz+R*Math.sin(m),0,cx+R*Math.cos(m),hz+R*Math.sin(m),46);gr.addColorStop(0,`rgba(206,147,216,${0.55*pulse})`);gr.addColorStop(1,'rgba(206,147,216,0)');g.fillStyle=gr;g.beginPath();g.arc(cx+R*Math.cos(m),hz+R*Math.sin(m),46,0,7);g.fill();g.globalAlpha=a}
 if(sunU!==null){const an=Math.PI+sunU*Math.PI;sunDisc(cx+R*Math.cos(an),hz+R*Math.sin(an),20,1)}
 g.fillStyle='#E2C49A';g.beginPath();g.moveTo(-r,hz);for(let xx=-r;xx<=r;xx+=20)g.lineTo(xx,hz+6*Math.sin(xx/30));g.lineTo(r,0);g.lineTo(-r,0);g.closePath();g.fill();
 seg(g,[-r,hz+2],[r,hz+2],3,'rgba(150,110,70,0.5)');
 g.restore();
 g.strokeStyle=IN;g.lineWidth=7;path(4);g.stroke();
 g.fillStyle='#C9A676';rr(-r-30,-22,w+60,24,8);g.fill();
 g.restore()}
// ---------- large sky card for the explanations ----------
function skyCard(x0,y0,w,h,sunU,a,o={}){if(a<=0)return;g.save();g.globalAlpha=a;
 g.shadowColor='rgba(60,40,20,0.14)';g.shadowBlur=24;g.shadowOffsetY=8;g.fillStyle='#FFFDF8';rr(x0,y0,w,h,34);g.fill();g.shadowColor='transparent';
 const hz=y0+h-110,cx=x0+w/2,R=Math.min(w/2-90,h-170);
 g.save();rr(x0,y0,w,h,34);g.clip();
 const sky=g.createLinearGradient(0,y0,0,hz);sky.addColorStop(0,o.top||'#EADCF5');sky.addColorStop(1,o.bot||'#FFF1DA');g.fillStyle=sky;g.fillRect(x0,y0,w,hz-y0);
 g.setLineDash([8,14]);g.strokeStyle='rgba(150,110,70,0.45)';g.lineWidth=4;g.beginPath();g.arc(cx,hz,R,Math.PI,2*Math.PI);g.stroke();g.setLineDash([]);
 if(o.zone!==undefined){const z=ZN[o.zone];g.strokeStyle=IN;g.lineWidth=18;g.lineCap='round';g.globalAlpha=a*(o.zoneA===undefined?1:o.zoneA);g.beginPath();g.arc(cx,hz,R,z[0]+0.02,z[1]-0.02);g.stroke();g.globalAlpha=a}
 if(o.band){const [b0,b1]=o.band;g.strokeStyle=IN;g.lineWidth=18;g.lineCap='round';g.globalAlpha=a*0.85;g.beginPath();g.arc(cx,hz,R,Math.PI+b0*Math.PI,Math.PI+b1*Math.PI);g.stroke();g.globalAlpha=a}
 const an=Math.PI+sunU*Math.PI,sx=cx+R*Math.cos(an),sy=hz+R*Math.sin(an);
 sunDisc(sx,sy,40,1);
 if(o.spear){const sa=o.spear;const bx=sx+80,top=sy;seg(g,[bx,hz],[bx,top],8,IN);seg(g,[bx-18,top],[bx+18,top],8,IN);seg(g,[bx-18,hz],[bx+18,hz],8,IN);
  g.globalAlpha=a*sa;badge('قيد رمح',bx+120,(hz+top)/2,sa*a,34);g.globalAlpha=a}
 g.fillStyle='#E2C49A';g.beginPath();g.moveTo(x0,hz);for(let xx=x0;xx<=x0+w;xx+=30)g.lineTo(xx,hz+8*Math.sin(xx/55));g.lineTo(x0+w,y0+h);g.lineTo(x0,y0+h);g.closePath();g.fill();
 seg(g,[x0,hz+2],[x0+w,hz+2],3,'rgba(150,110,70,0.45)');
 if(o.pole){const px=cx,ph=130;const du=sunU-0.5;const L=26+1500*Math.abs(du);const dir=du>0.005?-1:1;
  g.fillStyle='rgba(74,40,20,0.35)';g.beginPath();g.ellipse(px+dir*L/2,hz+8,L/2,7,0,0,7);g.fill();if(o.shadowA>0){badge('الظل',px+dir*(L+60),hz+8,o.shadowA*a,30,'#FFFFFF',INK)}
  seg(g,[px,hz+6],[px,hz-ph],10,'#8A6A48');g.fillStyle='#8A6A48';g.beginPath();g.arc(px,hz-ph,9,0,7);g.fill()}
 if(o.labels){txt('الشروق',x0+70,hz+58,'900 34px Taj',SUB,1);txt('الغروب',x0+w-70,hz+58,'900 34px Taj',SUB,1)}
 g.restore();g.strokeStyle=IN;g.lineWidth=4;rr(x0,y0,w,h,34);g.stroke();g.restore()}
// ---------- clock with a shaded span ----------
function clock(x,y,r,m0,m1,m2,u,a,label,topL,midL){if(a<=0)return;g.save();g.globalAlpha=a;
 g.shadowColor='rgba(60,40,20,0.14)';g.shadowBlur=18;g.shadowOffsetY=6;g.fillStyle='#FFFDF8';g.beginPath();g.arc(x,y,r,0,7);g.fill();g.shadowColor='transparent';
 const A=m=>-Math.PI/2+m/60*2*Math.PI;
 const e1=lerp(m0,m1,u),e2=lerp(m1,m2,clamp(u*2-1,0,1));
 g.fillStyle=IN;g.globalAlpha=a*0.85;g.beginPath();g.moveTo(x,y);g.arc(x,y,r-14,A(m0),A(e1));g.closePath();g.fill();
 if(m2>m1&&u>0.5){g.fillStyle=IN2;g.globalAlpha=a*0.9;g.beginPath();g.moveTo(x,y);g.arc(x,y,r-14,A(m1),A(e2));g.closePath();g.fill()}
 g.globalAlpha=a;for(let k=0;k<12;k++){const an=A(k*5);seg(g,[x+(r-14)*Math.cos(an),y+(r-14)*Math.sin(an)],[x+(r-30)*Math.cos(an),y+(r-30)*Math.sin(an)],k%3?4:7,'rgba(74,40,20,0.6)')}
 g.strokeStyle=IN;g.lineWidth=8;g.beginPath();g.arc(x,y,r,0,7);g.stroke();
 seg(g,[x,y],[x+(r*0.62)*Math.cos(A(e2>m1?e2:e1)),y+(r*0.62)*Math.sin(A(e2>m1?e2:e1))],9,INK);g.fillStyle=INK;g.beginPath();g.arc(x,y,12,0,7);g.fill();
 if(topL){g.fillStyle='#FFFDF8';rr(x-52,y-r+14,104,40,20);g.fill();txt(topL,x,y-r+35,'900 28px Taj',IN,1)}
 if(midL){g.font='900 30px Taj';const mw=g.measureText(midL).width+28;g.fillStyle='rgba(255,253,248,0.94)';rr(x-mw/2,y+r*0.2,mw,46,23);g.fill();txt(midL,x,y+r*0.2+24,'900 30px Taj',INK,1)}
 g.restore();if(label)badge(label,x,y+r+52,a,34,'#FFFFFF',INK)}
// ---------- RTL timeline from Asr prayer to sunset ----------
function asrBar(x0,x1,y,u,a){if(a<=0)return;g.save();g.globalAlpha=a;
 g.fillStyle='rgba(255,253,248,0.95)';rr(x1-40,y-26,x0-x1+80,52,26);g.fill();g.strokeStyle=IN;g.lineWidth=4;rr(x1-40,y-26,x0-x1+80,52,26);g.stroke();
 const xe=lerp(x0,x1,u);g.fillStyle=IN;rr(xe-6,y-16,x0-xe+12,32,16);g.fill();
 g.restore();tile(x0,y-250,250,150,'صلاة','العصر',1,a);tile(x1,y-250,250,150,'غروب','الشمس كاملا',u>0.98,a);
 g.save();g.globalAlpha=a;seg(g,[x0,y-100],[x0,y-34],6,IN);seg(g,[x1,y-100],[x1,y-34],6,IN);g.restore()}
// ---------- mosque background (arches) ----------
function arch(x,y,w,h,col,fill){g.beginPath();g.moveTo(x-w/2,y);g.lineTo(x-w/2,y-h+w/2);g.arc(x,y-h+w/2,w/2,Math.PI,0);g.lineTo(x+w/2,y);if(fill){g.fillStyle=fill;g.fill()}g.strokeStyle=col;g.lineWidth=8;g.stroke()}
function arches(a){if(a<=0)return;g.save();g.globalAlpha=a;for(const x of [250,540,830])arch(x,GY-140,250,330,'#C9A676','rgba(255,250,238,0.65)');
 g.fillStyle='rgba(201,166,118,0.35)';rr(60,GY-150,960,16,8);g.fill();g.restore()}
function door(x,a,open_){if(a<=0)return;g.save();g.globalAlpha=a;g.shadowColor='rgba(70,45,25,0.18)';g.shadowBlur=22;g.fillStyle='#E4C9A0';rr(x-170,GY-620,340,620,16);g.fill();g.shadowColor='transparent';
 g.fillStyle='#FFF3DC';arch(x,GY,210,480,'#C9A676','#FFF3DC');
 const gr=g.createRadialGradient(x,GY-200,0,x,GY-200,260);gr.addColorStop(0,`rgba(255,214,150,${0.45*open_})`);gr.addColorStop(1,'rgba(255,214,150,0)');g.fillStyle=gr;g.beginPath();g.arc(x,GY-200,260,0,7);g.fill();
 g.fillStyle=IN;g.beginPath();g.moveTo(x-46,GY-640);g.bezierCurveTo(x-60,GY-700,x-12,GY-712,x,GY-744);g.bezierCurveTo(x+12,GY-712,x+60,GY-700,x+46,GY-640);g.closePath();g.fill();
 g.restore()}
const WIN_X=150,WIN_S=0.86;
function drawStage(t){const s=stepAt(t),end=clamp((CARD0+0.2-t)/0.4,0,1);
 // ----- opening -----
 if(s===0){const a1=byId('a1').t0+0.2;const sc=clamp((a1-t)/0.4,0,1);
  if(sc>0){const sunA=on(t,0,0.3)*sc;skyHint(t,sunA);door(860,sc,on(t,W_('o1',0),0.6));
   const walk=t<W_('o1',5)+0.6;
   if(walk){const X=lerp(150,560,ease((t-0.4)/(W_('o1',5)+0.6-0.4)));fig(walkPose(t),X,0.82,sc,{rug:false})}
   else{fig('DOWN',560,0.82,sc,{rug:false});
    const q=on(t,byId('q').t0+0.2);tile(720,760,250,170,'؟','ركعتين',0,sc*q*on(t,W_('q',2)));tile(400,760,250,170,'؟','تجلس',0,sc*q*on(t,W_('q',4)))}
   badge('بعد العصر',560,GY+84,sc*on(t,W_('o1',4)),34,GOLD)}
  const w=on(t,a1,0.5);if(w>0){const lit=clamp((t-W_('a2',1))/1.2*3,0,3);horizonWin(540,GY-40,lit,0.5,w,1.25);
   const k=on(t,W_('a3',2));badge('النافلة التي لا سبب لها',540,GY+80,w*k,40)}
  return}
 const sA=k=>clamp((t-STEPSTART[k]+0.3)/0.45,0,1)*(k<NS?clamp((STEPSTART[k+1]-0.25-t)/0.3,0,1):end);
 const litNow=Math.min(3,s<=3?(s-1)+clamp((t-STEPSTART[s]+0.2)/0.6,0,1):3);
 let a;
 // ----- 1: at Fajr -----
 if((a=sA(1))>0){const c0=byId('1c').t0+0.15,e0=byId('1e').t0+0.15;const card=a*during(t,c0,e0);const winA=a*(1-card);
  const sunU=t<c0?-0.08:lerp(-0.08,0.08,clamp((t-c0)/1.6,0,1));horizonWin(WIN_X,GY,litNow,Math.max(-0.12,sunU),winA,WIN_S,{pulse:0,t});
  if(t<byId('1b').t0+0.2){const u=on(t,W_('1a',7));tile(780,960,270,150,'سنة الفجر','ركعتان',u>0.5,a*on(t,W_('1a',0)));arrowL(625,500,1035,a*on(t,W_('1a',5)));tile(380,960,230,150,'الفريضة','بعدها',0,a*on(t,W_('1a',5)));
   fig('CHEST',600,0.6,a)}
  else if(t<c0){fig('JALSA',600,0.72,a);badge('بعد صلاة الفجر',600,GY+84,a,34,GOLD);const k=a*on(t,W_('1b',4));tile(620,960,340,150,'لا تتطوع','بصلاة لا سبب لها',1,k)}
  if(card>0){skyCard(90,930,900,500,lerp(-0.06,0.15,ease((t-c0)/2.6)),card,{spear:on(t,W_('1c',4)),zone:0,zoneA:0.5,labels:1});
   const d=during(t,byId('1d').t0+0.15,e0);if(d>0){g.save();g.globalAlpha=1;clock(800,1075,135,0,15,20,clamp((t-W_('1d',4))/1.4,0,1),card*d,'بعد الشروق','الشروق','١٥ إلى ٢٠ دقيقة');g.restore()}}
  const du=a*on(t,e0);if(du>0){fig(t<W_('1f',2)?'JALSA':blend('JALSA','CHEST',(t-W_('1f',2))/0.6),600,0.72,du);badge('الضحى',600,GY+84,du*on(t,W_('1e',3)),36,GOLD);
   if(t>W_('1f',2))check(780,1000,40,du*on(t,W_('1f',3)))}}
 // ----- 2: before Dhuhr -----
 if((a=sA(2))>0){const q0=byId('2q').t0+0.15;const card=a*clamp((q0-t)/0.3,0,1);const tilt=clamp((t-W_('2c',1))/1.4,0,1);
  horizonWin(WIN_X,GY,litNow,0.5+0.06*tilt,a*(1-card),WIN_S,{pulse:1,t});
  if(card>0){skyCard(90,880,900,540,0.5+0.07*ease(tilt),card,{pole:1,shadowA:on(t,W_('2c',1)+0.8),zone:1,zoneA:1-0.6*tilt,top:'#E3EEF8',bot:'#FFF6E2'});
   const c=during(t,byId('2b').t0+0.15,byId('2c').t0+0.1);clock(800,1050,135,50,60,60,clamp((t-W_('2b',5))/1.2,0,1),card*c,'قبل دخول الظهر','الظهر','١٠ دقائق');
   const ok=card*on(t,W_('2c',5));if(ok>0){check(270,1000,46,ok);badge('دخل وقت الظهر',270,1090,ok,34,'#2F7D4F')}}
  const sit=a*on(t,q0);if(sit>0)fig('JALSA',620,0.7,sit)}
 // ----- 3: after Asr -----
 if((a=sA(3))>0){const q0=byId('3q').t0+0.15;const bar=a*clamp((q0-t)/0.3,0,1);const u=clamp((t-W_('3a',4))/2.8,0,1);
  const card5=during(t,byId('3d').t0+0.1,byId('3d').t1);
  horizonWin(WIN_X,GY,litNow,0.82+0.2*u,a*(1-bar)*(1-card5),WIN_S,{pulse:2,t});
  if(bar>0){skyCard(90,930,900,400,0.8+0.22*ease(u),bar,{band:[0.8,1],top:'#F8E3D3',bot:'#FFEBD2',labels:0});asrBar(830,250,1420,ease(u),bar)}
  const sit=a*on(t,q0)*(1-card5);if(sit>0)fig('JALSA',620,0.7,sit)}
 // ----- 4: the wisdom -----
 if((a=sA(4))>0){horizonWin(WIN_X,GY,3,null,a,WIN_S,{pulse:-1});
  const b=on(t,W_('4a',3));tile(820,880,300,260,'','عند الطلوع',0,a*b);tile(470,880,300,260,'','عند الغروب',0,a*on(t,W_('4a',6)));
  miniSun(820,945,0.2,a*b);miniSun(470,945,0.8,a*on(t,W_('4a',6)));
  const n=a*on(t,W_('4b',1));badge('لا نتشبه بهم',645,1230,n,44)}
 // ----- 5: the answer -----
 if((a=sA(5))>0){arches(a);const pr=W_('5b',2),sitT=STEPSTART[6]-0.9;
  let pose;if(t<pr)pose=null;
  const X=t<pr?lerp(160,560,ease((t-STEPSTART[5])/(pr-STEPSTART[5]))):560;
  if(t<pr)fig(walkPose(t),X,0.8,a,{rug:false});
  else{const c=(t-pr);const seq=['CHEST','RUKU','CHEST','SUJUD','JALSA','SUJUD','TASH'];const dur=(sitT-pr)/seq.length;
   if(t<sitT){const k=Math.min(seq.length-1,Math.floor(c/dur)),f=clamp((c-k*dur)/Math.min(0.9,dur*0.45),0,1);fig(k===0?'CHEST':blend(seq[k-1],seq[k],f),560,0.8,a)}
   else fig(blend('TASH','JALSA',(t-sitT)/0.6),560,0.8,a)}
  badge('بعد العصر',560,GY+84,a*clamp((pr-t)/0.3,0,1),34,GOLD);
  const c5=byId('5c').t0+0.15;const rp=a*clamp((c5-t)/0.3,0,1);if(rp>0){const lit=on(t,W_('5b',3),0.4);tile(720,780,250,170,lit>0.5?'':'؟','ركعتين',lit>0.5,rp);tile(400,780,250,170,'؟','تجلس',0,rp*(1-0.55*lit));if(lit>0){g.save();g.globalAlpha=rp*lit;g.fillStyle='#FFFFFF';g.beginPath();g.arc(720,833,30,0,7);g.fill();g.strokeStyle=IN;g.lineWidth=7;g.lineCap='round';g.lineJoin='round';g.beginPath();g.moveTo(707,834);g.lineTo(716,844);g.lineTo(734,822);g.stroke();g.restore()}}
  const ti=a*on(t,c5)*clamp((byId('5q').t0+0.2-t)/0.3,0,1);tile(780,780,260,160,'١','ركعتان',1,ti);arrowL(620,500,860,ti*on(t,W_('5b',6)));tile(340,780,260,160,'٢','ثم اجلس',0,ti*on(t,W_('5b',6)));
  const sb=a*during(t,byId('5c').t0+0.2,byId('5q').t0+0.2);badge('صلاة لها سبب',560,990,sb,42)}
 // ----- 6: the missed obligatory prayer -----
 if((a=sA(6))>0){const c0=byId('6c').t0+0.15;const bedA=a*clamp((c0+0.2-t)/0.4,0,1);
  if(bedA>0){const sunU=ease((t-W_('6b',1))/1.6);windowScene(lerp(WT+WH+60,WT+170,sunU),false,bedA);lightBeam(sunU*bedA);bed(bedA);
   const sit=on(t,W_('6b',0),0.5);sleeper(bedA*(1-sit));sitter(340,bedA*sit);startle(350,GY-470,bedA*during(t,W_('6b',0),c0));phone(t,during(t,W_('6a',2),W_('6b',0)+0.4),bedA)}
  const p=a*on(t,c0);if(p>0){fig(t<c0+0.7?'TAKBIR':'CHEST',560,0.8,p);badge('حين تستيقظ',560,GY+84,p,36,GOLD);
   const hg=a*on(t,byId('6d').t0+0.2);hourglass(860,960,clamp((t-byId('6d').t0)/2,0,1),hg);cross(930,880,40,hg*on(t,W_('6d',1)))}}
}
function miniSun(x,y,u,a){if(a<=0)return;g.save();g.globalAlpha=a;g.save();rr(x-130,y-70,260,140,20);g.clip();const hz=y+40;const sk=g.createLinearGradient(0,y-70,0,hz);sk.addColorStop(0,u<0.5?'#EFE3F6':'#F9D9C4');sk.addColorStop(1,u<0.5?'#FFF1DA':'#FFC9A0');g.fillStyle=sk;g.fillRect(x-130,y-70,260,110);sunDisc(x-20,hz-6,34,1);g.fillStyle='#E2C49A';g.fillRect(x-130,hz,260,60);g.restore();seg(g,[x-120,hz+0.5],[x+120,hz+0.5],3,'rgba(150,110,70,0.5)');
 const ax=x+60,up=u<0.5;seg(g,[ax,y+20],[ax,y-40],7,IN);seg(g,[ax-14,up?y-26:y+6],[ax,up?y-40:y+20],7,IN);seg(g,[ax+14,up?y-26:y+6],[ax,up?y-40:y+20],7,IN);g.restore()}
function skyHint(t,a){if(a<=0)return;g.save();g.globalAlpha=a;sunDisc(150,1000,44,1);g.restore()}
function arrowL(x0,x1,y,a,col=IN){if(a<=0)return;g.save();g.globalAlpha=a;seg(g,[x0,y],[x1,y],8,col);seg(g,[x1+20,y-18],[x1,y],8,col);seg(g,[x1+20,y+18],[x1,y],8,col);g.restore()}
// ---------- COVER ----------
function drawCover(t,a){if(a<=0)return;g.save();g.globalAlpha=a;
 const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#F8F1F8');gr.addColorStop(1,'#EEDFE6');g.fillStyle=gr;g.fillRect(0,0,W,H);
 const gw=g.createRadialGradient(540,1250,0,540,1250,600);gw.addColorStop(0,'rgba(255,214,150,0.40)');gw.addColorStop(1,'rgba(255,214,150,0)');g.fillStyle=gw;g.fillRect(0,0,W,H);
 g.fillStyle='rgba(255,255,255,0.18)';g.fillRect(0,GY,W,H-GY);seg(g,[0,GY],[W,GY],3,'rgba(120,80,50,0.25)');g.drawImage(GRAIN,0,0);
 const br=1+0.012*Math.sin(t*3);g.save();g.translate(540,215);g.scale(br,br);txt('أرِحنا بها',0,0,'700 190px Amiri',IN,1);g.restore();
 txt('رواه أبو داود',540,385,'700 32px Taj',SUB,1);
 g.font='900 64px Taj';const sw=g.measureText('سلسلة في أحكام الصلاة').width;g.fillStyle='rgba(240,150,70,0.38)';rr(540-sw/2-14,498,sw+28,30,15);g.fill();
 txt('سلسلة في أحكام الصلاة',540,483,'900 64px Taj',INK,1);
 txt('الحلقة الخامسة عشرة',540,592,'900 42px Taj',SUB,1);
 g.font='900 66px Taj';const cw=g.measureText('أوقات النهي').width+140;g.shadowColor='rgba(90,20,110,0.3)';g.shadowBlur=24;g.shadowOffsetY=8;g.fillStyle=IN;rr(540-cw/2,640,cw,108,54);g.fill();g.shadowColor='transparent';
 txt('أوقات النهي',540,696,'900 66px Taj','#FFFFFF',1);
 txt('ثلاثة أوقات في يومك',540,800,'900 40px Taj',INK,1);
 g.font='900 32px Taj';const nw=g.measureText('نسخة تعليمية').width+50;g.strokeStyle=IN;g.lineWidth=3;g.fillStyle='#FFFFFF';rr(540-nw/2,850,nw,58,29);g.fill();g.stroke();txt('نسخة تعليمية',540,880,'900 32px Taj',IN,1);
 horizonWin(200,GY,3,0.5,1,0.92,{pulse:1,t});door(880,1,0.8);fig('DOWN',590,0.84,1,{rug:false});
 g.restore()}
// ---------- CLOSING ----------
const NEXT='قيام الليل';
function drawCard(t){const a=clamp((t-CARD0)/0.5,0,1);if(a<=0)return;g.save();g.globalAlpha=a;
 const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#F8F2F8');gr.addColorStop(1,'#ECE0EA');g.fillStyle=gr;g.fillRect(0,0,W,H);g.drawImage(GRAIN,0,0);
 txt('الحلقة القادمة',540,610,'900 52px Taj',SUB,1);
 g.font='900 70px Taj';const cw=g.measureText(NEXT).width+110;g.fillStyle=IN;rr(540-cw/2,690,cw,128,64);g.fill();txt(NEXT,540,757,'900 70px Taj','#FFFFFF',1);
 horizonWin(540,GY-30,3,0.5,a,1.05);g.restore()}
// ---------- RENDER ----------
const ATTR=[['a2','a3','كما أفتى الشيخ ابن باز'],['1d','1e','قدّره الشيخ ابن عثيمين'],['2b','2c','قدّره الشيخ ابن عثيمين'],['4a','4b','ذكره الشيخ ابن باز'],['5a','5c','أفتى بذلك الشيخ ابن باز'],['6a','6d','أفتى بذلك الشيخ ابن باز']];
const LBL={4:'الحكمة',5:'جواب السؤال',6:'الفريضة الفائتة'};
function render(T){
 if(!GRAIN){makeGrain();precompute()}
 const t=T;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.clearRect(0,0,W,H);
 drawBG(t);const s=stepAt(t);
 if(s>0){const fa=clamp((CARD0-t)/0.3,0,1),ap=eob((t-STEPSTART[s]+0.2)/0.45);
  if(s<=NR){g.save();g.translate(540,290);g.scale(0.7+0.3*ap,0.7+0.3*ap);txt(ar(s),0,0,'900 140px Kufi',IN,clamp(ap,0,1)*fa);g.restore();txt('الوقت '+ORD[s]+' من ٣',540,395,'900 38px Taj',SUB,fa)}
  else{if(s===5){const k=clamp((t-STEPSTART[5]+0.2)/2.4,0,1);const pul=(0.5-0.5*Math.cos(k*4*Math.PI))*(1-k*0.4);if(k<1){const gr=g.createRadialGradient(540,330,0,540,330,260);gr.addColorStop(0,`rgba(206,147,216,${0.75*pul})`);gr.addColorStop(1,'rgba(206,147,216,0)');g.fillStyle=gr;g.fillRect(200,150,680,360)}}badge(LBL[s],540,330,clamp(ap,0,1)*fa,46)}
  const hp=P.find(p=>p.step===s&&p.head);if(hp){const ha=clamp((t-hp.t1+0.15)/0.3,0,1)*fa;if(ha>0){const tx=hp.L.flat().map(i=>DISP[i]).join(' ');g.save();g.globalAlpha=ha;g.font='900 46px Taj';const cw=g.measureText(tx).width+80;g.fillStyle=INL;rr(540-cw/2,452,cw,76,38);g.fill();g.restore();txt(tx,540,491,'900 46px Taj',IN,ha)}}}
 for(const p of P){if(t<p.t0||t>p.t1+0.1)continue;const y0=p.step===0?(p.id==='q'||p.id==='a1'?290:300):(p.head?500:(p.step<=NR?560:500));drawPage(Object.assign({},p,{big:p.head?1:p.big}),t,y0)}
 drawStage(t);
 let src=null,sa=0;for(const p of P){if(p.src&&t>=ST[p.last]+0.25&&t<p.t1+0.05){src=p.src;sa=clamp((t-ST[p.last]-0.25)/0.3,0,1)*clamp((p.t1+0.05-t)/0.3,0,1)}}
 if(src)txt(src,540,1710,'700 34px Taj',SUB,sa);
 else for(const [a,b,tx] of ATTR){const v=during(t,byId(a).t0+0.3,byId(b).t1);if(v>0)txt(tx,540,1710,'700 34px Taj',SUB,v)}
 drawCover(t,t<OFF?1:clamp(1-(t-OFF)/0.35,0,1));
 drawCard(t);
}
window.render=render;window.TOTAL=TOTAL;window.INFO={ST:ST,EN:EN,STEPSTART,CARD0,TOTAL,PAGES:PAGES.map(p=>[p.id,p.t0,p.t1])};
const BG=[[0,'#FBF2E6','#F1E0C8'],[STEPSTART[1],'#F6EEF6','#F3DDD3'],[STEPSTART[2],'#FDF8EA','#F3E9CF'],[STEPSTART[3],'#FCEFE3','#F3D9C2'],[STEPSTART[4],'#F5F0F8','#E8DEEE'],[STEPSTART[5],'#EEF5EF','#DCEBE0'],[STEPSTART[6],'#FBEFEA','#F0DDD3']];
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
