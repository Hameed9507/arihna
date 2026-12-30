// صورة الواتساب (1200×630) للحلقة ٣٢ بتصميم صور الحلقات السابقة نفسه: أسطر السؤال متساوية العرض بخط واحد وحجم واحد
const {createCanvas,GlobalFonts,loadImage}=require('@napi-rs/canvas'),fs=require('fs');const F=process.argv[2],COV=process.argv[3],OUT=process.argv[4];
for(const [f,n]of[['Amiri-Bold.ttf','AmiriB'],['shiar.ttf','Shiar'],['tajc700.ttf','Taj7'],['tajc900.ttf','Taj9']])if(!GlobalFonts.registerFromPath(F+'/'+f,n))throw new Error(f);
const A='#6322E6',INK='#3B2416',S=2;(async()=>{const c=createCanvas(1200*S,630*S),x=c.getContext('2d');x.scale(S,S);x.direction='rtl';x.textBaseline='alphabetic';
x.save();x.translate(840,126);x.scale(1440,567);const g=x.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,'#FBF6F2');g.addColorStop(1,'#E9DDF3');x.fillStyle=g;x.fillRect(-2,-2,4,4);x.restore();
const R=1130,W=(t,f)=>{x.font=f;return x.measureText(t).width},T=(t,r,y,f,col)=>{x.font=f;x.fillStyle=col;x.textAlign='right';x.fillText(t,r,y);return x.measureText(t).width},rr=(X,Y,w,h,r)=>{x.beginPath();x.roundRect(X,Y,w,h,r)};
x.save();x.translate(0,14);const w=T('أرِحنا بها',R,98,'60px Shiar',INK),br='سلسلة في أحكام الصلاة',sw=W(br,'25px Taj9'),sr=R-w-22;x.fillStyle='rgba(158,124,255,.34)';x.fillRect(sr-sw-5,88,sw+10,17);T(br,sr,98,'25px Taj9','#5E5048');
const no='الحلقة الثانية والثلاثون',nw=W(no,'26px Taj9');x.fillStyle=A;rr(R-nw-44,128,nw+44,40,20);x.fill();T(no,R-22,157,'26px Taj9','#fff');
const ti='الأذان والإقامة';let f1=112;while(W(ti,f1+'px AmiriB')>520)f1--;T(ti,R,281,f1+'px AmiriB',A);const TW=W(ti,f1+'px AmiriB'),r2=R-24,BW=TW-24,L=[['تـرفــع صوتـــك بالأذان',INK],['ولا تــرى أحــدًا حولــــك',INK],['فمن الذي يشهد لك؟',A]];
let f2=70;const nat=()=>Math.max(...L.map(([s])=>W(s,f2+'px Taj9')));while(nat()>BW)f2-=.25;const FT=f2+'px Taj9';L.forEach(([s,col],i)=>{const ws=s.split(' '),tot=ws.reduce((a,k)=>a+W(k,FT),0),gap=(BW-tot)/(ws.length-1);let r=r2;for(const k of ws)r-=T(k,r,390+i*73,FT,col)+gap;console.log(s,gap.toFixed(1))});
x.fillStyle=A;x.fillRect(R-6,345,6,205);x.restore();console.log('fs',f1,f2,'عرض السطر',BW.toFixed(1));
const im=await loadImage(COV);x.save();x.translate(250,315);x.rotate(-3*Math.PI/180);x.scale(1.09,1.09);x.shadowColor='rgba(60,30,90,.28)';x.shadowBlur=40*S;x.shadowOffsetY=22*S;x.fillStyle=A;rr(-150,-259,300,518,26);x.fill();x.shadowColor='transparent';x.save();rr(-143,-252,286,504,19);x.clip();x.imageSmoothingQuality='high';x.drawImage(im,-143,-252,286,286*16/9);x.restore();
// زر التشغيل في الزاوية السفلى بعيدًا عن الرجل والغنم
x.shadowColor='rgba(0,0,0,.25)';x.shadowBlur=20*S;x.shadowOffsetY=8*S;x.fillStyle=A;x.beginPath();x.arc(-112,226,22,0,7);x.fill();x.shadowColor='transparent';x.fillStyle='#fff';x.beginPath();x.moveTo(-118,216);x.lineTo(-118,236);x.lineTo(-102,226);x.closePath();x.fill();x.restore();
const o=createCanvas(1200,630),z=o.getContext('2d');z.imageSmoothingQuality='high';z.drawImage(c,0,0,1200,630);fs.writeFileSync(OUT,o.toBuffer('image/jpeg',92))})();
