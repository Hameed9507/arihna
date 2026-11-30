import numpy as np,json,subprocess
from scipy.signal import butter,sosfilt
sr=48000;OFF=1.0
T=json.load(open('timing.json'));ST=[x+OFF for x in T['st']];EN=[x+OFF for x in T['en']];D=T['D']
info=json.load(open('info.json'))
TOT=info['TOTAL'];N=int(TOT*sr)+sr
out=np.zeros(N,np.float32);rng=np.random.default_rng(12)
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
def beat():
    a=tap(90,0.18,30);b=np.zeros(int(0.42*sr),np.float32);b[:len(a)]+=a;i=int(0.2*sr);b[i:i+len(a)]+=0.7*a[:len(b)-i];return b
W=whoosh()
put(W,OFF-0.2,0.08)
for s in info['STEPSTART'][1:]: put(W,s-0.45,0.10)
put(W,info['TAN0']-0.45,0.09);put(W,info['QUESTION']-0.3,0.07);put(W,info['CARD0']-0.3,0.10)
# circles: appear in the intro, then each lights with its rank
for i in (18,22,27,31): put(tap(700,0.1),ST[i],0.06)
for s in info['STEPSTART'][1:5]: put(tap(430,0.16),s-0.1,0.12)
# cane taps on the floor
i=D.index('عصا');put(tap(260,0.12,45),ST[i]-0.05,0.10);put(tap(260,0.12,45),ST[i]+0.35,0.07)
# heart (intention in the heart) and the good news
put(beat(),ST[145],0.16);put(beat(),ST[227],0.14)
# clock ticks
for k in range(6): put(tap(1500,0.04,120),ST[176]+k*0.25,0.05)
# water drops
for k in range(3): put(tap(1100,0.07,80),ST[181]+0.15+k*0.32,0.06)
# soft ticks as the record fills
s0,s1=ST[240],EN[247]
for k in range(6): put(tap(900,0.06),s0+(s1-s0)*k/6,0.04)
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(sr),'-ac','1','-i','-','-c:a','pcm_s16le','sfx.wav'],input=out.tobytes())
print('ok')
