import glob,sys
from judge import *;from fa import align
import re
from lines import L,eb
T={k:v for k,v in L}
import json;OUT={}
b1,_=__import__('librosa').load('f_b1.wav',sr=16000);J={r['k']:r for r in json.load(open('f_b1.json'))}
for k,_ in L:
    ref=T[k];want=re.sub(r"[^a-z ]","",ref.lower()).split();C=[('b1',b1[int(max(J[k]['t0']-.1,0)*16000):int((J[k]['t1']+.15)*16000)])]+[(p,load(p)) for p in sorted(glob.glob(f'c_{k}_*.wav'))]
    print('##',k,eb.phonemize([ref])[0].strip().replace(' ',''))
    for n,x in C:
        A=align(x,ref.split());y=x[max(int((A[0][0]-.08)*16000),0):int((A[-1][1]+.12)*16000)];e=emo(y);h=re.sub(r"[^a-z0-9 ]","",asr(x).lower().replace('-',' '));f=f0(y)
        OUT[n if n!='b1' else 'b1:'+k]=dict(k=k,A=[a[:2] for a in A],emo=[float(q) for q in e],f0=f,asr=h);print('  ',n,'%.2fs %.1fw/s'%(A[-1][1]-A[0][0],len(A)/(A[-1][1]-A[0][0])),'min %.2f'%min(a[2] for a in A),'aro %.2f val %.2f'%(e[0],e[2]),f,'' if h.split()==want else 'HEARD: '+h,''.join(phones(x)[0]),flush=True)
json.dump(OUT,open('clones.json','w'))
