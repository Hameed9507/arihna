import numpy as np,json,subprocess
from scipy.signal import butter,sosfilt
sr=48000;OFF=1.0
T=json.load(open('timing.json'));ST=[x+OFF for x in T['st']];EN=[x+OFF for x in T['en']]
info=json.load(open('info.json'))
TOT=info['TOTAL'];N=int(TOT*sr)+sr
out=np.zeros(N,np.float32);rng=np.random.default_rng(5)
def put(x,t,g):
    i=int(t*sr);n=min(len(x),N-i)
    if n>0: out[i:i+n]+=x[:n]*g
def whoosh(d=0.6):
    n=int(d*sr);x=rng.standard_normal(n).astype(np.float32);y=np.zeros(n,np.float32);blk=512
    for k in range(0,n,blk):
        f=250*(5000/250)**(k/n);sos=butter(2,[max(f*0.6,60),min(f*1.6,20000)],btype='band',fs=sr,output='sos');y[k:k+blk]=sosfilt(sos,x[k:k+blk])
    env=np.sin(np.linspace(0,np.pi,n))**1.5;return y*env/(np.abs(y).max()+1e-9)
def tap(f=520,d=0.12):
    n=int(d*sr);t=np.arange(n)/sr;x=rng.standard_normal(n)*np.exp(-t*60);sos=butter(2,[f*0.7,f*1.4],btype='band',fs=sr,output='sos');y=sosfilt(sos,x);return (y/np.abs(y).max()).astype(np.float32)
def wave(d=2.4):
    n=int(d*sr);x=rng.standard_normal(n);sos=butter(2,[300,2600],btype='band',fs=sr,output='sos');y=sosfilt(sos,x);env=np.sin(np.linspace(0,np.pi,n))**2;y=y*env;return (y/np.abs(y).max()).astype(np.float32)
def creak():
    n=int(0.9*sr);t=np.arange(n)/sr;x=rng.standard_normal(n)*np.exp(-t*3);sos=butter(2,[180,700],btype='band',fs=sr,output='sos');y=sosfilt(sos,x);return (y/np.abs(y).max()).astype(np.float32)
W=whoosh()
put(W,OFF-0.2,0.08)
for s in info['STEPSTART'][1:]: put(W,s-0.45,0.10)
put(W,info['QUESTION']-0.3,0.08);put(W,info['CLOSE0']-0.45,0.09);put(W,info['CARD0']-0.3,0.10)
put(creak(),ST[0]+0.4,0.10)                       # door opening
for k in range(5): put(tap(900,0.08),ST[16]+0.45+k*0.18,0.06)   # coins
for k in range(1,7): put(tap(420,0.16),info['STEPEND'][str(k)] if isinstance(info['STEPEND'],dict) else info['STEPEND'][k]+0.25,0.13)  # window lights
for i in (34,36,38): put(tap(700,0.1),ST[i],0.07)   # istighfar dots
for a,b in ((127,129),(131,133),(135,137)):        # grid filling: soft ticks
    s0,s1=ST[a],ST[b]-0.1
    for k in range(11): put(tap(1100,0.05),s0+(s1-s0)*k/11,0.025)
put(tap(600,0.2),ST[141],0.12)                      # 100th
put(wave(),ST[162],0.10)                            # shore
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(sr),'-ac','1','-i','-','-c:a','pcm_s16le','sfx.wav'],input=out.tobytes())
print('ok')
