import sys,re,json,numpy as np
sys.path.insert(0,'..')
from say import mk,save
L=[('hook','His own brothers locked him in a tower.',.92,1.15),
('friar','Thomas wanted to be a poor friar.',.95,0.3),
('knights','His family had other plans.',.95,0.65),
('read1','They kept him there for about a year.',.95,0.3),
('read2','So he read his Bible, until he knew much of it by heart.',.95,0.85),
('pope1','Years later, the Pope gave him a job.',.95,0.3),
('pope2','Gather what the Church Fathers said about the Gospels, line by line.',.95,0.75),
('fath1','He wove together about eighty voices.',.95,0.35),
('fath2','Greek and Latin. Some of them a thousand years old.',.95,1.05),
('chain1','Link by link.',.90,0.5),
('chain2','People called it the Golden Chain.',.92,1.35),
('tomb1','Take one line. And Jesus wept.',.88,0.6),
('tomb2','Why would he cry, if he was about to raise his friend from the dead?',.95,0.65),
('tear','Saint Augustine answered: to teach men to weep.',.88,1.25),
('town','What verse do you need tonight?',.92,0.75),
('app1','Open Golden Chain. Tap the verse.',.97,1.0),
('app2','And read what the saints said about it.',.95,1.5),
('end','It is free. The link is in our bio.',.95,2.7)]
import sherpa_onnx
lex={l.split(' ',1)[0] for l in open('lexicon-us-en.txt')}
ws={w for _,t,_,_ in L for w in re.findall(r"[a-z']+",t.lower())};print('OOV',ws-lex)
if __name__=='__main__' and len(sys.argv)>1:
    t=mk();sid=int(sys.argv[1]);x=[np.zeros(int(.30*24000))];pos=.30;out=[]
    for k,s,sp,gap in L:
        a=t.generate(s,sid=sid,speed=sp);y=np.array(a.samples,np.float32);e=np.abs(y)>.006;i=np.flatnonzero(e);y=y[max(i[0]-480,0):i[-1]+1500];f=np.linspace(0,1,240);y[:240]*=f;y[-600:]*=np.linspace(1,0,600)
        y=y/np.sqrt((y[np.abs(y)>.02]**2).mean())*.11;out.append((k,s,pos,pos+len(y)/24000));x+=[y,np.zeros(int(gap*24000))];pos+=len(y)/24000+gap
    x=np.concatenate(x);save('vo.wav',x,24000);json.dump(out,open('vo.json','w'));print(len(x)/24000);[print(*o[:1],round(o[2],2),round(o[3],2)) for o in out]
