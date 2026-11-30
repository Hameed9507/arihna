# merge whisper words so they line up 1:1 with the approved text tokens
import json,sys
W=json.load(open(sys.argv[1]))
out=[];i=0
while i<len(W):
    w=W[i][0].strip('،.,')
    if w=='أو' and i+2<len(W) and W[i+1][0]=='ما' and W[i+2][0]=='أب':
        out.append(['أومأ',W[i][1],W[i+1][2]]);out.append(['بالسجود',W[i+2][1],W[i+3][2]]);i+=4;continue
    if w=='مستطعتم':
        a,b=W[i][1],W[i][2]
        # «ما استطعتم» is spoken joined (مَسْتَطَعْتُم): the boundary is where the vowel of «مَ» gives way to the «س»
        import subprocess,numpy as np
        A=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',sys.argv[3],'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,np.float32)
        a0=a-0.2;seg=A[int(a0*16000):int(b*16000)];E=np.array([np.sqrt((seg[k:k+320]**2).mean()) for k in range(0,len(seg)-320,160)])
        p=int(np.argmax(E[:30]));k=next(k for k in range(p+1,len(E)) if E[k]<0.4*E[p]);a=round(a0+p*0.01-0.03,3);m=round(a0+k*0.01,3);print('split',a,m,b)
        out.append(['ما',a,m]);out.append(['استطعتم',m,b]);i+=1;continue
    out.append(W[i]);i+=1
json.dump(out,open(sys.argv[2],'w'),ensure_ascii=False);print(len(out))
