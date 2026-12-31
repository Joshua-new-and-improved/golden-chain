# word times by forced alignment (CTC)
import torch,numpy as np,librosa,json,re,sys,warnings;warnings.filterwarnings('ignore')
from transformers import Wav2Vec2ForCTC;import transformers;transformers.logging.set_verbosity_error()
_m=None
def align(x16,words):
    """x16: 16 kHz audio, words: spoken words -> [(start,end,score)]"""
    global _m
    if _m is None:_m=(Wav2Vec2ForCTC.from_pretrained('m/w2v').eval(),json.load(open('m/w2v/vocab.json')))
    m,v=_m;x=(x16-x16.mean())/(x16.std()+1e-7)
    with torch.inference_mode():lp=torch.log_softmax(m(torch.tensor(x)[None].float()).logits[0],-1).numpy()
    T=[];W=[]
    for i,w in enumerate(words):
        for c in re.sub(r"[^A-Z']",'',w.upper()):T.append(v[c]);W.append(i)
        T.append(v['|']);W.append(-1)
    S=[0]
    for t in T:S+=[t,0]
    n=len(lp);K=len(S);D=np.full((n,K),-1e9);B=np.zeros((n,K),np.int8);D[0,0]=lp[0,0];D[0,1]=lp[0,S[1]]
    for i in range(1,n):
        a=D[i-1];b=np.r_[-1e9,a[:-1]];c=np.r_[-1e9,-1e9,a[:-2]].copy();s=np.array(S)
        ok=(s!=0);ok[2:]&=(s[2:]!=s[:-2]);c=np.where(ok,c,-1e9);q=np.stack([a,b,c]);k=q.argmax(0);D[i]=q[k,np.arange(K)]+lp[i,s];B[i]=k
    j=K-1 if D[-1,K-1]>D[-1,K-2] else K-2;P=[j]
    for i in range(n-1,0,-1):j-=int(B[i,j]);P.append(j)
    P=P[::-1];R={}
    for i,j in enumerate(P):
        if j%2 and W[j//2]>=0:R.setdefault(W[j//2],[]).append((i,lp[i,S[j]]))
    f=len(x16)/16000/n;return [(round(R[i][0][0]*f,3),round((R[i][-1][0]+1)*f,3),round(float(np.mean([z[1] for z in R[i]])),2)) if i in R else None for i in range(len(words))]
