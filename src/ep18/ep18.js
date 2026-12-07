// ================= EPISODE 18: صلاة العيدين =================
const P=PAGES;
POS.NAT=Object.assign({},POS.TARB,{tor:96,ht:-6,hN:[-58,70],hF:[-50,66],pal:200});
POS.WALK=Object.assign({},POS.CHEST,{hip:[0,254],tor:93,hN:[34,232],hF:[-48,250],aN:[-72,14],aF:[74,24],fN:180,fF:196,pal:-90});
POS.GIVE=Object.assign({},POS.DOWN,{tor:92,hN:[-128,300],pal:-90,eb:-1});
POS.TAKE=Object.assign({},POS.DOWN,{tor:92,hN:[-120,292],hF:[-112,286],pal:90,eb:-1});
P.forEach((p,i)=>{p.first=p.L[0][0];p.last=p.L[p.L.length-1].slice(-1)[0];p.t0=ST[p.first]-0.2});
const CARD0=EN[EN.length-1]+1.6;
P.forEach((p,i)=>{p.t1=i<P.length-1?P[i+1].t0+0.14:CARD0});
P.forEach((p,i)=>{p.tin=i?Math.max(p.t0,P[i-1].t1-0.02):p.t0});
const byId=id=>P.find(p=>p.id===id);
const NS=11,STEPSTART=[];for(let s=1;s<=NS;s++)STEPSTART[s]=P.find(p=>p.step===s).t0+0.2;
const NUM={1:1,2:2,3:3,4:4,5:5,7:6,8:7,9:8,10:9,11:10};
const TITLE={1:'بلا أذان ولا إقامة',2:'الصلاة قبل الخطبة',3:'التكبيرات الزوائد',4:'المسجد والمصلى',5:'إذا فاتتك صلاة العيد',7:'الأكل يوم العيد',8:'أيام التكبير',9:'زكاة الفطر قبل الصلاة',10:'ذبح الأضحية بعد الصلاة',11:'سنة تجمع العيدين'};
const TOTAL=CARD0+3.6;
const W_=(id,k=0)=>ST[byId(id).L.flat()[k]];
const E_=(id)=>EN[byId(id).last];
const on=(t,t0,d=0.35)=>clamp((t-t0+0.1)/d,0,1);
const during=(t,a,b)=>on(t,a)*clamp((b-t)/0.3,0,1);
function stepAt(t){let s=0;for(let k=1;k<=NS;k++)if(t>=STEPSTART[k]-0.2)s=k;return s}
function mir(X,fn){g.save();g.translate(2*X,0);g.scale(-1,1);const r=fn();g.restore();return r}
function tinted(col,far,fn){const b=BODY,f=FAR;BODY=col;FAR=far;fn();BODY=b;FAR=f}
function atY(y,fn){g.save();g.translate(0,y-GY);const r=fn();g.restore();return r}
function tile(x,y,w,h,top,label,on_,a,col=IN){if(a<=0)return;g.save();g.globalAlpha=a;g.shadowColor='rgba(40,50,90,0.14)';g.shadowBlur=18;g.shadowOffsetY=6;g.fillStyle=on_?col:'#FFFDF8';rr(x-w/2,y,w,h,26);g.fill();g.shadowColor='transparent';g.strokeStyle=col;g.lineWidth=4;rr(x-w/2,y,w,h,26);g.stroke();
 const c=on_?'#FFFFFF':INK;const big=/^[٠-٩]+$/.test(top);if(top)txt(top,x,y+h*(big?0.34:0.32),big?`900 ${Math.min(76,w*0.3)}px Kufi`:`900 ${Math.min(56,w*0.24)}px Taj`,c,1);
 label.split('|').forEach((l,i,A)=>txt(l,x,y+h*(top?(A.length>1?0.62:0.72):(A.length>1?0.36:0.5))+i*46,`900 ${Math.min(40,Math.max(32,w*0.16))}px Taj`,c,1));g.restore()}
function check(x,y,r,a,col='#2F7D4F',tk='#FFFFFF'){if(a<=0)return;g.save();g.globalAlpha=a;g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.strokeStyle=tk;g.lineWidth=r*0.22;g.lineCap='round';g.lineJoin='round';g.beginPath();g.moveTo(x-r*.42,y+r*.02);g.lineTo(x-r*.1,y+r*.34);g.lineTo(x+r*.45,y-r*.3);g.stroke();g.restore()}
function arrowL(x0,x1,y,a,col=IN){if(a<=0)return;g.save();g.globalAlpha=a;seg(g,[x0,y],[x1,y],8,col);seg(g,[x1+20,y-18],[x1,y],8,col);seg(g,[x1+20,y+18],[x1,y],8,col);g.restore()}
function arrowR(x0,x1,y,a,col=IN){if(a<=0)return;g.save();g.globalAlpha=a;seg(g,[x0,y],[x1,y],8,col);seg(g,[x1-20,y-18],[x1,y],8,col);seg(g,[x1-20,y+18],[x1,y],8,col);g.restore()}
function glow(x,y,r,a,rgb='140,158,255'){if(a<=0)return;const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,`rgba(${rgb},${0.6*a})`);gr.addColorStop(1,`rgba(${rgb},0)`);g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
function sunDisc(x,y,r,a){if(a<=0)return;g.save();g.globalAlpha=a;const gr=g.createRadialGradient(x,y,0,x,y,r*2.6);gr.addColorStop(0,'rgba(255,198,92,0.55)');gr.addColorStop(1,'rgba(255,198,92,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,r*2.6,0,7);g.fill();g.fillStyle='#FFC65C';g.beginPath();g.arc(x,y,r,0,7);g.fill();g.restore()}
function crescent(x,y,r,a){if(a<=0)return;const c=document.createElement('canvas');c.width=c.height=Math.ceil(r*2+8);const q=c.getContext('2d');const o=r+4;q.fillStyle='#F2C65A';q.beginPath();q.arc(o,o,r,0,7);q.fill();q.globalCompositeOperation='destination-out';q.beginPath();q.arc(o+r*0.42,o-r*0.22,r*0.86,0,7);q.fill();g.save();g.globalAlpha=a;g.drawImage(c,x-o,y-o);g.restore()}
function soundArcs(x,y,a,t,dir=-1){if(a<=0)return;g.save();g.strokeStyle=IN;g.lineCap='round';g.lineWidth=7;for(let k=0;k<3;k++){const p=((t||0)*0.9+k/3)%1;g.globalAlpha=a*(1-p)*0.9;g.beginPath();const r=30+p*90;g.arc(x,y,r,dir<0?Math.PI*0.78:-Math.PI*0.22,dir<0?Math.PI*1.22:Math.PI*0.22);g.stroke()}g.restore()}
function ell(x,y,rx,ry,col){g.fillStyle=col;g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill()}
function leg(x,y0,y1,w,col){g.fillStyle=col;rr(x-w/2,y0,w,y1-y0,w/2);g.fill()}
function arch(x,y,w,h,col,fill,lw=8){g.beginPath();g.moveTo(x-w/2,y);g.lineTo(x-w/2,y-h+w/2);g.arc(x,y-h+w/2,w/2,Math.PI,0);g.lineTo(x+w/2,y);if(fill){g.fillStyle=fill;g.fill()}g.strokeStyle=col;g.lineWidth=lw;g.stroke()}
// ---------- SYMBOL: an open musalla wall with two strings of lamps ----------
function lamp(x,y,r,lit,a,pul=1){g.save();g.globalAlpha=a;seg(g,[x,y-r-16],[x,y-r],2,'rgba(90,70,50,0.55)');
 if(lit>0){g.globalAlpha=a*lit;glow(x,y,r*3.4,0.95*pul,'255,205,110');g.globalAlpha=a}
 g.fillStyle=lit>0.5?'#FFD37A':'#F3EEE6';g.beginPath();g.arc(x,y,r,0,7);g.fill();
 g.strokeStyle=lit>0.5?IN:'#B9AE9F';g.lineWidth=Math.max(3,r*0.22);g.beginPath();g.arc(x,y,r,0,7);g.stroke();
 if(lit>0.5){g.fillStyle='rgba(255,255,255,0.75)';g.beginPath();g.arc(x-r*0.3,y-r*0.32,r*0.28,0,7);g.fill()}
 g.restore()}
// returns lamp positions; rows: A = 1 big + 6, B = 1 big + 5 (right to left)
function lampRows(x,yb,s){const R=[];for(const [n,yc,half] of [[7,-470,270],[6,-372,225]]){const row=[];for(let k=0;k<n;k++){const u=k/(n-1);const lx=x+s*(half-2*half*u);const ly=yb+s*(yc+46*(1-Math.pow(2*u-1,2)));row.push([lx,ly])}R.push(row)}return R}
function musalla(x,yb,s,a,o={}){if(a<=0)return;const litA=o.litA||0,litB=o.litB||0,t=o.t||0;g.save();g.globalAlpha=a;
 g.fillStyle='rgba(60,40,20,0.10)';g.beginPath();g.ellipse(x,yb+4,330*s,14*s,0,0,7);g.fill();
 // wall
 g.fillStyle='#E9D3AE';rr(x-310*s,yb-170*s,620*s,170*s,10*s);g.fill();g.fillStyle='#D2B385';rr(x-322*s,yb-186*s,644*s,22*s,8*s);g.fill();
 for(let k=-2;k<=2;k++){if(k===0)continue;g.fillStyle='rgba(180,150,110,0.35)';rr(x+k*118*s-34*s,yb-130*s,68*s,96*s,30*s);g.fill()}
 // central mihrab arch
 g.fillStyle='#E9D3AE';rr(x-104*s,yb-318*s,208*s,318*s,12*s);g.fill();
 arch(x,yb,150*s,280*s,'#C9A676','#FFF3DC',7*s);
 g.fillStyle=IN;g.beginPath();g.moveTo(x-112*s,yb-318*s);g.lineTo(x+112*s,yb-318*s);g.lineTo(x+112*s,yb-336*s);g.lineTo(x-112*s,yb-336*s);g.fill();
 // cords and lamps
 const R=lampRows(x,yb,s);
 [[R[0],270,-470],[R[1],225,-372]].forEach(([row,half,yc],ri)=>{g.strokeStyle='rgba(90,70,50,0.55)';g.lineWidth=2.5;g.beginPath();for(let k=0;k<=40;k++){const u=k/40;const lx=x+s*(half+30-2*(half+30)*u);const ly=yb+s*(yc-34+46*(1-Math.pow(2*u-1,2)));k?g.lineTo(lx,ly):g.moveTo(lx,ly)}g.stroke();
  const lit=ri===0?litA:litB;row.forEach(([lx,ly],k)=>{const big=k===0;const pul=o.pulse?0.7+0.3*Math.sin(t*5+k):1;lamp(lx,ly,(big?30:20)*s,clamp(lit-k,0,1),1,pul)})});
 if(o.labels>0){g.globalAlpha=a*o.labels;txt('الإحرام',R[0][0][0]+6,R[0][0][1]+52*s,`900 ${28*s}px Taj`,IN,1);txt('القيام',R[1][0][0]+6,R[1][0][1]+50*s,`900 ${28*s}px Taj`,IN,1);
}
 g.restore();return R}
function carpet(x0,x1,a,y=GY){if(a<=0)return;g.save();g.globalAlpha=a;g.fillStyle='#B5483F';rr(x0,y-8,x1-x0,14,6);g.fill();g.fillStyle='rgba(255,230,190,0.55)';for(let x=x0+16;x<x1-10;x+=34)g.fillRect(x,y-4,14,4);g.restore()}
function congregation(xs,a,s=0.48){if(a<=0)return;tinted('#7A4626','#5C3219',()=>xs.forEach(x=>drawFig(POS.NAT,x,s,a,{heart:0})))}
// ---------- the mosque door ----------
function door(x,a,open_,sc=1){if(a<=0)return;g.save();g.globalAlpha=a;g.translate(x,GY);g.scale(sc,sc);g.translate(-x,-GY);g.shadowColor='rgba(40,55,65,0.18)';g.shadowBlur=22;g.fillStyle='#E4C9A0';rr(x-170,GY-620,340,620,16);g.fill();g.shadowColor='transparent';
 arch(x,GY,210,480,'#C9A676','#FFF3DC');
 const gr=g.createRadialGradient(x,GY-200,0,x,GY-200,260);gr.addColorStop(0,`rgba(255,214,150,${0.45*open_})`);gr.addColorStop(1,'rgba(255,214,150,0)');g.fillStyle=gr;g.beginPath();g.arc(x,GY-200,260,0,7);g.fill();
 g.fillStyle=IN;g.beginPath();g.moveTo(x-46,GY-640);g.bezierCurveTo(x-60,GY-700,x-12,GY-712,x,GY-744);g.bezierCurveTo(x+12,GY-712,x+60,GY-700,x+46,GY-640);g.closePath();g.fill();
 g.restore()}
// ---------- a house (flat roof, parapet), window light ----------
function house(x,yb,s,a,win){if(a<=0)return;g.save();g.globalAlpha=a;g.translate(x,yb);g.scale(s,s);
 g.fillStyle='rgba(60,40,20,0.10)';g.beginPath();g.ellipse(0,4,230,12,0,0,7);g.fill();
 g.shadowColor='rgba(70,50,30,0.18)';g.shadowBlur=18;g.fillStyle='#EBD9BD';rr(-200,-330,400,330,10);g.fill();g.shadowColor='transparent';
 g.fillStyle='#D7BE97';rr(-214,-350,428,26,6);g.fill();for(let k=-3;k<=3;k++){rr(k*58-12,-372,24,26,4);g.fill()}
 g.fillStyle='#9C6B42';rr(-40,-170,80,170,8);g.fill();g.fillStyle='#E7C98F';g.beginPath();g.arc(22,-86,5,0,7);g.fill();
 for(const wx of [-128,128]){if(win>0){glow(wx,-232,150,win,'255,205,110')}g.fillStyle=win>0.5?'#FFD98A':'#F7EEDF';rr(wx-46,-280,92,96,10);g.fill();g.strokeStyle='#B79368';g.lineWidth=6;rr(wx-46,-280,92,96,10);g.stroke();seg(g,[wx,-280],[wx,-184],4,'#B79368')}
 g.restore()}
// ---------- dates, plate, ram, sack ----------
function dates(x,y,s,a){if(a<=0)return;g.save();g.globalAlpha=a;g.translate(x,y);g.scale(s,s);
 g.fillStyle='rgba(60,40,20,0.12)';g.beginPath();g.ellipse(0,4,110,12,0,0,7);g.fill();
 const D_=[[-58,-74],[-20,-82],[18,-80],[56,-72],[-38,-104],[2,-108],[40,-100],[-16,-128],[22,-126]];
 for(const [dx,dy] of D_){g.save();g.translate(dx,dy);g.rotate(dx*0.006);ell(0,0,22,32,'#6E3A1E');ell(-7,-10,6,12,'rgba(255,220,180,0.35)');g.restore()}
 g.fillStyle='#E6CBA0';g.beginPath();g.moveTo(-110,-70);g.lineTo(110,-70);g.quadraticCurveTo(96,0,0,0);g.quadraticCurveTo(-96,0,-110,-70);g.fill();
 g.strokeStyle='#C9A676';g.lineWidth=4;g.beginPath();g.moveTo(-110,-70);g.lineTo(110,-70);g.stroke();
 for(let k=-2;k<=2;k++){seg(g,[k*36,-62],[k*30,-10],3,'rgba(160,120,70,0.5)')}g.restore()}
function plate(x,y,s,a){if(a<=0)return;g.save();g.globalAlpha=a;g.translate(x,y);g.scale(s,s);
 g.fillStyle='rgba(60,40,20,0.12)';g.beginPath();g.ellipse(0,4,140,14,0,0,7);g.fill();
 g.fillStyle='#F3E6CF';g.beginPath();g.moveTo(-120,-44);g.quadraticCurveTo(-110,-80,-50,-104);g.quadraticCurveTo(0,-126,50,-104);g.quadraticCurveTo(110,-80,120,-44);g.fill();
 for(let k=0;k<40;k++){const u=(k*37%40)/40,v=(k*17%40)/40;ell(-96+192*u,-52-48*v*(1-Math.abs(u-0.5)),5,3,'rgba(210,180,130,0.7)')}
 g.fillStyle='#FFFFFF';g.beginPath();g.ellipse(0,-40,150,30,0,0,Math.PI);g.fill();g.strokeStyle=IN;g.lineWidth=6;g.beginPath();g.ellipse(0,-40,150,30,0,0,Math.PI);g.stroke();
 g.fillStyle='#FFFFFF';rr(-150,-46,300,12,6);g.fill();g.restore()}
function ram(x,y,s,a=1){if(a<=0)return;g.save();g.globalAlpha=a;g.translate(x,y);g.scale(s,s);const w='#F4EADB',d='#5A3B28';
 g.fillStyle='rgba(60,40,20,0.12)';g.beginPath();g.ellipse(0,4,80,10,0,0,7);g.fill();
 leg(-30,-70,0,12,d);leg(-12,-70,0,12,d);leg(24,-70,0,12,d);leg(40,-70,0,12,d);
 for(const [dx,dy,r] of [[-40,-100,30],[-12,-112,32],[18,-108,30],[40,-96,26],[-26,-82,26],[10,-80,28],[34,-80,22]])ell(dx,dy,r,r,w);
 ell(68,-112,22,26,d);g.strokeStyle='#C9A676';g.lineWidth=8;g.lineCap='round';g.beginPath();g.arc(60,-126,16,Math.PI*1.1,Math.PI*2.6);g.stroke();g.restore()}
function sack(x,y,s,a){if(a<=0)return;g.save();g.globalAlpha=a;g.translate(x,y);g.scale(s,s);
 g.fillStyle='#E9D7B4';g.beginPath();g.moveTo(-34,-70);g.quadraticCurveTo(-54,0,-40,40);g.quadraticCurveTo(0,56,40,40);g.quadraticCurveTo(54,0,34,-70);g.quadraticCurveTo(0,-60,-34,-70);g.fill();
 g.strokeStyle='#B79368';g.lineWidth=4;g.stroke();g.fillStyle='#E9D7B4';g.beginPath();g.moveTo(-20,-66);g.lineTo(-30,-92);g.lineTo(0,-80);g.lineTo(30,-92);g.lineTo(20,-66);g.fill();g.stroke();
 seg(g,[-24,-68],[24,-68],6,IN);txt('طعام',0,2,'900 26px Taj','#7A5A36',1);g.restore()}
// tile with a drawn icon
function tileI(x,y,w,h,label,lit,a,draw){if(a<=0)return;g.save();g.globalAlpha=a;g.shadowColor='rgba(40,50,90,0.14)';g.shadowBlur=18;g.shadowOffsetY=6;g.fillStyle=lit>0.5?INL:'#FFFDF8';rr(x-w/2,y,w,h,28);g.fill();g.shadowColor='transparent';g.strokeStyle=IN;g.lineWidth=4;rr(x-w/2,y,w,h,28);g.stroke();
 if(lit>0)glow(x,y+h*0.42,110,0.5*lit);g.save();g.translate(x,y+h*0.62);draw();g.restore();txt(label,x,y+h-34,'900 38px Taj',lit>0.5?IN:INK,1);g.restore()}
function walkAt(x,y,s,a,t,right){atY(y,()=>{if(right)mir(x,()=>drawFig(walkPose(t),x,s,a,{heart:0.3}));else drawFig(walkPose(t),x,s,a,{heart:0.3})})}
function dashPath(pts,a,col=IN){if(a<=0)return;g.save();g.globalAlpha=a;g.strokeStyle=col;g.lineWidth=7;g.lineCap='round';g.setLineDash([18,14]);g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke();g.setLineDash([]);g.restore()}
// ---------- stage ----------
function drawStage(t){const s=stepAt(t);
 const sA=k=>clamp((t-STEPSTART[k]+0.3)/0.45,0,1)*(k<NS?clamp((STEPSTART[k+1]-0.25-t)/0.3,0,1):1);
 // ----- opening: unlit lamps and a question -----
 if(s===0){const a=clamp((STEPSTART[1]-0.25-t)/0.3,0,1);musalla(430,GY,0.95,a,{t});
  const wu=clamp((t-OFF)/2.6,0,1);drawFig(wu<1?walkPose(t-OFF):POS.DOWN,lerp(1010,880,ease(wu)),0.56,a,{heart:0.3});
  const q=a*on(t,byId('q').t0+0.3);if(q>0){const R=lampRows(430,GY,0.95);const pu=1+0.06*Math.sin(t*5);g.save();g.translate(430,R[0][3][1]-120);g.scale(pu,pu);badge('؟',0,0,q,64);g.restore()}
  const b=a*on(t,W_('a1',2));badge('عشرة أحكام',430,GY+70,b,40);return}
 let a;
 // ----- 1: no adhan, no iqamah -----
 if((a=sA(1))>0){musalla(400,GY,0.82,a,{t});carpet(640,1040,a);congregation([720,850,980],a);
  const ta=a*clamp((byId('1q').t0+0.2-t)/0.3,0,1);tile(760,830,300,160,'لا','أذان',on(t,W_('1a',3))>0.5,ta*on(t,W_('1a',3),0.4));tile(330,830,300,160,'لا','إقامة',on(t,W_('1a',5))>0.5,ta*on(t,W_('1a',5),0.4))}
 // ----- 2: two rak'ahs before the khutbah -----
 if((a=sA(2))>0){musalla(400,GY,0.82,a,{t});carpet(640,1040,a);congregation([720,850,980],a);
  tile(760,830,300,175,'١','الصلاة',on(t,W_('2a',1))>0.5,a*on(t,W_('2a',1),0.4));arrowL(590,500,918,a*on(t,W_('2a',3)));tile(330,830,300,175,'٢','الخطبة',on(t,W_('2a',3))>0.5,a*on(t,W_('2a',3),0.4))}
 // ----- 3: the extra takbirs light the lamps -----
 if((a=sA(3))>0){const s3=1.18,x3=560;
  const lA=clamp((t-W_('3a',0))/0.4,0,1)+clamp((t-W_('3a',3))/1.1*6,0,6);const lB=clamp((t-W_('3b',0))/0.4,0,1)+clamp((t-W_('3b',0)-0.35)/0.95*5,0,5);
  const R=musalla(x3,GY,s3,a,{litA:lA,litB:lB,t,labels:on(t,W_('3a',3),0.5)});
  const b=a*on(t,W_('3a',3));if(b>0){const k=clamp((t-W_('3a',3))/2.4,0,1);const pul=(0.5-0.5*Math.cos(k*4*Math.PI))*(1-k*0.4);if(k<1)glow(x3,860,220,pul*b);badge('جواب السؤال',x3,860,b,40);}
  badge('٦ في الركعة الأولى',780,GY+64,a*on(t,W_('3a',3)),32,'#FFFFFF',INK);badge('٥ في الركعة الثانية',330,GY+64,a*on(t,W_('3b',0)),32,'#FFFFFF',INK);
  const c=a*on(t,W_('3c',5),0.4);check(x3,GY-150*s3,44,c);}
 // ----- 4: mosque vs musalla -----
 if((a=sA(4))>0){const r=a*on(t,byId('4a').t0+0.2);door(800,r,0.8,0.52);badge('المسجد',800,GY+60,r,32,'#FFFFFF',INK);
  tile(800,915,280,150,'٢','تحية المسجد',on(t,W_('4a',6))>0.5,r*on(t,W_('4a',6),0.4));
  g.save();g.globalAlpha=a*0.5;g.setLineDash([14,12]);g.strokeStyle='rgba(120,90,60,0.5)';g.lineWidth=3;g.beginPath();g.moveTo(540,1010);g.lineTo(540,GY-10);g.stroke();g.setLineDash([]);g.restore();
  const l=a*on(t,byId('4b').t0+0.2);musalla(270,GY,0.55,l,{t});carpet(200,470,l);congregation([350],l,0.5);badge('المصلى',270,GY+60,l,32,'#FFFFFF',INK);
  const tk=l*on(t,W_('4c',2));if(tk>0){txt('الله أكبر',330,1080,'900 52px Taj',IN,tk);soundArcs(430,1180,tk,t,1)}}
 // ----- 5: missed it -> make it up at home -----
 if((a=sA(5))>0){const dim=1-0.55*on(t,W_('5a',1),0.8);musalla(300,GY,0.62,a*dim,{t});badge('فاتتك',300,GY+60,a*on(t,W_('5a',1)),32,'#FFFFFF',INK);
  const h=a*on(t,byId('5b').t0+0.2);house(790,GY,0.78,h,on(t,W_('5c',3),0.8)+0.4*on(t,W_('5b',3)));
  tile(790,915,300,150,'٢','على صفتها',on(t,W_('5b',6))>0.5,h*on(t,W_('5b',4),0.4))}
 // ----- 6: section: fitr vs adha -----
 if((a=sA(6))>0){g.save();g.globalAlpha=a*0.6;g.setLineDash([14,12]);g.strokeStyle='rgba(120,90,60,0.5)';g.lineWidth=3;g.beginPath();g.moveTo(540,960);g.lineTo(540,GY-10);g.stroke();g.setLineDash([]);g.restore();
  const f=a*on(t,W_('6a',4),0.5),d=a*on(t,W_('6a',6),0.5);
  dates(800,GY,1.25,f);crescent(880,1080,40,f);badge('عيد الفطر',800,GY+64,f,38);
  ram(270,GY,1.3,d);badge('عيد الأضحى',270,GY+64,d,38)}
 // ----- 7: eating -----
 if((a=sA(7))>0){const f=a*on(t,W_('7d',8),0.5),d=a*on(t,W_('7d',14),0.5);
  dates(820,GY,0.95,f);badge('قبل الخروج',820,GY+60,f,32,IN);plate(260,GY,0.9,d);badge('بعد الصلاة',260,GY+60,d,32,IN);
  const n=a*on(t,E_('7d')+0.45,0.5);if(n>0){g.save();g.globalAlpha=n;const y=1040,w=700,h=250;g.shadowColor='rgba(40,50,90,0.14)';g.shadowBlur=16;g.shadowOffsetY=5;g.fillStyle='#FFFDF8';rr(540-w/2,y,w,h,26);g.fill();g.shadowColor='transparent';g.strokeStyle=IN;g.lineWidth=3;rr(540-w/2,y,w,h,26);g.stroke();
   txt('وفي حديث أنس رضي الله عنه في الفطر',540,y+50,'900 34px Taj',SUB,1);txt('«حتى يأكل تمرات»',540,y+128,'700 64px Amiri','#4A2C14',1);txt('رواه البخاري',540,y+204,'700 30px Taj',SUB,1);g.restore()}}
 // ----- 8: days of takbir -----
 if((a=sA(8))>0){const r1=a*on(t,byId('8a').t0+0.2),y1=1010;
  if(r1>0){txt('الفطر',980,y1+40,'900 40px Taj',IN,r1);const x0=900,x1=760,fl=clamp((t-W_('8a',5))/((W_('8a',13)+0.3)-W_('8a',5)),0,1);
   g.save();g.globalAlpha=r1;g.fillStyle='#FFFDF8';rr(x1-10,y1+10,x0-x1+20,60,16);g.fill();g.strokeStyle=IN;g.lineWidth=4;rr(x1-10,y1+10,x0-x1+20,60,16);g.stroke();
   const gr=g.createLinearGradient(x0,0,x1,0);gr.addColorStop(0,'#5C6BC0');gr.addColorStop(1,'#FFC65C');g.fillStyle=gr;rr(x0-(x0-x1)*fl,y1+16,(x0-x1)*fl,48,12);g.fill();g.restore();
   crescent(x0-18,y1-24,16,r1*on(t,W_('8a',5)));sunDisc(x1+18,y1-24,12,r1*on(t,W_('8a',13)));
   txt('من الغروب حتى الخطبة',470,y1+40,'900 36px Taj',INK,r1*on(t,W_('8a',5)))}
  const r2=a*on(t,byId('8b').t0+0.2),y2=1230;
  if(r2>0){txt('الأضحى',980,y2-30,'900 40px Taj',IN,r2);txt('ذو الحجة',150,y2-30,'900 34px Taj',SUB,r2);const lit=clamp((t-W_('8b',3))/((E_('8b'))-W_('8b',3))*13,0,13);
   for(let k=0;k<13;k++){const x=972-k*66,l=clamp(lit-k,0,1);g.save();g.globalAlpha=r2;if(l>0)glow(x,y2+40,60,0.5*l);g.fillStyle=l>0.5?IN:'#FFFDF8';rr(x-29,y2+11,58,58,12);g.fill();g.strokeStyle=IN;g.lineWidth=3;rr(x-29,y2+11,58,58,12);g.stroke();
    txt(ar(k+1),x,y2+42,'900 28px Kufi',l>0.5?'#FFFFFF':INK,1);g.restore()}
   badge('١٣ يومًا',540,y2+150,r2*on(t,E_('8b')),36)}}
 // ----- 9: zakat al-fitr before the prayer -----
 if((a=sA(9))>0){const gv=drawFig(POS.GIVE,700,0.6,a,{heart:0.4});const hp=gv.M(gv.S.AN[1]);sack(hp[0]-14,hp[1]+8,0.95,a);
  tinted('#7A4626','#5C3219',()=>mir(380,()=>drawFig(POS.TAKE,380,0.56,a,{heart:0.3})));
  const c=a*on(t,W_('9d',9),0.5);badge('قبل صلاة العيد',540,GY+64,c,34);check(540,1060,40,c)}
 // ----- 10: pray, return, sacrifice -----
 if((a=sA(10))>0){const y=1060,w=270,h=250;const l1=on(t,W_('10d1',13),0.4),l2=on(t,W_('10d2',1),0.4),l3=on(t,W_('10d2',2),0.4);
  const ap=a*on(t,byId('10d1').t0+0.2);
  tileI(860,y,w,h,'نصلي',l1,ap,()=>musalla(0,40,0.26,1,{litA:7,litB:6}));arrowL(712,645,y+h/2,ap*l2);
  tileI(540,y,w,h,'نرجع',l2,ap*Math.max(0.35,l2),()=>house(0,40,0.36,1,1));arrowL(392,325,y+h/2,ap*l3);
  tileI(220,y,w,h,'ننحر',l3,ap*Math.max(0.35,l3),()=>ram(0,32,0.9));
  check(220,y-10,34,a*on(t,W_('10d2',6),0.4))}
 // ----- 11: going one way, returning another -----
 if((a=sA(11))>0){const yF=1350;
  g.save();g.globalAlpha=a;g.fillStyle='rgba(226,204,166,0.35)';g.fillRect(0,yF-4,W,GY-yF+4);g.strokeStyle='rgba(120,80,50,0.18)';g.lineWidth=2;g.beginPath();g.moveTo(0,yF-4);g.lineTo(W,yF-4);g.stroke();g.restore();
  musalla(190,yF,0.44,a,{litA:7,litB:6,t,pulse:1});house(890,yF,0.5,a,0.6);
  const pa=a*on(t,byId('11d').t0+0.2),k7=W_('11d',7);
  dashPath([[800,yF+22],[300,yF+22]],pa*0.9);arrowL(340,300,yF+22,pa*0.9);
  const pb=pa*on(t,k7);dashPath([[300,GY-18],[800,GY-18]],pb);arrowR(760,800,GY-18,pb);
  badge('الذهاب',930,yF+64,pa,30,'#FFFFFF',INK);badge('الرجوع',930,GY+64,pb,30,'#FFFFFF',INK);
  const go0=byId('11d').t0+0.2,go1=k7-0.2,back0=k7+0.1;
  if(t<go1+0.1){const u=clamp((t-go0)/(go1-go0),0,1);if(t<go0)atY(yF+26,()=>drawFig(POS.DOWN,820,0.38,a,{heart:0.3}));else walkAt(lerp(820,330,ease(u)),yF+26,0.38,a,t,false)}
  else{const u=clamp((t-back0)/(TOTAL-back0),0,1);walkAt(lerp(300,820,u),GY,0.5,a,t,true)}}
}
// ---------- static title pill (not spoken) ----------
function drawTitle(t){const s=stepAt(t);const T_=TITLE[s];if(!T_)return;const fa=clamp((CARD0-t)/0.3,0,1)*clamp((t-STEPSTART[s]+0.1)/0.3,0,1)*(s<NS?clamp((STEPSTART[s+1]-0.25-t)/0.3,0,1):1);if(fa<=0)return;
 const y=479;g.font='900 46px Taj';const w=g.measureText(T_).width;g.save();g.globalAlpha=fa;g.fillStyle=INL;rr(540-w/2-40,y-38,w+80,76,38);g.fill();g.restore();txt(T_,540,y+2,'900 46px Taj',IN,fa)}
// ---------- COVER ----------
function drawCover(t,a){if(a<=0)return;g.save();g.globalAlpha=a;
 const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#EEF0FB');gr.addColorStop(1,'#F6EBDA');g.fillStyle=gr;g.fillRect(0,0,W,H);
 glow(540,1250,600,0.55,'255,214,150');
 g.fillStyle='rgba(255,255,255,0.18)';g.fillRect(0,GY,W,H-GY);seg(g,[0,GY],[W,GY],3,'rgba(120,80,50,0.25)');g.drawImage(GRAIN,0,0);
 const br=1+0.012*Math.sin(t*3);g.save();g.translate(540,215);g.scale(br,br);txt('أرِحنا بها',0,0,'700 190px Amiri',IN,1);g.restore();
 txt('رواه أبو داود',540,385,'700 32px Taj',SUB,1);
 g.font='900 64px Taj';const sw=g.measureText('سلسلة في أحكام الصلاة').width;g.fillStyle='rgba(240,150,70,0.38)';rr(540-sw/2-14,498,sw+28,30,15);g.fill();
 txt('سلسلة في أحكام الصلاة',540,483,'900 64px Taj',INK,1);
 txt('الحلقة الثامنة عشرة',540,592,'900 42px Taj',SUB,1);
 g.font='900 66px Taj';const cw=g.measureText('صلاة العيدين').width+160;g.shadowColor='rgba(30,40,110,0.3)';g.shadowBlur=24;g.shadowOffsetY=8;g.fillStyle=IN;rr(540-cw/2,640,cw,108,54);g.fill();g.shadowColor='transparent';
 txt('صلاة العيدين',540,696,'900 66px Taj','#FFFFFF',1);
 txt('أحكام عيد الفطر وعيد الأضحى',540,800,'900 40px Taj',INK,1);
 g.font='900 32px Taj';const nw=g.measureText('نسخة تعليمية').width+50;g.strokeStyle=IN;g.lineWidth=3;g.fillStyle='#FFFFFF';rr(540-nw/2,850,nw,58,29);g.fill();g.stroke();txt('نسخة تعليمية',540,880,'900 32px Taj',IN,1);
 musalla(430,GY,0.95,1,{litA:7,litB:6,t,pulse:1});drawFig(POS.DOWN,880,0.56,1,{heart:0.5});
 g.restore()}
// ---------- CLOSING (text over the walking scene) ----------
const NEXT='صلاة الاستسقاء';
function drawCard(t){const a=clamp((t-CARD0)/0.5,0,1);if(a<=0)return;g.save();g.globalAlpha=a;
 txt('الحلقة القادمة',540,560,'900 52px Taj',SUB,1);
 g.font='900 66px Taj';const cw=g.measureText(NEXT).width+120;g.shadowColor='rgba(30,40,110,0.25)';g.shadowBlur=20;g.shadowOffsetY=6;g.fillStyle=IN;rr(540-cw/2,630,cw,128,64);g.fill();g.shadowColor='transparent';txt(NEXT,540,697,'900 66px Taj','#FFFFFF',1);g.restore()}
// ---------- RENDER ----------
const ATTR=[['2a','2a','ثبت ذلك في صحيح البخاري'],['3a','3c','كما قرره الشيخ ابن باز'],['4a','4c','أفتى بذلك الشيخ ابن باز'],['5b','5b','فتاوى اللجنة الدائمة ٨/٣٠٦'],['5c','5c','أفتى بذلك الشيخ ابن باز'],['8a','8b','أفتى بذلك الشيخ ابن باز']];
const NOTE={'7d':['يطعم أي يأكل'],'9d':['والأفضل صباح العيد ويجوز قبله بيوم أو يومين','أفتى بذلك الشيخ ابن باز'],'11d':['خالف الطريق أي ذهب من طريق ورجع من آخر']};
function render(T){
 if(!GRAIN){makeGrain();precompute()}
 const t=T;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.clearRect(0,0,W,H);
 drawBG(t);const s=stepAt(t);
 if(s>0){const fa=clamp((CARD0-t)/0.3,0,1),ap=eob((t-STEPSTART[s]+0.2)/0.45);
  if(NUM[s]){g.save();g.translate(540,280);g.scale(0.7+0.3*ap,0.7+0.3*ap);txt(ar(NUM[s]),0,0,'900 140px Kufi',IN,clamp(ap,0,1)*fa);g.restore();txt('من ١٠',540,385,'900 38px Taj',SUB,fa)}
  else badge('ما يختلف بين الفطر والأضحى',540,330,clamp(ap,0,1)*fa*clamp((STEPSTART[7]-0.25-t)/0.3,0,1),44)}
 drawTitle(t);
 for(const p of P){if(t<p.t0||t>p.t1+0.1)continue;const y0=p.step===0?300:(p.step===6?470:560);drawPage(p,t,y0)}
 drawStage(t);
 let src=null,sa=0,pid=null;for(const p of P){if(p.src&&t>=ST[p.last]+0.25&&t<p.t1+0.05){src=p.src;pid=p.id;sa=clamp((t-ST[p.last]-0.25)/0.3,0,1)*clamp((p.t1+0.05-t)/0.3,0,1)}}
 const by=1630;
 if(src){txt(src,540,by,'700 34px Taj',SUB,sa)}
 else for(const [a,b,tx] of ATTR){const v=during(t,byId(a).t0+0.3,byId(b).t1);if(v>0)txt(tx,540,by,'700 34px Taj',SUB,v)}
 for(const id in NOTE){const p=byId(id);const v=on(t,ST[p.last]+0.3,0.4)*clamp((p.t1+0.05-t)/0.3,0,1);if(v>0)NOTE[id].forEach((l,k)=>txt(l,540,by+54+k*46,k?'700 30px Taj':'700 32px Taj',SUB,v))}
 drawCover(t,t<OFF?1:clamp(1-(t-OFF)/0.35,0,1));
 drawCard(t);
}
window.render=render;window.TOTAL=TOTAL;window.INFO={ST:ST,EN:EN,STEPSTART,CARD0,TOTAL,PAGES:PAGES.map(p=>[p.id,p.t0,p.t1]),
 SWISH:P.filter(p=>p.k==='t').map(p=>p.t0+0.2),
 PAPER:P.filter(p=>p.k==='d').map(p=>p.t0+0.2).concat([E_('7d')+0.45]),
 TAPS:[W_('1a',3),W_('1a',5),W_('2a',1),W_('2a',3),W_('4a',6),W_('5b',4),W_('6a',4),W_('6a',6),W_('7d',8),W_('7d',14),W_('10d1',13),W_('10d2',1),W_('10d2',2)],
 CHIME:[W_('3a',0)].concat([0,1,2,3,4,5].map(k=>W_('3a',3)+k*1.1/6),[W_('3b',0)],[0,1,2,3,4].map(k=>W_('3b',0)+0.35+k*0.95/5)),
 SPARK:[W_('a1',2)].concat([1,2,3,4,5,6,7,8,9,10,11].map(k=>STEPSTART[k]+0.25),[W_('3a',3)]),
 CHECK:[W_('3c',5),W_('9d',9),W_('10d2',6)],
 STEPS:{go0:byId('11d').t0+0.2,go1:W_('11d',7)-0.2,back0:W_('11d',7)+0.1}};
const BG=[[0,'#EEF0FB','#F5EBDC'],[STEPSTART[1],'#F2F3FC','#E6E8F5'],[STEPSTART[2],'#FBF6EA','#F1E5CC'],[STEPSTART[3],'#EFF0FA','#E2E5F4'],[STEPSTART[4],'#FDF7EC','#F3E8D2'],[STEPSTART[5],'#F1F3FA','#E4E8F2'],[STEPSTART[6],'#FBF4E6','#F2E4C9'],[STEPSTART[7],'#EEF7F2','#E0EEE5'],[STEPSTART[8],'#F2F2FC','#E5E6F6'],[STEPSTART[9],'#FFF6E6','#FBE7C8'],[STEPSTART[10],'#F1F4F9','#E5EAF1'],[STEPSTART[11],'#FBF5E6','#F0E3C4']];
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
