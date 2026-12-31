import sys,cast
from figs import *
n='priest';G=dict(L=(1.15,3.5,3.7),R=(-1.15,3.5,3.7),pL=(1,-.7,-.2),pR=(-1,-.7,-.2),hL=((-.35,.75,.5),(-.75,-.1,-.3),[30,34,40,46],22),hR=((.35,.75,.5),(.75,-.1,-.3),[30,34,40,46],22),P=cast.SP(3,8,10))
C.reset();d=dict(np.load(f'fig_{n}.npz'));p=Poser(cast.body('sat'));setpose(p,G,1);p.solve()
mv,mf=cloak(p,d['tv'],[tuple(f) for f in d['tf']],low=2.4,open_=1.15,arm=.35)
for k in('cv','cf','cr'):d.pop(k,None)
d.update(mv=mv,mf=np.array(mf));np.savez(f'fig_{n}.npz',**d);print(len(mv))
