# MakeHuman (CC0 assets) body: base mesh + targets + pose by linear blend skinning
import numpy as np,json,os
R='/home/claude/vid/mh/repo/makehuman/data/'
def load_obj(p):
    V=[];F=[];G=[];g=''
    for l in open(p):
        if l.startswith('v '):V.append([float(x) for x in l.split()[1:4]])
        elif l.startswith('g '):g=l[2:].strip()
        elif l.startswith('f '):F.append([int(x.split('/')[0])-1 for x in l.split()[1:]]);G.append(g)
    return np.array(V),F,np.array(G)
V0,F0,G0=load_obj('/home/claude/vid/mh/base.obj')
def target(p,w,V):
    for l in open(R+'targets/'+p+'.target'):
        if l[0]=='#' or not l.strip():continue
        a=l.split();V[int(a[0])]+=w*np.array([float(x) for x in a[1:4]])
def shape(male=1,age='young',old=0.0,muscle='averagemuscle',weight='averageweight',extra=()):
    V=V0.copy();s='male' if male else 'female'
    for ag,w in ((age,1-old),('old',old)):
        if w>0:
            target(f'macrodetails/universal-{s}-{ag}-{muscle}-{weight}',w,V);target(f'macrodetails/caucasian-{s}-{ag}',w,V)
    for p,w in extra:target(p,w,V)
    return V
SK=json.load(open(R+'rigs/default.mhskel'));WT=json.load(open(R+'rigs/default_weights.mhw'))['weights']
def joints(V):return {k:V[i].mean(0) for k,i in SK['joints'].items()}
def rot(ax,ang):
    ax=np.asarray(ax,float);ax/=np.linalg.norm(ax);a=np.radians(ang);K=np.array([[0,-ax[2],ax[1]],[ax[2],0,-ax[0]],[-ax[1],ax[0],0]])
    return np.eye(3)+np.sin(a)*K+(1-np.cos(a))*K@K
def euler(e):return rot([0,1,0],e[1])@rot([1,0,0],e[0])@rot([0,0,1],e[2])
def pose(V,P):
    """P: bone -> (rx,ry,rz) degrees about world axes in the rest pose, inherited by children"""
    J=joints(V);B=SK['bones'];M={}
    def get(b):
        if b in M:return M[b]
        d=B[b];p=d['parent'];G=np.eye(4) if not p else get(p)
        L=np.eye(4)
        if b in P:
            r=P[b];r=euler(r) if not isinstance(r,np.ndarray) else r
            h=J[d['head']];L[:3,:3]=r;L[:3,3]=h-r@h
        M[b]=G@L;return M[b]
    S=np.zeros((len(V),4,4));W=np.zeros(len(V))
    for b,l in WT.items():
        g=get(b);l=np.array(l)
        if len(l)==0:continue
        i=l[:,0].astype(int);w=l[:,1];S[i]+=w[:,None,None]*g;W[i]+=w
    z=W<1e-6;S[z]=np.eye(4);W[z]=1;S/=W[:,None,None]
    Vh=np.c_[V,np.ones(len(V))];out=np.einsum('nij,nj->ni',S,Vh)[:,:3]
    JP={k:(M.get(b) if False else None) for k,b in ()}
    def jp(name,bone):return (get(bone)@np.r_[J[name],1])[:3]
    return out,jp
def faces(groups):
    s=np.isin(G0,groups);T=[]
    for f,k in zip(F0,s):
        if k:
            for i in range(1,len(f)-1):T.append([f[0],f[i],f[i+1]])
    return np.array(T)
def compact(V,F):
    u,i=np.unique(F,return_inverse=True);return V[u],i.reshape(F.shape),u
if __name__=='__main__':
    print(len(V0),set(G0.tolist())and len(set(G0)));print([ (k,d['parent']) for k,d in SK['bones'].items() if not any(c in k for c in('toe','finger','oris','orb','levator','risor','zyg','front','temp','mental','plat','metac'))])
    J=joints(shape());print({k:np.round(v,2) for k,v in list(J.items())[:0]});V=shape();print(V.min(0),V.max(0))
