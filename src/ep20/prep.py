import json,re,subprocess,numpy as np
W=json.load(open('words_prompt.json'));P={int(k):v for k,v in json.load(open('pause.json')).items()}
out=subprocess.run(['ffmpeg','-i','in/voice.wav','-af','silencedetect=noise=-35dB:d=0.18','-f','null','-'],capture_output=True,text=True).stderr
S=[];cur=None
for l in out.split('\n'):
    m=re.search(r'silence_start: ([\d.]+)',l)
    if m: cur=float(m.group(1))
    m=re.search(r'silence_end: ([\d.]+)',l)
    if m and cur is not None: S.append((cur,float(m.group(1))));cur=None
ins=[]
for i,d in sorted(P.items()):
    e=W[i][2];n=W[i+1][1]
    cand=[s for s in S if s[1]>e-0.3 and s[0]<n+0.3]
    if not cand:
        o2=subprocess.run(['ffmpeg','-i','in/voice.wav','-af','silencedetect=noise=-35dB:d=0.08','-f','null','-'],capture_output=True,text=True).stderr
        S2=[];c2=None
        for l in o2.split('\n'):
            m=re.search(r'silence_start: ([\d.]+)',l)
            if m: c2=float(m.group(1))
            m=re.search(r'silence_end: ([\d.]+)',l)
            if m and c2 is not None: S2.append((c2,float(m.group(1))));c2=None
        cand=[s for s in S2 if s[1]>e-0.3 and s[0]<n+0.3]
    s=max(cand,key=lambda s:s[1]-s[0]) if cand else (e,n)
    ins.append(((s[0]+s[1])/2,d)); print(i,W[i][0],e,n,[round(x,2) for x in s],d,'' if cand else 'NO-SILENCE')
sr=44100
A=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','in/voice.wav','-ac','1','-ar',str(sr),'-f','f32le','-'],capture_output=True).stdout,np.float32).copy()
parts=[];prev=0;fade=int(0.015*sr)
for t,d in ins:
    k=int(t*sr);seg=A[prev:k].copy();seg[-fade:]*=np.linspace(1,0,fade)
    if prev>0: seg[:fade]*=np.linspace(0,1,fade)
    parts+=[seg,np.zeros(int(d*sr),np.float32)];prev=k
seg=A[prev:].copy();seg[:fade]*=np.linspace(0,1,fade);parts.append(seg)
B=np.concatenate(parts)
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(sr),'-ac','1','-i','-','-c:a','flac','voice_edu.flac'],input=B.tobytes())
print('new dur',len(B)/sr);json.dump(ins,open('ins.json','w'))
