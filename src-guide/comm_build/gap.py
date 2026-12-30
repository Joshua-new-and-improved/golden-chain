from fath import *
from cov import comm
F=pickle.load(open('fath.pkl','rb'));S_=pickle.load(open('summa.pkl','rb'))
fv=collections.defaultdict(list)
for e in F:
    for x in range(e['v'],e['z']+1):fv[e['s'],e['c'],x].append(e)
sv={(e['s'],e['c'],x) for e in S_ for x in range(e['v'],e['z']+1)}
def caps(src):
    L=re.sub('[^A-Za-z]','',src or '');return len(L)>5 and sum(c.isupper() for c in L)/len(L)>.8
T=collections.Counter();rows=[]
for s in ORDER:
    C=comm(s) if s in CI['books'] else {};r=collections.Counter()
    for c in D[s]:
        d=C.get(str(c),{})
        for v in D[s][c]:
            cov=lambda e,m:e[0]==v or (e[0]<v<=e[1] and e[1]-e[0]<=m)
            H=any(cov(e,4) for e in d.get('h',{}).get('n',[]));K=any(e[0]<=v<=e[1] for e in d.get('c',[]));K8=any(cov(e,8) for e in d.get('c',[]))
            f=[e for e in d.get('f',[]) if cov(e,5)];nc=[e for e in f if not caps(e[3])]
            N=(s,c,v) in fv;Z=(s,c,v) in sv
            r['n']+=1;r['none']+=not(H or K8 or f);r['none2']+=not(H or K or f or N or Z);r['nof']+=not(f or K8);r['nof2']+=not(f or K or N or Z);r['nof2nc']+=not(nc or K or N or Z);r['onlycaps']+=bool(f) and not nc;r['cat']+=K;r['cat8']+=K8
    T+=r;rows.append((s,dict(r)))
if __name__=='__main__':
    for s,r in rows:print(s,r)
    print(T)
