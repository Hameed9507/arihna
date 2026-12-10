// ================= مفتاح الصلاة ٣: صفة الوضوء =================
const P=PAGES;
IN='#007BE0';INL='#DDEFFC';const WAT='#0090FF',WATL='#CFE7FA';let INR='0,144,255';
const GOLDD='#B9822A';
P.forEach(p=>{p.first=p.L[0][0];let l=p.L[p.L.length-1].slice(-1)[0];while(l+1<DISP.length&&DISP[l+1]==='')l++;p.last=l;p.t0=ST[p.first]-0.2});
const CARD0=EN[EN.length-1]+1.4;
P.forEach((p,i)=>{p.t1=i<P.length-1?P[i+1].t0+0.14:CARD0});
P.forEach((p,i)=>{p.tin=i?Math.max(p.t0,P[i-1].t1-0.02):p.t0});
const byId=id=>P.find(p=>p.id===id);
const NS=9,NR=8,STEPSTART=[];for(let s=1;s<=NS;s++)STEPSTART[s]=P.find(p=>p.step===s).t0+0.2;
const TOTAL=CARD0+3.4;
const W_=(id,k=0)=>ST[byId(id).L.flat()[k]];
const E_=id=>EN[byId(id).last];
const on=(t,t0,d=0.35)=>clamp((t-t0+0.1)/d,0,1);
const during=(t,a,b)=>on(t,a)*clamp((b-t)/0.3,0,1);
const pg=(t,id)=>during(t,byId(id).t0+0.1,byId(id).t1);
function stepAt(t){let s=0;for(let k=1;k<=NS;k++)if(t>=STEPSTART[k]-0.2)s=k;return s}
const WPOS={};
// ---------- quran-aware page (verse in Uthmani script, Amiri Quran) ----------
function drawPage(p,t,y0){
 const fade=clamp((t-(p.tin??p.t0))/0.15,0,1)*clamp((p.t1-t)/0.1,0,1);if(fade<=0)return 0;
 const isD=p.k==='d',isQ=!!p.quran;const fs=isQ?66:isD?(p.small?74:82):(p.big?76:64);const lh=isQ?132:isD?(p.small?120:142):(p.big?116:104);
 const font=isQ?`400 ${fs}px AQ`:isD?`700 ${fs}px Amiri`:`900 ${fs}px Taj`;
 let sc=1;for(const L of p.L){const m=wordsW(L,font);if(m.tot>(isD?820:900))sc=Math.min(sc,(isD?820:900)/m.tot)}
 const fsz=fs*sc,F=isQ?`400 ${fsz}px AQ`:isD?`700 ${fsz}px Amiri`:`900 ${fsz}px Taj`;
 const hgt=p.L.length*lh*sc;
 g.save();g.globalAlpha=fade;
 if(isD){const cw=960,ch=hgt+70,cx=(W-cw)/2,cy=y0-20;g.shadowColor='rgba(30,55,75,0.16)';g.shadowBlur=30;g.shadowOffsetY=8;g.fillStyle='#FFFDF8';rr(cx,cy,cw,ch,28);g.fill();g.shadowColor='transparent';g.strokeStyle=IN;g.lineWidth=3;rr(cx,cy,cw,ch,28);g.stroke()}
 g.textBaseline='middle';g.direction='rtl';
 p.L.forEach((L,li)=>{const m=wordsW(L,F);let x=W/2+m.tot/2;const y=y0+(isD?35:0)+li*lh*sc+lh*sc/2;
  if(isQ){g.save();g.font=`400 ${fsz*0.95}px AQ`;g.fillStyle=IN;g.textBaseline='middle';const ba=clamp((t-ST[L[0]]+0.08)/0.12,0,1);g.globalAlpha=fade*ba;
   if(li===0){g.textAlign='left';g.fillText('﴿',W/2+m.tot/2+12,y)}if(li===p.L.length-1){g.textAlign='right';g.fillText('﴾',W/2-m.tot/2-12,y)}g.restore();g.globalAlpha=fade}
  L.forEach((i,k)=>{WPOS[i]={x:x-m.ws[k]/2,y,lx:W/2-m.tot/2,rx:W/2+m.tot/2,first:k===0,last:k===L.length-1,lh:lh*sc};const st=ST[i]-0.08;const a=clamp((t-st)/0.12,0,1);const w=m.ws[k];
   if(a>0){g.globalAlpha=fade*a;const kk=(p.key||[]).includes(i);g.fillStyle=kk?IN:(isD?'#3A2A1C':INK);g.font=F;g.textAlign='right';if(DISP[i].startsWith('ﷺ')){g.font=salF(F)}g.fillText(disp(i),x,y+(1-a)*10)}
   x-=w+m.sp});
 });
 g.restore();return hgt+(isD?70:0)}
// ---------- figure on the stool; returns world points ----------
function figS(pose,X,s,a=1,o={}){if(a<=0)return null;const r=mir(X,()=>drawFig(typeof pose==='string'?POS[pose]:pose,X,s,a,{heart:o.heart===undefined?0.3:o.heart}));
 const w=pt=>{const q=r.M(pt);return [2*X-q[0],q[1]]};const S=r.S,p=S.p;
 return {hand:w(S.AN[1]),elbow:w(S.AN[0]),head:w(S.hc),foot:w(p.aN),heel:w([p.aN[0]+18,p.aN[1]-2]),knee:w(S.LN[0]),s}}
const BASE={hip:[20,146],tor:92,ht:0,eb:1,kN:[-102,138],kF:[-92,140],aN:[-108,14],aF:[-98,14],kb:-1,fN:180,fF:180,fin:0,pal:-90};
POS.ST_REST=Object.assign({},BASE,{hN:[-80,190],hF:[-70,186]});
POS.ST_HAND=Object.assign({},BASE,{tor:98,hN:[-170,262],hF:[-158,252],pal:180});
POS.ST_FACE=Object.assign({},BASE,{tor:96,hN:[-62,372],hF:[-54,366],pal:90});
POS.ST_HEAD=Object.assign({},BASE,{tor:94,ht:6,hN:[-6,428],hF:[4,424],pal:180});
POS.ST_FEET=Object.assign({},BASE,{tor:128,ht:14,hN:[-112,60],hF:[-104,70],pal:180});
// ---------- the ablution corner: a tiled wall with one tap ----------
function midaa(x,yb,s,a,flow,t){if(a<=0)return;g.save();g.globalAlpha=a;
 g.fillStyle='rgba(30,60,90,0.08)';g.beginPath();g.ellipse(x,yb+4,220*s,12*s,0,0,7);g.fill();
 const w=320*s,h=470*s,x0=x-w/2,y0=yb-h;g.fillStyle='#F7FBFE';rr(x0,y0,w,h,10*s);g.fill();
 g.strokeStyle='#CFE2F0';g.lineWidth=2;const tsz=40*s;for(let u=x0;u<=x0+w+1;u+=tsz){g.beginPath();g.moveTo(u,y0);g.lineTo(u,yb);g.stroke()}for(let v=y0;v<=yb+1;v+=tsz){g.beginPath();g.moveTo(x0,v);g.lineTo(x0+w,v);g.stroke()}
 g.fillStyle=IN;rr(x0,y0,w,14*s,5);g.fill();
 // basin channel
 g.fillStyle='#BFD4E4';rr(x0-10*s,yb-30*s,w+20*s,30*s,8*s);g.fill();
 // tap
 const ty=yb-330*s;g.fillStyle='#9FB3C2';rr(x0+20*s,ty-14*s,40*s,28*s,6*s);g.fill();g.fillStyle='#B9CBD8';rr(x0-56*s,ty-10*s,96*s,20*s,10*s);g.fill();rr(x0-60*s,ty-10*s,18*s,40*s,8*s);g.fill();
 g.fillStyle='#8EA3B3';rr(x0+26*s,ty-40*s,26*s,26*s,6*s);g.fill();
 if(flow>0){const sx=x0-51*s,sy=ty+30*s;const gr=g.createLinearGradient(0,sy,0,yb-30*s);gr.addColorStop(0,'rgba(0,144,255,0.85)');gr.addColorStop(1,'rgba(0,144,255,0.35)');g.globalAlpha=a*flow;g.fillStyle=gr;
  g.beginPath();g.moveTo(sx-6*s,sy);g.lineTo(sx+6*s,sy);g.lineTo(sx+9*s,yb-30*s);g.lineTo(sx-9*s,yb-30*s);g.fill();
  g.fillStyle='rgba(255,255,255,0.7)';for(let k=0;k<4;k++){const q=((t||0)*1.6+k/4)%1;g.fillRect(sx-2*s,sy+q*(yb-30*s-sy),3*s,16*s)}}
 g.restore()}
function stool(x,yb,s,a){if(a<=0)return;g.save();g.globalAlpha=a;g.fillStyle='#8A6A4A';rr(x-60*s,yb-108*s,120*s,20*s,8*s);g.fill();g.fillStyle='#6E5238';[-48,40].forEach(u=>{rr(x+u*s,yb-90*s,10*s,90*s,4);g.fill()});g.restore()}
const FX=420,FS=0.74,MX=760;
function scene(pose,a,t,o={}){if(a<=0)return null;midaa(MX,GY,0.82,a,o.flow===undefined?1:o.flow,t);stool(FX+8,GY,FS,a);const f=figS(pose,FX,FS,a,{heart:0.35});return f}
function limbGlow(pt,a,r=70){if(!pt||a<=0)return;const pu=0.8+0.2*Math.sin(Date.now?0:0);glow(pt[0],pt[1],r,a*pu);g.save();g.globalAlpha=a*0.9;g.strokeStyle=WAT;g.lineWidth=4;g.setLineDash([10,8]);g.beginPath();g.arc(pt[0],pt[1],r*0.75,0,7);g.stroke();g.restore()}
function dropsAt(pt,a,t){if(!pt||a<=0)return;for(let k=0;k<3;k++){const q=((t||0)*1.3+k/3)%1;drop(pt[0]-10+k*12,pt[1]+20+q*60,0.16,a*(1-q))}}
// ---------- limb icons for the order tiles ----------
function handShape(cx,cy,ang,sc,col){g.save();g.translate(cx,cy);g.rotate(ang);g.scale(sc,sc);g.fillStyle=col;
 rr(-26,-30,52,58,18);g.fill();[[-20,-74,12],[-7,-84,12],[7,-82,12],[20,-72,11]].forEach(([x,y,w])=>{rr(x-w/2,y,w,58,w/2);g.fill()});
 g.save();g.translate(-24,0);g.rotate(-0.75);rr(-7,-40,14,42,7);g.fill();g.restore();g.restore()}
function limbIcon(kind,x,y,s,a){if(a<=0)return;g.save();g.globalAlpha=a;g.translate(x,y);g.scale(s,s);const HAIR='#2A1608';
 if(kind==='face'){ // front view, no features; the washed area outlined
  g.fillStyle=BODY;rr(-20,40,40,40,10);g.fill();g.beginPath();g.ellipse(-56,4,10,18,0,0,7);g.fill();g.beginPath();g.ellipse(56,4,10,18,0,0,7);g.fill();
  g.beginPath();g.ellipse(0,0,50,62,0,0,7);g.fill();g.fillStyle=HAIR;g.beginPath();g.ellipse(0,-30,52,36,0,Math.PI,0);g.fill();rr(-52,-34,104,10,5);g.fill();
  g.strokeStyle=WAT;g.lineWidth=5;g.setLineDash([9,6]);g.beginPath();g.ellipse(0,8,40,48,0,0,7);g.stroke();g.setLineDash([]);drop(58,-46,0.26,1)}
 else if(kind==='hand'){ // forearm up to the elbow, open hand
  g.lineCap='round';seg(g,[52,52],[-6,-6],34,BODY);g.fillStyle=BODY;g.beginPath();g.arc(52,52,19,0,7);g.fill();
  handShape(-20,-20,-0.78,0.78,BODY);g.strokeStyle=WAT;g.lineWidth=4;g.setLineDash([8,6]);g.beginPath();g.arc(52,52,30,0,7);g.stroke();g.setLineDash([]);drop(34,-40,0.24,1);drop(-62,10,0.2,0.9)}
 else if(kind==='head'){ // side view, a wet hand passing over the head
  g.fillStyle=BODY;rr(-14,30,32,46,10);g.fill();g.beginPath();g.arc(0,8,50,0,7);g.fill();g.fillStyle=HAIR;g.beginPath();g.arc(0,8,50,Math.PI*1.02,Math.PI*1.98);g.fill();
  g.fillStyle='#5C3219';g.beginPath();g.ellipse(6,14,9,14,0,0,7);g.fill();
  handShape(-4,-52,-1.57,0.9,'#8A5634');
  g.strokeStyle=WAT;g.lineWidth=5;g.lineCap='round';g.beginPath();g.arc(0,8,72,Math.PI*1.15,Math.PI*1.85);g.stroke();
  g.fillStyle=WAT;const ex=72*Math.cos(Math.PI*1.85),ey=8+72*Math.sin(Math.PI*1.85);g.beginPath();g.moveTo(ex+12,ey+10);g.lineTo(ex-6,ey-10);g.lineTo(ex-12,ey+14);g.fill()}
 else if(kind==='foot'){footShape(-10,44,0.5,1,0);g.strokeStyle=WAT;g.lineWidth=4;g.setLineDash([8,6]);g.beginPath();g.arc(-14,24,22,0,7);g.stroke();g.setLineDash([]);drop(50,-50,0.26,1)}
 g.restore()}
function footShape(x,y,s,a,wet,dryAll,t){if(a<=0)return;g.save();g.globalAlpha=a;g.translate(x,y);g.scale(s,s);
 const path=()=>{g.beginPath();g.moveTo(-96,-260);g.lineTo(-20,-260);g.quadraticCurveTo(-14,-110,10,-70);g.quadraticCurveTo(120,-48,168,-18);g.quadraticCurveTo(188,0,170,10);g.lineTo(-92,10);g.quadraticCurveTo(-130,6,-128,-40);g.quadraticCurveTo(-120,-80,-96,-110);g.closePath()};
 path();g.fillStyle=BODY;g.fill();
 if(wet>0){g.save();path();g.clip();g.fillStyle=`rgba(0,144,255,${0.38*wet})`;g.fillRect(-200,-300,420,340);
  if(dryAll<1){g.globalCompositeOperation='destination-out';g.globalAlpha=1-dryAll;g.beginPath();g.arc(-104,-22,40,0,7);g.fill()}g.restore();
  g.strokeStyle='rgba(255,255,255,0.55)';g.lineWidth=6;g.lineCap='round';g.beginPath();g.moveTo(20,-56);g.quadraticCurveTo(80,-40,130,-24);g.stroke()}
 g.restore()}
function tile2(x,y,w,h,l,a){if(a<=0)return;card(x,y,w,h,a,true);txt(l,x,y+h/2+2,'900 34px Taj',IN,a)}
