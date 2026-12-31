# robed figures: pose + tunic + hood by cloth simulation, cached to npz
import numpy as np,sys,os,mhb
from poser import *
import cloth as C
from cloth import cap,cone,ell,smin
FL=-8.45
def body_quads(V,groups=('body',)):
    s=np.isin(mhb.G0,groups);F=[tuple(f) for f,k in zip(mhb.F0,s) if k];return C.cut(V,F,np.ones(len(V),bool))
def tunic(p,sleeve=1.7,hem=2.9,h=.26,hemy=.9,neck=.95,pleat=.13,npl=11,seed=0,fl=FL):
    """standing garment around the start pose; the body then moves into its real pose inside it"""
    rg=np.random.default_rng(seed);J=lambda b:p.bone_head(b)
    ne=J('neck01');ch=J('spine01');wa=J('spine04');pe=(J('upperleg01.L')+J('upperleg01.R'))/2
    A={s:(J('upperarm01.'+s),J('lowerarm01.'+s),J('wrist.'+s)) for s in'LR'};ph=rg.uniform(0,6.28,4)
    def f(P):
        d=cap(P,pe+[0,.4,0],ch+[0,.2,.25],1.7,1.75);d=smin(d,cap(P,A['L'][0]-[0,.15,0],A['R'][0]-[0,.15,0],1.0,1.0),.9);d=smin(d,cap(P,ch,ne+[0,.1,0],1.1,.95),.6)
        top=wa[1]+.2;bot=fl-1;x=P[...,0]-pe[0];z=P[...,2]-pe[2];t=np.clip((top-P[...,1])/(top-bot),0,1);th=np.arctan2(z,x)
        w=np.sin(npl*th+ph[0]+1.3*np.sin(2*th+ph[1]))+.5*np.sin((npl+6)*th+ph[2]);R=(1.75+(hem-1.75)*t**.8)*(1+pleat*w*np.clip(t*2.2,0,1))
        sk=np.maximum((np.hypot(x,z*1.12)-R)*.8,np.maximum(P[...,1]-top,bot-P[...,1]));d=smin(d,sk,.6)
        for s in'LR':
            a,e,w_=A[s];v=nz(w_-e);d=smin(d,cap(P,a,e,1.05,1.15),.5);d=smin(d,cone(P,e-v*.3,w_+v*.45,1.12,sleeve),.45)
        return d
    pts=np.array([ne,ch,pe,*A['L'],*A['R']]);lo=pts.min(0)-4;hi=pts.max(0)+4;lo[1]=fl-.5
    V,F=C.mc(f,lo,hi,.18);V,F=C.remesh(V,F,h)
    keep=V[:,1]>fl+hemy
    keep&=~((np.linalg.norm(V-(ne+[0,.75,0]),axis=1)<neck))
    for s in'LR':
        a,e,w=A[s];v=nz(w-e);q=V-w;hh=q@v;r=np.linalg.norm(q-hh[:,None]*v,axis=1);keep&=~((hh>.2)&(r<sleeve+.3)&(hh<1.0))
    V,F=C.cut(V,F,keep);V,F=C.biggest(V,F)
    wy=wa[1]-.1;belt=np.exp(-((V[:,1]-wy)/.28)**2)*(np.hypot(V[:,0],V[:,2])<2.6);belt[belt<.05]=0
    return V,F,belt
def hood(p,up=True,h=.2,cape=2.6,open_=1.02,deep=.55,point=.5,front=None,wide=3.0,pleat=0,seed=0):
    ne=p.bone_head('neck01');hd=p.bone_head('head');top=p.at('head____tail' if False else mhb.SK['bones']['head']['tail'],'head');ax=nz(top-hd);R=p.get('head')[:3,:3];fw=R@np.array([0,0,1.]);c=hd+ax*.75+fw*.32
    Rc=p.get('spine01')[:3,:3];sh=(p.bone_head('upperarm01.L'),p.bone_head('upperarm01.R'));fd=Rc@np.array([0,0,1.])
    def f(P):
        q=(P-c)@np.stack([R@np.array([1.,0,0]),ax,fw],1)
        d=ell(q,(0,.12,-.22),(1.12,1.42,1.42)) if up else ell(q,(0,-1.75,-1.35),(1.15,.75,.8))
        if up:d=smin(d,ell(q,(0,.55,-1.05),(.6,.6,.95)),.5)
        d=smin(d,cap(P,ne-ax*.2,hd+ax*.1,1.05,1.0),.5)
        d=smin(d,cap(P,sh[0]*.78+sh[1]*.22-Rc@np.array([0,.1,0]),sh[1]*.78+sh[0]*.22-Rc@np.array([0,.1,0]),1.12,1.12),.6)
        a0=ne+fd*.15;L=cape;hh=-(P-a0)@(Rc@np.array([0,1.,0]));x=(P-a0)@(Rc@np.array([1.,0,0]));z=(P-a0)@fd;t=np.clip(hh/L,0,1);th=np.arctan2(z,x);w_=np.sin(9*th+seed)+.5*np.sin(15*th+2*seed)
        RR=(1.2+(wide-1.2)*t**.7)*(1+pleat*w_*t);d=smin(d,np.maximum((np.hypot(x,z*1.1)-RR)*.85,np.maximum(-hh,hh-L)),.7)
        for s in'LR':
            a,e,w3=p.bone_head('upperarm01.'+s),p.bone_head('lowerarm01.'+s),p.bone_head('wrist.'+s);d=smin(d,cap(P,a,e*.75+a*.25 if cape<3 else e,1.45,1.6),.6)
        return d
    V,F=C.mc(f,c-[6.5,5+cape,6.5],c+[6.5,4,6.5],.18);V,F=C.remesh(V,F,h);q=(V-c)@np.stack([R@np.array([1.,0,0]),ax,fw],1);keep=np.ones(len(V),bool)
    if up:keep&=~((q[:,2]>deep-.12)&(np.hypot(q[:,0]/.98,(q[:,1]-.0)/1.32)<open_))
    if up:keep&=~((q[:,2]>.15)&(np.hypot(q[:,0]/.92,(q[:,1]+1.15)/1.15)<1))
    else:keep&=~((q[:,1]>-1.35)&(np.hypot(q[:,0],q[:,2]+.1)<1.25))
    b=(V-ne)@(Rc@np.array([0,1.,0]));keep&=b>-(cape-.75)
    if front is not None:
        zz=(V-ne)@fd;xx=(V-ne)@(Rc@np.array([1.,0,0]));keep&=~((zz>0)&(b<-.55)&(np.abs(xx)<front*(.35+.65*np.clip((-b-.5)/2.5,0,1))))
    V,F=C.cut(V,F,keep);V,F=C.biggest(V,F);q=(V-c)@np.stack([R@np.array([1.,0,0]),ax,fw],1)
    pin=np.clip((q[:,1]+1.1)/.5,0,1) if up else np.clip(1-np.abs(q[:,1]+1.7)/.6,0,1)
    return V,F,pin
def chasuble(p,G,L=6.6,rx=3.5,rz=2.6,h=.24,seed=0,pleat=.07,neck=.98):
    """bell-shaped cloak without sleeves (paenula), around a body with hanging arms"""
    setpose(p,G,0);ne=p.bone_head('neck01');rg=np.random.default_rng(seed);ph=rg.uniform(0,6.28,3)
    for s_,x in(('L',1),('R',-1)):p.arm(s_,(x*2.0,-1.1,.9),(x,-.3,-.8))
    top=ne[1]+.35
    def f(P):
        hh=top-P[...,1];x=P[...,0]-ne[0];z=P[...,2]-ne[2]-.05;t=np.clip(hh/L,0,1);th=np.arctan2(z,x);w=np.sin(8*th+ph[0])+.5*np.sin(13*th+ph[1]);b=np.where(t<.16,(t/.16)**.6*.80,.80+.20*(t-.16)/.84);RX=.85+(rx-.85)*b;RZ=.85+(rz-.85)*np.where(t<.16,(t/.16)**.7*.62,.62+.38*(t-.16)/.84);k=1+pleat*w*t
        return np.maximum((np.hypot(x/RX,z/RZ)-k)*np.minimum(RX,RZ),np.maximum(-hh,hh-L))
    V,F=C.mc(f,ne+[-6,-L-1.5,-5],ne+[6,2,5],.18);V,F=C.remesh(V,F,h);hh=top-V[:,1];keep=(hh<L-.45)&~((hh<.5)&(np.hypot(V[:,0]-ne[0],V[:,2]-ne[2])<neck));V,F=C.cut(V,F,keep);V,F=C.biggest(V,F);hh=top-V[:,1];return V,F,np.zeros(len(V))
def inflate(V,F,d):
    T=C.tri(F);a,b,c=V[T[:,0]],V[T[:,1]],V[T[:,2]];fn=np.cross(b-a,c-a);N=np.zeros_like(V)
    for k in range(3):np.add.at(N,T[:,k],fn)
    return V+d*N/np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-9)
def smooth_edge(V,F,it=30):
    from collections import Counter
    c=Counter(tuple(sorted((f[i],f[(i+1)%len(f)]))) for f in F for i in range(len(f)));B=[e for e,n in c.items() if n==1];nb={}
    for a,b in B:nb.setdefault(a,[]).append(b);nb.setdefault(b,[]).append(a)
    ix=np.array([k for k,v in nb.items() if len(v)==2]);nn=np.array([nb[k] for k in ix]);V=V.copy()
    for _ in range(it):
        a=V[ix]+.5*((V[nn[:,0]]+V[nn[:,1]])/2-V[ix]);V[ix]=a
    return V
def cloak(p,V,F,open_=1.1,low=2.5,d=.28,arm=.55):
    """open-fronted mantle cut from the draped tunic and moved outwards"""
    T=C.tri(F);fu=[f for f in F];ne=p.bone_head('neck01');sp=p.get('spine01')[:3,:3];fd=sp@np.array([0,0,1.]);rt=sp@np.array([1.,0,0])
    W=inflate(V,F,d);q=V-ne;x=q@rt;z=q@fd;y=V[:,1];hh=ne[1]-y;keep=np.ones(len(V),bool)
    N=inflate(V,F,1.)-V;front=(N@fd)
    for s in'LR':
        a,e,w=p.bone_head('upperarm01.'+s),p.bone_head('lowerarm01.'+s),p.bone_head('wrist.'+s);v=w-e;L=np.linalg.norm(v);v=v/L;t=(V-e)@v;r=np.linalg.norm(V-e-t[:,None]*v,axis=1)
        keep&=~((t>arm*L*.9)&(r<2.4)&(z>.4))
    lim=open_*(.45+.55*np.clip((hh-.4)/2.2,0,1))+.10*np.clip(hh-3,0,9)
    keep&=~((z>.1)&(np.abs(x)<lim)&(front>-.35)&(hh>.15))
    keep&=y>FL+low
    v,f=C.cut(W,fu,keep);v,f=C.biggest(v,f);return smooth_edge(v,f),f
def pushout(V,TV,TF,gap=.1,it=3):
    from scipy.spatial import cKDTree
    a,b,c=TV[TF[:,0]],TV[TF[:,1]],TV[TF[:,2]];fn=np.cross(b-a,c-a);N=np.zeros_like(TV)
    for k in range(3):np.add.at(N,TF[:,k],fn)
    N/=np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-9);t=cKDTree(TV);V=V.copy()
    for _ in range(it):
        d,i=t.query(V,k=6);w=1/(d+1e-3);w/=w.sum(1,keepdims=True);s=(((V[:,None]-TV[i])*N[i]).sum(2)*w).sum(1);n=(N[i]*w[...,None]).sum(1)
        m=(s<gap)&(d[:,0]<.9);V[m]+=n[m]*(gap-s[m])[:,None]
    return V
def lerp(a,b,t):return np.asarray(a,float)*(1-t)+np.asarray(b,float)*t
START=dict(L=(4.6,1.6,1.2),R=(-4.6,1.6,1.2),LL=(.75,-7.5,0),LR=(-.75,-7.5,0),pL=(1,-.5,-.6),pR=(-1,-.5,-.6),kL=(0.1,0,1),kR=(-.1,0,1),off=(0,0,0),P={})
def setpose(p,G,t):
    q=lambda k:lerp(START[k],G.get(k,START[k]),t)
    p.P={};p.W={};p.off=q('off')
    for b,e in G.get('P',{}).items():p.P[b]=tuple(np.array(e,float)*t)
    p.leg('L',q('LL'),q('kL'));p.leg('R',q('LR'),q('kR'));p.arm('L',q('L'),q('pL'));p.arm('R',q('R'),q('pR'))
    for s in'LR':
        if 'h'+s in G and t>.999:p.hand(s,*G['h'+s][:2],curl=G['h'+s][2],thumb=G['h'+s][3] if len(G['h'+s])>3 else 0)
    return p
def build(name,G,V=None,up=True,hoodon=True,frames=75,hold=30,grow=.08,nk=7,belt=True,hk={},tk={},bend=.4,save=True,mantle=None,chas=None):
    C.reset();V=mhb.shape() if V is None else V;p=Poser(V);ks=[]
    for i in range(nk):ks.append(body_quads(setpose(p,G,i/(nk-1) if i<nk-1 else 1).verts()))
    bq=ks[0][1];keys=[k[0] for k in ks];setpose(p,{},0);tv,tf,bl=tunic(p,**tk)
    tv2,tf2=C.sim(tv,tf,[(keys[0],bq)],frames=frames,hold=hold,grow=grow,floor=FL,keys=keys,shrink=bl if belt else None,bend=bend)
    rv,rf=C.subdiv(tv,tf,1);assert len(rv)==len(tv2) and [len(f) for f in rf[:50]]==[len(f) for f in tf2[:50]];arms=np.array([[p.bone_head(b+s) for b in('upperarm01.','lowerarm01.','wrist.')] for s in'LR'])
    setpose(p,G,1);out={};Vb=p.verts();cv,cf,cu=mhb.compact(Vb,mhb.faces(['body']));out=dict(full=Vb,bv=cv,bf=cf,tv=tv2,tf=C.tri(tf2),tr=rv,arms=arms)
    if hoodon:
        G2={k:v for k,v in G.items() if k in('off','LL','LR','kL','kR','P')};o=np.array(G.get('off',(0,0,0)),float);G2['L']=np.array(START['L'])+o;G2['R']=np.array(START['R'])+o
        setpose(p,G2,1);v2,_=body_quads(p.verts());nk_=p.bone_head('neck01');sp=p.get('spine01')[:3,:3]@np.array([0,1.,0]);w=np.clip(-((v2-nk_)@sp)/.8+.2,0,1)[:,None]
        hv,hf,pin=hood(p,up=up,**hk);vi=v2+(inflate(v2,bq,.16)-v2)*w
        hv2,hf2=C.sim(hv,hf,[(vi,bq)],frames=45,grow=.05,pin=pin,bend=.45,floor=None)
        out.update(hv=pushout(hv2,tv2,C.tri(tf2)),hf=C.tri(hf2));setpose(p,G,1);p.solve()
    if chas is not None:
        cv_,cf_,pin=chasuble(p,G,**chas);ks=[];st=dict(START);
        for i in range(8):
            t=i/7;G2=dict(G);p_=setpose(p,G2,t)
            if t<1:
                for s_,x in(('L',1),('R',-1)):p.arm(s_,lerp((x*2.0,-1.1,.9),np.array(G[s_],float),t),lerp((x,-.3,-.8),G.get('p'+s_,(x,-.5,-.3)),t))
            v_,_=body_quads(p.verts());ks.append(inflate(v_,bq,.17))
        v3,f3=C.sim(cv_,cf_,[(ks[0],bq)],frames=80,hold=32,grow=.03,keys=ks,pin=pin,bend=.55,floor=None);r3,_=C.subdiv(cv_,cf_,1);setpose(p,G,1);p.solve()
        out.update(cv=pushout(v3,tv2,C.tri(tf2),gap=.08),cf=C.tri(f3),cr=r3)
    if mantle is not None:
        mv,mf=cloak(p,tv2,tf2,**mantle);out.update(mv=mv,mf=C.tri(mf))
    hd=p.get('head');out.update(head=hd,spine=p.get('spine01'))
    if save:np.savez(f'fig_{name}.npz',**out)
    return out,p
if __name__=='__main__':
    build('test',dict(L=(1.2,2.6,3.6),R=(-1.2,2.6,3.6),pL=(1,-.8,-.3),pR=(-1,-.8,-.3),hL=((-.55,.75,.35),(-.6,0,-.8),18),hR=((.55,.75,.35),(.6,0,-.8),18),P=dict(neck01=(8,0,0),head=(8,0,0))))
