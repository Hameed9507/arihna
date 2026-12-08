// ================= EPISODE 19: صلاة الاستسقاء =================
const P=PAGES;
let INR='109,76,65';
function setColor(c){if(c==='sage'){IN='#5F8250';INL='#E4EDDD';INR='95,130,80'}else{IN='#6D4C41';INL='#EFE4DE';INR='109,76,65'}}
setColor('sage');
POS.NAT=Object.assign({},POS.TARB,{tor:96,ht:-6,hN:[-58,70],hF:[-50,66],pal:200});
POS.WALK=Object.assign({},POS.CHEST,{hip:[0,254],tor:93,hN:[34,232],hF:[-48,250],aN:[-72,14],aF:[74,24],fN:180,fF:196,pal:-90});
POS.DUA=Object.assign({},POS.CHEST,{hN:[-74,446],hF:[-62,440],pal:75});
POS.LOOK=Object.assign({},POS.DOWN,{ht:-10});
P.forEach((p,i)=>{p.first=p.L[0][0];const l=p.L[p.L.length-1].slice(-1)[0];p.last=DISP[l]==='ﷺ'?l+3:l;p.t0=ST[p.first]-0.2});
const CARD0=EN[EN.length-1]+1.6;
P.forEach((p,i)=>{p.t1=i<P.length-1?P[i+1].t0+0.14:CARD0});
P.forEach((p,i)=>{p.tin=i?Math.max(p.t0,P[i-1].t1-0.02):p.t0});
const byId=id=>P.find(p=>p.id===id);
const NS=8,STEPSTART=[];for(let s=1;s<=NS;s++)STEPSTART[s]=P.find(p=>p.step===s).t0+0.2;
const NUM={1:1,2:2,3:3,4:4,5:5,6:6,7:7};
const TITLE={1:'حكمها ومعناها',2:'الخروج إليها',3:'صفة الصلاة',4:'الخطبة',5:'الدعاء',6:'تحويل الرداء',7:'تنبيه'};
const TOTAL=CARD0+3.6;
const W_=(id,k=0)=>ST[byId(id).L.flat()[k]];
const E_=(id)=>EN[byId(id).last];
const on=(t,t0,d=0.35)=>clamp((t-t0+0.1)/d,0,1);
const during=(t,a,b)=>on(t,a)*clamp((b-t)/0.3,0,1);
const pg=(t,id)=>during(t,byId(id).t0+0.1,byId(id).t1);
function stepAt(t){let s=0;for(let k=1;k<=NS;k++)if(t>=STEPSTART[k]-0.2)s=k;return s}
function mir(X,fn){g.save();g.translate(2*X,0);g.scale(-1,1);const r=fn();g.restore();return r}
function tinted(col,far,fn){const b=BODY,f=FAR;BODY=col;FAR=far;const r=fn();BODY=b;FAR=f;return r}
function atY(y,fn){g.save();g.translate(0,y-GY);const r=fn();g.restore();return r}
function tile(x,y,w,h,top,label,on_,a,col=IN){if(a<=0)return;g.save();g.globalAlpha=a;g.shadowColor='rgba(60,40,30,0.14)';g.shadowBlur=18;g.shadowOffsetY=6;g.fillStyle=on_?col:'#FFFDF8';rr(x-w/2,y,w,h,26);g.fill();g.shadowColor='transparent';g.strokeStyle=col;g.lineWidth=4;rr(x-w/2,y,w,h,26);g.stroke();
 const c=on_?'#FFFFFF':INK;const big=/^[٠-٩]+$/.test(top);if(top)txt(top,x,y+h*(big?0.34:0.32),big?`900 ${Math.min(76,w*0.3)}px Kufi`:`900 ${Math.min(56,w*0.24)}px Taj`,c,1);
 label.split('|').forEach((l,i,A)=>txt(l,x,y+h*(top?(A.length>1?0.62:0.72):(A.length>1?0.36:0.5))+i*46,`900 ${Math.min(40,Math.max(32,w*0.16))}px Taj`,c,1));g.restore()}
function check(x,y,r,a,col='#2F7D4F',tk='#FFFFFF'){if(a<=0)return;g.save();g.globalAlpha=a;g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.strokeStyle=tk;g.lineWidth=r*0.22;g.lineCap='round';g.lineJoin='round';g.beginPath();g.moveTo(x-r*.42,y+r*.02);g.lineTo(x-r*.1,y+r*.34);g.lineTo(x+r*.45,y-r*.3);g.stroke();g.restore()}
function cross(x,y,r,a,col='#B8323F'){if(a<=0)return;g.save();g.globalAlpha=a;g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.strokeStyle='#FFFFFF';g.lineWidth=r*0.22;g.lineCap='round';g.beginPath();g.moveTo(x-r*.36,y-r*.36);g.lineTo(x+r*.36,y+r*.36);g.moveTo(x+r*.36,y-r*.36);g.lineTo(x-r*.36,y+r*.36);g.stroke();g.restore()}
function arrowL(x0,x1,y,a,col=IN){if(a<=0)return;g.save();g.globalAlpha=a;seg(g,[x0,y],[x1,y],8,col);seg(g,[x1+20,y-18],[x1,y],8,col);seg(g,[x1+20,y+18],[x1,y],8,col);g.restore()}
function glow(x,y,r,a,rgb=INR){if(a<=0)return;const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,`rgba(${rgb},${0.6*a})`);gr.addColorStop(1,`rgba(${rgb},0)`);g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
function soundArcs(x,y,a,t,dir=-1){if(a<=0)return;g.save();g.strokeStyle=IN;g.lineCap='round';g.lineWidth=7;for(let k=0;k<3;k++){const p=((t||0)*0.9+k/3)%1;g.globalAlpha=a*(1-p)*0.9;g.beginPath();const r=30+p*90;g.arc(x,y,r,dir<0?Math.PI*0.78:-Math.PI*0.22,dir<0?Math.PI*1.22:Math.PI*0.22);g.stroke()}g.restore()}
function arch(x,y,w,h,col,fill,lw=8){g.beginPath();g.moveTo(x-w/2,y);g.lineTo(x-w/2,y-h+w/2);g.arc(x,y-h+w/2,w/2,Math.PI,0);g.lineTo(x+w/2,y);if(fill){g.fillStyle=fill;g.fill()}g.strokeStyle=col;g.lineWidth=lw;g.stroke()}
function carpet(x0,x1,a,y=GY){if(a<=0)return;g.save();g.globalAlpha=a;g.fillStyle='#B5483F';rr(x0,y-8,x1-x0,14,6);g.fill();g.fillStyle='rgba(255,230,190,0.55)';for(let x=x0+16;x<x1-10;x+=34)g.fillRect(x,y-4,14,4);g.restore()}
function walkAt(x,y,s,a,t,right){atY(y,()=>{if(right)mir(x,()=>drawFig(walkPose(t),x,s,a,{heart:0.3}));else drawFig(walkPose(t),x,s,a,{heart:0.3})})}
function dashPath(pts,a,col=IN){if(a<=0)return;g.save();g.globalAlpha=a;g.strokeStyle=col;g.lineWidth=7;g.lineCap='round';g.setLineDash([18,14]);g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke();g.setLineDash([]);g.restore()}
// ---------- SYMBOL: rain drop, cloud, cracked earth that greens ----------
function drop(x,y,r,fill,a,stroke){if(a<=0)return;g.save();g.globalAlpha=a;g.beginPath();g.moveTo(x,y-r*1.9);g.bezierCurveTo(x+r*0.35,y-r*1.1,x+r,y-r*0.45,x+r,y+r*0.15);g.arc(x,y+r*0.15,r,0,Math.PI);g.bezierCurveTo(x-r,y-r*0.45,x-r*0.35,y-r*1.1,x,y-r*1.9);g.closePath();
 if(fill){g.fillStyle=fill;g.fill();g.fillStyle='rgba(255,255,255,0.55)';g.beginPath();g.ellipse(x-r*0.38,y-r*0.05,r*0.18,r*0.34,-0.4,0,7);g.fill()}
 if(stroke){g.strokeStyle=stroke;g.lineWidth=Math.max(3,r*0.16);g.stroke()}g.restore()}
const RAIN='#5FA3C9';
// realistic layered cloud: soft puffs, light top, grey belly, drifting
const PUFFS=[[-150,8,58],[-95,-22,74],[-20,-48,92],[62,-34,80],[130,-6,62],[175,16,44],[-195,22,40],[20,0,86],[-60,10,70],[100,14,66]];
function cloud(x,y,s,a,o={}){if(a<=0)return;const grey=o.grey||0,t=o.t||0;
 if(o.rain>0)rainField(x-200*s,x+200*s,y+30*s,o.yb||GY,o.rain,t,Math.round(x));
 const cw=Math.ceil(480*s),ch=Math.ceil(300*s),c=document.createElement('canvas');c.width=cw;c.height=ch;const q=c.getContext('2d');const ox=cw/2,oy=ch*0.6;
 const dr=Math.sin(t*0.35+x)*6*s;
 q.fillStyle='#fff';for(const [dx,dy,r] of PUFFS){q.beginPath();q.arc(ox+dx*s+dr*(dy<0?1:0.5),oy+dy*s,r*s,0,7);q.fill()}
 q.beginPath();q.ellipse(ox,oy+22*s,200*s,44*s,0,0,7);q.fill();
 q.globalCompositeOperation='source-atop';
 const top=mixc('#FFFFFF','#B8BEC6',grey),mid=mixc('#F1F3F5','#8F98A3',grey),bot=mixc('#C9D0D8','#5E6872',grey);
 const gr=q.createLinearGradient(0,oy-140*s,0,oy+66*s);gr.addColorStop(0,top);gr.addColorStop(0.55,mid);gr.addColorStop(1,bot);q.fillStyle=gr;q.fillRect(0,0,cw,ch);
 for(const [dx,dy,r] of PUFFS){const hx=ox+dx*s-r*s*0.3,hy=oy+dy*s-r*s*0.35;const hg=q.createRadialGradient(hx,hy,0,hx,hy,r*s*0.9);hg.addColorStop(0,`rgba(255,255,255,${0.55-0.35*grey})`);hg.addColorStop(1,'rgba(255,255,255,0)');q.fillStyle=hg;q.beginPath();q.arc(hx,hy,r*s*0.9,0,7);q.fill()}
 g.save();g.globalAlpha=a;g.shadowColor=`rgba(50,60,70,${0.18+0.2*grey})`;g.shadowBlur=26*s;g.shadowOffsetY=10*s;g.drawImage(c,x-ox,y-oy);g.restore()}
function cloudBank(y,grey,a,t,sc=1){if(a<=0)return;[[160,y+10,0.95],[470,y-14,1.1],[800,y+4,1.0],[1010,y+22,0.8],[-20,y+26,0.8]].forEach(([x,yy,k],i)=>cloud(x+Math.sin(t*0.2+i)*10,yy,k*sc,a,{grey,t:t+i}))}
// realistic rain: three depth layers, slanted streaks
function rainField(x0,x1,y0,y1,I,t,seed=1){if(I<=0)return;const r=rng(seed*7+3),N=Math.round(240*I*(x1-x0)/W+20*I);g.save();g.lineCap='round';
 for(let k=0;k<N;k++){const z=r(),x=x0+r()*(x1-x0),sp=1500+1100*z,len=26+46*z,off=r()*4000;const span=y1-y0+len;const yy=y0+((t*sp+off)%span)-len;
  if(yy+len<y0)continue;const a=(0.22+0.5*z)*Math.min(1,I*1.6);g.strokeStyle=`rgba(92,122,150,${a})`;g.lineWidth=1.4+2.6*z;g.beginPath();g.moveTo(x+0.2*(yy-y0)*0.15,Math.max(yy,y0));g.lineTo(x+0.2*(yy-y0)*0.15-len*0.18,Math.min(yy+len,y1));g.stroke()}
 g.restore()}
// splashes and ripples where drops hit the ground
function splashes(x0,x1,I,t,seed=5){if(I<=0)return;const n=Math.round(26*I);g.save();for(let k=0;k<n;k++){const slot=Math.floor(t*9+k/n),r=rng(1+((slot*7919+k*104729+seed*31337)%2147483000));r();r();const x=x0+r()*(x1-x0),ph=(t*9+k/n)%1;const y=GY+4+r()*30;
  g.globalAlpha=(1-ph)*0.8;g.strokeStyle='rgba(110,140,165,0.9)';g.lineWidth=2.2;g.beginPath();g.ellipse(x,y,6+22*ph,2+5*ph,0,0,7);g.stroke();
  if(ph<0.45){g.fillStyle='rgba(110,140,165,0.85)';for(const d of [-1,1]){g.beginPath();g.arc(x+d*(4+16*ph),y-14*Math.sin(ph/0.45*Math.PI),2.4,0,7);g.fill()}}}g.restore()}
const PUD=[[880,GY+22,120],[560,GY+38,150],[230,GY+24,110]];
function puddles(w,t){if(w<=0)return;g.save();PUD.forEach(([x,y,r],i)=>{const k=clamp(w*1.3-i*0.15,0,1);if(k<=0)return;g.globalAlpha=0.85*k;const gr=g.createLinearGradient(0,y-10,0,y+10);gr.addColorStop(0,'rgba(150,176,196,0.85)');gr.addColorStop(1,'rgba(110,140,165,0.75)');g.fillStyle=gr;g.beginPath();g.ellipse(x,y,r*k,13*k,0,0,7);g.fill();
  g.strokeStyle='rgba(255,255,255,0.55)';g.lineWidth=2;g.beginPath();g.ellipse(x-r*0.15*k,y-4*k,r*0.5*k,3*k,0,Math.PI*1.1,Math.PI*1.9);g.stroke()});g.restore()}
function skyDark(d){if(d<=0)return;const gr=g.createLinearGradient(0,820,0,GY);gr.addColorStop(0,'rgba(80,95,110,0)');gr.addColorStop(0.35,`rgba(80,95,110,${0.26*d})`);gr.addColorStop(1,`rgba(80,95,110,${0.12*d})`);g.fillStyle=gr;g.fillRect(0,820,W,GY-820)}
const CRACK=[970,830,690,550,410,270,130];
function crackPath(x){const r=rng(Math.round(x));const P_=[[x,GY+6]];for(let k=1;k<6;k++)P_.push([x+(r()-0.5)*38,GY+6+k*12]);return P_}
function sprout(x,y,k,a){if(a<=0)return;g.save();g.globalAlpha=1;const h=46*k;seg(g,[x,y],[x,y-h],6,'#4E8A3E');
 if(k>0.3){const L=clamp((k-0.3)/0.7,0,1);g.fillStyle='#6FAF55';for(const sg of [-1,1]){g.save();g.translate(x,y-h*0.62);g.rotate(sg*0.9);g.beginPath();g.ellipse(sg*16*L,0,18*L,8*L,0,0,7);g.fill();g.restore()}}
 g.restore()}
function earth(t,green,a=1,wetN=0){if(a<=0)return;g.save();g.globalAlpha=a;
 const dry='#DCC096',wet='#B9C98F';
 const gr=g.createLinearGradient(0,GY,0,GY+86);gr.addColorStop(0,mixc(mixc(dry,wet,clamp(green/7,0,1)*0.8),'#8E7A5C',wetN*0.55));gr.addColorStop(1,'rgba(220,192,150,0)');g.fillStyle=gr;g.fillRect(0,GY,W,86);
 seg(g,[0,GY],[W,GY],3,'rgba(120,80,50,0.28)');
 CRACK.forEach((x,k)=>{const gv=clamp(green-k,0,1);const P_=crackPath(x);g.strokeStyle=gv>0.5?'rgba(90,120,60,0.45)':'rgba(120,80,50,0.55)';g.lineWidth=4;g.lineJoin='round';g.beginPath();P_.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke();
  g.beginPath();g.moveTo(P_[2][0],P_[2][1]);g.lineTo(P_[2][0]+22,P_[2][1]+16);g.stroke();
  if(gv>0)sprout(x,GY,gv,1)});
 g.restore()}
// falling drop onto crack k at time t0
function dropFall(t,t0,k,a){const u=(t-t0)/0.55;if(u<0||u>1.3||a<=0)return;const x=CRACK[k],y=lerp(GY-240,GY-4,ease(Math.min(u,1)));drop(x,y,13,RAIN,a*clamp((1.3-u)/0.3,0,1));if(u>0.95){g.save();g.globalAlpha=a*clamp((1.3-u)/0.35,0,1);g.strokeStyle=RAIN;g.lineWidth=3;g.beginPath();g.ellipse(x,GY+2,24*(u-0.9)*3,6,0,0,7);g.stroke();g.restore()}}
function rainAt(t){const s=stepAt(t),r6=W_('6c',11),S7=STEPSTART[7],S8=STEPSTART[8];
 if(s<6)return 0;if(s===6)return t<r6?0:0.06+0.12*clamp((t-r6)/(S7-r6),0,1)*1;if(s===7)return 0.18+0.2*clamp((t-S7)/(S8-S7),0,1);return 0.38+0.62*clamp((t-S8+0.2)/5,0,1)}
function greenAt(t){let n=0;for(let k=1;k<=7;k++)n+=clamp((t-STEPSTART[k]-0.45)/0.6,0,1);if(t>=STEPSTART[8])n=7;return n}
// ---------- musalla wall (no lamps) ----------
function musallaWall(x,yb,s,a){if(a<=0)return;g.save();g.globalAlpha=a;g.fillStyle='rgba(60,40,20,0.10)';g.beginPath();g.ellipse(x,yb+4,250*s,12*s,0,0,7);g.fill();
 g.fillStyle='#E9D3AE';rr(x-230*s,yb-150*s,460*s,150*s,10*s);g.fill();g.fillStyle='#D2B385';rr(x-240*s,yb-166*s,480*s,20*s,8*s);g.fill();
 g.fillStyle='#E9D3AE';rr(x-90*s,yb-290*s,180*s,290*s,12*s);g.fill();arch(x,yb,128*s,250*s,'#C9A676','#FFF3DC',7*s);
 g.fillStyle=IN;rr(x-98*s,yb-306*s,196*s,18*s,6*s);g.fill();g.restore()}
// ---------- cloak (bisht) over a figure ----------
const CLK='#E6D2AC',CLKIN='#B98F64';
function cloakShape(S,M,s,f){// f: 0 normal, 1 turned; draws a hanging cloak from the shoulders
 const c=Math.cos(Math.PI*clamp(f,0,1));const ax=S.h[0]+6;const X_=v=>ax+(v-ax)*Math.max(Math.abs(c),0.08);
 const top=S.neck[1]-6,bot=S.h[1]-150;const pts=[[S.sh[0]-30,top],[S.sh[0]+44,top-4],[S.h[0]+58,bot],[S.h[0]-46,bot+6]].map(p=>M([X_(p[0]),p[1]]));
 g.fillStyle=c>=0?CLK:CLKIN;g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill();
 g.strokeStyle=c>=0?'#C9A676':'#8E6A45';g.lineWidth=5*s;g.beginPath();g.moveTo(pts[0][0],pts[0][1]);g.lineTo(pts[3][0],pts[3][1]);g.stroke();
 g.strokeStyle=IN;g.lineWidth=4*s;g.beginPath();g.moveTo(pts[0][0],pts[0][1]);g.lineTo(pts[1][0],pts[1][1]);g.stroke()}
function cloaked(pose,X,s,a,f,opt={}){if(a<=0)return;const r=drawFig(pose,X,s,a,opt);g.save();g.globalAlpha=a;cloakShape(r.S,r.M,s,f);
 const edge='rgba(250,236,218,0.95)',S=r.S,M=r.M;const na=[[[S.sh,S.AN[0]],34],[[S.AN[0],S.AN[1]],30]];
 for(const [[p,q],w] of na)seg(g,M(p),M(q),(w+5)*s,edge);for(const [[p,q],w] of na)seg(g,M(p),M(q),w*s,BODY);
 const pa=pose.pal;if(typeof pa==='number'){const rd=Math.PI/180,w0=S.AN[1];seg(g,M(w0),M([w0[0]+20*Math.cos(pa*rd),w0[1]+20*Math.sin(pa*rd)]),24*s,BODY)}
 g.restore();return r}
function turnArrow(x,y,a,u){if(a<=0)return;g.save();g.globalAlpha=a;g.strokeStyle=IN;g.lineWidth=7;g.lineCap='round';g.beginPath();g.arc(x,y,70,Math.PI*1.15,Math.PI*1.15+Math.PI*0.7*clamp(u,0,1));g.stroke();
 const e=Math.PI*1.15+Math.PI*0.7*clamp(u,0,1);const ex=x+70*Math.cos(e),ey=y+70*Math.sin(e);if(u>0.2){g.fillStyle=IN;g.beginPath();g.arc(ex,ey,9,0,7);g.fill()}g.restore()}
function cloakIcon(x,y,s,f,a){if(a<=0)return;g.save();g.globalAlpha=a;const c=Math.cos(Math.PI*clamp(f,0,1));g.translate(x,y);g.scale(s*Math.max(Math.abs(c),0.06),s);
 const out=c>=0,body=out?CLK:CLKIN,trim=out?'#C9A23E':'#8E6A45';
 const half=sg=>{g.beginPath();g.moveTo(sg*14,-70);g.quadraticCurveTo(sg*52,-78,sg*74,-50);g.lineTo(sg*96,74);g.lineTo(sg*14,74);g.lineTo(sg*8,-10);g.closePath();g.fill()};
 g.fillStyle=body;half(-1);half(1);
 g.fillStyle=out?'#F6EAD2':'#D7B78F';g.beginPath();g.moveTo(-14,-70);g.lineTo(14,-70);g.lineTo(8,-10);g.lineTo(-8,-10);g.closePath();g.fill();
 g.strokeStyle=trim;g.lineWidth=7;g.lineCap='round';for(const sg of [-1,1]){g.beginPath();g.moveTo(sg*14,-70);g.lineTo(sg*8,-10);g.lineTo(sg*14,74);g.stroke()}
 g.strokeStyle=out?'rgba(140,100,60,0.35)':'rgba(90,60,30,0.35)';g.lineWidth=3;for(const sg of [-1,1]){g.beginPath();g.moveTo(sg*62,-40);g.lineTo(sg*74,70);g.stroke()}
 g.restore()}
function dryBush(x,y,s,a,green=0){if(a<=0)return;g.save();g.globalAlpha=a;g.translate(x,y);g.scale(s,s);const col=mixc('#9A7A55','#4E8A3E',green);
 seg(g,[0,0],[0,-120],10,col);for(const [y0,dx,dy] of [[-40,-50,-60],[-60,46,-56],[-90,-36,-50],[-100,30,-44]]){seg(g,[0,y0],[dx,y0+dy],6,col)}
 if(green>0){g.fillStyle='#6FAF55';g.globalAlpha=a*green;for(const [lx,ly] of [[-50,-100],[46,-116],[-36,-140],[30,-144],[0,-132]]){g.beginPath();g.ellipse(lx,ly,16,9,0.5,0,7);g.fill()}}g.restore()}
function tileI(x,y,w,h,label,lit,a,draw){if(a<=0)return;g.save();g.globalAlpha=a;g.shadowColor='rgba(60,40,30,0.14)';g.shadowBlur=18;g.shadowOffsetY=6;g.fillStyle=lit>0.5?INL:'#FFFDF8';rr(x-w/2,y,w,h,28);g.fill();g.shadowColor='transparent';g.strokeStyle=IN;g.lineWidth=4;rr(x-w/2,y,w,h,28);g.stroke();
 g.save();g.translate(x,y+h*0.42);draw();g.restore();txt(label,x,y+h-34,'900 34px Taj',lit>0.5?IN:INK,1);g.restore()}
function congregation(xs,a,pose,s=0.5,flipT){if(a<=0)return;tinted('#7A4626','#5C3219',()=>xs.forEach(x=>drawFig(pose,x,s,a,{heart:0})))}
// ---------- stage ----------
function drawStage(t){const s=stepAt(t);
 const sA=k=>clamp((t-STEPSTART[k]+0.3)/0.45,0,1)*(k<NS?clamp((STEPSTART[k+1]-0.25-t)/0.3,0,1):1);
 const gn=greenAt(t);const RI=rainAt(t);
 const sky=s===4?0.2*on(t,W_('4d',6),2):(s===5?0.35+0.65*on(t,W_('5a',5),3):(s>=6?0.75+0.25*RI:0));skyDark(sky);
 if(s>=6&&s<8&&RI>0){rainField(0,W,880,GY,RI*0.75,t,9);splashes(0,W,RI*0.8,t)}
 earth(t,gn,1,RI);puddles(clamp((RI-0.2)/0.8,0,1),t);for(let k=1;k<=7;k++)dropFall(t,STEPSTART[k]-0.1,k-1,1);
 // ----- opening: dry land, a man waiting for rain -----
 if(s===0){const a=clamp((STEPSTART[1]-0.25-t)/0.3,0,1);dryBush(330,GY,1.15,a);
  drawFig(POS.LOOK,760,0.56,a,{heart:0.3});
  const q=a*on(t,W_('q',6));if(q>0){const pu=1+0.06*Math.sin(t*5);g.save();g.translate(560,1130);g.scale(pu,pu);badge('؟',0,0,q,64);g.restore()}
  const cl=a*on(t,byId('a1').t0+0.2,0.6);cloud(540,1110,0.9,cl,{grey:0.2});
  badge('سبعة أحكام',540,GY+70,a*on(t,W_('a1',3)),40);return}
 let a;
 // ----- 1: asking Allah for rain; it is a sunnah -----
 if((a=sA(1))>0){const ra=on(t,W_('1a',4),0.8);cloud(720,1135,0.7,a*ra,{grey:0.15,t});drawFig(POS.LOOK,720,0.56,a,{heart:0.4});dryBush(300,GY,1.0,a,gn>=1?0.3:0);
  const c=a*on(t,W_('1a',1),0.4);tile(300,1075,250,150,'','سنة',true,c);check(300,1065,30,a*on(t,W_('1a',13),0.4))}
 // ----- 2: going out humbly in everyday clothes -----
 if((a=sA(2))>0){musallaWall(190,GY,0.62,a);
  const pa=a*pg(t,'2a');const t0=byId('2a').t0,t1=byId('2a').t1,u=clamp((t-t0)/(t1-t0),0,1);
  if(pa>0){walkAt(lerp(820,560,u),GY,0.52,pa,t,false);tinted('#7A4626','#5C3219',()=>{walkAt(lerp(950,690,u),GY,0.5,pa,t+0.33,false);walkAt(lerp(1080,820,u),GY,0.5,pa,t+0.6,false)})}
  const ha=a*clamp((t-byId('2q').t0)/0.4,0,1);dashPath([[1000,GY-24],[360,GY-24]],ha*0.8);arrowL(400,360,GY-24,ha*0.8)}
 // ----- 3: two rak'ahs like Eid, no adhan, no iqamah, extra takbirs, aloud -----
 if((a=sA(3))>0){const p1=a*pg(t,'3a');
  tile(830,850,250,170,'٢','ركعتان',on(t,W_('3a',1))>0.5,p1*on(t,W_('3a',1),0.4));tile(540,850,250,170,'لا','أذان',on(t,W_('3a',5))>0.5,p1*on(t,W_('3a',5),0.4));tile(250,850,250,170,'لا','إقامة',on(t,W_('3a',7))>0.5,p1*on(t,W_('3a',7),0.4));
  const p2=a*during(t,byId('3b').t0+0.1,byId('3c').t1);
  if(p2>0){const rows=[[1090,'الركعة الأولى',6,W_('3b',7),1.0],[1290,'الركعة الثانية',5,W_('3c',9),0.9]];
   rows.forEach(([y,lab,n,t0,dur],ri)=>{const ra=p2*(ri?on(t,byId('3c').t0+0.2):1);if(ra<=0)return;g.save();g.globalAlpha=ra;g.fillStyle='#FFFDF8';rr(90,y-70,900,140,30);g.fill();g.strokeStyle=IN;g.lineWidth=3;rr(90,y-70,900,140,30);g.stroke();g.restore();
    txt(lab,880,y,'900 36px Taj',INK,ra);const lit=clamp((t-t0)/dur*n,0,n);for(let k=0;k<n;k++){const x=730-k*92,l=clamp(lit-k,0,1);drop(x,y+16,22,l>0.5?RAIN:'#FFFFFF',ra,l>0.5?null:'#B9AE9F');if(l>0)glow(x,y,46,0.4*l,'95,163,201')}});
   const e=a*on(t,W_('3b',4),0.4)*pg(t,'3b');if(e>0)badge('بعد تكبيرة الإحرام',540,1188,e,30,'#FFFFFF',INK);
   const q=a*on(t,W_('3c',6),0.4)*pg(t,'3c');if(q>0)badge('بعد تكبيرة القيام',540,1388,q,30,'#FFFFFF',INK)}
  const p4=a*pg(t,'3d');if(p4>0){carpet(320,1020,p4);drawFig(POS.CHEST,420,0.52,p4,{heart:0.3});congregation([640,780,920],p4,POS.CHEST,0.5);soundArcs(460,1205,p4*on(t,W_('3d',3)),t,1);badge('جهرًا',420,GY+64,p4*on(t,W_('3d',3)),34)}}
 // ----- 4: the khutbah: sins hold back rain, repentance and seeking forgiveness -----
 if((a=sA(4))>0){mir(250,()=>drawFig(POS.CHEST,250,0.55,a,{heart:0.35}));tinted('#7A4626','#5C3219',()=>[520,660,800,940].forEach(x=>drawFig(POS.NAT,x,0.48,a,{heart:0})));
  const sin=on(t,W_('4a',7),0.6),rep=on(t,W_('4b',3),0.8),vr=on(t,W_('4d',6),0.8);cloud(700,1040,0.7+0.12*vr,a*on(t,byId('4a').t0+0.3),{grey:0.25+0.6*sin*(1-rep)+0.25*vr,t});
  if(sin>0){const hold=a*sin*(1-rep);badge('حبس المطر',700,1150,hold,30,'#FFFFFF',INK)}}
 // ----- 5: facing the qiblah, raising hands -----
 if((a=sA(5))>0){const gb=on(t,W_('5a',0),3);cloudBank(1010,0.35+0.4*on(t,byId('5d').t0,3),a*gb,t,0.82);const ru=on(t,W_('5a',5),0.6),pu=on(t,W_('5a',7),0.6);const qa=a*on(t,byId('5a').t0+0.2);
  txt('القبلة',150,1150,'900 38px Taj',IN,qa);arrowL(220,90,1205,qa);
  const ia=a*(1-on(t,byId('5q').t0,0.4));drawFig(mixPose(POS.CHEST,POS.DUA,ru),360,0.54,ia,{heart:0.4});
  tinted('#7A4626','#5C3219',()=>[600,740,880].forEach(x=>drawFig(mixPose(POS.CHEST,POS.DUA,pu),x,0.5,a,{heart:0.2})))}
 // ----- 6: turning the cloak -----
 if((a=sA(6))>0){const hq=a*during(t,STEPSTART[6]-0.2,byId('6b').t0+0.1);
  if(hq>0){const f=clamp((t-W_('6a',2))/0.9,0,1)*(1-clamp((t-byId('6q').t0)/0.4,0,1))+clamp((t-W_('6d1',11))/0.9,0,1);cloakIcon(540,1240,1.2,f%2>1?2-f%2:f,hq);turnArrow(540,1120,hq*clamp(Math.sin(Math.PI*clamp((t-W_('6a',2))/0.9,0,1))+Math.sin(Math.PI*clamp((t-W_('6d1',11))/0.9,0,1)),0,1),1)}
  const fa=a*on(t,byId('6b').t0+0.1);if(fa>0){const fi=clamp((t-W_('6b',4))/(W_('6b',10)-W_('6b',4)),0,1),fp=clamp((t-W_('6c',1))/1.0,0,1);
   const lab=fa*on(t,byId('6b').t0+0.2);txt('القبلة',150,1130,'900 36px Taj',IN,lab);arrowL(220,90,1180,lab);
   cloaked(POS.CHEST,360,0.54,fa,fi,{heart:0.4});turnArrow(360,1240,fa*Math.sin(Math.PI*fi),fi);
   tinted('#7A4626','#5C3219',()=>[620,780,940].forEach(x=>cloaked(POS.CHEST,x,0.5,fa,fp,{heart:0.2})));
   const r=fa*on(t,W_('6c',3),0.5);if(r>0){const y=890,w=250,h=230;tileI(800,y,w,h,'الشدة',(on(t,W_('6c',9))>0.5&&on(t,W_('6c',11))<0.5)?1:0,r,()=>{g.save();g.translate(0,20);g.fillStyle='#DCC096';rr(-95,-30,190,46,10);g.fill();g.strokeStyle='rgba(120,80,50,0.75)';g.lineWidth=4;g.lineJoin='round';for(const [x,d] of [[-50,1],[10,-1],[60,1]]){g.beginPath();g.moveTo(x,-30);g.lineTo(x+8*d,-16);g.lineTo(x-4*d,-4);g.lineTo(x+6*d,14);g.stroke()}g.restore()});
    arrowL(650,560,y+h/2,a*on(t,W_('6c',10)));tileI(410,y,w,h,'الرخاء',on(t,W_('6c',11))>0.5?1:0,a*on(t,W_('6c',11),0.4),()=>{g.save();g.translate(0,30);g.fillStyle='#B9C98F';rr(-90,-24,180,10,5);g.fill();for(const x of [-50,0,50])sprout(x,-24,1,1);g.restore()})}}}
 // ----- 7: a mistake: wearing it inside-out before the prayer -----
 if((a=sA(7))>0){const y=1000,w=270,h=212;
  tileI(820,y,w,h,'مقلوبة',0,a*on(t,W_('7a',6),0.4),()=>cloakIcon(0,0,0.62,1,1));cross(820+w/2-20,y+20,30,a*on(t,W_('7a',8),0.4));
  tileI(540,y,w,h,'المعتادة',on(t,W_('7c',4))>0.5?1:0,a*on(t,W_('7c',4),0.4),()=>cloakIcon(0,0,0.62,0,1));check(540+w/2-20,y+20,30,a*on(t,W_('7c',5),0.4));
  const tf=clamp((t-W_('7d',4))/1.0,0,1);tileI(260,y,w,h,'مع الإمام',on(t,W_('7d',4))>0.5?1:0,a*on(t,W_('7d',4),0.4),()=>cloakIcon(0,0,0.62,tf,1));
  const fi=clamp((t-W_('7d',1))/1.0,0,1);cloaked(POS.CHEST,380,0.5,a,fi,{heart:0.35});tinted('#7A4626','#5C3219',()=>cloaked(POS.CHEST,680,0.48,a,tf,{heart:0.2}))}
 // ----- 8: closing: rain over a green land -----
 if((a=sA(8))>0){rainField(0,W,1040,GY,a*RI,t,3);cloudBank(980,0.45+0.15*RI,a,t,0.95);splashes(0,W,a*RI,t);dryBush(250,GY,1.1,a,1);drawFig(POS.LOOK,700,0.56,a,{heart:0.6})}
}
// ---------- static title pill (not spoken) ----------
function drawTitle(t){const s=stepAt(t);const T_=TITLE[s];if(!T_)return;const fa=clamp((CARD0-t)/0.3,0,1)*clamp((t-STEPSTART[s]+0.1)/0.3,0,1)*(s<NS?clamp((STEPSTART[s+1]-0.25-t)/0.3,0,1):1);if(fa<=0)return;
 const y=479;g.font='900 46px Taj';const w=g.measureText(T_).width;g.save();g.globalAlpha=fa;g.fillStyle=INL;rr(540-w/2-40,y-38,w+80,76,38);g.fill();g.restore();txt(T_,540,y+2,'900 46px Taj',IN,fa)}
// ---------- COVER ----------
function drawCover(t,a){if(a<=0)return;g.save();g.globalAlpha=a;
 const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#F6EFE8');gr.addColorStop(1,'#F2E3CB');g.fillStyle=gr;g.fillRect(0,0,W,H);
 glow(540,1250,600,0.55,'255,214,150');
 g.fillStyle='rgba(255,255,255,0.18)';g.fillRect(0,GY,W,H-GY);g.drawImage(GRAIN,0,0);
 const br=1+0.012*Math.sin(t*3);g.save();g.translate(540,215);g.scale(br,br);txt('أرِحنا بها',0,0,'700 190px Amiri',IN,1);g.restore();
 txt('رواه أبو داود',540,385,'700 32px Taj',SUB,1);
 g.font='900 64px Taj';const sw=g.measureText('سلسلة في أحكام الصلاة').width;g.fillStyle='rgba(240,150,70,0.38)';rr(540-sw/2-14,498,sw+28,30,15);g.fill();
 txt('سلسلة في أحكام الصلاة',540,483,'900 64px Taj',INK,1);
 txt('الحلقة التاسعة عشرة',540,592,'900 42px Taj',SUB,1);
 g.font='900 66px Taj';const cw=g.measureText('صلاة الاستسقاء').width+160;g.shadowColor='rgba(60,40,30,0.3)';g.shadowBlur=24;g.shadowOffsetY=8;g.fillStyle=IN;rr(540-cw/2,640,cw,108,54);g.fill();g.shadowColor='transparent';
 txt('صلاة الاستسقاء',540,696,'900 66px Taj','#FFFFFF',1);
 txt('صفتها وأهم أحكامها',540,800,'900 40px Taj',INK,1);
 g.font='900 32px Taj';const nw=g.measureText('نسخة تعليمية').width+50;g.strokeStyle=IN;g.lineWidth=3;g.fillStyle='#FFFFFF';rr(540-nw/2,850,nw,58,29);g.fill();g.stroke();txt('نسخة تعليمية',540,880,'900 32px Taj',IN,1);
 earth(t,0,1,0);cloud(380,1060,0.85,1,{grey:0.4,t});cloud(700,1110,0.75,1,{grey:0.3,t:t+1});dryBush(240,GY,1.15,1,0);drawFig(POS.LOOK,840,0.56,1,{heart:0.5});
 g.restore()}
// ---------- CLOSING ----------
const NEXT='صلاة الكسوف والخسوف';
function drawCard(t){const a=clamp((t-CARD0)/0.5,0,1);if(a<=0)return;g.save();g.globalAlpha=a;
 txt('الحلقة القادمة',540,560,'900 52px Taj',SUB,1);
 g.font='900 62px Taj';const cw=g.measureText(NEXT).width+120;g.shadowColor='rgba(60,40,30,0.25)';g.shadowBlur=20;g.shadowOffsetY=6;g.fillStyle=IN;rr(540-cw/2,630,cw,128,64);g.fill();g.shadowColor='transparent';txt(NEXT,540,697,'900 62px Taj','#FFFFFF',1);g.restore()}
// ---------- RENDER ----------
const ATTR=[['3a','3d','أفتى بذلك الشيخ ابن باز'],['5a','5a','أفتى بذلك الشيخ ابن باز'],['6b','6c','أفتى بذلك الشيخ ابن باز'],['7a','7d','أفتى بذلك الشيخ ابن باز']];
const NOTE={'2d2':['متبذلا أي في ثيابه العادية','بخلاف العيد الذي يستحب فيه التجمل','من شرح الشيخ ابن باز']};
function render(T){
 if(!GRAIN){makeGrain();precompute()}
 const t=T;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.clearRect(0,0,W,H);
 drawBG(t);const s=stepAt(t);
 if(s>0&&NUM[s]){const fa=clamp((CARD0-t)/0.3,0,1)*(s===1?clamp((t-byId('a1').t1-0.05)/0.25,0,1):1),ap=eob((t-Math.max(STEPSTART[s]-0.2,s===1?byId('a1').t1+0.05:0))/0.45);
  g.save();g.translate(540,280);g.scale(0.7+0.3*ap,0.7+0.3*ap);txt(ar(NUM[s]),0,0,'900 140px Kufi',IN,clamp(ap,0,1)*fa);g.restore();txt('من ٧',540,385,'900 38px Taj',SUB,fa)}
 drawTitle(t);
 drawStage(t);
 for(const p of P){if(t<p.t0||t>p.t1+0.1)continue;const y0=p.step===0?300:560;drawPage(p,t,y0)}
 let src=null,sa=0;for(const p of P){if(p.src&&t>=ST[p.last]+0.25&&t<p.t1+0.05){src=p.src;sa=clamp((t-ST[p.last]-0.25)/0.3,0,1)*clamp((p.t1+0.05-t)/0.3,0,1)}}
 const by=1630;
 if(src){txt(src,540,by,'700 34px Taj',SUB,sa)}
 else for(const [a,b,tx] of ATTR){const v=during(t,byId(a).t0+0.3,byId(b).t1);if(v>0)txt(tx,540,by,'700 34px Taj',SUB,v)}
 for(const id in NOTE){const p=byId(id);const v=on(t,ST[p.last]+0.3,0.4)*clamp((p.t1+0.05-t)/0.3,0,1);if(v>0)NOTE[id].forEach((l,k)=>txt(l,540,915+k*48,k===NOTE[id].length-1?'700 30px Taj':'700 36px Taj',k===NOTE[id].length-1?SUB:INK,v))}
 drawCover(t,t<OFF?1:clamp(1-(t-OFF)/0.35,0,1));
 drawCard(t);
}
window.render=render;window.TOTAL=TOTAL;window.setColor=setColor;window.RAINS=[];for(let x=0;x<=TOTAL;x+=0.25)RAINS.push(+rainAt(x).toFixed(3));window.INFO={RAIN:null,ST:ST,EN:EN,STEPSTART,CARD0,TOTAL,PAGES:PAGES.map(p=>[p.id,p.t0,p.t1]),
 SWISH:P.filter(p=>p.k==='t').map(p=>p.t0+0.2),PAPER:P.filter(p=>p.k==='d').map(p=>p.t0+0.2),
 DROPS:[1,2,3,4,5,6,7].map(k=>STEPSTART[k]+0.42),
 F:{rain6:W_('6c',11),v4:W_('4d',6),a6:W_('6a',2),d6:W_('6d1',11),b6:W_('6b',4),b6e:W_('6b',10),c6:W_('6c',1),d7:W_('7d',1),r1:W_('1a',4),rep:W_('4b',3),ru:W_('5a',5),pu:W_('5a',7)}};
const BG=[[0,'#F7EFE4','#EEDDC2'],[STEPSTART[1],'#F8F1E6','#F0E0C6'],[STEPSTART[2],'#FBF4E8','#F2E4CB'],[STEPSTART[3],'#F6F1EA','#EDE2D2'],[STEPSTART[4],'#F8F2EA','#EEE4D6'],[STEPSTART[5],'#F5F3EC','#E9E6DA'],[STEPSTART[6],'#F4F4EC','#E6E9DA'],[STEPSTART[7],'#F6F3EA','#ECE5D5'],[STEPSTART[8],'#EEF6F0','#DDECDF']];
function hex(c){if(c[0]!=='#')return c.match(/[\d.]+/g).slice(0,3).map(Number);return [parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)]}
function mixc(a,b,t){const A=hex(a),B=hex(b);return 'rgb('+A.map((v,i)=>Math.round(lerp(v,B[i],t))).join(',')+')'}
let GRAIN=null;
function makeGrain(){const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');const im=x.createImageData(W,H);const r=rng(7);for(let i=0;i<im.data.length;i+=4){const v=r()*255;im.data[i]=im.data[i+1]=im.data[i+2]=v;im.data[i+3]=10}x.putImageData(im,0,0);GRAIN=c}
function drawBG(t){let i=0;while(i+1<BG.length&&BG[i+1][0]<=t)i++;let top=BG[i][1],bot=BG[i][2];
 if(i>0){const u=ease((t-BG[i][0])/0.9);top=mixc(BG[i-1][1],BG[i][1],u);bot=mixc(BG[i-1][2],BG[i][2],u)}
 const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,top);gr.addColorStop(1,bot);g.fillStyle=gr;g.fillRect(0,0,W,H);
 const gw=g.createRadialGradient(560,1180,0,560,1180,620);gw.addColorStop(0,'rgba(255,214,160,0.30)');gw.addColorStop(1,'rgba(255,214,160,0)');g.fillStyle=gw;g.fillRect(0,0,W,H);
 g.fillStyle='rgba(255,255,255,0.16)';g.fillRect(0,GY,W,H-GY);
 g.drawImage(GRAIN,0,0)}
