const HALF=0.7,AMP=60;
function walkPose(t){const u=Math.PI*t/HALF,c=Math.cos(u),sn=Math.sin(u);const p=Object.assign({},POS.WALK,{hip:[0,253+6*Math.abs(sn)],
 aN:[-AMP*c,14+26*Math.max(0,-sn)],aF:[AMP*c+6,14+26*Math.max(0,sn)],hN:[30*c,244],hF:[-30*c-6,250],fN:180,fF:180});
 p.kN=ik(p.hip,p.aN,LEN.th,LEN.sh,p.kb)[0];p.kF=ik([p.hip[0]+4,p.hip[1]],p.aF,LEN.th,LEN.sh,p.kb)[0];return p}
