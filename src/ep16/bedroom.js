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
 g.strokeStyle='rgba(156,39,176,0.28)';g.lineWidth=3;for(let k=1;k<4;k++){const x=x0+(x1-x0)*k/4;g.beginPath();g.moveTo(x,top+20);g.lineTo(x+6,GY-74);g.stroke()}g.restore()}
function sleeper(a){if(a<=0)return;pillow(a);g.save();g.globalAlpha=a;g.fillStyle=BODY;g.beginPath();g.arc(BX0+104,GY-152,40,0,7);g.fill();g.restore();blanket(BX0+130,BX1-20,GY-196,a)}
function phone(t,ring,a,x=880){if(a<=0)return;g.save();g.globalAlpha=a;const sh=ring>0?Math.sin(t*60)*3*ring:0;g.translate(x+sh,GY-14);
 g.fillStyle='#3A2A20';rr(-58,-14,116,22,7);g.fill();g.fillStyle=ring>0?'#FFE1A8':'#6E5A4A';rr(-50,-11,100,13,4);g.fill();
 if(ring>0){g.strokeStyle=IN;g.lineCap='round';g.lineWidth=6;for(let k=1;k<=3;k++){const p=(t*1.6+k/3)%1;g.globalAlpha=a*ring*(1-p);g.beginPath();g.arc(0,-8,30+p*60,Math.PI*1.15,Math.PI*1.85);g.stroke()}}
 g.restore()}
function startle(x,y,a){if(a<=0)return;g.save();g.globalAlpha=a;for(const [dx,dy,ang] of [[-34,-8,-2.2],[0,-20,-1.57],[34,-8,-0.94]]){seg(g,[x+dx,y+dy],[x+dx+22*Math.cos(ang),y+dy+22*Math.sin(ang)],7,IN)}g.restore()}
function sitter(X,a,o={}){if(a<=0)return;mir(X,()=>drawFig(POS.SITB,X,1,a,{heart:0.25,noShadow:true}));blanket(X+60,BX1-20,GY-150,a)}
POS.SITB=Object.assign({},POS.SIT,{hip:[30,84],tor:96,ht:4,hN:[-70,96],hF:[-64,94],aN:[-210,74],aF:[-218,68],kN:[-96,98],kF:[-90,94],fN:-90,fF:-90});
function hourglass(x,y,u,a){if(a<=0)return;g.save();g.globalAlpha=a;g.translate(x,y);g.fillStyle='#C9A676';rr(-70,-110,140,18,6);g.fill();rr(-70,92,140,18,6);g.fill();
 g.strokeStyle=IN;g.lineWidth=6;g.beginPath();g.moveTo(-52,-92);g.lineTo(52,-92);g.lineTo(8,0);g.lineTo(52,92);g.lineTo(-52,92);g.lineTo(-8,0);g.closePath();g.fillStyle='rgba(255,253,248,0.9)';g.fill();g.stroke();
 g.fillStyle=GOLD;const top=1-u;g.beginPath();g.moveTo(-40*top,-6-80*top);g.lineTo(40*top,-6-80*top);g.lineTo(0,-6);g.closePath();g.fill();
 g.beginPath();g.moveTo(-46,90);g.lineTo(46,90);g.lineTo(46*(1-u*0.6),90-70*u);g.lineTo(-46*(1-u*0.6),90-70*u);g.closePath();g.fill();seg(g,[0,-4],[0,86],4,GOLD);g.restore()}
function soundArcs(x,y,a){if(a<=0)return;g.save();g.strokeStyle=IN;g.lineCap='round';g.lineWidth=6;for(let k=0;k<3;k++){g.globalAlpha=a*(1-k*0.25);g.beginPath();g.arc(x,y,20+k*16,-Math.PI*0.85,-Math.PI*0.15);g.stroke()}g.restore()}
function dot(x,y,r,fill,label,a,col='#FFFFFF'){if(a<=0)return;g.save();g.globalAlpha=a;g.fillStyle=fill;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.strokeStyle=fill==='#FFFDF8'?IN:fill;g.lineWidth=4;g.beginPath();g.arc(x,y,r,0,7);g.stroke();g.restore();txt(label,x,y+3,`900 ${r*0.95}px Kufi`,col,a)}
