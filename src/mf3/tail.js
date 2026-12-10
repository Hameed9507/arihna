// ================= episode 3 additions =================
POS.ST_MOUTH=Object.assign({},BASE,{tor:96,hN:[-58,346],hF:[-50,340],pal:120});
POS.ST_EAR=Object.assign({},BASE,{tor:94,ht:4,hN:[-14,404],hF:[-6,398],pal:150});
const SUNC='#B9822A';
POS.CHEST2=Object.assign({},POS.CHEST,{hN:[-26,370],hF:[-20,364],pal:160});
function pill(x,y,a){badge('سنة',x,y,a,32,SUNC,'#FFFFFF')}
function hurry(f,a,t){if(!f||a<=0)return;g.save();g.globalAlpha=a*0.7;g.strokeStyle=WAT;g.lineWidth=6;g.lineCap='round';
 for(let k=0;k<3;k++){const q=((t*1.8)+k/3)%1;const x=f.head[0]+70+q*40,y=f.head[1]+60+k*70;g.globalAlpha=a*0.7*(1-q);g.beginPath();g.moveTo(x,y);g.lineTo(x+60,y);g.stroke()}g.restore()}
function count3(x,y,a,t0,t,sc=0.42,gap=80){for(let k=0;k<3;k++){const v=a*on(t,t0+k*0.28,0.25);drop(x+(1-k)*gap,y,sc,v)}}
function siwak(x,y,s,a){if(a<=0)return;g.save();g.globalAlpha=a;g.translate(x,y);g.rotate(-0.5);g.scale(s,s);g.fillStyle='#9A6A3C';rr(-10,-120,20,200,8);g.fill();
 g.strokeStyle='#E9D9BE';g.lineWidth=4;g.lineCap='round';for(let k=-3;k<=3;k++){g.beginPath();g.moveTo(k*3,-118);g.lineTo(k*5,-146);g.stroke()}
 g.strokeStyle='rgba(255,255,255,0.35)';g.lineWidth=3;g.beginPath();g.moveTo(-3,-100);g.lineTo(-3,60);g.stroke();g.restore()}
function panel(a){if(a<=0)return;g.save();g.globalAlpha=a;g.shadowColor='rgba(30,60,90,0.14)';g.shadowBlur=24;g.shadowOffsetY=6;g.fillStyle='rgba(255,255,255,0.92)';rr(110,1010,860,460,40);g.fill();g.restore()}
function label(s,x,y,a,col=IN){txt(s,x,y,'900 40px Taj',col,a)}
function dashed(fn,a,col=WAT,lw=7){if(a<=0)return;g.save();g.globalAlpha=a;g.strokeStyle=col;g.lineWidth=lw;g.setLineDash([12,8]);fn();g.stroke();g.restore()}
// front face, no features: hair, ears, neck; optional beard
function faceBig(x,y,s,a,beard=0){if(a<=0)return;g.save();g.globalAlpha=a;g.translate(x,y);g.scale(s,s);const HAIR='#2A1608';
 g.fillStyle=BODY;rr(-34,90,68,70,16);g.fill();g.beginPath();g.ellipse(-104,10,16,32,0,0,7);g.fill();g.beginPath();g.ellipse(104,10,16,32,0,0,7);g.fill();
 g.beginPath();g.ellipse(0,0,96,122,0,0,7);g.fill();
 if(beard>0){g.globalAlpha=a*beard;g.fillStyle=HAIR;g.beginPath();g.moveTo(-92,20);g.quadraticCurveTo(-90,130,0,176);g.quadraticCurveTo(90,130,92,20);g.quadraticCurveTo(60,96,0,104);g.quadraticCurveTo(-60,96,-92,20);g.fill();g.globalAlpha=a}
 g.fillStyle=HAIR;g.beginPath();g.ellipse(0,-4,103,129,0,Math.PI+0.08,Math.PI*2-0.08);g.lineTo(92,4);g.quadraticCurveTo(84,-40,64,-56);g.quadraticCurveTo(30,-46,0,-48);g.quadraticCurveTo(-30,-46,-64,-56);g.quadraticCurveTo(-84,-40,-92,4);g.closePath();g.fill();
 g.fillStyle=BODY;g.beginPath();g.ellipse(-104,10,16,32,0,0,7);g.fill();g.beginPath();g.ellipse(104,10,16,32,0,0,7);g.fill();g.restore()}
function faceLimits(x,y,s,a,t,ids){if(a<=0)return;faceBig(x,y,s,a,0);
 const top=on(t,ids[0],0.4),bot=on(t,ids[1],0.4),side=on(t,ids[2],0.4);
 dashed(()=>{g.beginPath();g.moveTo(x-90*s,y-48*s);g.lineTo(x+90*s,y-48*s)},a*top);
 dashed(()=>{g.beginPath();g.ellipse(x,y,98*s,124*s,0,0.15,Math.PI-0.15)},a*bot);
 dashed(()=>{g.beginPath();g.moveTo(x-90*s,y-48*s);g.lineTo(x-90*s,y+40*s);g.moveTo(x+90*s,y-48*s);g.lineTo(x+90*s,y+40*s)},a*side);
 
 label('منابت الشعر',x,y-180*s,a*top);label('أسفل الذقن',x+170*s,y+170*s,a*bot);if(bot>0){g.save();g.globalAlpha=a*bot;seg(g,[x+70*s,y+150*s],[x+14*s,y+126*s],5,IN);g.restore()}
 label('الأذن',x-210*s,y+10*s,a*side);label('الأذن',x+210*s,y+10*s,a*side);
 if(side>0){arrowL(x-150*s,x-120*s,y-10*s,0);}}
// forearm and hand: elbow on the right, fingertips on the left
function armBig(x,y,s,a,o={}){if(a<=0)return;g.save();g.globalAlpha=a;g.translate(x,y);g.scale(s,s);g.fillStyle=BODY;
 rr(-60,-40,330,80,40);g.fill();g.beginPath();g.arc(270,0,46,0,7);g.fill();g.save();g.translate(270,0);g.rotate(-1.15);rr(-6,-44,150,88,44);g.fill();g.restore();
 rr(-150,-50,110,100,34);g.fill();[[-232,-48,22],[-246,-20,22],[-242,8,22],[-222,32,20]].forEach(([u,v,w])=>{rr(u,v-w/2,100,w,w/2);g.fill()});
 g.save();g.translate(-90,-46);g.rotate(-0.9);rr(-12,-60,24,66,12);g.fill();g.restore();
 if(o.dryPalm!==undefined){g.lineWidth=7;g.setLineDash([12,8]);if(o.dryPalm>0.5){g.strokeStyle=WAT;rr(-46,-54,368,108,54);g.stroke();g.strokeStyle='#C0503F';g.beginPath();g.ellipse(-160,0,124,84,0,0,7);g.stroke()}else{g.strokeStyle=WAT;rr(-300,-108,632,216,108);g.stroke()}}
 g.restore()}
// side view head; wiping path front -> back -> front
function headPath(x,y,s,a,go,back,full){if(a<=0)return;g.save();g.globalAlpha=a;g.translate(x,y);g.scale(s,s);const HAIR='#2A1608';
 g.fillStyle=BODY;rr(-30,60,60,80,16);g.fill();g.beginPath();g.arc(0,0,110,0,7);g.fill();
 g.fillStyle=BODY;g.beginPath();g.moveTo(-104,-6);g.lineTo(-128,22);g.lineTo(-102,30);g.fill();
 g.fillStyle=HAIR;g.beginPath();g.arc(0,0,114,Math.PI*205/180,Math.PI*400/180);g.quadraticCurveTo(62,70,46,40);g.quadraticCurveTo(46,-16,16,-24);g.quadraticCurveTo(-6,-26,-8,0);g.quadraticCurveTo(-10,18,-22,14);g.quadraticCurveTo(-28,-30,-60,-46);g.quadraticCurveTo(-90,-54,-103,-48);g.closePath();g.fill();
 g.fillStyle='#5C3219';g.beginPath();g.ellipse(14,14,18,28,0,0,7);g.fill();
 if(full>0){g.globalAlpha=a*full;g.strokeStyle=WAT;g.lineWidth=7;g.setLineDash([12,8]);g.beginPath();g.arc(0,0,122,Math.PI*1.02,Math.PI*1.98);g.stroke();g.setLineDash([]);g.globalAlpha=a}
 const R=150;g.strokeStyle=WAT;g.lineCap='round';g.lineWidth=9;
 const arc=(p,from,to,dir)=>{if(p<=0)return;const e=from+(to-from)*p;g.beginPath();g.arc(0,0,R+(dir>0?0:26),from,e,from>e);g.stroke();
  const ex=(R+(dir>0?0:26))*Math.cos(e),ey=(R+(dir>0?0:26))*Math.sin(e);const tg=e+(from>e?-Math.PI/2:Math.PI/2);g.fillStyle=WAT;g.beginPath();g.moveTo(ex+18*Math.cos(tg),ey+18*Math.sin(tg));g.lineTo(ex+14*Math.cos(tg+2.3),ey+14*Math.sin(tg+2.3));g.lineTo(ex+14*Math.cos(tg-2.3),ey+14*Math.sin(tg-2.3));g.fill()};
 // face is to the left (x<0) on this drawing: front of head = angle ~ PI*1.1, back = ~ PI*1.95
 arc(go,Math.PI*1.12,Math.PI*1.92,1);arc(back,Math.PI*1.92,Math.PI*1.12,-1);g.restore()}
// ear close-up on a side head: inside the ear (index finger) and its back (thumb)
function earBig(x,y,s,a,fi,th){if(a<=0)return;g.save();g.globalAlpha=a;g.translate(x,y);g.scale(s,s);const HAIR='#2A1608';
 g.fillStyle=BODY;rr(-36,80,72,90,18);g.fill();g.beginPath();g.arc(0,0,130,0,7);g.fill();
 g.fillStyle=BODY;g.beginPath();g.moveTo(-124,-6);g.lineTo(-152,26);g.lineTo(-120,34);g.fill();
 g.fillStyle=HAIR;g.beginPath();g.arc(0,0,134,Math.PI*205/180,Math.PI*400/180);g.quadraticCurveTo(70,80,66,40);g.quadraticCurveTo(76,-46,22,-50);g.quadraticCurveTo(-12,-50,-14,-6);g.quadraticCurveTo(-16,22,-30,18);g.quadraticCurveTo(-36,-40,-76,-58);g.quadraticCurveTo(-104,-66,-121,-57);g.closePath();g.fill();
 g.fillStyle='#7A4626';g.beginPath();g.ellipse(22,20,34,56,0.1,0,7);g.fill();g.fillStyle='#4A2814';g.beginPath();g.ellipse(18,24,14,24,0.1,0,7);g.fill();
 g.restore();
 dashed(()=>{g.beginPath();g.arc(x+18*s,y+24*s,26*s,0,7)},a*fi);dashed(()=>{g.beginPath();g.ellipse(x+22*s,y+20*s,46*s,68*s,0.1,-1.2,1.3)},a*th);
 const tip=(px,py,ang,w,l,v)=>{if(v<=0)return;g.save();g.globalAlpha=a*v;g.translate(px,py);g.rotate(ang);g.fillStyle='#8A5634';g.strokeStyle='#FFFFFF';g.lineWidth=4;rr(-l,-w/2,l,w,w/2);g.fill();g.stroke();g.restore()};
 tip(x+18*s,y+24*s,-0.5,34*s,130*s,fi);tip(x+60*s,y+6*s,2.3,40*s,120*s,th);
 label('داخل الأذن بالسبابة',x,y+215*s,a*fi);label('ظاهرها بالإبهام',x+110*s,y-180*s,a*th);
 if(fi>0)arrowL(x-60*s,x-10*s,y+24*s,0)}
// two feet from above; right foot first; water between the toes
function feetTop(x,y,s,a,right,left,tk){if(a<=0)return;g.save();g.globalAlpha=a;g.translate(x,y);g.scale(s,s);
 const T=[[-36,-96,24],[-2,-112,19],[28,-108,17],[50,-96,15],[64,-76,13]];
 const foot=(cx,mir,lit)=>{g.save();g.translate(cx,0);g.scale(mir,1);g.fillStyle=BODY;g.beginPath();g.ellipse(0,36,70,132,0,0,7);g.fill();
  T.forEach(([u,v,r])=>{g.beginPath();g.arc(u,v,r,0,7);g.fill()});
  if(lit>0){g.globalAlpha=a*lit;g.strokeStyle=WAT;g.lineWidth=8;g.setLineDash([12,8]);g.beginPath();g.ellipse(0,14,96,162,0,0,7);g.stroke();g.setLineDash([])}
  if(tk>0&&mir>0){g.globalAlpha=a*tk;T.slice(0,4).forEach(([u,v,r],k)=>{const n=T[k+1];drop((u+n[0])/2,(v+n[1])/2-34,0.14,1)})}
  g.restore()};
 foot(-120,-1,left);foot(120,1,right);g.restore()}
function doors8(x,y,a,t,t0){if(a<=0)return;for(let k=0;k<8;k++){const v=a*on(t,t0+k*0.12,0.3);const xx=x+(3.5-k)*104;g.save();g.globalAlpha=v;arch(xx,y,74,120,GOLDD,'rgba(246,213,142,0.35)',6);g.restore()}}
function rug(x,y,s,a){miniRug(x,y,s,a)}
// ---------- economy of water: a thin stream only while the hand is under the tap ----------
function scene(pose,a,t,o={}){if(a<=0)return null;const fl=o.flow===undefined?(pose==='ST_HAND'?0.55:0):o.flow;midaa(MX,GY,0.82,a,fl,t);stool(FX+8,GY,FS,a);return figS(pose,FX,FS,a,{heart:0.35})}
function midaa(x,yb,s,a,flow,t){if(a<=0)return;g.save();g.globalAlpha=a;
 g.fillStyle='rgba(30,60,90,0.08)';g.beginPath();g.ellipse(x,yb+4,220*s,12*s,0,0,7);g.fill();
 const w=320*s,h=470*s,x0=x-w/2,y0=yb-h;g.fillStyle='#F7FBFE';rr(x0,y0,w,h,10*s);g.fill();
 g.strokeStyle='#CFE2F0';g.lineWidth=2;const tsz=40*s;for(let u=x0;u<=x0+w+1;u+=tsz){g.beginPath();g.moveTo(u,y0);g.lineTo(u,yb);g.stroke()}for(let v=y0;v<=yb+1;v+=tsz){g.beginPath();g.moveTo(x0,v);g.lineTo(x0+w,v);g.stroke()}
 g.fillStyle=IN;rr(x0,y0,w,14*s,5);g.fill();
 g.fillStyle='#BFD4E4';rr(x0-10*s,yb-30*s,w+20*s,30*s,8*s);g.fill();
 const ty=yb-330*s;g.fillStyle='#9FB3C2';rr(x0+20*s,ty-14*s,40*s,28*s,6*s);g.fill();g.fillStyle='#B9CBD8';rr(x0-56*s,ty-10*s,96*s,20*s,10*s);g.fill();rr(x0-60*s,ty-10*s,18*s,40*s,8*s);g.fill();
 g.fillStyle='#8EA3B3';rr(x0+26*s,ty-40*s,26*s,26*s,6*s);g.fill();
 if(flow>0){const sx=x0-51*s,sy=ty+30*s,ey=sy+150*s;g.globalAlpha=a*flow*0.8;g.fillStyle='rgba(0,144,255,0.75)';
  g.beginPath();g.moveTo(sx-2.5*s,sy);g.lineTo(sx+2.5*s,sy);g.lineTo(sx+3*s,ey);g.lineTo(sx-3*s,ey);g.fill();
  for(let k=0;k<3;k++){const q=((t||0)*1.4+k/3)%1;drop(sx,ey+q*(yb-30*s-ey),0.07,a*flow*(1-q))}}
 g.restore()}
// ---------- stage ----------
function drawStage(t){const s=stepAt(t),end=clamp((CARD0+0.2-t)/0.4,0,1);
 const sA=k=>clamp((t-STEPSTART[k]+0.3)/0.45,0,1)*(k<NS?clamp((STEPSTART[k+1]-0.25-t)/0.3,0,1):end);
 let a;const Y=1120;
 if(s===0){const a0=clamp((STEPSTART[1]-0.25-t)/0.3,0,1);
  const qa=a0*clamp((byId('rs').t0+0.2-t)/0.3,0,1);
  if(qa>0){const f=scene('ST_HAND',qa,t);dropsAt(f&&f.hand,qa,t);hurry(f,qa,t);minaret(170,1130,0.9,qa,t);badge('الإقامة',170,1210,qa*on(t,W_('q',4),0.4),34,'#FFFFFF',IN)}
  // the hadith: no figure shown; two rak'ahs as two rugs
  const ha=a0*during(t,byId('rs').t0+0.1,byId('a1').t0+0.2);
  if(ha>0){const r=on(t,W_('hd',7),0.4);glow(540,1395,230,ha*r,'246,213,142');rug(440,1395,0.85,ha*r);rug(640,1395,0.85,ha*r);badge('ركعتان',540,1262,ha*r,36,'#FFFFFF',GOLDD)}
  const ka=a0*on(t,byId('a1').t0+0.1);if(ka>0){scene('ST_REST',ka,t,{flow:0})}
  return}
 // 1: intention in the heart, then bismillah
 if((a=sA(1))>0){const f=scene('ST_REST',a,t,{flow:0});const h=on(t,W_('1a',2),0.4);if(f)glow(f.head[0]+10,f.head[1]+130,90,a*h*0.8,'255,211,122');
  if(f)badge('بسم الله',f.head[0]-10,f.head[1]-120,a*on(t,W_('1a',5),0.4),38,'#FFFFFF',IN);check(820,1080,30,a*pg(t,'1b')*on(t,W_('1b',4),0.4))}
 // 2: the palms, three times
 if((a=sA(2))>0){const f=scene('ST_HAND',a,t);limbGlow(f&&f.hand,a*on(t,W_('2a',2),0.5),58);dropsAt(f&&f.hand,a,t);count3(820,1060,a,W_('2a',3),t)}
 // 3: mouth and nose from one handful, siwak at the rinsing
 if((a=sA(3))>0){const f=scene('ST_MOUTH',a,t);dropsAt(f&&f.hand,a,t);
  const b=a*Math.max(pg(t,'3a'),pg(t,'3b'));tile2(180,1040,250,96,'المضمضة',b*on(t,W_('3a',1),0.4));tile2(180,1160,250,96,'الاستنشاق',b*on(t,W_('3a',2),0.4));
  badge('كف واحدة',860,1060,a*pg(t,'3a')*on(t,W_('3a',4),0.4),34,'#FFFFFF',IN);count3(860,1070,a*pg(t,'3b'),W_('3b',4),t);
  const sw=a*pg(t,'3c')*on(t,W_('3c',1),0.4);if(f)siwak(f.hand[0]+10,f.hand[1]+10,0.62,sw)}
 // 4: the face and its limits
 if((a=sA(4))>0){const cl=Math.max(pg(t,'4b'),pg(t,'4c'));const fa=a*(1-cl);
  const f=scene('ST_FACE',fa,t);limbGlow(f&&f.head,fa*on(t,W_('4a',2),0.5),62);dropsAt(f&&f.head,fa,t);count3(830,1060,fa,W_('4a',3),t);
  const p4=a*pg(t,'4b');panel(a*cl);faceLimits(540,1250,1.05,p4,t,[W_('4b',1),W_('4b',7),W_('4b',9)]);
  const p5=a*pg(t,'4c');if(p5>0){faceBig(540,1240,0.95,p5,on(t,W_('4c',3),0.4));check(800,1100,30,p5*on(t,W_('4c',6),0.4))}}
 // 5: the hands from the fingertips with the elbows; right first; the palms again
 if((a=sA(5))>0){const cA=a*pg(t,'5a'),cC=a*pg(t,'5c'),fa=a*pg(t,'5b');panel(Math.max(cA,cC));
  if(cA>0){armBig(560,1260,0.95,cA);dashed(()=>{g.beginPath();rr(560-286,1260-104,602,208,104)},cA*on(t,W_('5a',2),0.4));
   label('أطراف الأصابع',330,1394,cA*on(t,W_('5a',7),0.4));label('المرفق',820,1394,cA*on(t,W_('5a',4),0.4));count3(560,1090,cA,W_('5a',5),t,0.32,60)}
  if(fa>0){const f=scene('ST_HAND',fa,t);dropsAt(f&&f.hand,fa,t);if(f)badge('اليمنى أولًا',300,1040,fa*on(t,W_('5b',1),0.4),32,'#FFFFFF',IN)}
  if(cC>0){const fill=on(t,ST[byId('5c').last]+0.6,0.8);armBig(560,1260,0.95,cC,{dryPalm:1-fill});badge('الكف مع الذراع',560,1100,cC*on(t,W_('5c',3),0.4),32,'#FFFFFF',fill>0.5?IN:'#C0503F');check(840,1100,28,cC*fill)}}
 // 6: the head and the ears
 if((a=sA(6))>0){const p6=a*pg(t,'6a');
  if(p6>0){const wet=1-on(t,W_('6a',5),0.4);const f=scene(wet>0.5?'ST_HAND':'ST_HEAD',p6,t,{flow:wet*0.55});limbGlow(f&&f.head,p6*(1-wet),70);
   if(f)badge('ماء جديد',f.hand[0],f.hand[1]-120,p6*on(t,W_('6a',3),0.4)*wet,32,'#FFFFFF',IN);if(f)badge('مرة واحدة',860,980,p6*on(t,W_('6a',8),0.4),34)}
  const hp=a*Math.max(pg(t,'6b'),pg(t,'6c'),pg(t,'6d'));panel(Math.max(hp,a*pg(t,'6e')));
  if(hp>0){const go=pg(t,'6b')>0?on(t,W_('6b',0),2.2):1,bk=pg(t,'6b')>0?on(t,W_('6b',7),1.6):0;headPath(540,1290,0.95,hp,go,bk,Math.max(pg(t,'6c'),pg(t,'6d')));{const e=a*pg(t,'6d')*on(t,W_('6d',8),0.4);const R_=150*0.95,an=Math.PI*1.92;glow(540+R_*Math.cos(an),1290+R_*Math.sin(an),60,e);check(540+R_*Math.cos(an)+50,1290+R_*Math.sin(an)+40,22,e)}
   label('المقدم',280,1180,a*pg(t,'6b')*on(t,W_('6b',1),0.4));label('القفا',800,1180,a*pg(t,'6b')*on(t,W_('6b',6),0.4));
   check(840,1090,28,a*pg(t,'6c')*on(t,W_('6c',4),0.4));check(840,1090,28,a*pg(t,'6d')*on(t,W_('6d',4),0.4))}
  const pe=a*pg(t,'6e');if(pe>0)earBig(540,1215,0.85,pe,on(t,W_('6e',4),0.4),on(t,W_('6e',6),0.4))}
 // 7: the feet; right first; between the toes; how many washes
 if((a=sA(7))>0){const p7=a*pg(t,'7a');if(p7>0){const f=scene('ST_FEET',p7,t);limbGlow(f&&f.foot,p7*on(t,W_('7a',2),0.5),86);dropsAt(f&&f.foot,p7,t);count3(830,1060,p7,W_('7a',5),t)}
  const pb=a*pg(t,'7b');panel(pb);if(pb>0){feetTop(540,1260,0.95,pb,on(t,W_('7b',1),0.4),on(t,W_('7b',1)+0.9,0.4),on(t,W_('7b',3),0.4));badge('اليمنى أولًا',830,1400,pb*on(t,W_('7b',1),0.4),32,'#FFFFFF',IN);label('اليسرى',250,1400,pb*on(t,W_('7b',1)+0.9,0.4))}
  const pc=a*Math.max(pg(t,'7c'),pg(t,'7d'));if(pc>0){const one=on(t,W_('7c',4),0.4),thr=a*pg(t,'7d')*on(t,W_('7d',1),0.4),no=a*pg(t,'7d')*on(t,W_('7d',2),0.4);
   card(800,Y,280,300,pc*one,true);drop(800,Y+130,0.9,pc*one);txt('واحدة تكفي',800,Y+262,'900 32px Taj',IN,pc*one);
   card(470,Y,280,300,thr,true);[-60,0,60].forEach((u,k)=>drop(470+u,Y+130,0.6,thr*on(t,W_('7d',1)+k*0.25,0.3)));txt('ثلاث أكمل',470,Y+262,'900 32px Taj',IN,thr);
   card(190,Y,220,300,no,false,'#C0503F');drop(190,Y+130,0.6,no*0.5);cross(190,Y+130,34,no);txt('لا تزد',190,Y+262,'900 32px Taj','#C0503F',no)}}
 // 8: the remembrance after it; the eight doors
 if((a=sA(8))>0){const f=scene('ST_REST',a*(1-pg(t,'8b')),t,{flow:0});const pb=a*pg(t,'8b');if(pb>0){glow(540,1250,320,pb*0.6,'246,213,142');doors8(540,1330,pb,t,W_('8b',8))}}
 // closing: two rak'ahs after the wudu (standing, nothing in front)
 if((a=sA(9))>0){prayRug(560,0.95,a,1);fig('CHEST2',560,0.95,a);badge('ركعتان',820,1250,a*on(t,W_('9a',5),0.4),36,'#FFFFFF',GOLDD)}
}
// ---------- progress: eight drops, one per step ----------
function drawProgress(t,s,fa){if(fa<=0)return;for(let k=1;k<=8;k++){const lit=k<s?1:k===s?eob((t-STEPSTART[k]+0.2)/0.45):0;const x=540+(4.5-k)*44;drop(x,440,0.2,fa*(0.25+0.75*clamp(lit,0,1)),WAT)}}
// ---------- notes shown silently (time to read) ----------
function drawNotes(t){
 const ph=byId('hd');const na=clamp((t-ST[ph.last]-0.5)/0.4,0,1)*clamp((ph.t1-t)/0.1,0,1);
 if(na>0){txt('لا يحدث فيهما نفسه',540,1005,'900 42px Taj',IN,na);txt('أي لا يسترسل باختياره مع الخواطر',540,1068,'900 40px Taj',INK,na);txt('وما عرض له وتعذّر دفعه فهو معفو عنه',540,1128,'900 40px Taj',INK,na);txt('بمعناه من فتح الباري لابن حجر',540,1186,'700 32px Taj',SUB2,na)}
 const p2=byId('2a');const n2=clamp((t-ST[p2.last]-0.5)/0.4,0,1)*clamp((p2.t1-t)/0.1,0,1);
 if(n2>0){card(540,800,820,200,n2,true);txt('إذا استيقظت من نومك',540,850,'900 38px Taj',INK,n2);txt('فاغسل كفيك ثلاثًا',540,900,'900 38px Taj',INK,n2);txt('قبل أن تدخلهما في الإناء',540,950,'900 38px Taj',INK,n2)}
 return {hd:na,n2}}
// ---------- COVER ----------
function drawCover(t,a){if(a<=0)return;g.save();g.globalAlpha=a;
 drawBG(0,true);
 const br=1+0.012*Math.sin(t*3);g.save();g.translate(540,205);g.scale(br,br);txt('أرِحنا بها',0,0,'700 180px Amiri',IN,1);g.restore();
 txt('رواه أبو داود',540,360,'700 32px Taj',SUB,1);
 g.font='900 72px Taj';const sw=g.measureText('مفتاح الصلاة').width;g.fillStyle='rgba(0,144,255,0.26)';rr(540-sw/2-14,462,sw+28,32,16);g.fill();
 txt('مفتاح الصلاة',540,446,'900 72px Taj',INK,1);
 txt('أحكام الطهارة',540,535,'900 46px Taj',IN,1);
 txt('الحلقة الثالثة',540,618,'900 40px Taj',SUB,1);
 g.font='900 64px Taj';const cw=g.measureText('صفة الوضوء').width+150;g.shadowColor='rgba(30,60,90,0.3)';g.shadowBlur=24;g.shadowOffsetY=8;g.fillStyle=IN;rr(540-cw/2,660,cw,108,54);g.fill();g.shadowColor='transparent';
 txt('صفة الوضوء',540,716,'900 64px Taj','#FFFFFF',1);
 g.font='900 32px Taj';const nw=g.measureText('نسخة تعليمية').width+50;g.strokeStyle=IN;g.lineWidth=3;g.fillStyle='#FFFFFF';rr(540-nw/2,800,nw,58,29);g.fill();g.stroke();txt('نسخة تعليمية',540,830,'900 32px Taj',IN,1);
 const f=scene('ST_HAND',1,t);dropsAt(f&&f.hand,1,t);minaret(170,1130,0.9,1,t);
 g.restore()}
// ---------- CLOSING ----------
const NEXT='نواقض الوضوء';
function drawCard(t){const a=clamp((t-CARD0)/0.5,0,1);if(a<=0)return;g.save();g.globalAlpha=a;
 txt('الحلقة القادمة',540,560,'900 52px Taj',SUB,1);
 g.font='900 62px Taj';const cw=g.measureText(NEXT).width+120;g.shadowColor='rgba(30,60,90,0.25)';g.shadowBlur=20;g.shadowOffsetY=6;g.fillStyle=IN;rr(540-cw/2,630,cw,128,64);g.fill();g.shadowColor='transparent';txt(NEXT,540,697,'900 62px Taj','#FFFFFF',1);g.restore();
 scene('ST_REST',a,t,{flow:0})}
// ---------- RENDER ----------
const IBNBAZ='أفتى بذلك الشيخ ابن باز',SUB2='#5E4A3A';
const ATTR=[['1b','1b',IBNBAZ],['3c','3c',IBNBAZ],['4b','4c',IBNBAZ],['5c','5c','نبّه عليه الشيخ ابن عثيمين'],['6c','6d',IBNBAZ],['7c','7d',IBNBAZ],['9a','9a',IBNBAZ]];
function render(T){
 if(!GRAIN){makeGrain();precompute()}
 const t=T;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.clearRect(0,0,W,H);
 drawBG(t);const s=stepAt(t);
 if(s>0&&s<=NR){const fa=clamp((CARD0-t)/0.3,0,1)*clamp((STEPSTART[NR+1]-0.25-t)/0.3,0,1),ap=eob((t-(STEPSTART[s]-0.2))/0.45);
  g.save();g.translate(540,270);g.scale(0.7+0.3*ap,0.7+0.3*ap);txt(ar(s),0,0,'900 140px Kufi',IN,clamp(ap,0,1)*fa);g.restore();txt('من ٨',540,372,'900 38px Taj',SUB,fa);drawProgress(t,s,fa)}
 drawStage(t);
 const N=drawNotes(t);
 for(const p of P){if(t<p.t0||t>p.t1+0.1)continue;const y0=p.step===0||p.step===9?300:480;const h=drawPage(p,t,y0);
  if(p.sun!==undefined&&h>0){const k=p.L.flat()[p.sun];let v=clamp((t-ST[k])/0.3,0,1)*clamp((p.t1-t)/0.1,0,1);if(p.id==='2a')v*=1-N.n2;if(p.id==='7b')v*=clamp((ST[p.L.flat()[2]]-t)/0.2,0,1);const q=WPOS[k];
   if(q){let px,py=q.y;if(q.last)px=q.lx-62;else if(q.first)px=q.rx+62;else{px=q.x;py=q.y+q.lh*0.62}pill(px,py,v)}}}
 let src=null,sa=0;for(const p of P){if(p.src&&t>=ST[p.last]+0.25&&t<p.t1+0.05){src=p.src;sa=clamp((t-ST[p.last]-0.25)/0.3,0,1)*clamp((p.t1+0.05-t)/0.3,0,1)}}
 if(N.n2>0){src='بمعناه في صحيح مسلم';sa=N.n2}
  const by=1650;
 if(src){txt(src,540,by,'700 36px Taj',SUB2,sa)}
 else for(const [a,b,tx] of ATTR){const v=during(t,byId(a).t0+0.3,byId(b).t1);if(v>0)txt(tx,540,by,'700 36px Taj',SUB2,v)}
 drawCover(t,t<OFF?1:clamp(1-(t-OFF)/0.35,0,1));
 drawCard(t);
}
window.render=render;window.TOTAL=TOTAL;window.INFO={ST:ST,EN:EN,STEPSTART,CARD0,TOTAL,PAGES:PAGES.map(p=>[p.id,p.t0,p.t1]),
 SWISH:P.filter(p=>p.k==='t').map(p=>p.t0+0.2),PAPER:P.filter(p=>p.k==='d').map(p=>p.t0+0.2)};
const BG=[[0,'#F2F9FE','#D7ECFA']];for(let s=1;s<=NS;s++){const v=s%3;BG.push([STEPSTART[s],['#F3FAFE','#F0F8FD','#F5FAFD'][v],['#D9EEFB','#D3E9F8','#DCEEF8'][v]])}
