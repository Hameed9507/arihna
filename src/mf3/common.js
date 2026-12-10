function mir(X,fn){g.save();g.translate(2*X,0);g.scale(-1,1);const r=fn();g.restore();return r}
function tinted(col,far,fn){const b=BODY,f=FAR;BODY=col;FAR=far;const r=fn();BODY=b;FAR=f;return r}
// figure faces right (mirrored) so the near hand is the right hand; returns the near hand in world coords
function fig(pose,X,s,a=1,o={}){if(a<=0)return null;const r=mir(X,()=>drawFig(typeof pose==='string'?POS[pose]:pose,X,s,a,{heart:o.heart===undefined?0.3:o.heart}));const h=r.M(r.S.AN[1]);return [2*X-h[0],h[1]]}
function glow(x,y,r,a,rgb=INR){if(a<=0)return;const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,`rgba(${rgb},${0.55*a})`);gr.addColorStop(1,`rgba(${rgb},0)`);g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
function check(x,y,r,a,col='#2F7D4F',tk='#FFFFFF'){if(a<=0)return;g.save();g.globalAlpha=a;g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.strokeStyle=tk;g.lineWidth=r*0.22;g.lineCap='round';g.lineJoin='round';g.beginPath();g.moveTo(x-r*.42,y+r*.02);g.lineTo(x-r*.1,y+r*.34);g.lineTo(x+r*.45,y-r*.3);g.stroke();g.restore()}
function cross(x,y,r,a,col='#B8473A'){if(a<=0)return;g.save();g.globalAlpha=a;g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.strokeStyle='#FFF';g.lineWidth=r*0.22;g.lineCap='round';g.beginPath();g.moveTo(x-r*.36,y-r*.36);g.lineTo(x+r*.36,y+r*.36);g.moveTo(x+r*.36,y-r*.36);g.lineTo(x-r*.36,y+r*.36);g.stroke();g.restore()}
function arrowL(x0,x1,y,a,col=IN){if(a<=0)return;g.save();g.globalAlpha=a;seg(g,[x0,y],[x1,y],8,col);seg(g,[x1+20,y-18],[x1,y],8,col);seg(g,[x1+20,y+18],[x1,y],8,col);g.restore()}
function card(x,y,w,h,a,lit=false,col=IN){if(a<=0)return;g.save();g.globalAlpha=a;g.shadowColor='rgba(30,60,90,0.14)';g.shadowBlur=18;g.shadowOffsetY=6;g.fillStyle=lit?INL:'#FFFFFF';rr(x-w/2,y,w,h,26);g.fill();g.shadowColor='transparent';g.strokeStyle=col;g.lineWidth=lit?5:3.5;rr(x-w/2,y,w,h,26);g.stroke();g.restore()}
// ---------- icons ----------
function drop(x,y,s,a,col=WAT){if(a<=0)return;g.save();g.globalAlpha=a;g.translate(x,y);g.scale(s,s);g.fillStyle=col;g.beginPath();g.moveTo(0,-72);g.bezierCurveTo(0,-72,-48,-8,-48,20);g.arc(0,20,48,Math.PI,0,true);g.bezierCurveTo(48,-8,0,-72,0,-72);g.fill();
 g.strokeStyle='rgba(255,255,255,0.85)';g.lineWidth=7;g.lineCap='round';g.beginPath();g.arc(0,20,30,Math.PI*0.62,Math.PI*0.95);g.stroke();g.restore()}
function mosque(x,y,s,a){if(a<=0)return;g.save();g.globalAlpha=a;g.translate(x,y);g.scale(s,s);g.fillStyle=WAT;
 rr(-90,-40,180,80,8);g.fill();g.beginPath();g.arc(0,-40,62,Math.PI,0);g.fill();rr(-4,-124,8,26,3);g.fill();
 rr(96,-150,30,190,6);g.fill();g.beginPath();g.arc(111,-150,17,Math.PI,0);g.fill();
 g.fillStyle='#FFFFFF';arch(0,40,46,62,'#FFFFFF','#FFFFFF',1);g.restore()}
function arch(x,y,w,h,col,fill,lw=8){g.beginPath();g.moveTo(x-w/2,y);g.lineTo(x-w/2,y-h+w/2);g.arc(x,y-h+w/2,w/2,Math.PI,0);g.lineTo(x+w/2,y);if(fill){g.fillStyle=fill;g.fill()}g.strokeStyle=col;g.lineWidth=lw;g.stroke()}
function lamp(x,y,s,a,lit){if(a<=0)return;g.save();g.globalAlpha=a;g.translate(x,y);g.scale(s,s);if(lit>0)glow(0,10,150,lit,'255,196,90');
 seg(g,[0,-110],[0,-60],4,'#8A6A4A');g.fillStyle=GOLDD;rr(-26,-62,52,14,5);g.fill();g.fillStyle=lit>0.3?'#FFE6A6':'#EFE3CC';g.beginPath();g.moveTo(-40,-48);g.lineTo(40,-48);g.lineTo(26,50);g.lineTo(-26,50);g.closePath();g.fill();
 g.strokeStyle=GOLDD;g.lineWidth=6;g.stroke();g.fillStyle=GOLDD;rr(-30,50,60,14,5);g.fill();if(lit>0.3){g.fillStyle='#FFB547';g.beginPath();g.ellipse(0,8,9,18,0,0,7);g.fill()}g.restore()}
function hourglass(x,y,s,a,p){if(a<=0)return;g.save();g.globalAlpha=a;g.translate(x,y);g.scale(s,s);g.fillStyle=GOLDD;rr(-70,-112,140,16,6);g.fill();rr(-70,96,140,16,6);g.fill();
 g.strokeStyle='#8A6A4A';g.lineWidth=6;g.beginPath();g.moveTo(-54,-96);g.lineTo(54,-96);g.lineTo(8,0);g.lineTo(54,96);g.lineTo(-54,96);g.lineTo(-8,0);g.closePath();g.fillStyle='rgba(255,255,255,0.7)';g.fill();g.stroke();
 g.fillStyle='#E7C27A';const top=1-p;g.beginPath();g.moveTo(-46*top,-10-80*top);g.lineTo(46*top,-10-80*top);g.lineTo(4,-6);g.lineTo(-4,-6);g.fill();g.beginPath();g.moveTo(-48,92);g.lineTo(48,92);g.lineTo(48*(1-p*0.6),92-70*p);g.lineTo(-48*(1-p*0.6),92-70*p);g.fill();g.restore()}
function ewer(x,y,s,a){if(a<=0)return;g.save();g.globalAlpha=a;g.translate(x,y);g.scale(s,s);g.fillStyle='#C98A3E';g.beginPath();g.ellipse(0,20,62,72,0,0,7);g.fill();rr(-22,-80,44,40,10);g.fill();g.fillStyle='#A86D2B';rr(-30,-90,60,16,6);g.fill();
 g.strokeStyle='#C98A3E';g.lineWidth=14;g.lineCap='round';g.beginPath();g.moveTo(-50,10);g.quadraticCurveTo(-96,-10,-112,-60);g.stroke();g.lineWidth=11;g.beginPath();g.arc(62,8,38,-1.2,1.2);g.stroke();
 drop(-118,-20,0.22,1);drop(-122,22,0.16,0.8);g.restore()}
function stones(x,y,s,a){if(a<=0)return;g.save();g.globalAlpha=a;g.translate(x,y);g.scale(s,s);g.fillStyle='#A9A29A';[[-70,40,34,24],[0,46,40,26],[66,40,30,22]].forEach(([u,v,rx,ry])=>{g.beginPath();g.ellipse(u,v,rx,ry,0.2,0,7);g.fill()});
 g.fillStyle='#FFFFFF';g.strokeStyle='#B8C9D6';g.lineWidth=4;rr(-58,-70,116,70,12);g.fill();g.stroke();g.fillStyle='#F7F9FB';g.beginPath();g.moveTo(-22,-70);g.quadraticCurveTo(0,-112,22,-70);g.fill();g.stroke();g.restore()}
function padlock(x,y,s,a){if(a<=0)return;g.save();g.globalAlpha=a;g.translate(x,y);g.scale(s,s);g.strokeStyle='#6E5A49';g.lineWidth=10;g.beginPath();g.arc(0,-20,24,Math.PI,0);g.stroke();g.fillStyle='#8C7158';rr(-34,-20,68,52,10);g.fill();g.fillStyle='#3A2414';g.beginPath();g.arc(0,2,7,0,7);g.fill();g.restore()}
function finger(x,y,s,a,layer,t){if(a<=0)return;g.save();g.globalAlpha=a;g.translate(x,y);g.scale(s,s);g.fillStyle='#8A5A36';rr(-46,-90,92,260,46);g.fill();g.fillStyle='#F1D9C4';rr(-30,-76,60,74,24);g.fill();
 if(layer>0){g.globalAlpha=a*layer;g.fillStyle='#C2185B';rr(-33,-80,66,80,26);g.fill();g.fillStyle='rgba(255,255,255,0.35)';rr(-20,-70,10,40,5);g.fill();g.globalAlpha=a}
 const ph=((t||0)*0.9)%1;[-14,14].forEach((u,k)=>{const q=(ph+k*0.5)%1;const yy=-230+140*Math.min(q*1.4,1);drop(u,yy,0.2,layer>0?(q<0.72?1:Math.max(0,1-(q-0.72)*4)):1)});
 if(layer>0){g.strokeStyle=WAT;g.lineWidth=4;g.lineCap='round';g.beginPath();g.moveTo(-40,-96);g.lineTo(-58,-110);g.moveTo(40,-96);g.lineTo(58,-110);g.stroke()}g.restore()}
function blob(x,y,s,a,col,seed){if(a<=0)return;g.save();g.globalAlpha=a;g.translate(x,y);g.scale(s,s);const r=rng(seed);g.fillStyle=col;g.beginPath();for(let k=0;k<=10;k++){const an=k/10*Math.PI*2,rad=58+r()*20;const px=Math.cos(an)*rad*1.25,py=Math.sin(an)*rad*0.8;k?g.lineTo(px,py):g.moveTo(px,py)}g.closePath();g.fill();g.restore()}
function minaret(x,y,s,a,t){if(a<=0)return;g.save();g.globalAlpha=a;g.translate(x,y);g.scale(s,s);g.fillStyle=WAT;rr(-22,-150,44,170,6);g.fill();g.fillStyle=IN;rr(-34,-96,68,14,5);g.fill();g.fillStyle=WAT;g.beginPath();g.arc(0,-150,24,Math.PI,0);g.fill();rr(-3,-188,6,20,2);g.fill();
 g.strokeStyle=IN;g.lineCap='round';g.lineWidth=7;for(let k=0;k<3;k++){const p=((t||0)*0.8+k/3)%1;g.globalAlpha=a*(1-p);[1,-1].forEach(d=>{g.beginPath();g.arc(0,-120,40+p*60,d>0?-0.5:Math.PI-0.5,d>0?0.5:Math.PI+0.5);g.stroke()})}g.restore()}
function miniRug(x,y,s,a){if(a<=0)return;g.save();g.globalAlpha=a;g.translate(x,y);g.scale(s,s);g.fillStyle='#9E3A2E';rr(-60,-90,120,180,10);g.fill();g.strokeStyle='rgba(255,230,200,0.6)';g.lineWidth=4;rr(-46,-76,92,152,6);g.stroke();arch(0,-6,60,70,'rgba(255,230,200,0.7)',null,4);g.restore()}
function bubble(x,y,s,a,x_){if(a<=0)return;g.save();g.globalAlpha=a;g.translate(x,y);g.scale(s,s);g.fillStyle='#FFFFFF';g.strokeStyle='#9FB3C4';g.lineWidth=4;rr(-90,-60,180,100,40);g.fill();g.stroke();g.beginPath();g.moveTo(40,38);g.lineTo(70,74);g.lineTo(10,40);g.fillStyle='#FFFFFF';g.fill();
 g.fillStyle='rgba(58,36,20,0.35)';for(let k=0;k<3;k++){rr(-58+k*44,-14,30,10,5);g.fill()}g.restore();if(x_>0)cross(x+80*s,y-60*s,26,a*x_)}

function hex(c){if(c[0]!=='#')return c.match(/[\d.]+/g).slice(0,3).map(Number);return [parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)]}
function mixc(a,b,t){const A=hex(a),B=hex(b);return 'rgb('+A.map((v,i)=>Math.round(lerp(v,B[i],t))).join(',')+')'}
let GRAIN=null;
function makeGrain(){const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');const im=x.createImageData(W,H);const r=rng(7);for(let i=0;i<im.data.length;i+=4){const v=r()*255;im.data[i]=im.data[i+1]=im.data[i+2]=v;im.data[i+3]=9}x.putImageData(im,0,0);GRAIN=c}
// the section's mark: one thin still wave between the scene and the source strip
function wave(a=1){g.save();g.globalAlpha=a;g.beginPath();g.moveTo(0,GY+6);for(let x=0;x<=W;x+=6)g.lineTo(x,GY+6+7*Math.sin(x/72));g.lineTo(W,H);g.lineTo(0,H);g.closePath();g.fillStyle='rgba(255,255,255,0.42)';g.fill();
 g.beginPath();for(let x=0;x<=W;x+=6){const y=GY+6+7*Math.sin(x/72);x?g.lineTo(x,y):g.moveTo(x,y)}g.strokeStyle='rgba(0,144,255,0.55)';g.lineWidth=4;g.stroke();g.restore()}
function drawBG(t,cover){let i=0;while(i+1<BG.length&&BG[i+1][0]<=t)i++;let top=BG[i][1],bot=BG[i][2];
 if(i>0){const u=ease((t-BG[i][0])/0.9);top=mixc(BG[i-1][1],BG[i][1],u);bot=mixc(BG[i-1][2],BG[i][2],u)}
 const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,top);gr.addColorStop(1,bot);g.fillStyle=gr;g.fillRect(0,0,W,H);
 const gw=g.createRadialGradient(560,1150,0,560,1150,640);gw.addColorStop(0,'rgba(255,255,255,0.55)');gw.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gw;g.fillRect(0,0,W,H);
 wave();g.drawImage(GRAIN,0,0)}
