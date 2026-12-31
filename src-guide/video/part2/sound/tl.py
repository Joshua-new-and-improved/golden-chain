# builds the narration track and the timeline from the chosen take(s)
import json,sys,numpy as np,soundfile as sf
PICK=json.load(open('pick.json'))    # line -> take name
TXT={"hook":"Forty nine people were killed for going to Mass.","ban1":"It was the year three hundred and four.","ban2":"The Emperor had banned the Bible, and banned Sunday Mass.","meet":"In a small town in Africa, they met anyway.","read":"One man read from the Scriptures.","bread":"A priest broke the bread.","raid":"Then the soldiers came.","judge":"The judge asked the reader: why did you let them in?","ans":"He said: without Sunday, we cannot live.","q2":"Do you have any Scriptures?","heart":"I have them in my heart.","world":"Seventeen hundred years later, that same Mass is still offered, all over the world.","you1":"They risked their lives to hear these words.","you2":"You can open them right now.","app1":"Open Golden Chain. Tap Mass.","app2":"Every day's readings, and what the saints saw in them.","end":"It's free. The link is in our bio."}
GAP=dict(hook=.80,ban1=.26,ban2=.62,meet=.46,read=.40,bread=1.35,raid=2.05,judge=.70,ans=1.05,q2=.60,heart=1.45,world=.72,you1=.36,you2=.70,app1=.50,app2=1.45,end=2.4)
SR=24000;out=[np.zeros(int(.46*SR),np.float32)];pos=.46;LN=[];T={}
for k in TXT:
    n=PICK.get(k,PICK['*'])
    if n.isdigit():n=f'c_{k}_{n}'
    if n not in T and n.startswith('c_'):
        x,sr=sf.read(f'{n}.wav',dtype='float32');assert sr==SR;q=json.load(open('clones.json'))[n+'.wav'];T[n]=(x,{k:dict(k=k,t0=q['A'][0][0],t1=q['A'][-1][1],w=q['A'])},[k])
    if n not in T:x,sr=sf.read(f'f_{n}.wav',dtype='float32');assert sr==SR;j=json.load(open(f'f_{n}.json'));T[n]=(x,{r['k']:r for r in j},[r['k'] for r in j])
    x,J,order=T[n];r=J[k];i=order.index(k);prev=J[order[i-1]]['t1'] if i else -9;nxt=J[order[i+1]]['t0'] if i+1<len(order) else len(x)/SR
    a=max(r['t0']-.20,prev+.14,0);b=min(r['t1']+.30,nxt-.06,len(x)/SR);y=x[int(a*SR):int(b*SR)].copy();pre=r['t0']-a
    f=int(min(.10,pre*.7)*SR)+1;y[:f]*=np.linspace(0,1,f)**1.5;f=int(.14*SR);y[-f:]*=np.linspace(1,0,f)**1.3
    out_pos=pos-pre;w=TXT[k].split();assert len(w)==len(r['w']),(k,len(w),len(r['w']));LN.append(dict(k=k,text=TXT[k],a=round(pos,3),b=round(pos+r['t1']-r['t0'],3),w=[[q,round(pos+z[0]-r['t0'],3)] for q,z in zip(w,r['w'])],take=n));T.setdefault('seg',[]).append((out_pos,y));pos=pos+(r['t1']-r['t0'])+GAP[k]
END=round(pos,2);tr=np.zeros(int((END+1)*SR),np.float32)
loud=np.median([np.sqrt((y[abs(y)>.02]**2).mean()) for _,y in T['seg']])
for p,y in T['seg']:q=np.sqrt((y[abs(y)>.02]**2).mean());i=int(p*SR);tr[max(i,0):max(i,0)+len(y)]+=y*float(np.clip(loud/q,.75,1.4))**.7
sf.write('vo3.wav',tr,SR);O={o['k']:o for o in LN};A=lambda k,i=0:O[k]['w'][i][1]
E=dict(house=0,fire=A('ban1')-.24,town=A('meet')-.34,read=A('read')-.34,bread=A('bread')-.24,raid=A('raid')-.92,judge=A('judge')-.36,face=A('ans')-.34,heart=A('q2')-.34,world=A('world')-.36,book=A('you1')-.32,phone=A('app1')-.36,end=A('end')-.34);E={k:round(v,3) for k,v in E.items()}
f0=E['fire'];TL=dict(edge=E,end=END,lines=LN,burst=round(O['raid']['b']+.14,3),knocks=[round(A('raid')-.74,3),round(A('raid')-.40,3)],th=round(A('heart',5)-.02,3),books=[[0,round(f0+1.02,3)],[1,round(f0+1.95,3)],[2,round(A('ban2',5)+.05,3)],[3,round(A('ban2',9)+.02,3)]],tap1=round(A('app1',3)+.24,3),tap2=round(A('app2',2)+.55,3));TL['quote']=round(TL['tap2']+1.20,3)
json.dump(TL,open('/home/claude/vid/e2/tl.json','w'),indent=1);print('end',END);print(E);print({k:TL[k] for k in('burst','knocks','th','books','tap1','tap2','quote')})
for o in LN:print(o['k'],o['a'],o['b'],o['take'])
