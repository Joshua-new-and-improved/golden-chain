# animate a list of scenes: python anim.py jobs.json   (name, picture, prompt, seed, frames, schedule, crop, last picture)
from wan import *
import wan
J=json.load(open(sys.argv[1]));W,H=432,768;os.makedirs('clips',exist_ok=True);T0=time.time();lg=lambda *a:print(*a,round(time.time()-T0),flush=True)
def pict(p,mx=.5):im=Image.open(p).convert('RGB');w=round(im.height*W/H);x=int((im.width-w)*mx) if im.width>=w else 0;return im.crop((x,0,x+w,im.height)) if im.width>=w else im
STY=' Beautiful 2D anime film, smooth fluid character animation, detailed, cinematic light.'
P=[j['prompt']+STY for j in J];key='w/words.pt';C=torch.load(key) if os.path.exists(key) else {};todo=[p for p in dict.fromkeys(P) if p not in C]
if todo:
    for p,c in zip(todo,words(todo)):C[p]=c
    torch.save(C,key);trim();lg('words')
A={}
for j in J:
    k=(j['pic'],j.get('n',33),j.get('last'),j.get('mx',.5));f='w/'+str(abs(hash(str(k)))%10**9)+'.pt'
    im=pict(j['pic'],j.get('mx',.5));A[j['name']]=(look(im),encode2(im,pict(j['last'],j.get('mx',.5)) if j.get('last') else None,j.get('n',33),W,H));lg('seen',j['name'])
del look.m;wan._v[0]=None;trim();M_=Wan('turbo');lg('model')
for j,p in zip(J,P):
    v,q=A[j['name']];M_.prep(C[p],v);z=make(M_,q,j.get('seed',1),j.get('sch','turbo'),log=False);torch.save(z,f"clips/{j['name']}.pt");y=tae(z);np.save(f"clips/lo_{j['name']}.npy",y);Image.fromarray(np.hstack(y[::max(1,len(y)//6)][:7])).resize((int(432*7*.62),int(768*.62)),3).save(f"clips/{j['name']}.png");lg('done',j['name'])
print('ALL',flush=True)
