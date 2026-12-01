import numpy as np,json,subprocess
from scipy.signal import butter,sosfilt
sr=48000;I=json.load(open('info.json'));TOT=I['TOTAL'];N=int(TOT*sr)
out=np.zeros(N,np.float32);rng=np.random.default_rng(13)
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
W=whoosh();C=I['CUES']
put(W,0.8,0.08);put(W,C['q']-0.3,0.08)
for s in I['STEPSTART'][1:]: put(W,s-0.45,0.10);put(tap(430,0.16),s+0.15,0.09)
put(W,I['CARD0']-0.3,0.10)
# footsteps: soft, never identical, fading in at the start of each walk
last=-9;g=0
for t in I['steps']:
    g=0.5 if t-last>1 else min(1,g+0.25);last=t
    f=rng.uniform(150,210);put(tap(f,0.14,38),t,0.085*g*rng.uniform(.85,1.1));put(tap(rng.uniform(1500,2100),0.07,70),t+0.012,0.018*g)
for t in C['three']: put(tap(620,0.1),t,0.07)
for t in C['ok']: put(tap(820,0.1),t,0.08)
put(tap(240,0.2,25),C['x'],0.13)
for t in C['taslim']: put(tap(700,0.1),t,0.07)
for t in C['tiles']: put(tap(900,0.07),t,0.05)
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(sr),'-ac','1','-i','-','-c:a','pcm_s16le','sfx.wav'],input=out.tobytes())
print('ok',len(I['steps']),'steps')
