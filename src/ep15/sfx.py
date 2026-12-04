import numpy as np,json,subprocess
from scipy.signal import butter,sosfilt
sr=48000;I=json.load(open('info.json'));TOT=I['TOTAL'];N=int(TOT*sr)
out=np.zeros(N,np.float32);rng=np.random.default_rng(15)
def put(x,t,g):
    i=int(t*sr);n=min(len(x),N-i)
    if n>0 and i>=0: out[i:i+n]+=x[:n]*g
def whoosh(d=0.6):
    n=int(d*sr);x=rng.standard_normal(n).astype(np.float32);y=np.zeros(n,np.float32);blk=512
    for k in range(0,n,blk):
        f=250*(5000/250)**(k/n);sos=butter(2,[max(f*0.6,60),min(f*1.6,20000)],btype='band',fs=sr,output='sos');y[k:k+blk]=sosfilt(sos,x[k:k+blk])
    env=np.sin(np.linspace(0,np.pi,n))**1.5;return y*env/(np.abs(y).max()+1e-9)
def tap(f=520,d=0.12,dec=60):
    n=int(d*sr);t=np.arange(n)/sr;x=rng.standard_normal(n)*np.exp(-t*dec);sos=butter(2,[f*0.7,f*1.4],btype='band',fs=sr,output='sos');y=sosfilt(sos,x);return (y/np.abs(y).max()).astype(np.float32)
def buzz(d=0.35):
    n=int(d*sr);x=rng.standard_normal(n);sos=butter(2,[140,320],btype='band',fs=sr,output='sos');y=sosfilt(sos,x);env=np.minimum(1,np.minimum(np.arange(n),n-np.arange(n))/(0.03*sr));y=y*env;return (y/np.abs(y).max()).astype(np.float32)
def step():
    n=int(0.11*sr);t=np.arange(n)/sr;x=rng.standard_normal(n)*np.exp(-t*45);lo=rng.uniform(70,110);sos=butter(2,[lo,lo*5],btype='band',fs=sr,output='sos');y=sosfilt(sos,x)
    sos2=butter(2,[1500,4000],btype='band',fs=sr,output='sos');y=y/np.abs(y).max()+0.12*sosfilt(sos2,x)/np.abs(x).max();return (y/np.abs(y).max()).astype(np.float32)
W=whoosh()
put(W,0.8,0.08)
for s in I['STEPSTART'][1:]: put(W,s-0.45,0.10);put(tap(430,0.16),s+0.15,0.09)
for t in I['HEADS']: put(W,t-0.1,0.07)
put(W,I['CARD0']-0.3,0.10)
for t in I['TAPS']: put(tap(900,0.07),t,0.05)
for t in I['CHECK']: put(tap(1300,0.09,40),t+0.1,0.06)
for a,d in I['CLOCK']:
    t=a
    while t<a+d: put(tap(2400,0.03,150),t,0.05);t+=0.25
a,b=I['RING'];t=a
while t<b: put(buzz(),t,0.10);t+=0.55
k=0
for a,b in I['WALK']:
    t=np.ceil(a/0.7)*0.7
    while t<b: put(step(),t,0.10*min(1,0.6+0.2*k)*rng.uniform(0.85,1.1));t+=0.7;k+=1
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(sr),'-ac','1','-i','-','-c:a','pcm_s16le','sfx.wav'],input=out.tobytes())
print('ok',TOT,k)
