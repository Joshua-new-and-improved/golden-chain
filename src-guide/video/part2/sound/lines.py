import sys,json,re,numpy as np
from judge import *
from fa import align
L=[("hook","Forty nine people were killed for going to Mass"),("ban1","It was the year three hundred and four"),("ban2","The Emperor had banned the Bible and banned Sunday Mass"),("meet","In a small town in Africa they met anyway"),("read","One man read from the Scriptures"),("bread","A priest broke the bread"),("raid","Then the soldiers came"),("judge","The judge asked the reader Why did you let them in"),("ans","He said Without Sunday we cannot live"),("q2","Do you have any Scriptures"),("heart","I have them in my heart"),("world","Seventeen hundred years later that same Mass is still offered all over the world"),("you1","They risked their lives to hear these words"),("you2","You can open them right now"),("app1","Open Golden Chain Tap Mass"),("app2","Every day's readings and what the saints saw in them"),("end","It's free The link is in our bio")]
from phonemizer.backend import EspeakBackend
import espeakng_loader;from phonemizer.backend.espeak.wrapper import EspeakWrapper;EspeakWrapper.set_library(espeakng_loader.get_library_path());EspeakWrapper.set_data_path(espeakng_loader.get_data_path())
eb=EspeakBackend('en-us')
def run(p):
    x=load(p);ws=[w for _,s in L for w in s.split()];A=align(x,ws);i=0;R=[]
    for k,s in L:
        n=len(s.split());a=A[i:i+n];i+=n;s0,s1=a[0][0],a[-1][1];y=x[max(int((s0-.08)*16000),0):int((s1+.12)*16000)]
        e=emo(y);f=f0(y);ph=''.join(phones(y)[0]);R.append(dict(k=k,s=s,t0=s0,t1=s1,w=[q[:2] for q in a],sc=round(float(np.mean([q[2] for q in a])),2),emo=[float(v) for v in e],f0=f,ph=ph));print(f"{k:6s} {s0:6.2f}-{s1:6.2f} {n/(s1-s0):.1f}w/s min {min(q[2] for q in a):.2f} aro {e[0]:.2f} val {e[2]:.2f} f0 {f}  {ph}  <{eb.phonemize([s])[0].strip()}>",flush=True)
    json.dump(R,open(p[:-4]+'.json','w'));return R
if __name__=='__main__':
    for p in sys.argv[1:]:print('=====',p);run(p);x=load(p);print('ALL aro/dom/val',emo(x),'f0',f0(x),'mos %.2f'%utmos(x),'\n',asr(x))
