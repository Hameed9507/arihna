import numpy as np,json,subprocess
from scipy.signal import butter,sosfilt
sr=48000;I=json.load(open('info.json'));TOT=I['TOTAL'];N=int(TOT*sr)
out=np.zeros(N,np.float32);rng=np.random.default_rng(17)
def put(x,t,g):
    i=int(t*sr);n=min(len(x),N-i)
    if n>0 and i>=0: out[i:i+n]+=x[:n]*g
def nrm(y):return (y/(np.abs(y).max()+1e-9)).astype(np.float32)
def whoosh(d=0.6,f0=250,f1=5000):
    n=int(d*sr);x=rng.standard_normal(n).astype(np.float32);y=np.zeros(n,np.float32);blk=512
    for k in range(0,n,blk):
        f=f0*(f1/f0)**(k/n);sos=butter(2,[max(f*0.6,60),min(f*1.6,20000)],btype='band',fs=sr,output='sos');y[k:k+blk]=sosfilt(sos,x[k:k+blk])
    env=np.sin(np.linspace(0,np.pi,n))**1.5;return nrm(y*env)
def tap(f=900,d=0.08,dec=70):
    n=int(d*sr);t=np.arange(n)/sr;x=rng.standard_normal(n)*np.exp(-t*dec);sos=butter(2,[f*0.7,f*1.4],btype='band',fs=sr,output='sos');return nrm(sosfilt(sos,x))
def paper(d=0.45):
    n=int(d*sr);x=rng.standard_normal(n);sos=butter(2,[1800,7000],btype='band',fs=sr,output='sos');y=sosfilt(sos,x)
    m=np.abs(sosfilt(butter(1,30,btype='low',fs=sr,output='sos'),rng.standard_normal(n)));m=m/m.max()
    env=np.minimum(1,np.arange(n)/(0.04*sr))*np.exp(-np.arange(n)/(0.22*sr));return nrm(y*(0.4+0.6*m)*env)
def spark(d=0.5):
    n=int(d*sr);y=np.zeros(n);
    for k in range(7):
        s=int(rng.uniform(0,0.3)*sr);m=int(0.06*sr);x=rng.standard_normal(m)*np.exp(-np.arange(m)/(0.012*sr));f=rng.uniform(5000,9000)
        sos=butter(2,[f*0.8,min(f*1.25,23000)],btype='band',fs=sr,output='sos');y[s:s+m]+=sosfilt(sos,x)*rng.uniform(0.5,1)
    return nrm(y)
def thud(d=0.22):
    n=int(d*sr);t=np.arange(n)/sr;x=rng.standard_normal(n)*np.exp(-t*25);sos=butter(2,[80,400],btype='band',fs=sr,output='sos');return nrm(sosfilt(sos,x))
W=whoosh();Ws=whoosh(0.45,400,6000)
put(W,0.85,0.22)
for s in I['STEPSTART'][2:]: put(W,s-0.45,0.24)
put(W,I['CARD0']-0.3,0.24)
for t in I['SWISH']: put(Ws,t-0.15,0.12)
for t in I['PAPER']: put(paper(),t,0.16)
for t in I['TAPS']: put(tap(),t,0.13)
for t in I['CHECK']: put(tap(1400,0.1,40),t+0.1,0.14)
for t in I['SPARK']: put(spark(),t,0.09)
for t in I['CROSS']: put(thud(),t+0.1,0.22)
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(sr),'-ac','1','-i','-','-c:a','pcm_s16le','sfx.wav'],input=out.tobytes())
print('ok',TOT)
