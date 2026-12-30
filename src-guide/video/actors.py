# finished figures: robe, hands, head, hair -> list of drawable objects with the floor at y=0
import numpy as np,pickle,os,mhb
from engine import *
from hair import Head
from props import *
FL=-8.45
U_='expression/units/caucasian/'
GRIEF=[(U_+'mouth-depression',.75),(U_+'mouth-corner-puller',-.35),(U_+'eyebrows-left-inner-up',.8),(U_+'eyebrows-right-inner-up',.8)]
def sub_body(kind,full,parts,lev=1):
    import cloth as C
    V=mhb.V0 if False else None
    import cast
    R=cast.body(kind) if isinstance(kind,str) else kind;q=[tuple(f) for f,g in zip(mhb.F0,mhb.G0) if g=='body'];c=np.array([R[list(f)].mean(0) for f in q]);k=np.zeros(len(q),bool)
    if 'head' in parts:k|=(c[:,1]>6.25)&(np.abs(c[:,0])<1.7)
    if 'hands' in parts:k|=np.abs(c[:,0])>4.45
    if 'feet' in parts:k|=c[:,1]<-7.0
    F=[f for f,a in zip(q,k) if a];v,f=C.cut(full,F,np.ones(len(full),bool));
    if lev:v,f=C.subdiv(v,f,lev)
    return v,C.tri(f)
def bake(name,src,kind,beard=None,hair=None,parts=('head','hands','feet'),shut=False,hk={},brow=True,hoodup=True,lev=1):
    import cast,cloth as C
    p=f'act_{name}.pkl'
    if os.path.exists(p) and os.path.getmtime(p)>os.path.getmtime(f'fig_{src}.npz'):return pickle.load(open(p,'rb'))
    C.reset();d=np.load(f'fig_{src}.npz');R=cast.body(kind);full=d['full']
    M=d['head'].copy()
    if shut:
        R2=R.copy()
        for q,w in cast.eyes_shut(1)+GRIEF:mhb.target(q,w,R2)
        dl=(R2-R);full=full+dl@M[:3,:3].T;R=R2
    H=Head(R);tr=lambda L:[x@M[:3,:3].T+M[:3,3] for x in L];O={}
    v,f=sub_body(kind,full,parts,lev);b=Mesh(v,f,border=False);b.sthr=.7;b.sndv=.16;O['body']=b
    if 'head' in parts:
        if brow:O['brow']=Lines(tr(H.brows(up=.17,thick=3,arch=.06,grief=.16 if shut else 0)),w=2.2,color=PALE,e=1)
        O['lash']=Lines(tr(H.lashes()),w=1.8,color=GOLD,e=.9)
        if beard:m,L=H.beard(**beard);m.con=False;O['beardm']=m.moved(M);O['beard']=Lines(tr([sm(x) for x in L]),w=1.5,color=AMB,e=.62)
        if hair=='tonsure':O['hair']=Lines(tr(H.tonsure(**hk)),w=1.5,color=AMB,e=.6)
        if hair=='long':m,L=H.long(**hk);m.con=False;O['hairm']=m.moved(M);O['hair']=Lines(tr([sm(x) for x in L]),w=1.5,color=AMB,e=.6)
    for k,n in(('t','tunic'),('h','hood'),('m','mantle')):
        if k+'v' in d:m=Mesh(settle(d,M) if k=='h' else d[k+'v'],d[k+'f']);m.sthr=.42;m.sndv=.14;O[n]=m
    T0=T(0,-FL,0);O={k:o.moved(T0) for k,o in O.items()};O['_head']=T0@M
    pickle.dump(O,open(p,'wb'));return O
def settle(d,M,mx=.38):
    """let the cape lie on the shoulders: pull in whatever stands too far off the robe"""
    from scipy.spatial import cKDTree
    V=d['hv'].astype(float).copy();T_=d['tv'];F=d['hf'];t=cKDTree(T_);chin=(M@np.array([0,6.9,.4,1.]))[:3];up=M[:3,:3]@np.array([0,1.,0]);w=np.clip(((chin-V)@up-.1)/.8,0,1)
    E=np.unique(np.sort(np.concatenate([F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]]),1),axis=0);c=np.zeros(len(V));np.add.at(c,E[:,0],1);np.add.at(c,E[:,1],1)
    for _ in range(12):
        r,i=t.query(V,k=5);p=T_[i].mean(1);dl=V-p;l=np.linalg.norm(dl,axis=1);k=np.where(l>mx,mx/np.maximum(l,1e-6),1);V+=((p+dl*k[:,None])-V)*(w*.6)[:,None]
        A=np.zeros_like(V);np.add.at(A,E[:,0],V[E[:,1]]);np.add.at(A,E[:,1],V[E[:,0]]);A/=c[:,None];V+=(A-V)*(w*.35)[:,None]
    import figs;return figs.pushout(V.astype(np.float32),T_,d['tf'],gap=.12)
def sm(x,n=2):
    x=x.copy()
    for _ in range(n):x[1:-1]=.25*x[:-2]+.5*x[1:-1]+.25*x[2:]
    return x
def put(O,M=np.eye(4),e=1.,w=2.6,color=GOLD,over={}):
    """place a figure; e scales brightness, w = main line width"""
    L=[]
    for k,o in O.items():
        if k[0]=='_':continue
        o=o.moved(M);ov=over.get(k,{})
        if isinstance(o,Mesh):
            if k in('beardm','hairm'):L.append(o);continue
            o=o.style(e=ov.get('e',1.)*e,w=ov.get('w',w),color=ov.get('color',color));o.ec=o.e
        else:o=o.style(e=o.e*e*ov.get('e',1.),color=ov.get('color',o.color),w=o.w*w/2.6)
        L.append(o)
    return L
def freeze(O,view=(0,9,60),tgt=(0,9,0),sthr=.5,drop=()):
    """far-away version: the lines seen from one side as fixed 3D strokes, plus a coarse body that hides what is behind"""
    import bpy,cloth as C
    cp=np.array(view,np.float32);A=[];B=[];I=[];MV=[];MF=[];n=0
    cam=Cam(view,tgt,30);obj=[o for k,o in O.items() if k[0]!='_' and k not in drop];Z=np.full((cam.H,cam.W),1e9,np.float32)
    for o in obj:
        if isinstance(o,Mesh):raster(cam.proj(o.V),o.F,Z);MV.append(o.V);MF.append(o.F+n);n+=len(o.V)
    def vis(a,b):
        m=cam.proj((a+b)/2);x=np.clip(m[:,0].astype(int),1,cam.W-2);y=np.clip(m[:,1].astype(int),1,cam.H-2);z=np.max([Z[y+i,x+j] for i in(-1,0,1) for j in(-1,0,1)],0);return m[:,2]<z*1.004
    for o in obj:
        if isinstance(o,Mesh):
            if o.con and not o.hard:
                a,b=contours(o.V,o.N,o.F,cam.proj(o.V),cp);k=vis(a,b);A.append(a[k]);B.append(b[k]);I.append(np.full(k.sum(),1.))
            if o.sugg:
                a,b,s=suggestive(o.V,o.N,o.II,o.F,cam.proj(o.V),cp,np.float32(o.sthr),np.float32(o.sndv));k=vis(a,b)&(s>.25);A.append(a[k]);B.append(b[k]);I.append(s[k]*.6)
            if len(o.border):a,b=o.V[o.border[:,0]],o.V[o.border[:,1]];k=vis(a,b);A.append(a[k]);B.append(b[k]);I.append(np.full(k.sum(),1.))
        else:k=vis(o.A,o.B);A.append(o.A[k]);B.append(o.B[k]);I.append(np.full(k.sum(),o.e))
    A=np.concatenate(A);B=np.concatenate(B);I=np.concatenate(I).astype(np.float32)
    v=np.concatenate(MV);f=np.concatenate(MF);C.reset();ob=C.obj('x',v,f);m=ob.modifiers.new('r','REMESH');m.mode='VOXEL';m.voxel_size=.055;m2=ob.modifiers.new('d','DECIMATE');m2.ratio=.10;V,F=C.ev(ob);F=C.tri(F)
    c=V.mean(0);oc=Mesh((V-c)*.975+c,F,sugg=False,crease=None,border=False);oc.con=False
    L=Lines([]);L.A=A.astype(np.float32);L.B=B.astype(np.float32);L.ei=I;L.bias=.02;return L,oc
