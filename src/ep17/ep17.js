// ================= EPISODE 17: صلاة الجمعة وآدابها =================
const P=PAGES;
POS.NAT=Object.assign({},POS.TARB,{tor:96,ht:-6,hN:[-58,70],hF:[-50,66],pal:200});
P.forEach((p,i)=>{p.first=p.L[0][0];p.last=p.L[p.L.length-1].slice(-1)[0];p.t0=ST[p.first]-0.2});
const CARD0=EN[EN.length-1]+1.5;
P.forEach((p,i)=>{p.t1=i<P.length-1?P[i+1].t0:CARD0});
const byId=id=>P.find(p=>p.id===id);
const NS=10,NR=8,STEPSTART=[];for(let s=1;s<=NS;s++)STEPSTART[s]=P.find(p=>p.step===s).t0+0.2;
const TOTAL=CARD0+3.5;
const W_=(id,k=0)=>ST[byId(id).L.flat()[k]];
const on=(t,t0,d=0.35)=>clamp((t-t0+0.1)/d,0,1);
const during=(t,a,b)=>on(t,a)*clamp((b-t)/0.3,0,1);
function stepAt(t){let s=0;for(let k=1;k<=NS;k++)if(t>=STEPSTART[k]-0.2)s=k;return s}
function mir(X,fn){g.save();g.translate(2*X,0);g.scale(-1,1);const r=fn();g.restore();return r}
function fig(pose,X,s,a=1,o={}){if(a<=0)return;if(o.rug!==false){g.save();g.translate(X,GY);g.scale(s,1);g.translate(-X,-GY);prayRug(X,1,a);g.restore()}
 mir(X,()=>drawFig(typeof pose==='string'?POS[pose]:pose,X,s,a,{heart:o.heart===undefined?0.3:o.heart,noShadow:o.noShadow}))}
const blend=(a,b,u)=>u<=0?POS[a]:u>=1?POS[b]:mixPose(POS[a],POS[b],ease(u));
function tile(x,y,w,h,top,label,on_,a,col=IN){if(a<=0)return;g.save();g.globalAlpha=a;g.shadowColor='rgba(40,60,70,0.14)';g.shadowBlur=18;g.shadowOffsetY=6;g.fillStyle=on_?col:'#FFFDF8';rr(x-w/2,y,w,h,26);g.fill();g.shadowColor='transparent';g.strokeStyle=col;g.lineWidth=4;rr(x-w/2,y,w,h,26);g.stroke();
 const c=on_?'#FFFFFF':INK;const big=/^[٠-٩]+$/.test(top);if(top)txt(top,x,y+h*(big?0.34:0.32),big?`900 ${Math.min(76,w*0.3)}px Kufi`:`900 ${Math.min(56,w*0.24)}px Taj`,c,1);
 label.split('|').forEach((l,i,A)=>txt(l,x,y+h*(top?(A.length>1?0.62:0.72):(A.length>1?0.36:0.5))+i*46,`700 ${Math.min(38,Math.max(32,w*0.16))}px Taj`,c,1));g.restore()}
function cross(x,y,r,a){if(a<=0)return;g.save();g.globalAlpha=a;g.fillStyle='#FFFDF8';g.beginPath();g.arc(x,y,r,0,7);g.fill();const c='#B23B34';g.strokeStyle=c;g.lineWidth=6;g.beginPath();g.arc(x,y,r,0,7);g.stroke();seg(g,[x-r*.4,y-r*.4],[x+r*.4,y+r*.4],10,c);seg(g,[x+r*.4,y-r*.4],[x-r*.4,y+r*.4],10,c);g.restore()}
function check(x,y,r,a,col='#2F7D4F',tk='#FFFFFF'){if(a<=0)return;g.save();g.globalAlpha=a;g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.strokeStyle=tk;g.lineWidth=r*0.22;g.lineCap='round';g.lineJoin='round';g.beginPath();g.moveTo(x-r*.42,y+r*.02);g.lineTo(x-r*.1,y+r*.34);g.lineTo(x+r*.45,y-r*.3);g.stroke();g.restore()}
function arrowL(x0,x1,y,a,col=IN){if(a<=0)return;g.save();g.globalAlpha=a;seg(g,[x0,y],[x1,y],8,col);seg(g,[x1+20,y-18],[x1,y],8,col);seg(g,[x1+20,y+18],[x1,y],8,col);g.restore()}
function glow(x,y,r,a,rgb='92,198,222'){if(a<=0)return;const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,`rgba(${rgb},${0.6*a})`);gr.addColorStop(1,`rgba(${rgb},0)`);g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
function sunDisc(x,y,r,a){if(a<=0)return;g.save();g.globalAlpha=a;const gr=g.createRadialGradient(x,y,0,x,y,r*2.6);gr.addColorStop(0,'rgba(255,198,92,0.55)');gr.addColorStop(1,'rgba(255,198,92,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,r*2.6,0,7);g.fill();g.fillStyle='#FFC65C';g.beginPath();g.arc(x,y,r,0,7);g.fill();g.restore()}
// ---------- SYMBOL: a wooden minbar, eight lattice panels under its steps ----------
const WOOD='#B07A4A',WOODD='#8A5A32',TRIM='#E7C98F';
function lattice(x,y,r,lit,pul,a){g.save();if(lit>0){g.globalAlpha=a*lit;glow(x,y,r*3.2,0.9*pul);g.fillStyle=IN2;rr(x-r,y-r,2*r,2*r,5);g.fill();g.globalAlpha=a}
 g.strokeStyle=lit>0.5?'#FFFFFF':TRIM;g.lineWidth=3;rr(x-r,y-r,2*r,2*r,5);g.stroke();
 g.beginPath();g.moveTo(x-r,y);g.lineTo(x,y-r);g.lineTo(x+r,y);g.lineTo(x,y+r);g.closePath();g.stroke();g.restore()}
function minbar(x,yb,lit,a,s=1,o={}){if(a<=0)return;g.save();g.globalAlpha=a;g.translate(x,yb);g.scale((o.flip?-1:1)*s,s);
 g.fillStyle='rgba(60,40,20,0.10)';g.beginPath();g.ellipse(-10,4,190,12,0,0,7);g.fill();
 // kiosk at the top
 g.fillStyle=WOODD;rr(-172,-490,20,132,6);g.fill();rr(-114,-490,20,132,6);g.fill();
 g.fillStyle=WOOD;rr(-186,-504,106,18,6);g.fill();
 g.fillStyle=IN;g.beginPath();g.arc(-133,-504,44,Math.PI,0);g.closePath();g.fill();
 g.fillStyle=TRIM;g.beginPath();g.arc(-133,-556,8,0,7);g.fill();seg(g,[-133,-548],[-133,-564],4,TRIM);
 // body with steps
 g.shadowColor='rgba(70,40,20,0.20)';g.shadowBlur=18;g.shadowOffsetX=6;
 g.fillStyle=WOOD;g.beginPath();g.moveTo(112,0);g.lineTo(112,-40);let xx=112,yy=-40;
 for(let k=0;k<8;k++){yy-=40;g.lineTo(xx,yy);xx-=34;g.lineTo(xx,yy)}
 g.lineTo(-180,yy);g.lineTo(-180,0);g.closePath();g.fill();g.shadowColor='transparent';
 // stair edge highlight
 g.strokeStyle=TRIM;g.lineWidth=4;g.beginPath();g.moveTo(112,-40);xx=112;yy=-40;for(let k=0;k<8;k++){yy-=40;g.lineTo(xx,yy);xx-=34;g.lineTo(xx,yy)}g.stroke();
 // handrail
 seg(g,[118,-170],[-150,-488],10,WOODD);seg(g,[118,-170],[-150,-488],3,TRIM);
 for(let k=1;k<8;k++){const u=k/8;const rx=lerp(118,-150,u),ry=lerp(-170,-488,u);const sy=-40-40*k;seg(g,[rx,ry],[rx,sy+4],4,WOODD)}
 // eight lattice panels under the steps
 const pul=o.pulse!==undefined&&o.pulse>=0?0.65+0.35*Math.sin((o.t||0)*6):1;
 for(let k=0;k<8;k++){const cx=112-34*k-17,cy=-40-40*k+14;lattice(cx,cy,13,clamp(lit-k,0,1),o.pulse===k?pul:1,a)}
 // gate with a small dome
 g.fillStyle=WOODD;rr(104,-236,14,236,5);g.fill();rr(150,-236,14,236,5);g.fill();
 g.fillStyle=WOOD;rr(96,-250,76,18,6);g.fill();g.fillStyle=IN;g.beginPath();g.arc(134,-250,26,Math.PI,0);g.closePath();g.fill();
 g.fillStyle=TRIM;g.beginPath();g.arc(134,-282,6,0,7);g.fill();
 g.restore()}
function soundArcs(x,y,a,t,dir=-1){if(a<=0)return;g.save();g.strokeStyle=IN;g.lineCap='round';g.lineWidth=7;for(let k=0;k<3;k++){const p=((t||0)*0.9+k/3)%1;g.globalAlpha=a*(1-p)*0.9;g.beginPath();const r=30+p*90;g.arc(x,y,r,dir<0?Math.PI*0.78:-Math.PI*0.22,dir<0?Math.PI*1.22:Math.PI*0.22);g.stroke()}g.restore()}
// ---------- the mosque door (from ep15) ----------
function arch(x,y,w,h,col,fill){g.beginPath();g.moveTo(x-w/2,y);g.lineTo(x-w/2,y-h+w/2);g.arc(x,y-h+w/2,w/2,Math.PI,0);g.lineTo(x+w/2,y);if(fill){g.fillStyle=fill;g.fill()}g.strokeStyle=col;g.lineWidth=8;g.stroke()}
function door(x,a,open_,sc=1){if(a<=0)return;g.save();g.globalAlpha=a;g.translate(x,GY);g.scale(sc,sc);g.translate(-x,-GY);g.shadowColor='rgba(40,55,65,0.18)';g.shadowBlur=22;g.fillStyle='#E4C9A0';rr(x-170,GY-620,340,620,16);g.fill();g.shadowColor='transparent';
 arch(x,GY,210,480,'#C9A676','#FFF3DC');
 const gr=g.createRadialGradient(x,GY-200,0,x,GY-200,260);gr.addColorStop(0,`rgba(255,214,150,${0.45*open_})`);gr.addColorStop(1,'rgba(255,214,150,0)');g.fillStyle=gr;g.beginPath();g.arc(x,GY-200,260,0,7);g.fill();
 g.fillStyle=IN;g.beginPath();g.moveTo(x-46,GY-640);g.bezierCurveTo(x-60,GY-700,x-12,GY-712,x,GY-744);g.bezierCurveTo(x+12,GY-712,x+60,GY-700,x+46,GY-640);g.closePath();g.fill();
 g.restore()}
// ---------- offerings: camel, cow, horned ram, hen, egg ----------
function ell(x,y,rx,ry,col){g.fillStyle=col;g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill()}
function leg(x,y0,y1,w,col){g.fillStyle=col;rr(x-w/2,y0,w,y1-y0,w/2);g.fill()}
function camel(x,y,s){g.save();g.translate(x,y);g.scale(s,s);const c='#C9955A',d='#A87642';
 leg(-60,-150,0,16,d);leg(-36,-150,0,16,c);leg(44,-150,0,16,d);leg(68,-150,0,16,c);
 ell(0,-170,95,52,c);g.fillStyle=c;g.beginPath();g.moveTo(-60,-200);g.bezierCurveTo(-40,-290,30,-290,50,-200);g.fill();
 g.strokeStyle=c;g.lineWidth=30;g.lineCap='round';g.beginPath();g.moveTo(80,-175);g.bezierCurveTo(130,-170,120,-260,140,-300);g.stroke();
 ell(158,-300,34,20,c);ell(176,-298,14,12,d);ell(150,-318,6,9,d);g.restore()}
function cow(x,y,s){g.save();g.translate(x,y);g.scale(s,s);const c='#8C5A3C',d='#6E4430';
 leg(-55,-110,0,18,d);leg(-30,-110,0,18,c);leg(40,-110,0,18,d);leg(64,-110,0,18,c);
 g.fillStyle=c;rr(-80,-180,170,90,40);g.fill();ell(-20,-150,26,18,'#F3E6D3');ell(40,-130,18,12,'#F3E6D3');
 ell(110,-170,32,28,c);ell(128,-160,16,12,'#E7B9A0');g.strokeStyle='#F1E2C4';g.lineWidth=6;g.lineCap='round';g.beginPath();g.moveTo(96,-192);g.quadraticCurveTo(90,-212,100,-220);g.moveTo(116,-196);g.quadraticCurveTo(122,-216,114,-224);g.stroke();
 seg(g,[-80,-160],[-98,-120],6,d);g.restore()}
function ram(x,y,s){g.save();g.translate(x,y);g.scale(s,s);const w='#F4EADB',d='#5A3B28';
 leg(-30,-70,0,12,d);leg(-12,-70,0,12,d);leg(24,-70,0,12,d);leg(40,-70,0,12,d);
 for(const [dx,dy,r] of [[-40,-100,30],[-12,-112,32],[18,-108,30],[40,-96,26],[-26,-82,26],[10,-80,28],[34,-80,22]])ell(dx,dy,r,r,w);
 g.strokeStyle='#E2D2BC';g.lineWidth=2;
 ell(68,-112,22,26,d);
 g.strokeStyle='#C9A676';g.lineWidth=8;g.lineCap='round';g.beginPath();g.arc(60,-126,16,Math.PI*1.1,Math.PI*2.6);g.stroke();g.restore()}
function hen(x,y,s){g.save();g.translate(x,y);g.scale(s,s);const c='#E9D3AE',d='#B98A5E';
 seg(g,[-6,-30],[-10,0],5,'#D98B3A');seg(g,[8,-30],[10,0],5,'#D98B3A');
 ell(0,-56,44,34,c);g.fillStyle=c;g.beginPath();g.moveTo(-40,-60);g.lineTo(-66,-92);g.lineTo(-30,-74);g.fill();
 ell(34,-92,20,20,c);g.fillStyle='#D2493B';ell(32,-116,7,8,'#D2493B');ell(42,-114,6,7,'#D2493B');
 g.fillStyle='#E9A23B';g.beginPath();g.moveTo(52,-94);g.lineTo(66,-88);g.lineTo(52,-84);g.fill();ell(40,-96,3,3,'#3A2414');ell(-6,-56,22,14,d);g.restore()}
function egg(x,y,s){g.save();g.translate(x,y);g.scale(s,s);ell(0,-30,22,30,'#FBF2E1');g.strokeStyle='#D8C2A0';g.lineWidth=3;g.beginPath();g.ellipse(0,-30,22,30,0,0,7);g.stroke();g.restore()}
const OFF5=[[830,camel,1.2,'الأولى'],[600,cow,1.15,'الثانية'],[420,ram,1.15,'الثالثة'],[280,hen,1.1,'الرابعة'],[126,egg,1.15,'الخامسة']];
function offerings(t,a,shown,hi){if(a<=0)return;g.save();g.globalAlpha=a;
 OFF5.forEach(([x,fn,s,lb],k)=>{const v=clamp(shown-k,0,1);if(v<=0)return;const pop=eob(v);g.save();g.globalAlpha=a*v*(hi>=0&&hi!==k?0.55:1);
  if(k===hi)glow(x,GY-120,220,0.9*(0.75+0.25*Math.sin(t*5)));
  g.translate(x,GY);g.scale(pop,pop);g.translate(-x,-GY);fn(x,GY,s);g.restore();
  badge(lb,x,GY+56,a*v,26,k===hi?IN:'#FFFFFF',k===hi?'#FFFFFF':INK)});
 g.restore()}
// ---------- small icons for the first adab ----------
function iconTile(x,y,draw,label,lit,a,o={}){if(a<=0)return;g.save();g.globalAlpha=a;const w=190,h=190;g.shadowColor='rgba(40,60,70,0.14)';g.shadowBlur=18;g.shadowOffsetY=6;g.fillStyle=lit?INL:'#FFFDF8';rr(x-w/2,y-h/2,w,h,28);g.fill();g.shadowColor='transparent';g.strokeStyle=IN;g.lineWidth=4;rr(x-w/2,y-h/2,w,h,28);g.stroke();
 g.save();g.translate(x,y-22);draw();g.restore();txt(label,x,y+62,'900 32px Taj',INK,1);g.restore()}
function drop(x,y,r,col){g.fillStyle=col;g.beginPath();g.moveTo(x,y-r*1.6);g.bezierCurveTo(x+r*0.2,y-r*0.9,x+r,y-r*0.3,x+r,y+r*0.2);g.arc(x,y+r*0.2,r,0,Math.PI);g.bezierCurveTo(x-r,y-r*0.3,x-r*0.2,y-r*0.9,x,y-r*1.6);g.fill()}
const IC={
 water:()=>{drop(0,0,22,IN);drop(-38,18,14,IN2);drop(36,20,13,IN2)},
 miswak:()=>{g.rotate(-0.5);g.fillStyle='#A0703F';rr(-60,-9,104,18,9);g.fill();g.strokeStyle='#F1E2C4';g.lineWidth=3;for(let k=0;k<6;k++){g.beginPath();g.moveTo(44,-7+k*3);g.lineTo(64,-12+k*5);g.stroke()}},
 thobe:()=>{g.fillStyle='#FFFFFF';g.strokeStyle='#9FB9C2';g.lineWidth=4;g.beginPath();g.moveTo(-22,-46);g.lineTo(-58,-30);g.lineTo(-68,0);g.lineTo(-44,8);g.lineTo(-34,-10);g.lineTo(-34,52);g.lineTo(34,52);g.lineTo(34,-10);g.lineTo(44,8);g.lineTo(68,0);g.lineTo(58,-30);g.lineTo(22,-46);g.quadraticCurveTo(0,-30,-22,-46);g.closePath();g.fill();g.stroke();seg(g,[0,-36],[0,-6],3,'#9FB9C2')},
 bottle:()=>{g.fillStyle='#C98A2B';rr(-8,-56,16,14,4);g.fill();g.fillStyle=IN;g.beginPath();g.moveTo(-10,-42);g.lineTo(10,-42);g.bezierCurveTo(44,-20,44,40,0,46);g.bezierCurveTo(-44,40,-44,-20,-10,-42);g.fill();g.fillStyle='rgba(255,255,255,0.45)';g.beginPath();g.ellipse(-12,4,6,16,0.2,0,7);g.fill()}
};
// ---------- the mushaf on its stand ----------
function rehal(x,a){if(a<=0)return;g.save();g.globalAlpha=a;const y=GY;
 seg(g,[x-46,y],[x+30,y-96],9,'#8A5A32');seg(g,[x+46,y],[x-30,y-96],9,'#A0703F');
 g.fillStyle='#1F6E4F';g.beginPath();g.moveTo(x-78,y-92);g.quadraticCurveTo(x-40,y-104,x,y-96);g.quadraticCurveTo(x+40,y-104,x+78,y-92);g.lineTo(x+74,y-80);g.quadraticCurveTo(x+38,y-90,x,y-84);g.quadraticCurveTo(x-38,y-90,x-74,y-80);g.closePath();g.fill();
 g.fillStyle='#FFF8E8';g.beginPath();g.moveTo(x-70,y-96);g.quadraticCurveTo(x-36,y-114,x,y-102);g.quadraticCurveTo(x+36,y-114,x+70,y-96);g.lineTo(x+68,y-90);g.quadraticCurveTo(x+36,y-100,x,y-90);g.quadraticCurveTo(x-36,y-100,x-68,y-90);g.closePath();g.fill();
 g.restore()}
// ---------- phone and speech bubble (things to avoid) ----------
function phoneIcon(x,y,a){if(a<=0)return;g.save();g.globalAlpha=a;g.fillStyle='#3A2A20';rr(x-40,y-70,80,140,16);g.fill();g.fillStyle='#BFE6F0';rr(x-32,y-58,64,110,8);g.fill();g.fillStyle='#E35A4B';g.beginPath();g.arc(x+22,y-50,11,0,7);g.fill();g.restore()}
function bubble(x,y,a){if(a<=0)return;g.save();g.globalAlpha=a;g.fillStyle='#FFFDF8';g.strokeStyle='#8A6A48';g.lineWidth=4;rr(x-70,y-48,140,88,30);g.fill();g.stroke();g.beginPath();g.moveTo(x-20,y+38);g.lineTo(x-36,y+66);g.lineTo(x+4,y+40);g.fillStyle='#FFFDF8';g.fill();g.stroke();
 for(const dx of [-30,0,30]){g.fillStyle='#8A6A48';g.beginPath();g.arc(x+dx,y-4,7,0,7);g.fill()}g.restore()}
// ---------- rak'ah circles ----------
function rk(x,y,r,lit,label,a,col=IN){if(a<=0)return;g.save();g.globalAlpha=a;if(lit>0)glow(x,y,r*2.6,0.6*lit);g.fillStyle=lit>0.5?col:'#FFFDF8';g.beginPath();g.arc(x,y,r,0,7);g.fill();g.strokeStyle=col;g.lineWidth=5;g.stroke();
 if(label)txt(label,x,y+r+40,'900 30px Taj',INK,1);g.restore()}
function pairs(cx,y,n,lit,a,o={}){if(a<=0)return;const r=26,gp=12,gap=70;const w=r*4+gp;const tot=n*w+(n-1)*gap;let x=cx+tot/2;
 for(let i=0;i<n;i++){const xc=x-w/2;const l=clamp(lit-i,0,1);const dim=o.dim!==undefined&&i>=o.keep?o.dim:1;
  for(const dx of [r+gp/2,-(r+gp/2)])rk(xc+dx,y,r,l,'',a*dim);
  if(o.lbl)txt(o.lbl,xc,y+r+40,'900 28px Taj',SUB,a*l*dim);x-=w+gap}}
// ---------- calm prayer: two seconds per posture ----------
const SEQ=['CHEST','RUKU','CHEST','SUJUD','JALSA','SUJUD','TASH'];
function prayer(t,t0,t1,X,s,a){if(a<=0)return;if(t<t0){fig('DOWN',X,s,a);return}const dur=Math.max(2.0,(t1-t0)/SEQ.length);const c=t-t0;const k=Math.min(SEQ.length-1,Math.floor(c/dur)),f=clamp((c-k*dur)/0.8,0,1);fig(k===0?'CHEST':blend(SEQ[k-1],SEQ[k],f),X,s,a)}
// ---------- stage ----------
const MX=900,MS=0.7,MF={flip:1};
// ---------- the congregation and the khatib ----------
function tinted(col,far,fn){const b=BODY,f=FAR;BODY=col;FAR=far;fn();BODY=b;FAR=f}
function carpet(x0,x1,a){if(a<=0)return;g.save();g.globalAlpha=a;g.fillStyle='#B5483F';rr(x0,GY-8,x1-x0,14,6);g.fill();g.fillStyle='rgba(255,230,190,0.55)';for(let x=x0+16;x<x1-10;x+=34)g.fillRect(x,GY-4,14,4);g.restore()}
// people sitting naturally; right=true faces right (toward a minbar on the right)
function congregation(xs,a,right=true,s=0.5){if(a<=0)return;tinted('#7A4626','#5C3219',()=>xs.forEach(x=>{if(right)fig('NAT',x,s,a,{rug:false,heart:0});else drawFig(POS.NAT,x,s,a,{heart:0})}))}
// khatib standing (or sitting) on the step under the dome; mx,ms,flip describe the minbar
function khatib(mx,ms,flip,a,sitU=0){if(a<=0)return;const lx=-40,fy=GY-240*ms,sx=flip?mx-lx*ms:mx+lx*ms,sc=ms*0.72;
 g.save();g.translate(0,fy-GY+62*sc*ease(clamp(sitU,0,1)));tinted('#5E3C26','#46291A',()=>{const P_=sitU>0?mixPose(POS.DOWN,POS.SIT,ease(sitU)):POS.DOWN;if(flip)drawFig(P_,sx,sc,a,{heart:0,noShadow:true});else mir(sx,()=>drawFig(P_,sx,sc,a,{heart:0,noShadow:true}))});g.restore()}
const ROW=[150,280,410],HX=560;
function drawStage(t){window.__t=t;const s=stepAt(t),end=clamp((CARD0+0.2-t)/0.4,0,1);
 const litNow=s>=1&&s<=8?(s-1)+clamp((t-STEPSTART[s]+0.2)/0.6,0,1):(s>8?8:0);
 // ----- opening: the khutbah has begun, people sit facing the minbar -----
 if(s===0){const a1=byId('a1').t0+0.2;const sc=clamp((a1-t)/0.4,0,1);
  if(sc>0){door(900,sc,0.9,0.82);minbar(200,GY,0,sc,0.62);khatib(200,0.62,false,sc);soundArcs(240,GY-360,sc,t,1);
   carpet(300,560,sc);congregation([380,500],sc,false,0.48);
   const wu=clamp((t-OFF)/3.0,0,1);drawFig(wu<1?walkPose(t-OFF):POS.DOWN,lerp(860,660,ease(wu)),0.56,sc,{heart:0.3});
   const q=on(t,byId('q').t0+0.2);tile(740,600,300,180,'؟','تجلس|لتسمع الخطبة',0,sc*q*on(t,W_('q',1)));tile(360,600,300,180,'؟','تصلي ركعتين',0,sc*q*on(t,W_('q',5)))}
  const w=on(t,a1,0.5);if(w>0){const u=ease((t-a1)/1.2);minbar(560,GY-20,clamp((t-W_('a1',5))/1.6*8,0,8),w,lerp(0.8,1.0,u));badge('ثمانية آداب',560,GY+80,w*on(t,W_('a1',6)),40)}
  return}
 const sA=k=>clamp((t-STEPSTART[k]+0.3)/0.45,0,1)*(k<NS?clamp((STEPSTART[k+1]-0.25-t)/0.3,0,1):end);
 let a;
 // ----- 1: bathing, siwak, best clothes, perfume (at home, alone) -----
 if((a=sA(1))>0){const L=byId('1a').L;const ap=i=>a*on(t,ST[L[i][0]]);
  iconTile(560,1080,IC.water,'الاغتسال',0,ap(0));iconTile(330,1080,IC.miswak,'السواك',0,ap(1));iconTile(560,1300,IC.thobe,'أحسن الثياب',0,ap(2));iconTile(330,1300,IC.bottle,'الطيب',0,ap(3));
  fig('DOWN',830,0.6,a,{rug:false,heart:0.4})}
 // ----- 2: going early: he arrives first, the mosque is still empty -----
 if((a=sA(2))>0){const d0=byId('2d1').t0+0.1;const pre=a*clamp((d0+0.3-t)/0.3,0,1);
  if(pre>0){minbar(MX,GY,litNow,pre,MS,{pulse:1,t,flip:1});carpet(80,740,pre);const wu=clamp((t-STEPSTART[2])/2.6,0,1),wx=lerp(200,HX,ease(wu));if(wu<1)mir(wx,()=>drawFig(walkPose(t),wx,0.56,pre,{heart:0.3}));else fig('NAT',wx,0.56,pre,{heart:0.35,rug:false})}
  const o=a*on(t,d0);if(o>0){const sh=['2d1','2d2','2d3','2d4','2d5'].reduce((n,id,k)=>n+on(t,W_(id,byId(id).L.flat().length-1),0.5),0);
   const e0=byId('2e').t0+0.15;offerings(t,o,sh,t>e0?0:-1)}}
 // ----- 3: do not step over people -----
 if((a=sA(3))>0){const y=GY;minbar(MX,GY,litNow,a,MS,{pulse:2,t,flip:1});carpet(80,740,a);congregation(ROW,a);fig('NAT',HX,0.56,a,{heart:0.3,rug:false});
  const a1=a*on(t,W_('3a',1),0.5);if(a1>0){g.save();g.globalAlpha=a1;g.strokeStyle=IN;g.lineWidth=7;g.setLineDash([16,14]);g.lineCap='round';g.beginPath();g.moveTo(40,y-120);g.bezierCurveTo(120,y-560,560,y-560,660,y-200);g.stroke();g.setLineDash([]);g.restore();cross(345,y-430,40,a1*on(t,W_('3a',2),0.4))}
  const a2=a*on(t,W_('3a',5),0.5);if(a2>0){g.save();g.globalAlpha=a2;g.strokeStyle=IN;g.lineWidth=7;g.setLineDash([16,14]);g.beginPath();g.moveTo(345,y-330);g.lineTo(345,y-110);g.stroke();g.setLineDash([]);g.restore();cross(345,y-250,34,a2*on(t,W_('3a',6),0.4))}}
 // ----- 4: pray before the khutbah; the answer -----
 if((a=sA(4))>0){const e0=byId('4e').t0,p0=W_('4a',3);const ma=a*clamp(clamp((p0-0.1-t)/0.5,0,1)+on(t,e0+0.1,0.5),0,1);minbar(MX,GY,litNow,ma,MS,{pulse:3,t,flip:1});khatib(MX,MS,true,a*on(t,e0+0.4,0.5));
  carpet(80,740,a);congregation(ROW,a);
  prayer(t,p0,e0-0.3,HX,0.56,a*clamp((e0+0.1-t)/0.3,0,1));
  const f=a*on(t,e0+0.1);if(f>0)fig('NAT',HX,0.56,f,{rug:false});
  const e=a*on(t,byId('4e').t0+0.15);if(e>0){const k=clamp((t-byId('4e').t0)/2.4,0,1);const pul=(0.5-0.5*Math.cos(k*4*Math.PI))*(1-k*0.4);
   badge('جواب السؤال',580,808,e,38);const l1=on(t,W_('4e',0),0.4),l2=on(t,W_('4e',4),0.4);if(k<1)glow(760,940,200,pul*e);
   tile(760,860,300,170,'','تصلي ركعتين',l1>0.5,e);tile(320,860,300,170,'','تجلس|لتسمع الخطبة',l2>0.5,e);arrowL(595,485,945,e*l2);
   badge('أولًا',760,1060,e*l1,30,'#2F7D4F');badge('ثم',320,1060,e*l2,30,'#2F7D4F')}}
 // ----- 5: listen (khatib hidden while the hadith is on screen) -----
 if((a=sA(5))>0){minbar(MX,GY,litNow,a,MS,{pulse:4,t,flip:1});const ka=a*clamp((byId('5q').t0+0.3-t)/0.3,0,1)+a*on(t,byId('5a').t0+0.1,0.5);khatib(MX,MS,true,clamp(ka,0,1));soundArcs(868,GY-400,clamp(ka,0,1),t,-1);
  carpet(80,740,a);congregation(ROW,a);fig('NAT',HX,0.56,a,{heart:0.3,rug:false});
  const p0=byId('5a').t0+0.15;const b=a*on(t,p0);if(b>0){bubble(330,1010,b*on(t,W_('5a',2)));cross(380,960,30,b*on(t,W_('5a',3),0.4));phoneIcon(600,1010,b*on(t,W_('5a',7)));cross(640,950,30,b*on(t,W_('5a',8),0.4))}}
 // ----- 6: send prayers upon the Prophet ﷺ -----
 if((a=sA(6))>0){minbar(MX,GY,litNow,a,MS,{pulse:5,t,flip:1});carpet(80,740,a);congregation(ROW,a);const h=0.4+0.4*(0.5+0.5*Math.sin(t*3));fig('NAT',HX,0.56,a,{heart:h,rug:false})}
 // ----- 7: surat al-kahf -----
 if((a=sA(7))>0){minbar(MX,GY,litNow,a,MS,{pulse:6,t,flip:1});carpet(80,740,a);congregation([120,250,380],a);fig('NAT',500,0.56,a,{heart:0.4,rug:false});g.save();g.translate(640,GY);g.scale(1.15,1.15);g.translate(-640,-GY);rehal(640,a);g.restore()}
 // ----- 8: the hour of response -----
 if((a=sA(8))>0){const ma=a*clamp((W_('8e',8)-0.05-t)/0.45,0,1);minbar(MX,GY,litNow,ma,MS,{pulse:7,t,flip:1});
  khatib(MX,MS,true,ma*on(t,byId('8c').t0+0.15,0.5),on(t,W_('8e',6)-0.2,0.6));
  carpet(80,740,a);congregation(ROW,a);
  const ti=a*on(t,byId('8c').t0+0.15)*clamp((byId('8e').t0+0.3-t)/0.3,0,1);
  if(ti>0){const l1=on(t,W_('8c',0),0.4),l2=on(t,W_('8d',0),0.4);
   tileIcon(770,840,'جلوس الإمام على المنبر|حتى تنقضي الصلاة',l1,ti,()=>minbar(0,22,8,1,0.11));
   tileIcon(330,840,'من بعد العصر|حتى غروب الشمس',l2,ti,()=>{g.fillStyle='rgba(214,180,140,0.6)';rr(-60,0,120,14,6);g.fill();sunDisc(0,-6,18,1)})}
  const sj=on(t,W_('8e',8),0.8);fig(sj>0?blend('NAT','SUJUD',sj):'NAT',600,0.56,a,{heart:0.35,rug:false})}
 // ----- 9: rulings -----
 if((a=sA(9))>0){minbar(MX,GY,8,a,0.66,MF);
  const r1=a*during(t,byId('9a').t0+0.15,byId('9b').t0+0.15);
  if(r1>0){rk(800,1040,48,on(t,W_('9a',4),0.4),'مع الإمام',r1);txt('+',680,1040,'900 70px Taj',INK,r1*on(t,W_('9a',7)));rk(560,1040,48,on(t,W_('9a',9),0.4),'تضيفها',r1*on(t,W_('9a',7)));
   txt('=',440,1040,'900 70px Taj',INK,r1*on(t,W_('9a',10)));tile(290,965,230,150,'','أدركت|الجمعة',1,r1*on(t,W_('9a',10),0.4))}
  const r2=a*during(t,byId('9b').t0+0.15,byId('9q').t0+0.15);
  if(r2>0){tile(780,960,260,150,'','أقل من ركعة|كالتشهد',0,r2*on(t,W_('9b',3)));arrowL(625,505,1035,r2*on(t,W_('9b',10)));tile(340,960,260,150,'٤','ظهرًا',1,r2*on(t,W_('9b',11)))}
  const r3=a*on(t,byId('9d').t0+0.15);if(r3>0){badge('السنة بعد الجمعة',540,900,r3,34,'#FFFFFF',INK);const L=clamp((t-W_('9d',6))/1.0*2,0,2);pairs(540,1000,2,L,r3,{lbl:'تسليمة',keep:1,dim:t>W_('9c',4)?0.45:1});
   if(t>W_('9c',4))badge('وتكفي ركعتان',710,1150,r3*on(t,W_('9c',4)),32,'#2F7D4F')}
  const fa=a*clamp((byId('9a').t0+0.1-t)/0.3,0,1);carpet(80,740,fa);congregation(ROW,fa);fig('NAT',HX,0.56,fa,{rug:false})}
 // ----- 10: closing hadith -----
 if((a=sA(10))>0){minbar(MX,GY,8,a,MS,{pulse:-1,flip:1});carpet(80,740,a);congregation(ROW,a);fig('NAT',HX,0.56,a,{heart:0.4+0.4*on(t,W_('10d3',1),0.8),rug:false})}
}
function tileIcon(x,y,label,lit,a,draw){if(a<=0)return;g.save();g.globalAlpha=a;const w=360,h=230;g.shadowColor='rgba(40,60,70,0.14)';g.shadowBlur=18;g.shadowOffsetY=6;g.fillStyle=lit>0.5?INL:'#FFFDF8';rr(x-w/2,y,w,h,28);g.fill();g.shadowColor='transparent';g.strokeStyle=IN;g.lineWidth=4;rr(x-w/2,y,w,h,28);g.stroke();
 if(lit>0)glow(x,y+60,120,0.6*lit);g.save();g.translate(x,y+92);draw();g.restore();label.split('|').forEach((l,i)=>txt(l,x,y+138+i*44,'900 30px Taj',INK,1));g.restore()}
// ---------- spoken title inside the pill ----------
function drawTitle(t){const s=stepAt(t);const p=P.find(q=>q.step===s&&q.k==='h');if(!p)return;const fa=clamp((CARD0-t)/0.3,0,1)*clamp((t-p.t0)/0.25,0,1)*(s<NS?clamp((STEPSTART[s+1]-0.25-t)/0.3,0,1):1);if(fa<=0)return;
 const y=s===9?420:479;const ids=p.L.flat();const F='900 46px Taj';const m=wordsW(ids,F);g.save();g.globalAlpha=fa;g.fillStyle=INL;rr(540-m.tot/2-40,y-38,m.tot+80,76,38);g.fill();
 let x=540+m.tot/2;g.font=F;g.textAlign='right';g.textBaseline='middle';g.direction='rtl';ids.forEach((i,k)=>{const al=clamp((t-ST[i]+0.08)/0.12,0,1);g.globalAlpha=fa*al;g.fillStyle=IN;if(DISP[i]==='ﷺ')g.font=salF(F);else g.font=F;g.fillText(DISP[i],x,y+2+(1-al)*8);x-=m.ws[k]+m.sp});g.restore()}
// ---------- COVER ----------
function drawCover(t,a){if(a<=0)return;g.save();g.globalAlpha=a;
 const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#EAF6F9');gr.addColorStop(1,'#F6EBDA');g.fillStyle=gr;g.fillRect(0,0,W,H);
 glow(540,1250,600,0.55,'255,214,150');
 g.fillStyle='rgba(255,255,255,0.18)';g.fillRect(0,GY,W,H-GY);seg(g,[0,GY],[W,GY],3,'rgba(120,80,50,0.25)');g.drawImage(GRAIN,0,0);
 const br=1+0.012*Math.sin(t*3);g.save();g.translate(540,215);g.scale(br,br);txt('أرِحنا بها',0,0,'700 190px Amiri',IN,1);g.restore();
 txt('رواه أبو داود',540,385,'700 32px Taj',SUB,1);
 g.font='900 64px Taj';const sw=g.measureText('سلسلة في أحكام الصلاة').width;g.fillStyle='rgba(240,150,70,0.38)';rr(540-sw/2-14,498,sw+28,30,15);g.fill();
 txt('سلسلة في أحكام الصلاة',540,483,'900 64px Taj',INK,1);
 txt('الحلقة السابعة عشرة',540,592,'900 42px Taj',SUB,1);
 g.font='900 66px Taj';const cw=g.measureText('صلاة الجمعة وآدابها').width+140;g.shadowColor='rgba(10,80,100,0.3)';g.shadowBlur=24;g.shadowOffsetY=8;g.fillStyle=IN;rr(540-cw/2,640,cw,108,54);g.fill();g.shadowColor='transparent';
 txt('صلاة الجمعة وآدابها',540,696,'900 66px Taj','#FFFFFF',1);
 txt('من أهم آداب الجمعة وأحكامها',540,800,'900 40px Taj',INK,1);
 g.font='900 32px Taj';const nw=g.measureText('نسخة تعليمية').width+50;g.strokeStyle=IN;g.lineWidth=3;g.fillStyle='#FFFFFF';rr(540-nw/2,850,nw,58,29);g.fill();g.stroke();txt('نسخة تعليمية',540,880,'900 32px Taj',IN,1);
 door(900,1,0.8,0.78);minbar(200,GY,8,1,0.68,{pulse:-1});khatib(200,0.68,false,1);carpet(300,520,1);congregation([370,470],1,false,0.46);drawFig(POS.DOWN,640,0.56,1,{heart:0.5});
 g.restore()}
// ---------- CLOSING ----------
const NEXT='صلاة العيدين';
function drawCard(t){const a=clamp((t-CARD0)/0.5,0,1);if(a<=0)return;g.save();g.globalAlpha=a;
 const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#EAF6F9');gr.addColorStop(1,'#F3E7D2');g.fillStyle=gr;g.fillRect(0,0,W,H);g.drawImage(GRAIN,0,0);
 txt('الحلقة القادمة',540,610,'900 52px Taj',SUB,1);
 g.font='900 66px Taj';const cw=g.measureText(NEXT).width+110;g.fillStyle=IN;rr(540-cw/2,690,cw,128,64);g.fill();txt(NEXT,540,757,'900 66px Taj','#FFFFFF',1);
 minbar(540,GY-30,8,a,0.95,{pulse:-1});g.restore()}
// ---------- RENDER ----------
const ATTR=[['1a','1a','أفتى بذلك الشيخ ابن باز'],['4a','4b','أفتى بذلك الشيخ ابن باز'],['7a','7a','أفتى بذلك الشيخ ابن باز'],['8a','8a','الحديث في الصحيحين'],['8b','8e','من فتاوى الشيخ ابن باز'],['9a','9b','أفتى بذلك الشيخ ابن باز'],['9c','9c','أفتى بذلك الشيخ ابن باز']];
const NOTE={'1a':['«إذا شهدت إحداكن المسجد فلا تمس طيبا»','رواه مسلم'],'10d3':['وفي حديث آخر «إذا اجتنب الكبائر»','رواه مسلم']};
function laghw(t){const p=byId('5d');const v=on(t,ST[p.last]+0.35,0.45)*clamp((p.t1+0.05-t)/0.3,0,1);if(v<=0)return;g.save();g.globalAlpha=v;
 const y=1060,w=760,h=170;g.shadowColor='rgba(40,60,70,0.12)';g.shadowBlur=16;g.shadowOffsetY=5;g.fillStyle=INL;rr(540-w/2,y,w,h,26);g.fill();g.shadowColor='transparent';
 txt('معنى لغوت',540,y+44,'900 36px Taj',IN,1);txt('اللغو هو الكلام الباطل الساقط',540,y+104,'900 44px Taj',INK,1);txt('الموسوعة الحديثية في الدرر السنية',540,y+h+34,'700 28px Taj',SUB,1);g.restore()}
function render(T){
 if(!GRAIN){makeGrain();precompute()}
 const t=T;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.clearRect(0,0,W,H);
 drawBG(t);const s=stepAt(t);
 if(s>0){const fa=clamp((CARD0-t)/0.3,0,1),ap=eob((t-STEPSTART[s]+0.2)/0.45);
  if(s<=NR){g.save();g.translate(540,280);g.scale(0.7+0.3*ap,0.7+0.3*ap);txt(ar(s),0,0,'900 140px Kufi',IN,clamp(ap,0,1)*fa);g.restore();txt('من ٨',540,385,'900 38px Taj',SUB,fa)}
  else if(s===NS)badge('الخلاصة',540,330,clamp(ap,0,1)*fa,46)}
 drawTitle(t);
 for(const p of P){if(p.k==='h'||t<p.t0||t>p.t1+0.1)continue;const y0=p.step===0?300:(p.step===10?470:(p.step===9?520:560));drawPage(p,t,y0)}
 drawStage(t);laghw(t);
 let src=null,sa=0,pid=null;for(const p of P){if(p.src&&t>=ST[p.last]+0.25&&t<p.t1+0.05){src=p.src;pid=p.id;sa=clamp((t-ST[p.last]-0.25)/0.3,0,1)*clamp((p.t1+0.05-t)/0.3,0,1)}}
 const by=1630;
 if(src){txt(src,540,by,'700 34px Taj',SUB,sa)}
 else for(const [a,b,tx] of ATTR){const v=during(t,byId(a).t0+0.3,byId(b).t1);if(v>0)txt(tx,540,by,'700 34px Taj',SUB,v)}
 for(const id in NOTE){const p=byId(id);const v=on(t,ST[p.last]+0.3,0.4)*clamp((p.t1+0.05-t)/0.3,0,1);if(v>0){const yy=src&&pid===id?by+52:by+52;txt(NOTE[id][0],540,yy,'700 32px Taj',SUB,v);txt(NOTE[id][1],540,yy+46,'700 30px Taj',SUB,v)}}
 drawCover(t,t<OFF?1:clamp(1-(t-OFF)/0.35,0,1));
 drawCard(t);
}
window.render=render;window.TOTAL=TOTAL;window.INFO={ST:ST,EN:EN,STEPSTART,CARD0,TOTAL,PAGES:PAGES.map(p=>[p.id,p.t0,p.t1]),
 SWISH:P.filter(p=>p.k==='t').map(p=>p.t0+0.2),
 PAPER:P.filter(p=>p.k==='d').map(p=>p.t0+0.2).concat([ST[byId('5d').last]+0.35]),
 TAPS:[W_('q',1),W_('q',5)].concat(byId('1a').L.map(l=>ST[l[0]]),['2d1','2d2','2d3','2d4','2d5'].map(id=>ST[byId(id).last]),[W_('4e',0),W_('4e',4),W_('8c',0),W_('8d',0),W_('9a',4),W_('9a',9),W_('9b',3),W_('9b',11),W_('9d',6),W_('5a',2),W_('5a',7)]),
 SPARK:[W_('a1',5)].concat([1,2,3,4,5,6,7,8].map(k=>STEPSTART[k]+0.25),[byId('2e').t0+0.2,byId('4e').t0+0.2,W_('10d3',1)]),
 CROSS:[W_('3a',2),W_('3a',6),W_('5a',3),W_('5a',8)],
 CHECK:[W_('9a',10),W_('4e',0)]};
const BG=[[0,'#EAF5F8','#F5EBDC'],[STEPSTART[1],'#F0F8FA','#E3EEF2'],[STEPSTART[2],'#FBF6EA','#F1E5CC'],[STEPSTART[3],'#EEF6F4','#E2EDE9'],[STEPSTART[4],'#FDF7EC','#F3E8D2'],[STEPSTART[5],'#EFF5FA','#E2EAF2'],[STEPSTART[6],'#FBF4E6','#F2E4C9'],[STEPSTART[7],'#EEF7F2','#E0EEE5'],[STEPSTART[8],'#FFF6E6','#FBE7C8'],[STEPSTART[9],'#F1F6F9','#E5EDF1'],[STEPSTART[10],'#FBF5E6','#F0E3C4']];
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
