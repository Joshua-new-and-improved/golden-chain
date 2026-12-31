# finished, ornamented figures for the new renderer; floor at y=0
import pickle,os
from ink import *
from face import *
from cloth2 import *
from actors import sub_body,settle,FL
from props import GOLD,PALE,AMB,DIM,SLATE,WHITE
import cast,cloth as C
G1=(1,.74,.27);HAIR=(1,.56,.16);ORN=(1,.60,.20);RED=(1,.25,.14);TEAL=(.30,.72,.86)
STY=dict(lid=(3.2,1.1,18),soft=(1.7,.62,20),iris=(2.0,.95,0),pupil=(2.6,1.2,0),brow=(3.0,1.05,40),nose=(2.2,.85,22),lip=(2.8,1.0,40),fold=(1.6,.55,40))
U_='expression/units/caucasian/'
LADY=lambda a:(33 if abs(a)<50 else 33-(abs(a)-50)*1.1 if abs(a)<70 else -20)
def bake2(name,src,kind,hair='roman',beard=None,ex=(),face={},orn=None,capeorn=None,parts=('head','hands','feet'),lev=1,over=False):
    p=f'a2_{name}.pkl'
    if os.path.exists(p) and not over and os.path.getmtime(p)>os.path.getmtime(f'fig_{src}.npz'):return pickle.load(open(p,'rb'))
    C.reset();d=np.load(f'fig_{src}.npz');R=cast.body(kind);M=d['head'].copy();full=d['full'];O={}
    if ex:
        R2=R.copy()
        for q,w in ex:mhb.target(U_+q,w,R2)
        full=full+(R2-R)@M[:3,:3].T;R=R2
    v,f=sub_body(kind,full,parts,lev);b=Mesh(v,f,border=False);b.sthr=1.3;b.sndv=.2;b.sminl=60;b.bias=.003;O['body']=b;mv=lambda o:o.moved(M)
    if 'head' in parts:
        H=Face(R);O['ball']=mv(H.eyeball());FT=H.features(**face)
        for k,L in FT.items():
            w,e,t=STY[k];l=Lines(L,color=PALE if k in('brow','pupil') else G1,w=w,e=e,bias=.0012 if k in('iris','pupil') else .010 if k=='brow' else .006);l.tap=t;O['f_'+k]=mv(l)
        if hair=='roman':O['shell']=mv(H.shell(ROMAN,.13));l=Lines(H.locks(ROMAN,size=.36,n=190),color=HAIR,w=2.0,e=.85,bias=.010);l.tap=16;O['hair']=mv(l)
        if hair=='veil':O['shell']=mv(H.shell(LADY,.16));S=[]
        if hair=='veil':
            for a in np.linspace(3,72,16):
                for s in(1,-1):
                    q=np.linspace(0,1,14);P,N=H.ray(H.c,H.sph(s*(a*.35+q*(a*.65+22)),62-q*42-a*.10));
                    if not np.isnan(P).any():S.append(P+N*.17)
            l=Lines(S,color=HAIR,w=1.8,e=.8,bias=.012);l.tap=20;O['hair']=mv(l)
        top=lambda a:(-33-6*np.cos(min(abs(a)/84/.30,1)*np.pi/2) if abs(a)/84<.30 else -33+(abs(a)/84-.30)/.70*45);lo=lambda a:-66+abs(a)*.42
        if beard=='short':
            A=np.linspace(-84,84,40);G=np.array([[(lambda q:q[0][0]+q[1][0]*.10)(H.ray(H.c,H.sph(a,e))) for e in np.linspace(lo(a),top(a),7)] for a in A]);G=np.where(np.isnan(G),0,G)
            from props import grid_mesh
            m=grid_mesh(G,sugg=False,border=False);m.con=False;O['bshell']=mv(m);l=Lines(H.locks(lo,top,az=(-84,84),size=.30,down=True,seed=3,off=.11,curl=4.6),color=HAIR,w=2.0,e=.85,bias=.012);l.tap=16;O['beard']=mv(l)
            l=Lines(H.pf([(.02,7.60),(.12,7.60),(.22,7.52),(.30,7.40)],off=.05)+H.pf([(.02,7.63),(.13,7.635),(.24,7.56),(.33,7.43)],off=.05)+H.pf([(.03,7.575),(.11,7.572),(.19,7.51),(.26,7.41)],off=.05),color=HAIR,w=2.0,e=.85,bias=.012);l.tap=20;O['must']=mv(l)
        if beard=='long':
            m,L=H.beard(length=1.25,wave=.075,curl=.075,seed=4,n=40,narrow=.45);m.con=False;O['bshell']=mv(m);l=Lines([smooth(x,3) for x in L],color=HAIR,w=2.2,e=.85,bias=.02);l.tap=14;O['beard']=mv(l)
    t=Mesh(tidy(d['tv'],d['tf'],8),d['tf']);t.sthr=.34;t.sndv=.16;t.jump=.7;O['tunic']=t
    if orn is not None and 'tr' in d:l=Lines(tunic_ornament(d,*orn),color=ORN,w=1.9,e=.80,bias=.004);O['orn']=l
    if 'cv' in d:
        c=Mesh(tidy(d['cv'],d['cf'],8),d['cf']);c.sthr=.34;c.sndv=.16;c.jump=.7;O['cape']=c
    if 'hv' in d:h=Mesh(tidy(settle(d,M),d['hf'],6),d['hf']);h.sthr=.34;h.sndv=.16;h.jump=.7;O['hood']=h
    if 'mv' in d:h=Mesh(tidy(d['mv'],d['mf'],8),d['mf']);h.sthr=.36;h.sndv=.16;h.jump=.7;O['mantle']=h
    if 'mv' in d and capeorn is not None:O['corn']=Lines(edge_band(O['mantle'].V,O['mantle'].F,*capeorn),color=ORN,w=1.9,e=.9,bias=.004)
    T0=T(0,-FL,0);O={k:o.moved(T0) for k,o in O.items()};O['_head']=T0@M;O['_arms']=d['arms'] if 'arms' in d else None;O['_full']=full-[0,FL,0];pickle.dump(O,open(p,'wb'));return O
def smooth(x,n=2):
    x=x.copy()
    for _ in range(n):x[1:-1]=.25*x[:-2]+.5*x[1:-1]+.25*x[2:]
    return x
def put2(O,M=np.eye(4),e=1.,w=3.0,color=G1,hc=None,orn=1.,drop=()):
    """place a figure; the whole figure can be tinted (color) and dimmed (e)"""
    L=[];tint=color!=G1
    for k,o in O.items():
        if k[0]=='_' or k in drop:continue
        o=o.moved(M)
        if isinstance(o,Mesh):
            if k in('shell','ball','bshell'):L.append(o);continue
            o=o.style(e=1.12*e,w=w,color=color);o.ec=o.e
        else:o=o.style(e=o.e*e*(orn if k in('orn','corn') else 1),w=o.w*w/3.0,color=(np.array(color,np.float32) if tint else o.color));o.tap=getattr(o,'tap',0)
        L.append(o)
    return L
