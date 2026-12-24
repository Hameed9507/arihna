(function(){
const LEN={tor:165,ua:92,fa:88,th:128,sh:122,neck:50,hr:38},BODY='#4A2814',FAR='#341B0C';
const POS={
 CHEST:{hip:[3,264],tor:90,ht:0,hN:[-24,380],hF:[-27,364],eb:1,arm:.8,fs:.72,aN:[0,14],aF:[8,14],kb:-1,fN:180,fF:180,fin:0,pal:172},
 TAKBIR:{hip:[3,264],tor:90,ht:0,hN:[-44,466],hF:[-36,470],eb:1,aN:[0,14],aF:[8,14],kb:-1,fN:180,fF:180,fin:0,pal:90},
 RUKU:{hip:[30,263],tor:180,ht:0,hN:null,hF:null,eb:1,aN:[2,14],aF:[10,14],kb:-1,fN:180,fF:180,fin:0,pal:-90},
 SUJUD:{hip:[40,150],tor:205,ht:46,hN:[-90,6],hF:[-84,6],eb:1,arm:0.8,aN:[150,40],aF:[158,40],kb:-1,fN:-95,fF:-95,fin:0,pal:180},
 JALSA:{hip:[30,68],tor:92,ht:0,hN:[-62,58],hF:[-56,56],eb:1,kN:[-90,24],kF:[-86,18],aN:[30,40],aF:[38,16],kb:-1,fN:-95,fF:0,fin:0,pal:200},
 TASH:{hip:[30,68],tor:92,ht:0,hN:[-62,58],hF:[-56,56],eb:1,kN:[-90,24],kF:[-86,18],aN:[30,40],aF:[38,16],kb:-1,fN:-95,fF:0,fin:1,pal:200},
 TAWA:{hip:[40,42],tor:93,ht:0,hN:[-55,50],hF:[-49,48],eb:1,kN:[-90,22],kF:[-84,16],aN:[30,38],aF:[22,12],kb:-1,fN:-92,fF:0,fin:1,pal:189}};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t,ease=t=>{t=clamp(t,0,1);return t*t*(3-2*t)},D=Math.PI/180;
function ik(P,T,a,b,s){const dx=T[0]-P[0],dy=T[1]-P[1];let d=clamp(Math.hypot(dx,dy),Math.abs(a-b)+1,a+b-.5);const o=Math.atan2(dy,dx),al=Math.acos(clamp((a*a+d*d-b*b)/(2*a*d),-1,1)),j=[P[0]+a*Math.cos(o+s*al),P[1]+a*Math.sin(o+s*al)],g=Math.atan2(T[1]-j[1],T[0]-j[0]);return[j,[j[0]+b*Math.cos(g),j[1]+b*Math.sin(g)]]}
const shoulder=p=>[p.hip[0]+(LEN.tor-16)*Math.cos(p.tor*D),p.hip[1]+(LEN.tor-16)*Math.sin(p.tor*D)];
for(const k in POS){const p=POS[k];if(!p.kN){p.kN=ik(p.hip,p.aN,LEN.th,LEN.sh,p.kb)[0];p.kF=ik([p.hip[0]+4,p.hip[1]],p.aF,LEN.th,LEN.sh,p.kb)[0]}p.arm=p.arm||1;p.fs=p.fs||p.arm;
 if(!p.hN){const s=shoulder(p),f=(q,o)=>{const x=q[0]+o-s[0],y=q[1]-s[1],d=Math.hypot(x,y),L=Math.min(d,178);return[s[0]+x/d*L,s[1]+y/d*L]};p.hN=f(p.kN,-14);p.hF=f(p.kF,-10)}}
function mix(A,B,t){const o={};for(const k in B){const a=A[k],b=B[k];o[k]=Array.isArray(b)?[lerp(a[0],b[0],t),lerp(a[1],b[1],t)]:lerp(a,b,t)}o.eb=B.eb;o.kb=B.kb;o.fin=t<.5?A.fin:B.fin;return o}
function draw(g,p,X,GY,s,o){o=o||{};const h=p.hip,ta=p.tor*D,neck=[h[0]+LEN.tor*Math.cos(ta),h[1]+LEN.tor*Math.sin(ta)],sh=shoulder(p),hc=[neck[0]+LEN.neck*Math.cos(ta+p.ht*D),neck[1]+LEN.neck*Math.sin(ta+p.ht*D)];
 const am=p.arm,AN=ik(sh,p.hN,LEN.ua*am,LEN.fa*p.fs,p.eb),AF=ik([sh[0]+4,sh[1]],p.hF,LEN.ua*am,LEN.fa*p.fs,p.eb),b=o.body||BODY,f=o.far||FAR,e=o.edge||'rgba(255,240,214,.9)';
 const M=q=>[X-q[0]*s,GY-q[1]*s],seg=(a,c,w,col)=>{a=M(a);c=M(c);g.strokeStyle=col;g.lineWidth=w*s;g.lineCap='round';g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(c[0],c[1]);g.stroke()},off=(a,l,d)=>[a[0]+l*Math.cos(d*D),a[1]+l*Math.sin(d*D)];
 if(!o.noShadow){g.fillStyle='rgba(20,40,40,.16)';g.beginPath();g.ellipse(X-(h[0]-20)*s,GY+3*s,125*s,11*s,0,0,7);g.fill()}
 seg(p.kF,p.aF,36,f);seg([h[0]+4,h[1]],p.kF,42,f);seg(p.aF,off(p.aF,40,p.fF),22,f);seg([sh[0]+4,sh[1]],AF[0],30,f);seg(AF[0],AF[1],26,f);
 seg(h,neck,60,b);seg([h[0]+.35*(neck[0]-h[0]),h[1]+.35*(neck[1]-h[1])],neck,76,b);
 const H=M(hc);g.fillStyle=b;g.beginPath();g.arc(H[0],H[1],LEN.hr*s,0,7);g.fill();
 const L=[[h,p.kN,46],[p.kN,p.aN,40],[p.aN,off(p.aN,40,p.fN),22]];if(!o.flat)for(const q of L)seg(q[0],q[1],q[2]+5,e);for(const q of L)seg(q[0],q[1],q[2],b);
 if(!o.flat&&o.heart!==undefined){const c=[h[0]+.8*LEN.tor*Math.cos(ta)-14*Math.cos(ta-Math.PI/2),h[1]+.8*LEN.tor*Math.sin(ta)-14*Math.sin(ta-Math.PI/2)],P=M(c),hg=o.heart||0,R=(34+hg*60)*s,G=g.createRadialGradient(P[0],P[1],0,P[0],P[1],R);G.addColorStop(0,'rgba(255,205,96,'+(.7+hg*.3)+')');G.addColorStop(1,'rgba(255,205,96,0)');g.fillStyle=G;g.beginPath();g.arc(P[0],P[1],R,0,7);g.fill();heart(g,P[0],P[1],(9+hg*3)*s,'#FFD97F')}
 const N=[[sh,AN[0],34],[AN[0],AN[1],30]];if(p.fin<.5)N.push([AN[1],off(AN[1],20,p.pal),24]);
 if(!o.flat)for(const q of N.slice(0,2))seg(q[0],q[1],q[2]+5,e);for(const q of N)seg(q[0],q[1],q[2],b);
 if(p.fin>.5){seg(AN[1],off(AN[1],14,p.pal-10),24,b);seg(AN[1],off(AN[1],46,p.pal-22),10,b)}}
function heart(g,x,y,r,c){g.fillStyle=c;g.beginPath();g.moveTo(x,y+r*.95);g.bezierCurveTo(x-r*1.7,y-r*.15,x-r*.65,y-r*1.45,x,y-r*.45);g.bezierCurveTo(x+r*.65,y-r*1.45,x+r*1.7,y-r*.15,x,y+r*.95);g.fill()}
function rug(g,x0,x1,y,s,c){g.fillStyle=c||'#B4452F';g.beginPath();g.moveTo(x0+6*s,y);g.lineTo(x1-6*s,y);g.lineTo(x1,y+15*s);g.lineTo(x0,y+15*s);g.fill();g.strokeStyle='rgba(255,226,170,.75)';g.lineWidth=2.4*s;g.beginPath();g.moveTo(x0+12*s,y+7.5*s);g.lineTo(x1-12*s,y+7.5*s);g.stroke()}
function sutra(g,x,y,s){const w=52*s,h=150*s;g.fillStyle='rgba(20,40,40,.14)';g.beginPath();g.ellipse(x,y+3*s,52*s,8*s,0,0,7);g.fill();g.fillStyle='#A8683A';g.fillRect(x-w/2,y-h,w,h);g.fillStyle='#C2814E';g.fillRect(x-w/2,y-h,w*.24,h);g.strokeStyle='rgba(80,42,16,.35)';g.lineWidth=1.6*s;for(const k of[.45,.7]){g.beginPath();g.moveTo(x-w/2+w*k,y-h+6*s);g.lineTo(x-w/2+w*k,y-14*s);g.stroke()}g.fillStyle='#7F4A24';g.fillRect(x-w*.72,y-13*s,w*1.44,13*s)}
function fit(c){const r=c.getBoundingClientRect(),d=Math.min(3,window.devicePixelRatio||1);const W=c.clientWidth,H=c.clientHeight;if(c.width!==Math.round(W*d)||c.height!==Math.round(H*d)){c.width=Math.round(W*d);c.height=Math.round(H*d)}const g=c.getContext('2d');g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,W,H);return{g,W,H}}
window.Maani={POS,mix,draw,heart,rug,sutra,fit,ease,clamp,lerp};
})();
