from cat import *
import collections
def shs(t):
    w=norm(t);return [tuple(w[i:i+5]) for i in range(len(w)-4)]
def paras(f):
    s=rd(f);return [(p,tx(p)) for p in re.split(r'(?=<p[\s>]|<hr|<h\d)',s,flags=re.I)]
if __name__=='__main__':
    for s,f in (('matthew','CAMatthew'),('mark','CAMark'),('luke','CALuke'),('john','CAJohn')):
        C=comm(s);A=set()
        for c in C:
            for e in C[c].get('c',[]):
                for a in e[2]:A.update(shs(a[2]))
        # study units for John 1-6
        if s=='john':
            for n in range(1,7):
                j=json.load(open(R+f'catena/john-{n}.json'));
                def walk(o):
                    if isinstance(o,str):A.update(shs(o))
                    elif isinstance(o,list):[walk(x) for x in o]
                    elif isinstance(o,dict):[walk(x) for x in o.values()]
                B4=len(A);walk(j)
        P=paras(f);miss=0;tot=0;runs=[];cur=None
        for i,(h,t) in enumerate(P):
            w=len(t.split());sh=shs(t)
            if w<12:continue
            tot+=w;k=sum(x in A for x in sh)/max(1,len(sh))
            if k<.4:
                miss+=w
                if cur and i-cur[1]<=3:cur[1]=i;cur[2]+=w
                else:cur=[i,i,w,t[:110]];runs.append(cur)
        print('=====',s,'words',tot,'missing',miss,len(runs))
        for r in runs:
            if r[2]>70:print(r)
