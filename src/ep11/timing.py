import json,re,subprocess
W=json.load(open('words_edu.json'));T=json.load(open('tokens.json'))
assert len(W)==len(T['D']),(len(W),len(T['D']))
st=[w[1] for w in W];en=[w[2] for w in W]
out=subprocess.run(['ffmpeg','-i','voice_edu.flac','-af','silencedetect=noise=-35dB:d=0.18','-f','null','-'],capture_output=True,text=True).stderr
S=[];cur=None
for l in out.split('\n'):
    m=re.search(r'silence_start: ([\d.]+)',l)
    if m: cur=float(m.group(1))
    m=re.search(r'silence_end: ([\d.]+)',l)
    if m and cur is not None: S.append((cur,float(m.group(1))));cur=None
for a,b in S:
    for i in range(len(st)):
        if a-0.25<=st[i]<=b+0.25 and st[i]<b:
            st[i]=b
            if i+1<len(st) and st[i+1]<=st[i]+0.05: st[i+1]=st[i]+0.15
            break
for i in range(len(st)):
    if en[i]<st[i]+0.08: en[i]=st[i]+0.08
json.dump({'D':T['D'],'LINE':T['LINE'],'st':[round(x,3) for x in st],'en':[round(x,3) for x in en]},open('timing.json','w'),ensure_ascii=False)
open('data.js','w').write('const DATA='+json.dumps({'D':T['D'],'LINE':T['LINE'],'st':[round(x,3) for x in st],'en':[round(x,3) for x in en]},ensure_ascii=False)+';')
for i,(d,a,l) in enumerate(zip(T['D'],st,T['LINE'])): print(i,l,d,round(a,2),end=' | ')
