import sys,numpy as np
from figs import *
U='expression/units/caucasian/'
def eyes_shut(k=1):return [(U+'eye-left-closure',k),(U+'eye-right-closure',k)]
def body(kind):
    if kind=='thomas':return mhb.shape(old=.12)
    if kind=='old':return mhb.shape(old=.75)
    if kind=='pope':return mhb.shape(old=.9)
    if kind=='christ':return mhb.shape(old=.18)
    if kind=='woman':return mhb.shape(male=0,old=.2)
    if kind=='knight':return mhb.shape(old=.1,muscle='maxmuscle')
def body2(kind):
    if kind=='emer':return mhb.shape(old=.25)
    if kind=='sat':return mhb.shape(old=.8)
    if kind=='jud':return mhb.shape(old=.55,weight='averageweight')
    if kind=='man':return mhb.shape(old=.35)
_b=body
def body(k):
    r=_b(k)
    return body2(k) if r is None else r
SP=lambda a,n=0,h=0:dict(spine05=(a*.35,0,0),spine03=(a*.35,0,0),spine01=(a*.3,0,0),neck01=(n,0,0),head=(h,0,0))
F={}
F['stand']=lambda:build('stand',dict(L=(1.2,2.6,3.6),R=(-1.2,2.6,3.6),pL=(1,-.8,-.3),pR=(-1,-.8,-.3),hL=((-.55,.75,.35),(-.6,0,-.8),18),hR=((.55,.75,.35),(.6,0,-.8),18),P=SP(3,5,6)),body('thomas'),tk=dict(seed=9))
F['window']=lambda:build('window',dict(L=(1.55,4.6,3.7),R=(-1.55,4.8,3.7),pL=(.8,-1,-.2),pR=(-.8,-1,-.2),hL=((-.15,.9,.35),(.1,-.1,1),72,30),hR=((.15,.9,.35),(-.1,-.1,1),72,30),P=SP(3,4,4)),body('thomas'))
F['read']=lambda:build('read',dict(off=(0,-4.55,0),LL=(1.0,-7.5,3.9),LR=(-1.0,-7.5,3.9),kL=(.15,.5,1),kR=(-.15,.5,1),L=(1.9,-.25,4.3),R=(-1.3,-.2,4.5),pL=(1,-.5,-.2),pR=(-1,-.5,-.2),hL=((-.35,-.2,.9),(0,-1,-.15),12),hR=((.35,-.25,.9),(.1,-1,-.1),[10,45,55,60],20),P=SP(20,14,18)),body('thomas'))
F['kneel']=lambda:build('kneel',dict(off=(0,-3.85,0),LL=(.9,-8.0,-3.9),LR=(-.9,-8.0,-3.9),kL=(.1,-.6,1),kR=(-.1,-.6,1),L=(1.05,.6,4.3),R=(-1.05,.6,4.3),pL=(.7,-1,-.2),pR=(-.7,-1,-.2),hL=((-.35,.15,.9),(-.2,1,0),18),hR=((.35,.15,.9),(.2,1,0),18),P=SP(8,4,2)),body('thomas'),up=False)
F['pope']=lambda:build('pope',dict(off=(0,-4.4,0),LL=(1.3,-7.5,3.6),LR=(-1.3,-7.5,3.6),kL=(.25,.5,1),kR=(-.25,.5,1),L=(3.1,-1.5,3.2),R=(-2.2,1.6,4.6),pL=(1,-.5,-.4),pR=(-1,-.7,-.2),hL=((-.1,-.3,1),(0,-1,0),20),hR=((.1,.75,.6),(.15,-.5,.8),[4,8,60,68],25),P=SP(4,3,3)),body('pope'),hoodon=False,mantle=dict(low=1.2,open_=1.2),tk=dict(hem=3.3))
F['fa']=lambda:build('fa',dict(L=(1.0,1.5,2.7),R=(-2.5,4.4,3.0),pL=(1,-.6,-.3),pR=(-1,-.9,-.1),hL=((-.9,.35,.25),(-.2,-.1,-1),38),hR=((.12,1,.15),(0,-.1,1),[4,6,62,70],25),P=SP(2,2,3)),body('old'),hoodon=False,mantle=dict(low=2.2),tk=dict(seed=1))
F['fb']=lambda:build('fb',dict(L=(1.5,1.7,3.4),R=(-1.5,1.7,3.4),pL=(1,-.8,-.3),pR=(-1,-.8,-.3),hL=((-.4,.3,.85),(-.35,.9,-.2),22),hR=((.4,.3,.85),(.35,.9,-.2),22),P=SP(3,10,10)),body('old'),up=False,hk=dict(cape=2.9),tk=dict(seed=2))
F['fc']=lambda:build('fc',dict(L=(.9,2.0,2.7),R=(-1.3,3.0,3.0),pL=(1,-.6,-.3),pR=(-1,-.7,-.3),hL=((-.9,.35,.25),(-.2,-.1,-1),38),hR=((.8,.55,.1),(.1,.1,-1),18),P=SP(4,8,8)),body('old'),up=True,hk=dict(cape=2.7),mantle=dict(low=2.6),tk=dict(seed=3))
F['christ']=lambda:build('christ',dict(L=(2.6,-.6,1.6),R=(-.75,6.1,3.2),pL=(1,-.3,-.5),pR=(-1,-.8,.1),hL=((-.05,-1,.25),(-.9,0,-.1),16),hR=((.55,.8,-.2),(.25,.1,-1),[12,14,20,26],10),P=SP(10,16,20)),body('christ'),hoodon=False,mantle=dict(low=1.8,open_=1.3),tk=dict(seed=4,hem=3.1,pleat=.15))
F['christ2']=lambda:build('christ2',dict(L=(2.5,-.6,1.4),R=(-2.5,-.6,1.4),pL=(1,-.3,-.5),pR=(-1,-.3,-.5),hL=((-.05,-1,.25),(-.9,0,-.1),16),hR=((.05,-1,.25),(.9,0,-.1),16),P=dict(spine05=(3,0,0),spine03=(3,0,0),spine01=(4,0,0),neck01=(10,4,0),head=(14,10,-4))),body('christ'),hoodon=False,mantle=dict(low=1.8,open_=1.3),tk=dict(seed=14,hem=3.1,pleat=.15))
F['mourn']=lambda:build('mourn',dict(off=(0,-3.85,0),LL=(.9,-8.0,-3.9),LR=(-.9,-8.0,-3.9),kL=(.1,-.6,1),kR=(-.1,-.6,1),L=(1.0,.4,3.6),R=(-1.0,.2,3.6),pL=(.8,-1,-.2),pR=(-.8,-1,-.2),hL=((-.6,.1,.8),(-.3,-.9,0),25),hR=((.6,.1,.8),(.3,-.9,0),25),P=SP(14,16,22)),body('woman'),up=True,hk=dict(cape=3.0),tk=dict(seed=5))
F['knight']=lambda:build('knight',dict(L=(.35,1.6,3.0),R=(-.35,1.9,3.0),pL=(1,-.4,-.2),pR=(-1,-.4,-.2),LL=(1.3,-7.5,.3),LR=(-1.3,-7.5,-.1),kL=(.2,0,1),kR=(-.2,0,1),hL=((-.75,-.35,.5),(-.1,-1,-.2),58,20),hR=((.75,-.35,.5),(.1,-1,-.2),58,20),P=SP(0,0,2)),body('knight'),hoodon=False,tk=dict(sleeve=1.25,hem=2.8,hemy=3.4,seed=6))
F['reader']=lambda:build('reader',dict(L=(1.25,2.5,3.7),R=(-1.25,2.5,3.7),pL=(1,-.8,-.3),pR=(-1,-.8,-.3),hL=((-.45,.25,.85),(-.35,.9,-.2),24),hR=((.45,.25,.85),(.35,.9,-.2),24),P=SP(3,10,12)),body('emer'),hoodon=False,tk=dict(seed=21,sleeve=1.35,hem=2.9,hemy=.8))
F['bound']=lambda:build('bound',dict(L=(.42,1.0,3.0),R=(-.42,1.15,3.05),pL=(1,-.6,-.4),pR=(-1,-.6,-.4),hL=((-.5,-.35,.8),(-.75,.1,-.5),40),hR=((.5,-.35,.8),(.75,.1,-.5),40),P=SP(1,-3,-7)),body('emer'),hoodon=False,tk=dict(seed=22,sleeve=1.35,hem=2.9,hemy=.8))
F['priest']=lambda:build('priest',dict(L=(1.15,3.5,3.7),R=(-1.15,3.5,3.7),pL=(1,-.7,-.2),pR=(-1,-.7,-.2),hL=((-.35,.75,.5),(-.75,-.1,-.3),[30,34,40,46],22),hR=((.35,.75,.5),(.75,-.1,-.3),[30,34,40,46],22),P=SP(3,8,10)),body('sat'),hoodon=False,chas=dict(seed=1),tk=dict(seed=23,sleeve=1.35,hem=2.8,hemy=.8))
F['orant']=lambda:build('orant',dict(L=(3.3,5.5,1.9),R=(-3.3,5.5,1.9),pL=(1,-1,-.2),pR=(-1,-1,-.2),hL=((.25,1,.15),(-.35,.1,1),10),hR=((-.25,1,.15),(.35,.1,1),10),P=SP(0,-2,-5)),body('woman'),up=True,hk=dict(cape=2.9,wide=3.0),tk=dict(seed=24,sleeve=1.5,hem=2.8,hemy=.8))
F['orantm']=lambda:build('orantm',dict(L=(3.4,5.6,1.7),R=(-3.4,5.6,1.7),pL=(1,-1,-.2),pR=(-1,-1,-.2),hL=((.25,1,.15),(-.35,.1,1),10),hR=((-.25,1,.15),(.35,.1,1),10),P=SP(0,-3,-6)),body('man'),hoodon=False,tk=dict(seed=25,sleeve=1.35,hem=2.8,hemy=1.0))
F['judge']=lambda:build('judge',dict(off=(0,-4.4,0),LL=(1.3,-7.5,3.6),LR=(-1.3,-7.5,3.9),kL=(.25,.5,1),kR=(-.25,.5,1),L=(3.0,-1.5,3.0),R=(-2.3,.9,5.0),pL=(1,-.5,-.4),pR=(-1,-.7,-.2),hL=((-.1,-.3,1),(0,-1,0),20),hR=((.1,.15,1),(.35,-.9,0),[4,40,60,66],25),P=SP(6,2,2)),body('jud'),hoodon=False,mantle=dict(low=1.2,open_=1.0),tk=dict(hem=3.3,seed=26))
F['guard']=lambda:build('guard',dict(L=(2.1,1.5,2.7),R=(-2.7,3.5,1.7),pL=(1,-.5,-.4),pR=(-1,-.8,-.2),LL=(1.0,-7.5,.7),LR=(-1.1,-7.5,-.6),kL=(.2,0,1),kR=(-.2,0,1),hL=((0,-.1,1),(-1,0,0),62,25),hR=((.1,.1,1),(1,0,0),66,30),P=SP(0,0,2)),body('knight'),hoodon=False,tk=dict(sleeve=1.2,hem=2.7,hemy=3.2,seed=27))
F['torch']=lambda:build('torch',dict(L=(1.9,1.2,2.6),R=(-1.9,5.9,2.9),pL=(1,-.5,-.4),pR=(-1,-.6,-.1),LL=(1.1,-7.5,1.7),LR=(-1.1,-7.5,-1.6),kL=(.2,0,1),kR=(-.2,0,1),hL=((0,-.1,1),(-1,0,0),62,25),hR=((.15,.55,.8),(1,0,0),66,30),P=SP(4,0,0)),body('knight'),hoodon=False,tk=dict(sleeve=1.2,hem=2.7,hemy=3.2,seed=28))
if __name__=='__main__':
    for n in sys.argv[1:]:
        try:F[n]();print('done',n,flush=True)
        except Exception as e:print('FAIL',n,repr(e),flush=True)
