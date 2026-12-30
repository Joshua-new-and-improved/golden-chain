from gap import caps
from lib import *
C=json.load(open(R+'comm/index.json'));only=0;n=0;bare=0
for s in ORDER:
    X={}
    for a,z,f in C['books'][s]['chunks']:X.update(json.load(open(R+'comm/'+f))['ch'])
    for c in D[s]:
        d=X.get(str(c),{});n+=sum(caps(e[3]) for e in d.get('f',[]))
        for v in D[s][c]:
            f=[e for e in d.get('f',[]) if e[0]==v or (e[0]<v<=e[1] and e[1]-e[0]<=5)]
            if f and all(caps(e[3]) for e in f):
                only+=1;i=lambda e:e[0]<=v<=e[1]
                if not(any(map(i,d.get('c',[])))or any(map(i,d.get('t',[])))or any(e[0]==v or e[0]<v<=e[1] and e[1]-e[0]<=4 for e in d.get('h',{}).get('n',[]))):bare+=1
print('caps notes',n,'verses whose only Father is caps',only,'would be bare',bare)
