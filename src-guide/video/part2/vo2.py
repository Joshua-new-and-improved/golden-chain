import sys,re,json,numpy as np
sys.path.insert(0,'..')
from say import mk,save
L=[('hook','Forty-nine people were killed for going to Mass.',.90,1.05),
('ban1','It was the year three hundred and four.',.95,0.35),
('ban2','The Emperor had banned the Bible, and banned Sunday Mass.',.93,0.75),
('meet','In a small town in Africa, they met anyway.',.93,0.65),
('read','One man read the Scriptures.',.93,0.5),
('bread','A priest broke the bread.',.90,0.95),
('raid','Then the soldiers came.',.92,1.15),
('judge','The judge asked the reader: why did you let them in?',.95,0.85),
('ans','He said: without Sunday, we cannot live.',.86,1.05),
('q2','Do you have any Scriptures?',.95,0.7),
('heart','I have them in my heart.',.86,1.35),
('world','Seventeen hundred years later, that same Mass is still offered, all over the world.',.94,0.85),
('you1','They risked their lives to hear these words.',.92,0.45),
('you2','You can open them right now.',.93,0.7),
('app1','Open Golden Chain. Tap Mass.',.97,0.9),
('app2',"Every day's readings, and what the saints saw in them.",.95,1.6),
('end','It is free. The link is in our bio.',.95,2.7)]
import sherpa_onnx
lex={l.split(' ',1)[0] for l in open('lexicon-us-en.txt')}
ws={w for _,t,_,_ in L for w in re.findall(r"[a-z']+",t.lower())};print('OOV',ws-lex)
if __name__=='__main__' and len(sys.argv)>1:
    t=mk();sid=int(sys.argv[1]);x=[np.zeros(int(.30*24000))];pos=.30;out=[]
    for k,s,sp,gap in L:
        a=t.generate(s,sid=sid,speed=sp);y=np.array(a.samples,np.float32);e=np.abs(y)>.006;i=np.flatnonzero(e);y=y[max(i[0]-480,0):i[-1]+1500];f=np.linspace(0,1,240);y[:240]*=f;y[-600:]*=np.linspace(1,0,600)
        y=y/np.sqrt((y[np.abs(y)>.02]**2).mean())*.11;out.append((k,s,pos,pos+len(y)/24000));x+=[y,np.zeros(int(gap*24000))];pos+=len(y)/24000+gap
    x=np.concatenate(x);save('vo2.wav',x,24000);json.dump(out,open('vo2.json','w'));print(len(x)/24000);[print(*o[:1],round(o[2],2),round(o[3],2)) for o in out]
