import numpy as np,json,subprocess
NSP=10
from scipy.signal import butter,sosfilt
sr=48000;I=json.load(open('info.json'));TOT=I['TOTAL'];N=int(TOT*sr);SS=I['STEPSTART']
out=np.zeros(N,np.float32);rng=np.random.default_rng(20)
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
def sparkle(d=0.5):  # light glint: tiny bright noise ticks, no tone
    n=int(d*sr);y=np.zeros(n,np.float32)
    for k in range(9):
        i=int(rng.uniform(0,0.35)*sr);m=int(0.012*sr)
        if i+m<n:y[i:i+m]+=rng.standard_normal(m).astype(np.float32)*np.exp(-np.arange(m)/(0.002*sr))*rng.uniform(0.4,1)
    return nrm(bp(y,5000,14000))
def tap():
    n=int(0.09*sr);t=np.arange(n)/sr;x=rng.standard_normal(n)*np.exp(-t*60);return nrm(bp(x,300,1800))
W=whoosh();Ws=whoosh(0.45,400,6000)
put(W,0.85,0.22)
for s in SS[1:]:
    if s: put(W,s-0.45,0.22)
put(W,I['CARD0']-0.3,0.22)
for x in I['SWISH']: put(Ws,x-0.15,0.11)
for x in I['PAPER']: put(paper(),x,0.15)
for k in range(1,NSP+1): put(sparkle(),SS[k]+0.3,0.16)
for x in I.get('TAPS',[]): put(tap(),x,0.18)
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(sr),'-ac','1','-i','-','-c:a','pcm_s16le','sfx.wav'],input=out.tobytes())
print('ok',TOT,float(np.abs(out).max()))
