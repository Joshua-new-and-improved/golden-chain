import json,glob,collections,sys
R='/home/claude/golden-chain/'
I=json.load(open(R+'bible/index.json'));CI=json.load(open('/home/claude/work/comm0/index.json'))
def bible(s):
    return json.load(open(R+f'bible/{s}.json'))
def comm(s,base='/home/claude/work/base/'):
    ch={}
    for a,z,f in CI['books'][s]['chunks']:
        ch.update(json.load(open(base+'comm/'+f))['ch'])
    return ch
if __name__=='__main__':
    T=collections.Counter()
    print('%-16s %6s | %5s %5s %5s | none, no-father'%('book','verses','hay','cat','fath'))
    for b in I:
        s=b['slug'];B=bible(s)
        C=comm(s) if s in CI['books'] else {}
        n=h=c=f=z=nf=0
        chs=B['chapters'] if 'chapters' in B else B
        for x in chs:
            cn=str(x['n']);d=C.get(cn,{})
            vs=[v[0] if isinstance(v,list) else v.get('n') for v in (x.get('v') or x.get('verses'))]
            for v in vs:
                cov=lambda e,m:e[0]==v or (e[0]<v<=e[1] and e[1]-e[0]<=m)
                H=any(cov(e,4) for e in d.get('h',{}).get('n',[]));K=any(cov(e,8) for e in d.get('c',[]));F=any(cov(e,5) for e in d.get('f',[]))
                n+=1;h+=H;c+=K;f+=F;z+=not(H or K or F);nf+=not(K or F)
        T.update(n=n,h=h,c=c,f=f,z=z,nf=nf)
        print('%-16s %6d | %5d %5d %5d | %5d %5d'%(s,n,h,c,f,z,nf))
    print(T)
