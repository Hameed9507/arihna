// ================= EPISODE 14: قضاء الصلاة الفائتة =================

const P=PAGES;
P.forEach((p,i)=>{p.first=p.L[0][0];p.last=p.L[p.L.length-1].slice(-1)[0];p.t0=ST[p.first]-0.2});
const CARD0=EN[EN.length-1]+1.5;
P.forEach((p,i)=>{p.t1=i<P.length-1?P[i+1].t0:CARD0});
const byId=id=>P.find(p=>p.id===id);
const NS=6,NR=5,STEPSTART=[];for(let s=1;s<=NS;s++)STEPSTART[s]=P.find(p=>p.step===s).t0+0.2;
const TOTAL=CARD0+3.5;
const W_=(id,k=0)=>ST[byId(id).L.flat()[k]];
const on=(t,t0,d=0.35)=>clamp((t-t0+0.1)/d,0,1);
const during=(t,a,b)=>on(t,a)*clamp((b-t)/0.3,0,1);
function stepAt(t){let s=0;for(let k=1;k<=NS;k++)if(t>=STEPSTART[k]-0.2)s=k;return s}
function mir(X,fn){g.save();g.translate(2*X,0);g.scale(-1,1);const r=fn();g.restore();return r}
function fig(pose,X,s,a=1,o={}){if(a<=0)return;if(o.rug!==false){g.save();g.translate(X,GY);g.scale(s,1);g.translate(-X,-GY);prayRug(X,1,a);g.restore()}
 mir(X,()=>drawFig(typeof pose==='string'?POS[pose]:pose,X,s,a,{heart:o.heart===undefined?0.3:o.heart,noShadow:o.noShadow}))}
const blend=(a,b,u)=>u<=0?POS[a]:u>=1?POS[b]:mixPose(POS[a],POS[b],ease(u));
function tile(x,y,w,h,top,label,on_,a,col=IN){if(a<=0)return;g.save();g.globalAlpha=a;g.shadowColor='rgba(60,40,20,0.14)';g.shadowBlur=18;g.shadowOffsetY=6;g.fillStyle=on_?col:'#FFFDF8';rr(x-w/2,y,w,h,26);g.fill();g.shadowColor='transparent';g.strokeStyle=col;g.lineWidth=4;rr(x-w/2,y,w,h,26);g.stroke();
 const c=on_?'#FFFFFF':INK;txt(top,x,y+h*0.34,`900 ${Math.min(56,w*0.24)}px Taj`,c,1);label.split('|').forEach((l,i,A)=>txt(l,x,y+h*(A.length>1?0.6:0.68)+i*44-(A.length-1)*10,`700 ${Math.min(38,Math.max(32,w*0.16))}px Taj`,c,1));g.restore()}
function arrowL(x0,x1,y,a,col=IN){if(a<=0)return;g.save();g.globalAlpha=a;seg(g,[x0,y],[x1,y],8,col);seg(g,[x1+20,y-18],[x1,y],8,col);seg(g,[x1+20,y+18],[x1,y],8,col);g.restore()}
// ---------- symbol: sundial with five hour-segments (behind the figure) ----------
function sundial(x,lit,a,s=1){if(a<=0)return;g.save();g.globalAlpha=a;g.translate(x,GY);g.scale(s,s);
 g.shadowColor='rgba(70,45,25,0.18)';g.shadowBlur=20;g.shadowOffsetX=6;g.fillStyle='#E4C9A0';g.beginPath();g.moveTo(-46,0);g.lineTo(-36,-330);g.lineTo(36,-330);g.lineTo(46,0);g.closePath();g.fill();g.shadowColor='transparent';
 g.fillStyle='#C9A676';rr(-58,-24,116,24,6);g.fill();rr(-62,-352,124,26,8);g.fill();
 const cy=-370,R=150;
 g.fillStyle='#FFF8EC';g.beginPath();g.moveTo(-R,cy);g.arc(0,cy,R,Math.PI,2*Math.PI);g.closePath();g.fill();
 for(let k=0;k<5;k++){const a0=Math.PI+k*Math.PI/5,a1=a0+Math.PI/5,l=clamp(lit-k,0,1);
  if(l>0){g.globalAlpha=a*l;g.fillStyle=k%2?'#F6C56A':'#FFD37A';g.beginPath();g.moveTo(0,cy);g.arc(0,cy,R-10,a0+0.02,a1-0.02);g.closePath();g.fill();g.globalAlpha=a}
  seg(g,[0,cy],[R*Math.cos(a0),cy+R*Math.sin(a0)],3,'rgba(150,110,70,0.55)')}
 g.strokeStyle=IN;g.lineWidth=7;g.beginPath();g.moveTo(-R,cy);g.arc(0,cy,R,Math.PI,2*Math.PI);g.closePath();g.stroke();
 // gnomon shadow moves as the rulings pass
 const sa=Math.PI+0.25+clamp(lit,0,5)/5*(Math.PI-0.5);seg(g,[0,cy],[(R-24)*Math.cos(sa),cy+(R-24)*Math.sin(sa)],9,'rgba(74,40,20,0.75)');
 g.fillStyle=IN;g.beginPath();g.arc(0,cy,14,0,7);g.fill();
 g.restore()}
// ---------- bedroom ----------
function sunDisc(x,y,r,a){if(a<=0)return;g.save();g.globalAlpha=a;const gr=g.createRadialGradient(x,y,0,x,y,r*2.6);gr.addColorStop(0,'rgba(255,198,92,0.55)');gr.addColorStop(1,'rgba(255,198,92,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,r*2.6,0,7);g.fill();g.fillStyle='#FFC65C';g.beginPath();g.arc(x,y,r,0,7);g.fill();g.restore()}
function moon(x,y,r,sky,a){if(a<=0)return;g.save();g.globalAlpha=a;g.fillStyle='#FFF3D2';g.beginPath();g.arc(x,y,r,0,7);g.fill();g.fillStyle=sky;g.beginPath();g.arc(x+r*0.45,y-r*0.2,r*0.9,0,7);g.fill();g.restore()}
const WX=800,WT=880,WW=270,WH=400;
function winPath(){g.beginPath();g.moveTo(WX-WW/2,WT+WH);g.lineTo(WX-WW/2,WT+WW/2);g.arc(WX,WT+WW/2,WW/2,Math.PI,0);g.lineTo(WX+WW/2,WT+WH);g.closePath()}
function windowScene(sunY,night,a){if(a<=0)return;g.save();g.globalAlpha=a;
 const sky=night?['#B9B4D6','#E4DDF0']:['#F9C9B6','#FFF1DC'];const gr=g.createLinearGradient(0,WT,0,WT+WH);gr.addColorStop(0,sky[0]);gr.addColorStop(1,sky[1]);
 g.save();winPath();g.fillStyle=gr;g.fill();g.clip();
 if(night)moon(WX+40,WT+120,46,sky[0],1);else sunDisc(WX,sunY,46,1);
 g.fillStyle='rgba(214,180,140,0.55)';g.beginPath();g.moveTo(WX-WW/2,WT+WH);g.quadraticCurveTo(WX-40,WT+WH-70,WX+WW/2,WT+WH-30);g.lineTo(WX+WW/2,WT+WH);g.fill();
 g.restore();
 seg(g,[WX,WT+20],[WX,WT+WH],6,'#C9A676');seg(g,[WX-WW/2,WT+WH*0.55],[WX+WW/2,WT+WH*0.55],6,'#C9A676');
 winPath();g.strokeStyle='#C9A676';g.lineWidth=14;g.stroke();g.fillStyle='#C9A676';rr(WX-WW/2-24,WT+WH,WW+48,24,8);g.fill();
 g.restore()}
function lightBeam(a){if(a<=0)return;g.save();g.globalAlpha=a*0.5;const gr=g.createLinearGradient(WX,WT,500,GY);gr.addColorStop(0,'rgba(255,214,140,0.65)');gr.addColorStop(1,'rgba(255,214,140,0)');g.fillStyle=gr;
 g.beginPath();g.moveTo(WX-WW/2+10,WT+WH*0.4);g.lineTo(WX+WW/2-10,WT+WH*0.7);g.lineTo(560,GY);g.lineTo(220,GY);g.closePath();g.fill();g.restore()}
const BX0=150,BX1=720;
function bed(a){if(a<=0)return;g.save();g.globalAlpha=a;g.fillStyle='#B98A5E';rr(BX0-10,GY-40,BX1-BX0+20,40,8);g.fill();
 g.fillStyle='#FBF1E6';rr(BX0,GY-84,BX1-BX0,52,18);g.fill();g.strokeStyle='#D8BFA0';g.lineWidth=3;rr(BX0,GY-84,BX1-BX0,52,18);g.stroke();
 g.fillStyle='#B98A5E';rr(BX0-24,GY-200,26,200,10);g.fill();g.restore()}
function pillow(a){if(a<=0)return;g.save();g.globalAlpha=a;g.fillStyle='#FFFFFF';rr(BX0+16,GY-128,150,50,24);g.fill();g.strokeStyle='#E2CDB4';g.lineWidth=3;rr(BX0+16,GY-128,150,50,24);g.stroke();g.restore()}
function blanket(x0,x1,top,a){if(a<=0)return;g.save();g.globalAlpha=a;g.fillStyle=INL;g.strokeStyle=IN;g.lineWidth=4;g.beginPath();g.moveTo(x0,GY-70);g.bezierCurveTo(x0+10,top,x0+(x1-x0)*0.4,top-12,x0+(x1-x0)*0.6,top+8);g.bezierCurveTo(x0+(x1-x0)*0.8,top+24,x1-20,top+20,x1,GY-70);g.closePath();g.fill();g.stroke();
 g.strokeStyle='rgba(207,100,120,0.35)';g.lineWidth=3;for(let k=1;k<4;k++){const x=x0+(x1-x0)*k/4;g.beginPath();g.moveTo(x,top+20);g.lineTo(x+6,GY-74);g.stroke()}g.restore()}
function sleeper(a){if(a<=0)return;pillow(a);g.save();g.globalAlpha=a;g.fillStyle=BODY;g.beginPath();g.arc(BX0+104,GY-152,40,0,7);g.fill();g.restore();blanket(BX0+130,BX1-20,GY-196,a)}
function phone(t,ring,a,x=880){if(a<=0)return;g.save();g.globalAlpha=a;const sh=ring>0?Math.sin(t*60)*3*ring:0;g.translate(x+sh,GY-14);
 g.fillStyle='#3A2A20';rr(-58,-14,116,22,7);g.fill();g.fillStyle=ring>0?'#FFE1A8':'#6E5A4A';rr(-50,-11,100,13,4);g.fill();
 if(ring>0){g.strokeStyle=IN;g.lineCap='round';g.lineWidth=6;for(let k=1;k<=3;k++){const p=(t*1.6+k/3)%1;g.globalAlpha=a*ring*(1-p);g.beginPath();g.arc(0,-8,30+p*60,Math.PI*1.15,Math.PI*1.85);g.stroke()}}
 g.restore()}
function startle(x,y,a){if(a<=0)return;g.save();g.globalAlpha=a;for(const [dx,dy,ang] of [[-34,-8,-2.2],[0,-20,-1.57],[34,-8,-0.94]]){seg(g,[x+dx,y+dy],[x+dx+22*Math.cos(ang),y+dy+22*Math.sin(ang)],7,IN)}g.restore()}
function sitter(X,a,o={}){if(a<=0)return;mir(X,()=>drawFig(POS.SITB,X,1,a,{heart:0.25,noShadow:true}));blanket(X+60,BX1-20,GY-150,a)}
POS.SITB=Object.assign({},POS.SIT,{hip:[30,84],tor:96,ht:4,hN:[-70,96],hF:[-64,94],aN:[-210,74],aF:[-218,68],kN:[-96,98],kF:[-90,94],fN:-90,fF:-90});
// ---------- prayer-time tiles ----------
const PR=['الفجر','الظهر','العصر','المغرب','العشاء'];
function hourglass(x,y,u,a){if(a<=0)return;g.save();g.globalAlpha=a;g.translate(x,y);g.fillStyle='#C9A676';rr(-70,-110,140,18,6);g.fill();rr(-70,92,140,18,6);g.fill();
 g.strokeStyle=IN;g.lineWidth=6;g.beginPath();g.moveTo(-52,-92);g.lineTo(52,-92);g.lineTo(8,0);g.lineTo(52,92);g.lineTo(-52,92);g.lineTo(-8,0);g.closePath();g.fillStyle='rgba(255,253,248,0.9)';g.fill();g.stroke();
 g.fillStyle=GOLD;const top=1-u;g.beginPath();g.moveTo(-40*top,-6-80*top);g.lineTo(40*top,-6-80*top);g.lineTo(0,-6);g.closePath();g.fill();
 g.beginPath();g.moveTo(-46,90);g.lineTo(46,90);g.lineTo(46*(1-u*0.6),90-70*u);g.lineTo(-46*(1-u*0.6),90-70*u);g.closePath();g.fill();seg(g,[0,-4],[0,86],4,GOLD);g.restore()}
function sunset(t,u,a){if(a<=0)return;g.save();g.globalAlpha=a;const hy=GY-40;
 const gr=g.createLinearGradient(0,880,0,hy);gr.addColorStop(0,'rgba(255,224,190,0)');gr.addColorStop(1,'rgba(246,170,120,0.55)');g.fillStyle=gr;g.fillRect(0,880,W,hy-880);
 g.save();g.beginPath();g.rect(0,0,W,hy);g.clip();sunDisc(540,lerp(1180,hy+40,u),64,1);g.restore();
 g.fillStyle='#D9B583';g.beginPath();g.moveTo(0,hy);for(let x=0;x<=W;x+=60)g.lineTo(x,hy-14*Math.sin(x/170)-10);g.lineTo(W,GY);g.lineTo(0,GY);g.closePath();g.fill();
 g.fillStyle='rgba(120,80,50,0.35)';rr(120,hy+6,840,18,9);g.fill();badge('الخندق',540,hy+70,a,32,'#FFFFFF',SUB);g.restore()}
function soundArcs(x,y,a){if(a<=0)return;g.save();g.strokeStyle=IN;g.lineCap='round';g.lineWidth=6;for(let k=0;k<3;k++){g.globalAlpha=a*(1-k*0.25);g.beginPath();g.arc(x,y,20+k*16,-Math.PI*0.85,-Math.PI*0.15);g.stroke()}g.restore()}
function dot(x,y,r,fill,label,a,col='#FFFFFF'){if(a<=0)return;g.save();g.globalAlpha=a;g.fillStyle=fill;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.strokeStyle=fill==='#FFFDF8'?IN:fill;g.lineWidth=4;g.beginPath();g.arc(x,y,r,0,7);g.stroke();g.restore();txt(label,x,y+3,`900 ${r*0.95}px Kufi`,col,a)}
const MX=112,MS=0.72;
function drawStage(t){const s=stepAt(t),end=clamp((CARD0+0.2-t)/0.4,0,1);
 if(s===0){const sunU=ease((t-W_('o2',0))/1.6),sit=on(t,W_('o2',0),0.5);
  windowScene(lerp(WT+WH+60,WT+150,sunU),false,on(t,0,0.3));lightBeam(sunU);bed(1);
  sleeper(1-sit);sitter(340,sit);startle(340+10,GY-470,during(t,W_('o2',0),byId('q').t0+0.3));
  phone(t,during(t,W_('o1',3)-0.1,W_('o2',0)+0.6),1);badge('المنبه',880,GY-120,during(t,W_('o1',3),W_('o2',0)+0.6),34);
  return}
 const lit=Math.min(NR,clamp((t-STEPSTART[Math.min(s,NR)]+0.2)/0.6,0,1)+Math.min(s,NR)-1)+(s>NR?1:0);
 const sA=k=>clamp((t-STEPSTART[k]+0.3)/0.45,0,1)*(k<NS?clamp((STEPSTART[k+1]-0.25-t)/0.3,0,1):end);
 const kh0=byId('3b').t0+0.1,kh1=byId('3d').t0+0.1;const inKh=during(t,kh0,kh1);
 const dialA=clamp((t-STEPSTART[1]+0.3)/0.45,0,1)*end*(1-inKh)*(1-sA(6))*(1-during(t,STEPSTART[4]-0.1,STEPSTART[5]));
 sundial(MX,lit,dialA,MS);
 let a;
 if((a=sA(1))>0){const b=byId('1b').t0+0.2;
  const st=t<b?blend('CHEST','TAKBIR',(t-W_('1a',4)+0.2)/0.5):'CHEST';fig(st,600,0.9,a);
  const bq=clamp((byId('1q').t0+0.2-t)/0.3,0,1);badge('حين تستيقظ',790,960,bq*a*on(t,W_('1a',4)),40,t<b?IN:'#FFFFFF',t<b?'#FFFFFF':SUB);
  badge('حين تتذكر',410,960,bq*a*on(t,W_('1b',4)),40)}
 if((a=sA(2))>0){const u1=on(t,W_('2c',1)),u2=on(t,W_('2c',5)),j=on(t,W_('2d',2));
  tile(800,820,300,180,'سنة الفجر','ركعتان',u1>0.5,a*on(t,W_('2a',0)));arrowL(620,470,910,a*u2);tile(300,820,300,180,'الفريضة',j>0?'ركعتان جهرا':'ركعتان',u2>0.5,a*on(t,W_('2a',0)));
  fig('CHEST',600,0.72,a);soundArcs(600+18,GY-560*0.72-20,a*j*(0.75+0.25*Math.sin(t*6)))}
 if((a=sA(3))>0){const hd=byId('3d').t0+0.2;
  const k1=a*clamp((kh0-t)/0.3,0,1);if(k1>0){tile(780,920,300,190,'١','الفائتة',1,k1*on(t,W_('3a',8)));arrowL(610,460,1015,k1*on(t,W_('3a',9)));tile(300,920,300,190,'٢','الحاضرة',0,k1*on(t,W_('3a',9)));fig('CHEST',600,0.6,k1)}
  if(inKh>0){const u=clamp((t-W_('3b',10))/1.6,0,1);sunset(t,u,a*inKh);
   tile(760,1030,280,190,'العصر','أولا',on(t,byId('3c').t0+0.2)>0.5,a*inKh*on(t,W_('3b',8)));arrowL(600,470,1125,a*inKh*on(t,W_('3c',2)));tile(320,1030,280,190,'المغرب','ثانيا',on(t,W_('3c',2))>0.5,a*inKh*on(t,W_('3c',2)))}
  const k3=a*on(t,kh1+0.1);if(k3>0){const sw=on(t,W_('3d',6),0.6);hourglass(540,1020,clamp((t-kh1)/2.5,0,1),k3*(1-sw));
   tile(780,920,300,190,'١','الحاضرة',1,k3*sw);arrowL(610,460,1015,k3*sw);tile(300,920,300,190,'٢','الفائتة',0,k3*on(t,W_('3d',8)));fig('CHEST',600,0.6,k3*sw)}}
 if((a=sA(4))>0){const c=byId('4c').t0+0.2,d=byId('4d').t0+0.2,e=byId('4e').t0+0.2,alone=W_('4e',4)-0.1;
  const sit=on(t,W_('4d',5),0.6),sal=on(t,W_('4e',3),0.6);
  const imA=a*clamp((alone+0.4-t)/0.4,0,1);
  let you=t<W_('4d',5)-0.2?'CHEST':blend('CHEST','TASH',(t-W_('4d',5)+0.2)/0.6);if(t>alone)you=blend('TASH','CHEST',(t-alone)/0.6);
  let im=t<W_('4d',4)?'CHEST':'CHEST';if(t>W_('4e',3)-0.6)im=blend('CHEST','TASH',(t-W_('4e',3)+0.6)/0.5);
  fig(im,790,0.7,imA);fig(you,t>alone?lerp(360,560,ease((t-alone)/0.8)):360,0.7,a);
  badge('الإمام  العشاء',790,GY+84,imA,34);badge('أنت  المغرب',360,GY+84,a*clamp((alone+0.4-t)/0.4,0,1),34,GOLD);badge('العشاء',560,GY+84,a*on(t,alone+0.5),34,GOLD);
  const rows=a*on(t,c)*clamp((e-t)/0.4,0,1);if(rows>0){
   txt('الإمام',990,950,'900 34px Taj',SUB,rows);txt('أنت',990,1045,'900 34px Taj',SUB,rows);
   for(let k=0;k<4;k++){const x=850-k*150,lk=k<1?on(t,W_('4c',3)):(k<3?on(t,d+0.2+k*0.25):on(t,W_('4d',3)));
    dot(x,950,38,lk>0.5?IN:'#FFFDF8',ar(k+1),rows,lk>0.5?'#FFFFFF':INK);
    if(k<3)dot(x,1045,38,lk>0.5?GOLD:'#FFFDF8',ar(k+1),rows,lk>0.5?'#FFFFFF':INK);else badge('اجلس وانتظر',x-40,1045,rows*sit,34,GOLD)}}
  const tsl=a*during(t,W_('4e',3),alone);badge('تسلّم معه ✓',575,980,tsl,46,'#2F7D4F')}
 if((a=sA(5))>0){const b=byId('5b').t0+0.2,c=byId('5c').t0+0.2;
  for(let k=0;k<5;k++){const x=900-k*190;const missed=k===0;const lk=missed?on(t,W_('5b',1)):on(t,W_('5a',7)+k*0.12);
   tile(x,930,172,190,PR[k],missed?(lk>0.5?'قضاء':'فاتت'):(on(t,c+0.4)>0.5?'صحيحة':'✓'),missed?lk>0.5:false,a*on(t,W_('5a',0)+k*0.1),missed&&lk<=0.5?'#9A8A7C':(missed?IN:'#2F7D4F'))}
  fig('CHEST',600,0.6,a*on(t,b))}
 if((a=sA(6))>0){const b=byId('6b').t0+0.2,c=byId('6c').t0+0.2;
  windowScene(0,true,a);bed(a);
  const lie=on(t,W_('6b',0),0.6);sitter(340,a*(1-lie));sleeper(a*lie);
  phone(t,0,a,790);badge('المنبه ✓',790,GY-120,a*on(t,W_('6b',3)),34,IN);
  const w=a*on(t,W_('6c',7),0.5);if(w>0){drawFig(POS.DOWN,920,0.8,w,{heart:0.2})}
  badge('يوقظك',910,GY+84,w,32,GOLD)}
}
// ---------- COVER ----------
function drawCover(t,a){if(a<=0)return;g.save();g.globalAlpha=a;
 const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#FBF1EE');gr.addColorStop(1,'#EEDCD2');g.fillStyle=gr;g.fillRect(0,0,W,H);
 const gw=g.createRadialGradient(560,1250,0,560,1250,600);gw.addColorStop(0,'rgba(255,214,150,0.40)');gw.addColorStop(1,'rgba(255,214,150,0)');g.fillStyle=gw;g.fillRect(0,0,W,H);
 g.fillStyle='rgba(255,255,255,0.18)';g.fillRect(0,GY,W,H-GY);seg(g,[0,GY],[W,GY],3,'rgba(120,80,50,0.25)');g.drawImage(GRAIN,0,0);
 const br=1+0.012*Math.sin(t*3);g.save();g.translate(540,215);g.scale(br,br);txt('أرِحنا بها',0,0,'700 190px Amiri',IN,1);g.restore();
 txt('رواه أبو داود',540,385,'700 32px Taj',SUB,1);
 g.font='900 64px Taj';const sw=g.measureText('سلسلة في أحكام الصلاة').width;g.fillStyle='rgba(240,150,70,0.38)';rr(540-sw/2-14,498,sw+28,30,15);g.fill();
 txt('سلسلة في أحكام الصلاة',540,483,'900 64px Taj',INK,1);
 txt('الحلقة الرابعة عشرة',540,592,'900 42px Taj',SUB,1);
 g.font='900 66px Taj';const cw=g.measureText('قضاء الصلاة الفائتة').width+120;g.shadowColor='rgba(120,40,60,0.3)';g.shadowBlur=24;g.shadowOffsetY=8;g.fillStyle=IN;rr(540-cw/2,640,cw,108,54);g.fill();g.shadowColor='transparent';
 txt('قضاء الصلاة الفائتة',540,696,'900 66px Taj','#FFFFFF',1);
 txt('لمن فاتته بنوم أو نسيان',540,800,'900 40px Taj',INK,1);
 g.font='900 32px Taj';const nw=g.measureText('نسخة تعليمية').width+50;g.strokeStyle=IN;g.lineWidth=3;g.fillStyle='#FFFFFF';rr(540-nw/2,850,nw,58,29);g.fill();g.stroke();txt('نسخة تعليمية',540,880,'900 32px Taj',IN,1);
 windowScene(WT+150,false,1);lightBeam(1);bed(1);sitter(340,1);startle(350,GY-470,1);phone(t,1,1);
 g.restore()}
// ---------- CLOSING ----------
const NEXT='أوقات النهي';
function drawCard(t){const a=clamp((t-CARD0)/0.5,0,1);if(a<=0)return;g.save();g.globalAlpha=a;
 const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#FBF3F2');gr.addColorStop(1,'#F0E2DE');g.fillStyle=gr;g.fillRect(0,0,W,H);g.drawImage(GRAIN,0,0);
 txt('الحلقة القادمة',540,610,'900 52px Taj',SUB,1);
 g.font='900 70px Taj';const cw=g.measureText(NEXT).width+110;g.fillStyle=IN;rr(540-cw/2,690,cw,128,64);g.fill();txt(NEXT,540,757,'900 70px Taj','#FFFFFF',1);
 sundial(540,5,a,0.8);g.restore()}
// ---------- RENDER ----------
function render(T){
 if(!GRAIN){makeGrain();precompute()}
 const t=T;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.clearRect(0,0,W,H);
 drawBG(t);const s=stepAt(t);
 if(s>0){const fa=clamp((CARD0-t)/0.3,0,1),ap=eob((t-STEPSTART[s]+0.2)/0.45);
  if(s<=NR){g.save();g.translate(540,300);g.scale(0.7+0.3*ap,0.7+0.3*ap);txt(ar(s),0,0,'900 140px Kufi',IN,clamp(ap,0,1)*fa);g.restore();txt('من أهم أحكام القضاء',540,405,'900 38px Taj',SUB,fa)}
  else badge('تذكير',540,330,clamp(ap,0,1)*fa,46);
  const hp=P.find(p=>p.step===s&&p.head);const LBL={4:'القضاء مع الجماعة'};if(hp||LBL[s]){const ha=clamp((t-(hp?hp.t1:STEPSTART[s]+0.25)+0.15)/0.3,0,1)*fa;if(ha>0){const tx=hp?hp.L.flat().map(i=>DISP[i]).join(' '):LBL[s];g.save();g.globalAlpha=ha;g.font='900 46px Taj';const cw=g.measureText(tx).width+80;g.fillStyle=INL;rr(540-cw/2,452,cw,76,38);g.fill();g.restore();txt(tx,540,491,'900 46px Taj',IN,ha)}}}
 const q2=byId('q2');if(t>q2.t0&&t<STEPSTART[1]-0.2){const b=during(t,ST[q2.first]+0.3,STEPSTART[1]-0.2);txt('٥',540,660,'900 170px Kufi',IN,b)}
 for(const p of P){if(t<p.t0||t>p.t1+0.1)continue;const y0=p.step===0?(p.id==='q'?270:300):(p.head?500:(p.step<=NR?560:470));drawPage(Object.assign({},p,{big:p.head?1:p.big}),t,y0)}
 drawStage(t);
 let src=null,sa=0;for(const p of P){if(p.src&&t>=ST[p.last]+0.25&&t<p.t1+0.05){src=p.src;sa=clamp((t-ST[p.last]-0.25)/0.3,0,1)*clamp((p.t1+0.05-t)/0.3,0,1)}}
 if(src)txt(src,540,1710,'700 34px Taj',SUB,sa);
 else if(s===1)txt('الأحكام من فتاوى الشيخ ابن باز',540,1710,'700 34px Taj',SUB,during(t,STEPSTART[1],byId('1q').t0));
 else if(s>=2&&s<=5){const kh=s===3?during(t,byId('3b').t0-0.1,byId('3d').t0+0.2):0;txt('أفتى بذلك الشيخ ابن باز',540,1710,'700 34px Taj',SUB,on(t,STEPSTART[s]+0.3)*(1-kh)*clamp((STEPSTART[s+1]-0.25-t)/0.3,0,1))}
 drawCover(t,t<OFF?1:clamp(1-(t-OFF)/0.35,0,1));
 drawCard(t);
}
window.render=render;window.TOTAL=TOTAL;window.INFO={steps:[],ST:ST,EN:EN,CUES:{q:byId('q').t0,tiles:[]},STEPSTART,CARD0,TOTAL,PAGES:PAGES.map(p=>[p.id,p.t0,p.t1])};
const BG=[[0,'#FBEFEA','#F0DDD3'],[STEPSTART[1],'#F8EFE6','#F0DCC9'],[STEPSTART[2],'#FBF3E6','#F2E0C6'],[STEPSTART[3],'#FBF0E4','#F1DCC6'],[STEPSTART[4],'#EEF5EF','#DCEBE0'],[STEPSTART[5],'#F7F1E7','#EBDFCB'],[STEPSTART[6],'#F3F0F8','#E4DEEE']];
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
