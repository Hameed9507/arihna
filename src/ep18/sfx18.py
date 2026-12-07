import numpy as np,json,subprocess
from scipy.signal import butter,sosfilt
sr=48000;I=json.load(open('info.json'));TOT=I['TOTAL'];N=int(TOT*sr)
out=np.zeros(N,np.float32);rng=np.random.default_rng(18)
def put(x,t,g):
    i=int(t*sr);n=min(len(x),N-i)
    if n>0 and i>=0: out[i:i+n]+=x[:n]*g
def nrm(y):return (y/(np.abs(y).max()+1e-9)).astype(np.float32)
def whoosh(d=0.6,f0=250,f1=5000):
    n=int(d*sr);x=rng.standard_normal(n).astype(np.float32);y=np.zeros(n,np.float32);blk=512
    for k in range(0,n,blk):
        f=f0*(f1/f0)**(k/n);sos=butter(2,[max(f*0.6,60),min(f*1.6,20000)],btype='band',fs=sr,output='sos');y[k:k+blk]=sosfilt(sos,x[k:k+blk])
    return nrm(y*np.sin(np.linspace(0,np.pi,n))**1.5)
def tap(f=900,d=0.08,dec=70):
    n=int(d*sr);t=np.arange(n)/sr;x=rng.standard_normal(n)*np.exp(-t*dec);return nrm(sosfilt(butter(2,[f*0.7,f*1.4],btype='band',fs=sr,output='sos'),x))
def paper(d=0.45):
    n=int(d*sr);x=rng.standard_normal(n);y=sosfilt(butter(2,[1800,7000],btype='band',fs=sr,output='sos'),x)
    m=np.abs(sosfilt(butter(1,30,btype='low',fs=sr,output='sos'),rng.standard_normal(n)));m=m/m.max()
    env=np.minimum(1,np.arange(n)/(0.04*sr))*np.exp(-np.arange(n)/(0.22*sr));return nrm(y*(0.4+0.6*m)*env)
def spark(d=0.5,k=7):
    n=int(d*sr);y=np.zeros(n)
    for _ in range(k):
        s=int(rng.uniform(0,0.3)*sr);m=int(0.06*sr);x=rng.standard_normal(m)*np.exp(-np.arange(m)/(0.012*sr));f=rng.uniform(5000,9000)
        y[s:s+m]+=sosfilt(butter(2,[f*0.8,min(f*1.25,23000)],btype='band',fs=sr,output='sos'),x)*rng.uniform(0.5,1)
    return nrm(y)
def glint():  # lamp lighting: soft airy flick, noise only (no tone)
    n=int(0.18*sr);t=np.arange(n)/sr;x=rng.standard_normal(n)*np.minimum(1,t/0.01)*np.exp(-t*22)
    return nrm(sosfilt(butter(2,[2500,7500],btype='band',fs=sr,output='sos'),x))
def step():
    n=int(0.11*sr);t=np.arange(n)/sr;x=rng.standard_normal(n)*np.exp(-t*45);lo=rng.uniform(70,110);y=sosfilt(butter(2,[lo,lo*5],btype='band',fs=sr,output='sos'),x)
    y=y/np.abs(y).max()+0.12*sosfilt(butter(2,[1500,4000],btype='band',fs=sr,output='sos'),x)/np.abs(x).max();return nrm(y)
W=whoosh();Ws=whoosh(0.45,400,6000)
put(W,0.85,0.22)
for s in I['STEPSTART'][2:]: put(W,s-0.45,0.24)
put(W,I['CARD0']-0.3,0.24)
for t in I['SWISH']: put(Ws,t-0.15,0.12)
for t in I['PAPER']: put(paper(),t,0.16)
for t in I['TAPS']: put(tap(),t,0.13)
for t in I['CHECK']: put(tap(1400,0.1,40),t+0.1,0.14)
for t in I['SPARK']: put(spark(),t,0.09)
for t in I['CHIME']: put(glint(),t,0.10)
OFF=1.0;S=I['STEPS'];k=0
for a,b,ph in [(OFF,OFF+2.6,OFF),(S['go0'],S['go1'],0),(S['back0'],TOT,0)]:
    t=ph+np.ceil((a-ph)/0.7)*0.7
    while t<b-0.05: put(step(),t,0.10*min(1,0.6+0.2*k)*rng.uniform(0.85,1.1));t+=0.7;k+=1
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(sr),'-ac','1','-i','-','-c:a','pcm_s16le','sfx.wav'],input=out.tobytes())
print('ok',TOT,k)
