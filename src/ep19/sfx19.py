import numpy as np,json,subprocess
from scipy.signal import butter,sosfilt
sr=48000;I=json.load(open('info.json'));TOT=I['TOTAL'];N=int(TOT*sr);F=I['F'];SS=I['STEPSTART']
out=np.zeros(N,np.float32);rng=np.random.default_rng(19)
def put(x,t,g):
    i=int(t*sr);n=min(len(x),N-i)
    if n>0 and i>=0: out[i:i+n]+=x[:n]*g
def nrm(y):return (y/(np.abs(y).max()+1e-9)).astype(np.float32)
def bp(x,a,b):return sosfilt(butter(2,[a,b],btype='band',fs=sr,output='sos'),x)
def whoosh(d=0.6,f0=250,f1=5000):
    n=int(d*sr);x=rng.standard_normal(n).astype(np.float32);y=np.zeros(n,np.float32);blk=512
    for k in range(0,n,blk):
        f=f0*(f1/f0)**(k/n);y[k:k+blk]=bp(x[k:k+blk],max(f*0.6,60),min(f*1.6,20000))
    return nrm(y*np.sin(np.linspace(0,np.pi,n))**1.5)
def paper(d=0.45):
    n=int(d*sr);x=rng.standard_normal(n);y=bp(x,1800,7000)
    m=np.abs(sosfilt(butter(1,30,btype='low',fs=sr,output='sos'),rng.standard_normal(n)));m=m/m.max()
    env=np.minimum(1,np.arange(n)/(0.04*sr))*np.exp(-np.arange(n)/(0.22*sr));return nrm(y*(0.4+0.6*m)*env)
def plop():  # a single drop hitting dry ground: short low noise burst, no tone
    n=int(0.12*sr);t=np.arange(n)/sr;x=rng.standard_normal(n)*np.exp(-t*55);return nrm(bp(x,250,1400)+0.3*bp(x,2500,6000))
def cloth(d=0.7):  # fabric turning: soft brushed noise
    n=int(d*sr);x=rng.standard_normal(n);m=np.abs(sosfilt(butter(1,12,btype='low',fs=sr,output='sos'),rng.standard_normal(n)));m/=m.max()
    return nrm(bp(x,500,3500)*(0.3+0.7*m)*np.sin(np.linspace(0,np.pi,n))**1.2)
# ---- rain bed: envelope from the scene timeline ----
t=np.arange(N)/sr
def ramp(t0,d):return np.clip((t-t0)/d,0,1)
def until(t1,d=0.5):return np.clip((t1-t)/d,0,1)
R=np.array(I['RAINS']);env=np.interp(t,np.arange(len(R))*0.25,R)
env=np.minimum(env,1)
hiss=rng.standard_normal(N).astype(np.float32)
bed=0.6*bp(hiss,700,7000)+0.35*bp(hiss,180,900)
# droplet texture
drops=np.zeros(N,np.float32);k=0
pos=rng.uniform(0,TOT,int(TOT*55))
for p in pos:
    i=int(p*sr);n=int(0.018*sr)
    if i+n<N: drops[i:i+n]+=rng.standard_normal(n).astype(np.float32)*np.exp(-np.arange(n)/(0.003*sr))*rng.uniform(0.3,1)
drops=bp(drops,1500,9000)
rain=(nrm(bed)*0.8+nrm(drops)*0.5)*env
out+=rain.astype(np.float32)*0.16
# ---- events ----
W=whoosh();Ws=whoosh(0.45,400,6000)
put(W,0.85,0.22)
for s in SS[1:]: put(W,s-0.45,0.22)
put(W,I['CARD0']-0.3,0.22)
for x in I['SWISH']: put(Ws,x-0.15,0.11)
for x in I['PAPER']: put(paper(),x,0.15)
for x in I['DROPS']: put(plop(),x+0.15,0.22)
for x in [F['a6'],F['d6'],F['b6'],F['c6'],F['d7']]: put(cloth(),x,0.14)
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(sr),'-ac','1','-i','-','-c:a','pcm_s16le','sfx.wav'],input=out.tobytes())
print('ok',TOT,float(np.abs(out).max()))
