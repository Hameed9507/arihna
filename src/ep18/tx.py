import subprocess, numpy as np, json, sys, os
from faster_whisper import WhisperModel
TEXT=open('in/text.txt',encoding='utf8').read()
A=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',sys.argv[1],'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,np.float32)
m=WhisperModel(os.path.expanduser('~/wm/model'),device='cpu',compute_type='int8',cpu_threads=4)
segs,_=m.transcribe(A,language='ar',word_timestamps=True,vad_filter=False,beam_size=5,initial_prompt=TEXT[:400])
W=[[w.word.strip(),round(w.start,2),round(w.end,2)] for s in segs for w in s.words]
json.dump(W,open(sys.argv[2],'w'),ensure_ascii=False);print(len(W),len(TEXT.split()))
