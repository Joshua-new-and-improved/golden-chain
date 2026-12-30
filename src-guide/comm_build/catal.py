import sys;sys.path.insert(0,'/tmp')
from lib import *;from cov import comm
from mine import *
# for every section: which Douay verses do its words echo most?
for s in('matthew','mark','luke','john'):
    C=comm(s)
    for c in D[s]:
        d=C.get(str(c),{}).get('c',[]);nd=max(D[s][c]);nw=max(WEB[s][c])
        VW={v:vwords(s,c,v) for v in D[s][c]};df=collections.Counter(w for x in VW.values() for w in x)
        res=[]
        for e in d:
            txt=collections.Counter(w for a in e[2] for w in cont(a[2]));sc={}
            for v,x in VW.items():
                u=[w for w in x if df[w]<=2];sc[v]=sum(min(txt[w],3)/df[w] for w in u)/max(2,len(u)) if u else 0
            def tot(o):
                r=[sc.get(v+o,0) for v in range(e[0],e[1]+1)];return sum(r)/len(r)
            res.append(max((-1,0,1),key=lambda o:tot(o)+(.02 if o==0 else 0)))
        if nd!=nw or sum(r!=0 for r in res)>=3:print(s,c,'douay',nd,'web',nw,[(e[0],e[1],o) for e,o in zip(d,res)])
