import numpy as np,mhb
from mhb import rot,euler,joints,SK,WT
def nz(a):a=np.asarray(a,float);return a/np.linalg.norm(a)
def frame(d,n):
    d=nz(d);n=np.asarray(n,float);n=nz(n-d*(n@d));return np.stack([d,n,np.cross(d,n)],1)
class Poser:
    def __init__(s,V):s.V=V;s.J=joints(V);s.P={};s.W={};s.off=np.zeros(3)
    def j(s,bone,end='head'):return s.J[SK['bones'][bone][end]]
    def solve(s):
        B=SK['bones'];M={}
        def get(b):
            if b in M:return M[b]
            d=B[b];p=d['parent'];G=np.eye(4) if not p else get(p);L=np.eye(4);r=None
            if not p:G[:3,3]=s.off
            if b in s.W:r=G[:3,:3].T@s.W[b]
            elif b in s.P:r=s.P[b] if isinstance(s.P[b],np.ndarray) else euler(s.P[b])
            if r is not None:h=s.J[d['head']];L[:3,:3]=r;L[:3,3]=h-r@h
            M[b]=G@L;return M[b]
        s.get=get;return get
    def at(s,joint,bone):return (s.solve()(bone)@np.r_[s.J[joint],1])[:3]
    def bone_head(s,b):return s.at(SK['bones'][b]['head'],SK['bones'][b]['parent'] or b)
    def limb(s,up,lo,end,target,pole):
        """two-bone IK: up/lo bone names; end = joint at the wrist/ankle; pole = direction the elbow/knee points"""
        a=s.j(up);b=s.j(lo);c=s.j(end);A=s.bone_head(up);t=np.asarray(target,float);l1=np.linalg.norm(b-a);l2=np.linalg.norm(c-b)
        v=t-A;d=min(np.linalg.norm(v),(l1+l2)*.999);v=nz(v);t=A+v*d
        x=(l1*l1-l2*l2+d*d)/(2*d);h=np.sqrt(max(l1*l1-x*x,0));p=np.asarray(pole,float);p=nz(p-v*(p@v));E=A+v*x+p*h
        n0=np.cross(b-a,c-b)
        if np.linalg.norm(n0)<.05*l1*l2:n0=np.cross(b-a,s.hint(up))
        n1=np.cross(E-A,t-E)
        s.W[up]=frame(E-A,n1)@frame(b-a,n0).T;s.W[lo]=frame(t-E,n1)@frame(c-b,n0).T;return E,t
    def hint(s,up):return np.array([0,0,1.]) if 'arm' in up else np.array([0,0,-1.])
    def arm(s,side,target,pole):return s.limb('upperarm01.'+side,'lowerarm01.'+side,'wrist.'+side,target,pole)
    def leg(s,side,target,pole):return s.limb('upperleg01.'+side,'lowerleg01.'+side,'foot.'+side,target,pole)
    def palm(s,side):
        w=s.j('wrist.'+side);m=s.j('finger3-1.'+side);i=s.j('finger2-1.'+side);p=s.j('finger5-1.'+side);d=nz(m-w);n=nz(np.cross(d,i-p));n=n if side=='L' else -n
        return d,n
    def hand(s,side,fingers,palm,curl=10,spread=0,thumb=0):
        """fingers: world direction of the hand; palm: world direction the palm faces"""
        d,n=s.palm(side);s.PN=n
        R=frame(fingers,palm)@frame(d,n*s.sgn(side)).T;s.W['wrist.'+side]=R
        for f in range(2,6):
            c=curl if np.isscalar(curl) else curl[f-2]
            for k in(1,2,3):
                b=f'finger{f}-{k}.{side}';h=s.j(b);t=s.j(b,'tail');ax=np.cross(nz(t-h),n*s.sgn(side));s.P[b]=rot(ax,c*(1 if k>1 else .8))
        if thumb:
            for k in(2,3):
                b=f'finger1-{k}.{side}';h=s.j(b);t=s.j(b,'tail');ax=np.cross(nz(t-h),n*s.sgn(side));s.P[b]=rot(ax,thumb)
    def sgn(s,side):return getattr(s,'ps',1)
    def verts(s):
        get=s.solve();V=s.V;S=np.zeros((len(V),4,4));W=np.zeros(len(V))
        for b,l in WT.items():
            l=np.array(l)
            if len(l)==0:continue
            i=l[:,0].astype(int);w=l[:,1];np.add.at(S,i,w[:,None,None]*get(b));np.add.at(W,i,w)
        z=W<1e-6;S[z]=np.eye(4);W[z]=1;S/=W[:,None,None];return np.einsum('nij,nj->ni',S,np.c_[V,np.ones(len(V))])[:,:3]
if __name__=='__main__':
    V=mhb.shape();p=Poser(V)
    for b in('upperarm01.L','lowerarm01.L','wrist.L','upperleg01.L','lowerleg01.L','foot.L','head','neck01','spine05','spine01','finger3-1.L','finger1-1.L'):print(b,np.round(p.j(b),2),np.round(p.j(b,'tail'),2))
    print('palm L',p.palm('L'),'R',p.palm('R'))
