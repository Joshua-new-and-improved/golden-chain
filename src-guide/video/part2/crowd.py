from kit import *
from engine import contours,suggestive
from t4 import A
_C={}
def fig(n):
    if n not in _C:_C[n]=A[n](False)
    return _C[n]
def handpos(O,s='L'):
    k=(np.abs(mhb.V0[:,0])>4.55)&((mhb.V0[:,0]>0)==(s=='L'));return O['_full'][k].mean(0)
def headM(O):
    c=O['_head'][:3,:3]@np.array([0,7.95,.42])+O['_head'][:3,3];M=np.eye(4);M[:3,:3]=O['_head'][:3,:3];M[:3,3]=c;return M
def freeze2(O,az=0,el=40,name='',drop=('f_iris','f_pupil','f_fold','f_soft','ball','f_nose'),helm=False):
    """distant figure: only the lines seen from one side, plus a coarse body that hides what is behind"""
    p=f'fz_{name}_{int(az)}_{int(el)}.pkl'
    if name and os.path.exists(p):return pickle.load(open(p,'rb'))
    a,e=np.radians(az),np.radians(el);view=np.array([np.sin(a)*np.cos(e),np.sin(e),np.cos(a)*np.cos(e)])*60+[0,9,0];cam=Cam(view,(0,9,0),26);cp=view.astype(np.float32)
    obj=[(k,o) for k,o in O.items() if k[0]!='_' and k not in drop];Z=np.full((cam.H,cam.W),1e9,np.float32);G={0:([],[],[]),1:([],[],[])};MV=[];MF=[];n=0
    for k,o in obj:
        if isinstance(o,Mesh):raster(cam.proj(o.V),o.F,Z);MV.append(o.V);MF.append(o.F+n);n+=len(o.V)
    def vis(a,b):
        m=cam.proj((a+b)/2);x=np.clip(m[:,0].astype(int),1,cam.W-2);y=np.clip(m[:,1].astype(int),1,cam.H-2);z=np.max([Z[y+i,x+j] for i in(-1,0,1) for j in(-1,0,1)],0);return m[:,2]<z*1.004
    def add(g,a,b,i):
        k=vis(a,b);G[g][0].append(a[k]);G[g][1].append(b[k]);G[g][2].append(np.broadcast_to(i,k.shape)[k])
    for k,o in obj:
        g=1 if k in('hair','beard','must','orn','corn') else 0
        if isinstance(o,Mesh):
            if o.con and not o.hard:a,b=contours(o.V,o.N,o.F,cam.proj(o.V),cp);add(g,a,b,1.)
            if o.sugg:a,b,s=suggestive(o.V,o.N,o.II,o.F,cam.proj(o.V),cp,np.float32(o.sthr*1.5),np.float32(o.sndv));k_=s>.3;add(g,a[k_],b[k_],.45)
            if len(o.border):add(g,o.V[o.border[:,0]],o.V[o.border[:,1]],1.)
        else:
            q=2 if k in('hair','beard') else 1;add(g,o.A,o.B,.45 if k in('hair','beard') else .7)
    v=np.concatenate(MV);f=np.concatenate(MF);C.reset();ob=C.obj('x',v,f);m=ob.modifiers.new('r','REMESH');m.mode='VOXEL';m.voxel_size=.055;m2=ob.modifiers.new('d','DECIMATE');m2.ratio=.08;V,F=C.ev(ob);F=C.tri(F);c=V.mean(0);oc=Mesh((V-c)*.975+c,F,sugg=False,crease=None,border=False);oc.con=False;R=[oc]
    for g,col in((0,G1),(1,ORN)):
        if not G[g][0]:G[g]=([np.zeros((1,3))],[np.zeros((1,3))],[np.zeros(1)])
        L=Lines([]);L.A=np.concatenate(G[g][0]).astype(np.float32);L.B=np.concatenate(G[g][1]).astype(np.float32);L.ei=np.concatenate(G[g][2]).astype(np.float32);L.color=np.array(col,np.float32);L.bias=.02;L.w=2.2;L.e=1.;R.append(L)
    if name:pickle.dump(R,open(p,'wb'))
    return R
def fz(R,M,e=1.,w=2.0,color=None):
    oc,a,b=R;o=[oc.moved(M)]
    for l,k in((a,1.),(b,.8)):
        q=l.moved(M);q=q.style(ei=l.ei*e*k,w=w*k,color=q.color if color is None else np.array(color,np.float32));o.append(q)
    return o
@cache
def soldier(kind='guard',color=RED,e=.95):
    O=fig(kind);L=put2(O,color=color,e=e*.85,drop=('hair','shell','f_brow','f_lid','f_iris','f_pupil','f_soft','f_fold','f_lip','beard','ball'));H=headM(O);H=H@T(0,.28,-.10,s=.98);L+=[o.moved(H) for o in helmet(color,e)]
    hl=handpos(O,'L');hr=handpos(O,'R');L+=[o.moved(T(hl[0]+.35,hl[1]-.2,hl[2]+.65,ry=22)) for o in shield(color,e)]
    for s in(-1,1):   # leggings and laced boots
        k=((mhb.V0[:,0]>0)==(s>0))&(O['_full'][:,1]<.9);q=O['_full'][k];x=q[:,0].mean();zc=(q[:,2].min()+q[:,2].max())/2;an=q[:,2].min()+.55;L.append(lathe([(.58,.6),(.56,1.4),(.74,3.0),(.76,5.4)],n=24,c=(x,0,an+.1),color=color,e=e,w=2.2,crease=None));U_,V_=np.meshgrid(np.linspace(0,2*np.pi,25),np.linspace(0,np.pi,15),indexing='ij');G=np.stack([x+s*.08+.58*np.sin(V_)*np.cos(U_)*(1-.25*np.cos(V_)),.42+.5*np.sin(V_)*np.sin(U_)*(1-.35*np.cos(V_)),zc+1.42*np.cos(V_)],-1);m=grid_mesh(G,sugg=False,border=False,color=color,e=e,w=2.2);v=(m.N*(m.V-m.V.mean(0))).sum();m=m if v>0 else grid_mesh(G[::-1],sugg=False,border=False,color=color,e=e,w=2.2);L.append(m)
        L.append(ln([ring(.60+.02*j,.9+.42*j,20,c=(x,0,an+.1)) for j in range(5)],color,e*.7,1.6,.02))
    if kind=='guard':L+=[o.moved(T(hr[0],0,hr[2]+.05)) for o in spear(23,color,e)]
    else:
        d=np.array([-.05,1,.28]);d/=np.linalg.norm(d);x=np.cross(d,[0,0,1.]);x/=np.linalg.norm(x);M=np.eye(4);M[:3,:3]=np.stack([x,d,np.cross(x,d)],1);M[:3,3]=hr-d*1.6;L+=[lathe([(.18,0),(.22,2),(.30,4.2),(.62,4.6),(.72,5.6),(.4,5.65)],n=14,color=color,e=e,w=2).moved(M)];tip=hr+d*4.1
        return L,tip
    return L,None

def lite(n,ratio=.22):
    """light version of a figure for scenes with many people"""
    p=f'lt_{n}.pkl'
    if os.path.exists(p):return pickle.load(open(p,'rb'))
    if n[:2]=='s_':
        L,tip=soldier(n[2:]);O={f'x{i}':o for i,o in enumerate(L)}
    else:O=dict(fig(n));tip=None
    R={}
    for k,o in O.items():
        if k[0]=='_' or k in('ball','f_iris','f_pupil','f_fold','f_soft','f_nose','f_lip','must','bshell'):continue
        if isinstance(o,Mesh) and not o.hard and len(o.V)>2500:
            C.reset();ob=C.obj('x',o.V,o.F);m=ob.modifiers.new('d','DECIMATE');m.ratio=ratio;V,F=C.ev(ob);q=Mesh(V,C.tri(F),border=len(o.border)>0)
            for a in('con','color','e','w'):setattr(q,a,getattr(o,a))
            q.sthr=.62;q.sndv=.2;q.sminl=70;q.minl=30;q.jump=.7;q.ec=o.e;R[k]=q
        elif isinstance(o,Lines) and k in('hair','beard'):
            P,off,cl,_=polys(o);o=Lines([P[a:b][::3] for i,(a,b) in enumerate(zip(off[:-1],off[1:])) if i%4 in(0,3)],color=o.color,e=o.e,w=o.w,bias=.02);R[k]=o
        else:R[k]=o
    if n=='orant':R.pop('hair',None);R['orn']=R['orn'].style(bias=.0008)
    R={'_tip':tip,**R};pickle.dump(R,open(p,'wb'));return R
