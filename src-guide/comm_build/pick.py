from gap import *
import random
def shing(t):
    w=norm(MK.sub(' ',t));return {tuple(w[i:i+6]) for i in range(0,max(1,len(w)-5))}
def existing(s):
    C=comm(s) if s in CI['books'] else {};X=collections.defaultdict(list)
    for c,d in C.items():
        for e in d.get('f',[]):
            for x in range(e[0],min(e[1],e[0]+5 if e[1]-e[0]>5 else e[1])+1):X[int(c),x].append(e)
    return X
def choose(target=4,th=5.0):
    NEW=collections.defaultdict(list)
    by=collections.defaultdict(list)
    for e in F:by[e['s']].append(e)
    for s in ORDER:
        X=existing(s);cnt=collections.Counter();have=collections.defaultdict(list);SH={}
        for k,L in X.items():cnt[k]=sum(1 for e in L if not caps(e[3]))
        for e in sorted(by[s],key=lambda e:-e['q']):
            if e['q']<th:break
            ks=[(e['c'],x) for x in range(e['v'],e['z']+1)]
            if min(cnt[k] for k in ks)>=target:continue
            sh=shing(e['t']);dup=False
            for k in ks:
                for o in X[k]:
                    i=id(o)
                    if i not in SH:SH[i]=shing(o[4])
                    if len(sh&SH[i])>.25*len(sh):dup=True;break
                if dup:break
                for o in have[k]:
                    if len(sh&o['sh'])>.25*len(sh) or (o['a']==e['a'] and sum(1 for z in have[k] if z['a']==e['a'])>=2):dup=True;break
                if dup:break
            if dup:continue
            e['sh']=sh
            for k in ks:have[k].append(e);cnt[k]+=1
            NEW[s].append(e)
    return NEW
if __name__=='__main__':
    qs=sorted(e['q'] for e in F);print([qs[int(len(qs)*p)] for p in (.05,.1,.25,.5,.75,.9,.97)])
    N=choose();print({s:len(v) for s,v in N.items()},sum(map(len,N.values())))
    random.seed(int(sys.argv[1]) if len(sys.argv)>1 else 1)
    A=[e for v in N.values() for e in v];A.sort(key=lambda e:e['q'])
    for lo,hi in ((0,.15),(.15,.5),(.5,1)):
        print('-----',lo,hi)
        for e in random.sample(A[int(len(A)*lo):int(len(A)*hi)],7):print(e['q'],e['s'],e['c'],e['v'],'|',D[e['s']][e['c']][e['v']][:110],'\n   ',e['a'],'·',e['src'],'·',show(e['t']))
