import json, subprocess, numpy as np, glob, os
from faster_whisper import WhisperModel
FF=open('../ffpath.txt').read().strip()
m=WhisperModel('small.en', device='cpu', compute_type='int8')
out={}
for f in sorted(glob.glob('hd/*.mp4')):
    n=os.path.basename(f)[:-4]
    raw=subprocess.run([FF,'-loglevel','error','-i',f,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout
    a=np.frombuffer(raw,np.float32)
    segs,_=m.transcribe(a,word_timestamps=True,vad_filter=True)
    ws=[];txt=[]
    for s in segs:
        txt.append(f'[{s.start:.1f}-{s.end:.1f}] {s.text.strip()}')
        for w in s.words: ws.append([round(w.start,2),round(w.end,2),w.word.strip()])
    out[n]={'segs':txt,'words':ws}
    print(n, len(ws)); print('\n'.join(txt))
json.dump(out,open('words.json','w',encoding='utf8'),ensure_ascii=False)
