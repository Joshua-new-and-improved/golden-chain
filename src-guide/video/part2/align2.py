import sherpa_onnx,json,numpy as np,wave,re,sys
from scipy.signal import resample_poly
M='/home/claude/vid/tts/sherpa-onnx-zipformer-small-en-2023-06-26/'
r=sherpa_onnx.OfflineRecognizer.from_transducer(encoder=M+'encoder-epoch-99-avg-1.onnx',decoder=M+'decoder-epoch-99-avg-1.onnx',joiner=M+'joiner-epoch-99-avg-1.onnx',tokens=M+'tokens.txt',num_threads=2)
w=wave.open('vo2.wav');x=np.frombuffer(w.readframes(-1),'<i2').astype(np.float32)/32768
vo=json.load(open('vo2.json'));out=[]
for k,s,a,b in vo:
    y=np.concatenate([np.zeros(4800,np.float32),x[int(a*24000):int(b*24000)],np.zeros(7200,np.float32)]);y=resample_poly(y,2,3).astype(np.float32)
    st=r.create_stream();st.accept_waveform(16000,y);r.decode_stream(st);T=st.result;W=[];
    for tk,ts in zip(T.tokens,T.timestamps):
        if tk.startswith('▁') or tk.startswith(' ') or not W:W.append([tk.strip('▁ '),ts-.2])
        else:W[-1][0]+=tk
    ref=re.findall(r"\S+",s);heard=' '.join(q[0] for q in W);same=len(W)==len(ref);print(('  ' if same else '! ')+k,'|',s,'|',heard)
    # word start times: from ASR if the counts agree, else by letters
    if same:t=[max(0,q[1]) for q in W]
    else:
        L=np.array([len(z)+1.5 for z in ref]);t=list(np.r_[0,np.cumsum(L)[:-1]]/L.sum()*(b-a))
    t[0]=0;out.append(dict(k=k,text=s,a=a,b=b,w=[[q,round(a+z,3)] for q,z in zip(ref,t)]))
json.dump(out,open('words2.json','w'))
