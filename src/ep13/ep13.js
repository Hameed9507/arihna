// ================= EPISODE 13: المسبوق =================
const GOLD='#E0A93B',GOLDL='#F6D58E';
POS.WALK=Object.assign({},POS.CHEST,{hip:[0,254],tor:93,hN:[34,232],hF:[-48,250],aN:[-72,14],aF:[74,24],fN:180,fF:196,pal:-90});
POS.GOING=Object.assign({},POS.CHEST,{tor:138,ht:6,hip:[26,262],hN:[-112,262],hF:[-104,268],pal:-90});
const P=PAGES;
P.forEach((p,i)=>{p.first=p.L[0][0];p.last=p.L[p.L.length-1].slice(-1)[0];p.t0=ST[p.first]-0.2});
const CARD0=EN[EN.length-1]+1.5;
P.forEach((p,i)=>{p.t1=i<P.length-1?P[i+1].t0:CARD0});
const byId=id=>P.find(p=>p.id===id);
const NS=7,STEPSTART=[];for(let s=1;s<=NS;s++)STEPSTART[s]=P.find(p=>p.step===s).t0+0.2;
const TOTAL=CARD0+3.5;
const W_=(id,k=0)=>ST[byId(id).L.flat()[k]];   // time of k-th word on a page
const on=(t,t0,d=0.35)=>clamp((t-t0+0.1)/d,0,1);
const during=(t,a,b)=>on(t,a)*clamp((b-t)/0.3,0,1);
function stepAt(t){let s=0;for(let k=1;k<=NS;k++)if(t>=STEPSTART[k]-0.2)s=k;return s}
function mir(X,fn){g.save();g.translate(2*X,0);g.scale(-1,1);const r=fn();g.restore();return r}
// praying figure facing right (near hand = right hand)
function fig(pose,X,s,a=1,o={}){if(a<=0)return;if(o.rug!==false){g.save();g.translate(X,GY);g.scale(s,1);g.translate(-X,-GY);prayRug(X,1,a);g.restore()}
 mir(X,()=>drawFig(typeof pose==='string'?POS[pose]:pose,X,s,a,{heart:o.heart===undefined?0.3:o.heart}))}
const HALF=0.7,AMP=60;
function walkPose(t){const u=Math.PI*t/HALF,c=Math.cos(u),sn=Math.sin(u);const p=Object.assign({},POS.WALK,{hip:[0,253+6*Math.abs(sn)],
 aN:[-AMP*c,14+26*Math.max(0,-sn)],aF:[AMP*c+6,14+26*Math.max(0,sn)],hN:[30*c,244],hF:[-30*c-6,250],fN:180,fF:180});
 p.kN=ik(p.hip,p.aN,LEN.th,LEN.sh,p.kb)[0];p.kF=ik([p.hip[0]+4,p.hip[1]],p.aF,LEN.th,LEN.sh,p.kb)[0];return p}
const WALKS=[[byId('q').t0+0.5,STEPSTART[1]-0.4,0.82],[STEPSTART[1]-0.1,STEPSTART[2]-0.5,1],[STEPSTART[3]-0.1,byId('3a').t0+0.2,0.82],[byId('4c').t0+0.4,STEPSTART[5]-0.5,0.82]];
const dashOff=t=>WALKS.reduce((d,[a,b,k])=>d+clamp(t-a,0,b-a)*2*AMP*k/HALF,0);
const blend=(a,b,u)=>u<=0?POS[a]:u>=1?POS[b]:mixPose(POS[a],POS[b],ease(u));
// ---------- symbol: minaret with seven windows (behind the figure) ----------
function minaret(x,lit,a,s=1){if(a<=0)return;g.save();g.globalAlpha=a;g.translate(x,GY);g.scale(s,s);
 g.shadowColor='rgba(70,45,25,0.18)';g.shadowBlur=22;g.shadowOffsetX=6;g.fillStyle='#E4C9A0';g.beginPath();g.moveTo(-52,0);g.lineTo(-44,-640);g.lineTo(44,-640);g.lineTo(52,0);g.closePath();g.fill();g.shadowColor='transparent';
 g.fillStyle='#C9A676';rr(-62,-668,124,30,8);g.fill();rr(-62,-26,124,26,6);g.fill();
 g.fillStyle='#E4C9A0';g.fillRect(-28,-728,56,62);g.fillStyle='#C9A676';rr(-38,-742,76,18,6);g.fill();
 g.fillStyle=IN;g.beginPath();g.moveTo(-32,-742);g.bezierCurveTo(-44,-790,-8,-800,0,-826);g.bezierCurveTo(8,-800,44,-790,32,-742);g.closePath();g.fill();seg(g,[0,-826],[0,-850],6,'#C9A676');
 for(let k=0;k<7;k++){const y=-90-k*80,l=clamp(lit-k,0,1);
  if(l>0){const gr=g.createRadialGradient(0,y,0,0,y,70);gr.addColorStop(0,'rgba(255,205,110,'+0.75*l+')');gr.addColorStop(1,'rgba(255,205,110,0)');g.fillStyle=gr;g.beginPath();g.arc(0,y,70,0,7);g.fill()}
  const w=()=>{g.beginPath();g.moveTo(-19,y+28);g.lineTo(-19,y-8);g.arc(0,y-8,19,Math.PI,0);g.lineTo(19,y+28);g.closePath()};
  g.fillStyle='#8A6A48';w();g.fill();if(l>0){g.globalAlpha=a*l;g.fillStyle='#FFB81F';w();g.fill();g.globalAlpha=a}g.strokeStyle=IN;g.lineWidth=4;w();g.stroke()}
 g.restore()}
function arch(x,y,w,h,col,fill){g.beginPath();g.moveTo(x-w/2,y);g.lineTo(x-w/2,y-h+w/2);g.arc(x,y-h+w/2,w/2,Math.PI,0);g.lineTo(x+w/2,y);if(fill){g.fillStyle=fill;g.fill()}g.strokeStyle=col;g.lineWidth=8;g.stroke()}
// empty mosque: arches, the prayer line, and the path that stops before the line
function mosque(t,a){if(a<=0)return;g.save();g.globalAlpha=a;
 for(const x of [250,540,830])arch(x,GY-140,250,450,'#C9A676','rgba(255,250,238,0.65)');
 for(let k=0;k<5;k++){const x=560+k*100;g.fillStyle='#9E3A2E';rr(x,GY-70,84,56,8);g.fill();g.strokeStyle='rgba(255,230,200,0.6)';g.lineWidth=3;rr(x+10,GY-62,64,40,6);g.stroke()}
 seg(g,[548,GY-90],[1048,GY-90],7,GOLD);badge('الصف',800,GY-128,a,34,GOLD);
 const u=clamp((t-W_('o2'))/2.2,0,1),x1=lerp(90,430,u);g.setLineDash([4,26]);seg(g,[90,GY-42],[x1,GY-42],12,IN);g.setLineDash([]);
 g.fillStyle=IN;g.beginPath();g.arc(x1,GY-42,20,0,7);g.fill();
 badge('ركع قبل الصف',430,GY+80,on(t,W_('o2')+2.0)*a,38);
 g.restore()}
function tile(x,y,w,h,top,label,on_,a,col=IN){if(a<=0)return;g.save();g.globalAlpha=a;g.shadowColor='rgba(60,40,20,0.14)';g.shadowBlur=18;g.shadowOffsetY=6;g.fillStyle=on_?col:'#FFFDF8';rr(x-w/2,y,w,h,26);g.fill();g.shadowColor='transparent';g.strokeStyle=col;g.lineWidth=4;rr(x-w/2,y,w,h,26);g.stroke();
 const c=on_?'#FFFFFF':INK;txt(top,x,y+h*0.34,`900 ${Math.min(58,w*0.26)}px Taj`,c,1);label.split('|').forEach((l,i,A)=>txt(l,x,y+h*(A.length>2?0.58:0.66)+i*46-(A.length-1)*12,`700 ${Math.min(38,Math.max(34,w*0.17))}px Taj`,c,1));g.restore()}
function cross(x,y,r,a){if(a<=0)return;g.save();g.globalAlpha=a;g.fillStyle='#FFFDF8';g.beginPath();g.arc(x,y,r,0,7);g.fill();const c='#B23B34';g.strokeStyle=c;g.lineWidth=6;g.beginPath();g.arc(x,y,r,0,7);g.stroke();seg(g,[x-r*.4,y-r*.4],[x+r*.4,y+r*.4],10,c);seg(g,[x+r*.4,y-r*.4],[x-r*.4,y+r*.4],10,c);g.restore()}
function downArrow(x,y0,y1,a){if(a<=0)return;g.save();g.globalAlpha=a;g.setLineDash([14,14]);seg(g,[x,y0],[x,y1],8,IN);g.setLineDash([]);seg(g,[x-20,y1-22],[x,y1],8,IN);seg(g,[x+20,y1-22],[x,y1],8,IN);g.restore()}
const MX=108;
function drawStage(t){const s=stepAt(t),end=clamp((CARD0+0.2-t)/0.4,0,1);
 if(s===0){const q=on(t,byId('q').t0+0.2,0.5);mosque(t,on(t,ST[0],0.6)*(1-q));
  if(q>0){fig(walkPose(t),350,0.82,q,{rug:false});fig('RUKU',755,0.82,q);badge('الإمام',720,GY+82,q,34);badge('أنت',350,GY+82,q,34,GOLD)}return}
 const lit=clamp((t-STEPSTART[s]+0.2)/0.6,0,1)+s-1;const win=(a,b)=>clamp((t-a)/0.3,0,1)*clamp((b-t)/0.3,0,1);
 const mR=clamp((t-STEPSTART[1]+0.3)/0.45,0,1)*clamp((STEPSTART[2]-0.25-t)/0.3,0,1);
 const mL=clamp((t-STEPSTART[2]+0.3)/0.45,0,1)*end*(1-win(STEPSTART[3]-0.3,byId('3a').t0+0.2))*(1-win(byId('4c').t0+0.15,STEPSTART[5]-0.3));
 minaret(960,lit,mR,0.84);minaret(MX,lit,mL,0.84);
 const A=id=>{const p=byId(id);return during(t,p.t0+0.2,p.t1)};
 const sA=k=>clamp((t-STEPSTART[k]+0.3)/0.45,0,1)*(k<NS?clamp((STEPSTART[k+1]-0.25-t)/0.3,0,1):end);
 let a;
 if((a=sA(1))>0){fig(walkPose(t),330,1,a,{rug:false});
  g.save();g.globalAlpha=a;arch(700,GY,200,470,'#C9A676','rgba(255,236,190,0.75)');g.restore();
}
 if((a=sA(2))>0){let u1=clamp((t-W_('2c',4)+0.1)/0.6,0,1),u0=clamp((t-byId('2d').t0-0.2)/0.5,0,1);
  let ps=t<W_('2a',4)-0.2?'CHEST':null;
  let pose=t<byId('2c').t0+0.2?blend('CHEST','TAKBIR',(t-W_('2a',4)+0.2)/0.5):(u0>0?blend('GOING','TAKBIR',u0):blend('TAKBIR','GOING',u1));
  const m=ease((t-byId('2c').t0)/0.5)-ease((t-byId('2d').t0+0.1)/0.5);
  fig(pose,lerp(480,360,m),lerp(1,0.86,m),a);
  if(m>0){const bb=m*a;fig('RUKU',800,0.72,bb);badge('الإمام',800,1170,bb,34);downArrow(540,1010,1190,u1*bb)}
}
 if((a=sA(3))>0){const h=a*clamp((byId('3a').t0+0.2-t)/0.3,0,1);if(h>0){fig(walkPose(t),360,0.82,h,{rug:false});fig('RUKU',755,0.82,h);badge('الإمام',720,GY+82,h,34);badge('أنت',360,GY+82,h,34,GOLD)}
  const it=[['CHEST',945,'قائما',0],['RUKU',730,'راكعا',2],['SUJUD',500,'ساجدا',4],['JALSA',285,'جالسا',6]];
  for(const [p,x,l,k] of it){const b=a*on(t,W_('3a',k));fig(p,x,0.6,b);badge(l,x-10,GY+84,b,38)}}
 if((a=sA(4))>0){const c=byId('4c').t0+0.15,b=byId('4b').t0+0.15;
  if(t<c){const rise=clamp((t-W_('4b',1)+0.1)/0.6,0,1);const k=a*clamp((c-t)/0.3,0,1);
   fig('RUKU',360,0.86,k,{heart:0.35});fig(blend('RUKU','CHEST',rise),775,0.76,k);badge('الإمام',775,GY+82,k,34);badge('أنت',360,GY+82,k,34,GOLD);
   badge('أدركت الركعة ✓',540,1030,during(t,W_('4a',7),b)*a,46,'#2F7D4F')}
  else{const k=a*on(t,c);fig(walkPose(t),330,0.82,k,{rug:false});for(const [i,x] of [[0,720],[1,900]])fig('CHEST',x,0.72,k);
   seg(g,[620,GY+34],[1020,GY+34],8,GOLD);badge('الصف',810,GY+84,k,34,GOLD);cross(500,1050,70,k)}}
 if((a=sA(5))>0){const rise=clamp((t-W_('5a',8)+0.1)/0.8,0,1);
  fig(blend('TASH','CHEST',rise),530,0.94,a);
  const chip=(x,l,t0)=>{badge(l,x,890,a,38,'#FFFFFF',SUB);badge(l+' ✓',x,890,a*on(t,t0),38)};
  chip(820,'التسليمة الأولى',W_('5a',5));chip(380,'التسليمة الثانية',W_('5a',6)+0.5)}
 if((a=sA(6))>0){const t2=byId('6b').t0+0.2,t3=byId('6c').t0+0.2;
  if(t<t2){const k=a*clamp((t2-t)/0.3,0,1);tile(760,900,330,190,'أول صلاتك','ما أدركته',1,k*on(t,W_('6a',2)));tile(370,900,330,190,'آخرها','ما تقضيه',0,k*on(t,W_('6a',5)))}
  else{const k=a*on(t,t2);txt('مثال صلاة المغرب',590,848,'900 38px Taj',SUB,k);
   tile(850,885,240,265,'١','مع الإمام',1,k*on(t,W_('6b',2)));
   tile(590,885,240,265,'٢','تقضيها|ثم التشهد|الأول',0,k*on(t,t3));
   tile(330,885,240,265,'٣','تقضيها|ثم التشهد|والسلام',0,k*on(t,W_('6d',1)))}
  let pose=t<t3?'CHEST':(t<byId('6d').t0+0.2?blend('CHEST','TASH',(t-W_('6c',4)+0.2)/0.7):blend('TASH','CHEST',(t-W_('6d')+0.1)/0.6));
  if(t>W_('6d',2)-0.1)pose=blend('CHEST','TASH',(t-W_('6d',2)+0.1)/0.7);
  fig(pose,560,0.65,a)}
 if((a=sA(7))>0){const c=byId('7c').t0+0.2,q=byId('7q').t0+0.1;
  if(t<c){const k=a*clamp((c-t)/0.3,0,1);txt('صلاة الجمعة ركعتان',590,880,'900 38px Taj',SUB,k);
   tile(770,925,300,230,'الثانية','أدركت ركوعها',1,k*on(t,W_('7a',2)));tile(410,925,300,230,'ركعة','تقضيها|بعد سلامه',0,k*on(t,W_('7b',3)));
   badge('أدركت الجمعة ✓',590,1206,k*on(t,W_('7a',7)),46,'#2F7D4F')}
  else if(t<q){const k=a*on(t,c);txt('إن فاتك ركوع الثانية',590,880,'900 38px Taj',SUB,k);
   for(let i=0;i<4;i++)tile(848-i*172,925,150,190,ar(i+1),'ركعة',0,k*on(t,W_('7c',3)+i*0.12));
  }
  if(t<q)fig('CHEST',590,0.47,a*clamp((q-t)/0.3,0,1));
  else{const k=a*on(t,q);fig('TASH',560,0.9,k)}}
}
// ---------- COVER ----------
function drawCover(t,a){if(a<=0)return;g.save();g.globalAlpha=a;
 const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#F7F4EE');gr.addColorStop(1,'#EADFD0');g.fillStyle=gr;g.fillRect(0,0,W,H);
 const gw=g.createRadialGradient(540,1250,0,540,1250,600);gw.addColorStop(0,'rgba(255,214,150,0.40)');gw.addColorStop(1,'rgba(255,214,150,0)');g.fillStyle=gw;g.fillRect(0,0,W,H);
 g.fillStyle='rgba(255,255,255,0.18)';g.fillRect(0,GY,W,H-GY);seg(g,[0,GY],[W,GY],3,'rgba(120,80,50,0.25)');g.drawImage(GRAIN,0,0);
 const br=1+0.012*Math.sin(t*3);g.save();g.translate(540,235);g.scale(br,br);txt('أرِحنا بها',0,0,'700 190px Amiri',IN,1);g.restore();
 txt('رواه أبو داود',540,410,'700 32px Taj',SUB,1);
 g.font='900 64px Taj';const sw=g.measureText('سلسلة في أحكام الصلاة').width;g.fillStyle='rgba(240,150,70,0.38)';rr(540-sw/2-14,523,sw+28,30,15);g.fill();
 txt('سلسلة في أحكام الصلاة',540,508,'900 64px Taj',INK,1);
 txt('الحلقة الثالثة عشرة',540,622,'900 42px Taj',SUB,1);
 g.font='900 70px Taj';const cw=g.measureText('المسبوق').width+140;g.shadowColor='rgba(30,45,80,0.3)';g.shadowBlur=24;g.shadowOffsetY=8;g.fillStyle=IN;rr(540-cw/2,672,cw,110,55);g.fill();g.shadowColor='transparent';
 txt('المسبوق',540,728,'900 70px Taj','#FFFFFF',1);
 g.font='900 32px Taj';const nw=g.measureText('نسخة تعليمية').width+50;g.strokeStyle=IN;g.lineWidth=3;g.fillStyle='#FFFFFF';rr(540-nw/2,818,nw,58,29);g.fill();g.stroke();txt('نسخة تعليمية',540,848,'900 32px Taj',IN,1);
 minaret(900,7,1,0.74);fig('WALK',470,0.88,1,{rug:false,heart:0.4});
 g.restore()}
// ---------- CLOSING ----------
const NEXT='قضاء الصلاة الفائتة';
function drawCard(t){const a=clamp((t-CARD0)/0.5,0,1);if(a<=0)return;g.save();g.globalAlpha=a;
 const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#F4F6FB');gr.addColorStop(1,'#E6E9F2');g.fillStyle=gr;g.fillRect(0,0,W,H);g.drawImage(GRAIN,0,0);
 txt('الحلقة القادمة',540,610,'900 52px Taj',SUB,1);
 g.font='900 70px Taj';const cw=g.measureText(NEXT).width+110;g.fillStyle=IN;rr(540-cw/2,690,cw,128,64);g.fill();txt(NEXT,540,757,'900 70px Taj','#FFFFFF',1);
 minaret(540,7,a,0.70);g.restore()}
// ---------- RENDER ----------
function render(T){
 if(!GRAIN){makeGrain();precompute()}
 const t=T;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.clearRect(0,0,W,H);
 drawBG(t,dashOff(t));const s=stepAt(t);
 if(s>0){const fa=clamp((CARD0-t)/0.3,0,1),ap=eob((t-STEPSTART[s]+0.2)/0.45);g.save();g.translate(540,300);g.scale(0.7+0.3*ap,0.7+0.3*ap);txt(ar(s),0,0,'900 140px Kufi',IN,clamp(ap,0,1)*fa);g.restore();txt('من أهم أحكام المسبوق',540,405,'900 38px Taj',SUB,fa)}
 const q=byId('q');if(t>q.t0&&t<STEPSTART[1]-0.2){const b=during(t,ST[q.first]+0.9,STEPSTART[1]-0.2);txt('٧',540,640,'900 170px Kufi',IN,b);txt('من أهم أحكام المسبوق',540,775,'900 42px Taj',SUB,b)}
 for(const p of P){if(t<p.t0||t>p.t1+0.1)continue;if(p.head){const f=p.step;}const y0=p.step===0?(p.id==='q'?270:300):(p.head?500:470);drawPage(Object.assign({},p,{big:p.head?1:p.big}),t,y0)}
 drawStage(t);
 let src=null,sa=0;for(const p of P){if(p.src&&t>=ST[p.last]+0.25&&t<p.t1+0.05){src=p.src;sa=clamp((t-ST[p.last]-0.25)/0.3,0,1)*clamp((p.t1+0.05-t)/0.3,0,1)}}
 if(src)txt(src,540,1710,'700 34px Taj',SUB,sa);
 else if(s===1)txt('الأحكام الفقهية مستفادة من فتاوى الشيخ ابن باز',540,1710,'700 34px Taj',SUB,during(t,STEPSTART[1],byId('1c').t0+0.5));
 drawCover(t,t<OFF?1:clamp(1-(t-OFF)/0.35,0,1));
 drawCard(t);
}
const steps=[];for(const [a,b] of WALKS)for(let k=Math.ceil((a+0.15)/HALF);k*HALF<b-0.1;k++)steps.push(k*HALF);
window.render=render;window.TOTAL=TOTAL;window.INFO={steps,ST:ST,EN:EN,CUES:{q:byId('q').t0,three:[0,2,4,6].map(k=>W_('3a',k)),ok:[W_('4a',7),W_('7a',7)],x:byId('4c').t0+0.5,taslim:[W_('5a',5),W_('5a',6)+0.5],tiles:[W_('6a',2),W_('6a',5),W_('6b',2),byId('6c').t0+0.2,W_('6d',1),W_('7a',2),W_('7b',3),W_('7c',3)]},STEPSTART,CARD0,TOTAL,PAGES:PAGES.map(p=>[p.id,p.t0,p.t1])};
const BG=[[0,'#F5ECE2','#EBDBC8'],[STEPSTART[1],'#F8EFE6','#F0DCC9'],[STEPSTART[3],'#F7F1E7','#EBDFCB'],[STEPSTART[5],'#EEF5EF','#DCEBE0'],[STEPSTART[6],'#FBF0E4','#F1DCC6'],[STEPSTART[7],'#F3F4F8','#E4E6EF']];
function hex(c){return [parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)]}
function mixc(a,b,t){const A=hex(a),B=hex(b);return 'rgb('+A.map((v,i)=>Math.round(lerp(v,B[i],t))).join(',')+')'}
let GRAIN=null;
function makeGrain(){const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');const im=x.createImageData(W,H);const r=rng(7);for(let i=0;i<im.data.length;i+=4){const v=r()*255;im.data[i]=im.data[i+1]=im.data[i+2]=v;im.data[i+3]=10}x.putImageData(im,0,0);GRAIN=c}
function drawBG(t,off=0){let i=0;while(i+1<BG.length&&BG[i+1][0]<=t)i++;let top=BG[i][1],bot=BG[i][2];
 if(i>0){const u=ease((t-BG[i][0])/0.9);top=mixc(BG[i-1][1],BG[i][1],u);bot=mixc(BG[i-1][2],BG[i][2],u)}else{top=mixc(top,top,0);bot=mixc(bot,bot,0)}
 const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,top);gr.addColorStop(1,bot);g.fillStyle=gr;g.fillRect(0,0,W,H);
 const gw=g.createRadialGradient(560,1180,0,560,1180,620);gw.addColorStop(0,'rgba(255,214,160,0.30)');gw.addColorStop(1,'rgba(255,214,160,0)');g.fillStyle=gw;g.fillRect(0,0,W,H);
 // floor
 g.fillStyle='rgba(255,255,255,0.16)';g.fillRect(0,GY,W,H-GY);
 g.strokeStyle='rgba(120,80,50,0.25)';g.lineWidth=3;g.beginPath();g.moveTo(0,GY);g.lineTo(W,GY);g.stroke();
 g.setLineDash([22,16]);g.lineDashOffset=off;g.strokeStyle='rgba(120,80,50,0.20)';g.lineWidth=2;g.beginPath();g.moveTo(0,GY+42);g.lineTo(W,GY+42);g.stroke();g.setLineDash([]);g.lineDashOffset=0;
 g.drawImage(GRAIN,0,0)}
