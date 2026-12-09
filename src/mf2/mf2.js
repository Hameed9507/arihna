// ================= مفتاح الصلاة ٢: فروض الوضوء =================
const P=PAGES;
IN='#007BE0';INL='#DDEFFC';const WAT='#0090FF',WATL='#CFE7FA';let INR='0,144,255';
const GOLDD='#B9822A';
P.forEach(p=>{p.first=p.L[0][0];let l=p.L[p.L.length-1].slice(-1)[0];while(l+1<DISP.length&&DISP[l+1]==='')l++;p.last=l;p.t0=ST[p.first]-0.2});
const CARD0=EN[EN.length-1]+1.4;
P.forEach((p,i)=>{p.t1=i<P.length-1?P[i+1].t0+0.14:CARD0});
P.forEach((p,i)=>{p.tin=i?Math.max(p.t0,P[i-1].t1-0.02):p.t0});
const byId=id=>P.find(p=>p.id===id);
const NS=8,NR=6,STEPSTART=[];for(let s=1;s<=NS;s++)STEPSTART[s]=P.find(p=>p.step===s).t0+0.2;
const TOTAL=CARD0+3.4;
const W_=(id,k=0)=>ST[byId(id).L.flat()[k]];
const E_=id=>EN[byId(id).last];
const on=(t,t0,d=0.35)=>clamp((t-t0+0.1)/d,0,1);
const during=(t,a,b)=>on(t,a)*clamp((b-t)/0.3,0,1);
const pg=(t,id)=>during(t,byId(id).t0+0.1,byId(id).t1);
function stepAt(t){let s=0;for(let k=1;k<=NS;k++)if(t>=STEPSTART[k]-0.2)s=k;return s}
// ---------- quran-aware page (verse in Uthmani script, Amiri Quran) ----------
function drawPage(p,t,y0){
 const fade=clamp((t-(p.tin??p.t0))/0.15,0,1)*clamp((p.t1-t)/0.1,0,1);if(fade<=0)return 0;
 const isD=p.k==='d',isQ=!!p.quran;const fs=isQ?66:isD?(p.small?74:82):(p.big?76:64);const lh=isQ?132:isD?(p.small?106:120):(p.big?116:104);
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
  L.forEach((i,k)=>{const st=ST[i]-0.08;const a=clamp((t-st)/0.12,0,1);const w=m.ws[k];
   if(a>0){g.globalAlpha=fade*a;const kk=(p.key||[]).includes(i);g.fillStyle=kk?IN:(isD?'#3A2A1C':INK);g.font=F;g.textAlign='right';if(DISP[i]==='ﷺ'){g.font=salF(F)}g.fillText(disp(i),x,y+(1-a)*10)}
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
// ---------- stage ----------
function drawStage(t){const s=stepAt(t),end=clamp((CARD0+0.2-t)/0.4,0,1);
 const sA=k=>clamp((t-STEPSTART[k]+0.3)/0.45,0,1)*(k<NS?clamp((STEPSTART[k+1]-0.25-t)/0.3,0,1):end);
 let a;const Y=1120;
 if(s===0){const a0=clamp((STEPSTART[1]-0.25-t)/0.3,0,1);
  // at the tap; one act left out and the wudu does not count
  const qa=a0*clamp((byId('rs').t0+0.2-t)/0.3,0,1);
  if(qa>0){const f=scene('ST_HAND',qa,t);dropsAt(f&&f.hand,qa,t);const m=qa*on(t,W_('q',7),0.4);
   if(m>0&&f){g.save();g.globalAlpha=m*(0.7+0.3*Math.sin(t*6));g.strokeStyle='#C0503F';g.lineWidth=5;g.setLineDash([9,7]);g.beginPath();g.arc(f.heel[0],f.heel[1]-8,40,0,7);g.stroke();g.restore();badge('لم يصل إليه الماء',f.heel[0]+60,f.heel[1]+80,m,32,'#FFFFFF','#C0503F')}}
  // the verse: nobody drawn near it
  const ka=a0*on(t,byId('a1').t0+0.1);if(ka>0){scene('ST_REST',ka,t,{flow:0});badge('ستة فروض',540,1060,ka*on(t,W_('a1',5),0.4),40)}
  return}
 // 1..4: the limb in focus
 if((a=sA(1))>0){const f=scene('ST_FACE',a,t);limbGlow(f&&f.head,a*on(t,W_('1a',1),0.5),62);dropsAt(f&&f.head,a,t);
  const b=a*pg(t,'1a');tile2(180,1060,250,96,'المضمضة',b*on(t,W_('1a',4),0.4));tile2(180,1180,250,96,'الاستنشاق',b*on(t,W_('1a',5),0.4));
  badge('ولو مرة واحدة',820,1060,a*pg(t,'1b')*on(t,W_('1b',9),0.4),34,'#FFFFFF',IN)}
 if((a=sA(2))>0){const f=scene('ST_HAND',a,t);limbGlow(f&&f.elbow,a*on(t,W_('2a',3),0.5),58);dropsAt(f&&f.hand,a,t);
  if(f)badge('مع المرفقين',f.elbow[0]-40,f.elbow[1]-110,a*on(t,W_('2a',4),0.4),32,'#FFFFFF',IN)}
 if((a=sA(3))>0){const f=scene('ST_HEAD',a,t,{flow:0});limbGlow(f&&f.head,a*on(t,W_('3a',1),0.5),70);
  if(f){badge('مسح باليد المبلولة',f.head[0]+10,f.head[1]-150,a*on(t,W_('3a',1)+0.3,0.4),30,'#FFFFFF',IN);badge('مرة واحدة',860,1080,a*on(t,W_('3a',6),0.4),34)}}
 if((a=sA(4))>0){const hid=Math.max(pg(t,'4r'),pg(t,'4d'));const fa=a*(1-hid);
  const f=scene('ST_FEET',fa,t);limbGlow(f&&f.foot,fa*on(t,W_('4a',1),0.5),66);dropsAt(f&&f.foot,fa,t);
  if(f)badge('مع الكعبين',f.foot[0]+20,f.foot[1]-120,fa*on(t,W_('4a',4),0.4),32,'#FFFFFF',IN);
  // after the hadith: the heel left dry, then covered
  const h=a*on(t,ST[byId('4d').last]+0.3,0.4)*clamp((STEPSTART[5]-0.25-t)/0.3,0,1);
  if(h>0){const c=on(t,ST[byId('4d').last]+1.6,0.9);g.save();g.globalAlpha=h;g.fillStyle='rgba(255,255,255,0.7)';rr(150,1090,780,380,40);g.fill();g.restore();
   footShape(500,1400,1.05,h,1,c,t);g.save();g.globalAlpha=h*(1-c);g.strokeStyle='#C0503F';g.lineWidth=5;g.setLineDash([9,7]);g.beginPath();g.arc(500-104*1.05,1400-22*1.05,52,0,7);g.stroke();g.restore();
   badge('العقب',500-104*1.05,1150,h,32,'#FFFFFF',c>0.5?IN:'#C0503F');check(800,1180,30,h*c)}}
 // 5: the order, as in the verse
 const KIND=[['face','الوجه'],['hand','اليدان'],['head','الرأس'],['foot','الرجلان']];const XS=[870,650,430,210];
 if((a=sA(5))>0){const b=a*on(t,byId('5b').t0+0.1,0.4);const ks=[0,2,5,7].map(k=>W_('5b',k));
  KIND.forEach(([k,l],i)=>{const v=b*on(t,ks[i],0.4);card(XS[i],Y,190,250,v,v>0.5);limbIcon(k,XS[i],Y+105,0.8,v);txt(l,XS[i],Y+212,'900 32px Taj',IN,v);badge(ar(i+1),XS[i],Y,v,30);if(i)arrowL(XS[i-1]-108,XS[i]+108,Y+125,v*0.9)});
  if(a*(1-b)>0)scene('ST_REST',a*(1-b),t,{flow:0})}
 // 6: continuity — the four acts one after another, without a long gap
 if((a=sA(6))>0){const b=a*on(t,byId('6b').t0+0.1,0.4);const cyc=(t-byId('6b').t0)/0.7;
  KIND.forEach(([k,l],i)=>{const lit=b>0&&Math.floor(cyc)%4===i;card(XS[i],Y,190,250,b,lit);limbIcon(k,XS[i],Y+105,0.8,b);txt(l,XS[i],Y+212,'900 32px Taj',IN,b)});
  g.save();g.globalAlpha=b;seg(g,[XS[0],Y+290],[XS[3],Y+290],8,WAT);g.restore();badge('دون فاصل طويل',540,Y+290,b*on(t,W_('6b',5),0.4),32,'#FFFFFF',IN);
  if(a*(1-b)>0){const f=scene('ST_FACE',a*(1-b),t)}}
 // 7: one wash that covers the limb is enough; three is more complete; the head once
 if((a=sA(7))>0){const p1=a*pg(t,'7a');
  if(p1>0){card(760,Y,320,300,p1*on(t,W_('7a',1),0.4),true);drop(760,Y+140,1.0,p1*on(t,W_('7a',1),0.4));txt('واحدة تكفي',760,Y+262,'900 34px Taj',IN,p1*on(t,W_('7a',1),0.4));check(880,Y+36,26,p1*on(t,W_('7a',2),0.4));
   const q=p1*on(t,W_('7a',7),0.4);card(320,Y,320,300,q,true);[-70,0,70].forEach((u,k)=>drop(320+u,Y+140,0.7,q*on(t,W_('7a',7)+k*0.25,0.3)));txt('ثلاث أكمل',320,Y+262,'900 34px Taj',IN,q)}
  const p2=a*pg(t,'7b');if(p2>0){card(540,Y,360,300,p2,true);limbIcon('head',540,Y+140,1.0,p2);txt('مرة واحدة',540,Y+262,'900 34px Taj',IN,p2*on(t,W_('7b',3),0.4))}}
 // 8: whoever forgets: go back to it and what follows; after a long gap, start again
 if((a=sA(8))>0){const p8=Math.max(pg(t,'8a'),pg(t,'8b'));const b=a*p8;
  const back=on(t,W_('8b',4),0.4),then=on(t,W_('8b',6),0.4);
  KIND.forEach(([k,l],i)=>{const miss=i===2;const v=b;const lit=i<2||(i===2&&back>0.5)||(i===3&&then>0.5);
   card(XS[i],Y,190,250,v,lit,miss&&back<0.5?'#C0503F':IN);limbIcon(k,XS[i],Y+105,0.8,v*(miss&&back<0.5?0.35:1));txt(l,XS[i],Y+212,'900 32px Taj',miss&&back<0.5?'#C0503F':IN,v)});
  badge('نسيه',XS[2],Y,b*(1-back),30,'#C0503F','#FFFFFF');
  const c=a*pg(t,'8c');if(c>0){hourglass(760,Y+160,0.9,c,on(t,W_('8c',2),1.2));g.save();g.globalAlpha=c*on(t,W_('8c',3),0.4);g.strokeStyle=IN;g.lineWidth=10;g.lineCap='round';g.beginPath();g.arc(330,Y+150,90,-0.4,Math.PI*1.55);g.stroke();
   g.fillStyle=IN;g.beginPath();const ex=330+90*Math.cos(-0.4),ey=Y+150+90*Math.sin(-0.4);g.moveTo(ex+18,ey-14);g.lineTo(ex-8,ey+24);g.lineTo(ex+30,ey+20);g.fill();g.restore();
   txt('من أوله',330,Y+150,'900 38px Taj',IN,c*on(t,W_('8c',5),0.4))}}
}
function tile2(x,y,w,h,l,a){if(a<=0)return;card(x,y,w,h,a,true);txt(l,x,y+h/2+2,'900 34px Taj',IN,a)}
// ---------- titles for the two notes after the six ----------
const TITLE={7:'عدد الغسلات',8:'من نسي فرضًا'};
function drawTitle(t){const s=stepAt(t);const T_=TITLE[s];if(!T_)return;const fa=clamp((CARD0-t)/0.3,0,1)*clamp((t-STEPSTART[s]+0.1)/0.3,0,1)*(s<NS?clamp((STEPSTART[s+1]-0.25-t)/0.3,0,1):1);if(fa<=0)return;
 const y=330;g.font='900 46px Taj';const w=g.measureText(T_).width;g.save();g.globalAlpha=fa;g.fillStyle=INL;rr(540-w/2-40,y-38,w+80,76,38);g.fill();g.restore();txt(T_,540,y+2,'900 46px Taj',IN,fa)}
// ---------- COVER ----------
function drawCover(t,a){if(a<=0)return;g.save();g.globalAlpha=a;
 drawBG(0,true);
 const br=1+0.012*Math.sin(t*3);g.save();g.translate(540,205);g.scale(br,br);txt('أرِحنا بها',0,0,'700 180px Amiri',IN,1);g.restore();
 txt('رواه أبو داود',540,360,'700 32px Taj',SUB,1);
 g.font='900 72px Taj';const sw=g.measureText('مفتاح الصلاة').width;g.fillStyle='rgba(0,144,255,0.26)';rr(540-sw/2-14,462,sw+28,32,16);g.fill();
 txt('مفتاح الصلاة',540,446,'900 72px Taj',INK,1);
 txt('أحكام الطهارة',540,535,'900 46px Taj',IN,1);
 txt('الحلقة الثانية',540,618,'900 40px Taj',SUB,1);
 g.font='900 64px Taj';const cw=g.measureText('فروض الوضوء').width+150;g.shadowColor='rgba(30,60,90,0.3)';g.shadowBlur=24;g.shadowOffsetY=8;g.fillStyle=IN;rr(540-cw/2,660,cw,108,54);g.fill();g.shadowColor='transparent';
 txt('فروض الوضوء',540,716,'900 64px Taj','#FFFFFF',1);
 g.font='900 32px Taj';const nw=g.measureText('نسخة تعليمية').width+50;g.strokeStyle=IN;g.lineWidth=3;g.fillStyle='#FFFFFF';rr(540-nw/2,800,nw,58,29);g.fill();g.stroke();txt('نسخة تعليمية',540,830,'900 32px Taj',IN,1);
 const f=scene('ST_HAND',1,t);dropsAt(f&&f.hand,1,t);
 g.restore()}
// ---------- CLOSING ----------
const NEXT='صفة الوضوء';
function drawCard(t){const a=clamp((t-CARD0)/0.5,0,1);if(a<=0)return;g.save();g.globalAlpha=a;
 txt('الحلقة القادمة',540,560,'900 52px Taj',SUB,1);
 g.font='900 62px Taj';const cw=g.measureText(NEXT).width+120;g.shadowColor='rgba(30,60,90,0.25)';g.shadowBlur=20;g.shadowOffsetY=6;g.fillStyle=IN;rr(540-cw/2,630,cw,128,64);g.fill();g.shadowColor='transparent';txt(NEXT,540,697,'900 62px Taj','#FFFFFF',1);g.restore();
 scene('ST_REST',a,t,{flow:0.6})}
// ---------- RENDER ----------
const IBNBAZ='أفتى بذلك الشيخ ابن باز',COUNT='كما عدّها الشيخ ابن باز في الدروس المهمة';
const ATTR=[['a1','a1','الدروس المهمة لعامة الأمة للشيخ ابن باز'],['1a','1a',COUNT],['1b','1b','موقع الشيخ ابن باز فتاوى نور على الدرب'],['2a','2a',COUNT],['3a','3a',IBNBAZ],['4a','4a',COUNT],['5a','6b',COUNT],['7a','8c',IBNBAZ]];
function render(T){
 if(!GRAIN){makeGrain();precompute()}
 const t=T;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.clearRect(0,0,W,H);
 drawBG(t);const s=stepAt(t);
 if(s>0&&s<=NR){const fa=clamp((CARD0-t)/0.3,0,1)*clamp((STEPSTART[NR+1]-0.25-t)/0.3,0,1),ap=eob((t-(STEPSTART[s]-0.2))/0.45);
  g.save();g.translate(540,270);g.scale(0.7+0.3*ap,0.7+0.3*ap);txt(ar(s),0,0,'900 140px Kufi',IN,clamp(ap,0,1)*fa);g.restore();txt('من ٦',540,380,'900 38px Taj',SUB,fa)}
 drawTitle(t);
 drawStage(t);
 for(const p of P){if(t<p.t0||t>p.t1+0.1)continue;const y0=p.step===0?300:480;drawPage(p,t,y0);
  if(p.id==='4d'){const na=clamp((t-ST[p.last]-0.3)/0.4,0,1)*clamp((p.t1-t)/0.1,0,1);if(na>0){txt('الأعقاب جمع عَقِب',540,y0+330,'900 40px Taj',INK,na);txt('وهو مؤخر القدم',540,y0+388,'900 40px Taj',INK,na)}}}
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
