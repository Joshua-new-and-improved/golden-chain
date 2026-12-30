# hair, beards, brows: built on the rest-pose head, then moved with the head bone
import numpy as np,mhb
from engine import Mesh,Lines
class Head:
    def __init__(s,V):
        s.V=V;s.J=mhb.joints(V);T=mhb.faces(['body']);hy=7.8
        c=V[T].mean(1);s.T=T[(c[:,1]>6.3)&(np.abs(c[:,0])<1.6)];s.eL=s.J[mhb.SK['bones']['eye.L']['head']];s.eR=s.J[mhb.SK['bones']['eye.R']['head']];s.c=np.array([0,(s.eL[1]+.15),.45])
        s.a=V[s.T[:,0]];s.b=V[s.T[:,1]]-s.a;s.d=V[s.T[:,2]]-s.a;n=np.cross(s.b,s.d);s.n=n/np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-12)
    def ray(s,o,D,out=True):
        """outermost hit from o along each direction; returns points, normals"""
        D=np.atleast_2d(D);D=D/np.linalg.norm(D,axis=1,keepdims=True);P=np.full((len(D),3),np.nan);N=np.zeros((len(D),3));o=np.broadcast_to(o,D.shape)
        for i,(oo,d) in enumerate(zip(o,D)):
            p=np.cross(d,s.d);det=(s.b*p).sum(1);det=np.where(abs(det)<1e-12,1e-12,det);tv=oo-s.a;u=(tv*p).sum(1)/det;q=np.cross(tv,s.b);v=(q@d)/det;t=(s.d*q).sum(1)/det
            m=(u>=-1e-4)&(v>=-1e-4)&(u+v<=1.0001)&(t>0)
            if m.any():
                k=np.flatnonzero(m);j=k[t[k].argmax()] if out else k[t[k].argmin()];P[i]=oo+t[j]*d;N[i]=s.n[j]*np.sign(s.n[j]@d)
        return P,N
    def sph(s,az,el):
        az=np.radians(az);el=np.radians(el);D=np.stack([np.sin(az)*np.cos(el),np.sin(el),np.cos(az)*np.cos(el)],-1);return D
    def front(s,x,y):
        """point on the face at (x,y) seen from the front"""
        x=np.atleast_1d(x).astype(float);y=np.atleast_1d(y).astype(float);o=np.stack([x,y,np.full(len(x),9.)],1);return s.ray(o,np.tile([0,0,-1.],(len(x),1)),out=False)
    def brows(s,up=.17,w=.95,thick=3,arch=.07,n=17,seed=0,grief=0):
        """short overlapping hairs along each brow"""
        r=np.random.default_rng(seed);L=[]
        for sx,e in((1,s.eL),(-1,s.eR)):
            bx=lambda t:e[0]+sx*(-.27+.60*t)*w;by=lambda t:e[1]+up+grief*(1-np.clip(t*1.6,0,1))+arch*np.sin(np.pi*np.clip(t*.85+.12,0,1))-.09*t*t
            for t0 in np.linspace(0,.86,n):
                q=np.linspace(0,1,4);l=.17*(1-.3*t0);h=(.075*(1-t0*.6))*r.uniform(.6,1.1);t=t0+l*q;x=bx(t);y=by(t)-.035*(1-t0)+h*np.sin(q*1.7)*(1-.5*t0);P,N=s.front(x,y)
                if not np.isnan(P).any():L.append(P+N*.02)
        return L
    def lashes(s):
        L=[]
        for g in('helper-l-eyelashes-1','helper-l-eyelashes-2','helper-r-eyelashes-1','helper-r-eyelashes-2'):
            f=[a for a,k in zip(mhb.F0,mhb.G0) if k==g];u=np.unique(np.concatenate(f));P=s.V[u];z=np.sort(P[:,0])
            # the row of root vertices lies nearest the eyeball
            e=s.eL if '-l-' in g else s.eR;d=np.linalg.norm(P-e,axis=1);R=P[d<np.median(d)+1e-6];R=R[np.argsort(R[:,0])];L.append(R+[0,0,.015])
        return L
    def lips(s):return []
    def tonsure(s,n=150,top=38,seed=0,low=None,fringe=12):
        """ring of short hair with a shaved crown"""
        r=np.random.default_rng(seed);L=[]
        for a in np.linspace(-180,180,n,endpoint=False):
            f=abs((a+180)%360-180);a2=a+r.uniform(-1,1);lo=30 if f<48 else (30-(f-48)*1.9 if f<72 else (-14 if f<100 else -38));
            if 72<=f<100:lo=8
            el=np.linspace(top+r.uniform(-1.5,1.5)+ (4 if f<48 else 0),lo+r.uniform(-3,3),7);P,N=s.ray(s.c,s.sph(a2+3*np.sin(np.linspace(0,3,7)+r.uniform(0,6)),el))
            if np.isnan(P).any():continue
            L.append(P+N*np.linspace(.05,.16,7)[:,None])
        t=np.linspace(-180,180,73);P,N=s.ray(s.c,s.sph(t,np.where(np.abs(t)<48,top+4,top)));L.append(P+N*.08);return L
    def beard(s,length=1.2,n=62,seed=0,wave=.10,curl=0,az=84,narrow=.5,must=True,fwd=.25,top0=-33):
        r=np.random.default_rng(seed);A=np.linspace(-az,az,n);q=np.abs(A)/az
        top=np.where(q<.30,top0-6*np.cos(q/.30*np.pi/2),top0+(q-.30)/.70*(12-top0));jaw=-52+q**2*30
        rows=9;hang=12;Pg=[]
        for i,a in enumerate(A):
            el=np.linspace(top[i],min(jaw[i],top[i]-6),rows);P,N=s.ray(s.c,s.sph(np.full(rows,a),el));
            for k in range(rows):
                if np.isnan(P[k]).any():P[k]=P[k-1] if k else s.c;N[k]=N[k-1]
            P=P+N*np.linspace(.03,.22,rows)[:,None];l=length*(1-.55*q[i]**1.5);t=np.linspace(0,1,hang+1)[1:]
            e=P[-1];H=e+np.stack([-e[0]*narrow*t**1.6,-l*t,fwd*l*np.sin(t*np.pi*.55)*(1-q[i]*.8)],1);Pg.append(np.vstack([P,H]))
        G=np.array(Pg);m,k=G.shape[:2];idx=np.arange(m*k).reshape(m,k);F=np.concatenate([np.stack([idx[:-1,:-1],idx[1:,:-1],idx[1:,1:]],-1).reshape(-1,3),np.stack([idx[:-1,:-1],idx[1:,1:],idx[:-1,1:]],-1).reshape(-1,3)])
        L=[]
        for i in range(m):
            ph=r.uniform(0,6.28);t=np.linspace(0,1,k*2);u=np.linspace(0,k-1,k*2);b=G[i];p=np.stack([np.interp(u,np.arange(k),b[:,c]) for c in range(3)],1)
            am=wave*np.clip(t*2-.4,0,1);p=p+np.stack([am*np.sin(9*t+ph),0*t,.10+.04*np.sin(7*t+ph)],1);e=r.integers(int(k*1.5),k*2);st=r.integers(0,4);p=p[st:e]
            if curl:
                c0=p[-1];th=np.linspace(0,4.2,9);R=curl*(1-th/6);sg=np.sign(np.sin(ph)) or 1;p=np.vstack([p,c0+np.stack([sg*(R*np.sin(th)),-R*(1-np.cos(th))*.9,0*th],1)])
            L.append(p)
        if must:
            for sx in(1,-1):
                for j in range(9):
                    t=np.linspace(0,1,8);y0=s.eL[1]-.80-.025*j;x=sx*(.03+.02*j+.62*t);y=y0-.06*t-.38*t**2-.015*j;P,N=s.front(x,y)
                    if not np.isnan(P).any():L.append(P+N*.08+np.stack([0*t,0*t,.05+0*t],1))
        return Mesh(G.reshape(-1,3),F,sugg=False,crease=None,border=False),L
    def long(s,length=2.6,n=110,seed=0,a0=50,wave=.07,off=.16,part=True,back=.0,spread=.12):
        """long hair falling from a centre parting"""
        r=np.random.default_rng(seed);A=np.linspace(a0,360-a0,n);rows=10;hang=12;Pg=[]
        for a in A:
            f=min(a,360-a);sg=1 if a<180 else -1;lo=-4 if f<100 else -30;sw=np.linspace(0,1,rows);q=np.clip((f-a0)/(125-a0),0,1)
            # each strand leaves the parting that runs from the forehead to the crown
            e0=47+41*q**.8;az0=3+(f-3)*np.clip((q-.92)/.08,0,1);el=e0+(lo-e0)*sw**1.25;az=sg*(az0+(f-az0)*(np.sin(sw*np.pi/2)**.75));P,N=s.ray(s.c,s.sph(az,el))
            for k in range(rows):
                if np.isnan(P[k]).any():P[k]=P[k-1];N[k]=N[k-1]
            P=P+N*np.linspace(off*.5,off*1.5,rows)[:,None];t=np.linspace(0,1,hang+1)[1:];e=P[-1];o=np.array([e[0],0,e[2]-.45]);o/=np.linalg.norm(o)+1e-9
            H=e+np.stack([o[0]*spread*length*t**1.5,-length*t*(1 if f>75 else .92),o[2]*spread*length*t**1.5-back*t],1);Pg.append(np.vstack([P,H]))
        G=np.array(Pg);m,k=G.shape[:2];idx=np.arange(m*k).reshape(m,k);F=np.concatenate([np.stack([idx[:-1,:-1],idx[1:,:-1],idx[1:,1:]],-1).reshape(-1,3),np.stack([idx[:-1,:-1],idx[1:,1:],idx[:-1,1:]],-1).reshape(-1,3)])
        L=[]
        for i in range(m):
            ph=r.uniform(0,6.28);t=np.linspace(0,1,k*2);u=np.linspace(0,k-1,k*2);p=np.stack([np.interp(u,np.arange(k),G[i][:,c]) for c in range(3)],1);am=wave*np.clip(t*2-.3,0,1);d=p-s.c;d[:,1]=0;d/=np.linalg.norm(d,axis=1,keepdims=True)+1e-9
            tg=np.stack([d[:,2],0*t,-d[:,0]],1);p=p+tg*(am*np.sin(10*t+ph*.35+i*.12))[:,None]+d*(.05+.03*np.sin(8*t+ph))[:,None];L.append(p[:r.integers(int(k*1.6),k*2)])
        return Mesh(G.reshape(-1,3),F,sugg=False,crease=None,border=False),L
