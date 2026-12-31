# drawn faces: lids, irises, brows, nose, lips, folds, ears; comma-shaped locks for hair and beards
import numpy as np,mhb,cloth as C
from engine import Mesh,Lines
from hair import Head
def spl(P,n=24):
    from scipy.interpolate import splprep,splev
    P=np.asarray(P,float);k=min(3,len(P)-1);t,_=splprep(P.T,s=0,k=k);return np.stack(splev(np.linspace(0,1,n),t),1)
class Face(Head):
    def pf(s,P,n=24,off=.012,mir=True):
        """curve drawn on the face from control points (x,y) seen from the front, and its mirror image"""
        o=[]
        for sx in((1,-1) if mir else (1,)):
            q=spl(P,n);p,N=s.front(sx*q[:,0],q[:,1]);ok=~np.isnan(p).any(1)
            if ok.sum()>3:
                p=p[ok];z=p[:,2].copy()
                for _ in range(3):z[1:-1]=.25*z[:-2]+.5*z[1:-1]+.25*z[2:]
                p[:,2]=np.maximum(z,p[:,2])+off;o.append(p)
        return o
    def lids(s):
        U=[];L=[]
        for g in('helper-l-eyelashes-1','helper-l-eyelashes-2','helper-r-eyelashes-1','helper-r-eyelashes-2'):
            f=[a for a,k in zip(mhb.F0,mhb.G0) if k==g];u=np.unique(np.concatenate(f));P=s.V[u];e=s.eL if '-l-' in g else s.eR;d=np.linalg.norm(P-e,axis=1);R=P[np.argsort(d)[:len(P)//2]];x=R[:,0];c=[np.polyfit(x,R[:,k],3) for k in(1,2)];a,b=x.min(),x.max();q=np.linspace(a,b,26);p=np.stack([q,np.polyval(c[0],q),np.polyval(c[1],q)+.012],1);(U if P[:,1].mean()>e[1]-.02 else L).append(p)
        if len(U)!=2:   # closed eyes: tell the rows apart by height
            A=sorted(U+L,key=lambda p:p[:,0].mean());U=[];L=[]
            for a,b in((A[0],A[1]),(A[2],A[3])):a,b=(a,b) if a[:,1].mean()>b[:,1].mean() else (b,a);U.append(a);L.append(b)
        return U,L
    def eyeball(s):
        f=[a for a,k in zip(mhb.F0,mhb.G0) if k in('helper-l-eye','helper-r-eye')];F=np.array([(q[0],q[i],q[i+1]) for q in f for i in range(1,len(q)-1)]);u,i=np.unique(F,return_inverse=True);m=Mesh(s.V[u],i.reshape(F.shape),sugg=False,crease=None,border=False);m.con=False;return m
    def iris(s,yaw=0,pitch=0,r=.40):
        L=[];P=[]
        f=[a for a,k in zip(mhb.F0,mhb.G0) if k=='helper-l-eye'];R=np.linalg.norm(s.V[np.unique(np.concatenate(f))]-s.V[np.unique(np.concatenate(f))].mean(0),axis=1);R=np.percentile(R,90)
        for g in('helper-l-eye','helper-r-eye'):
            c=s.V[np.unique(np.concatenate([a for a,k in zip(mhb.F0,mhb.G0) if k==g]))].mean(0);M=mhb.rot([0,1,0],yaw)@mhb.rot([1,0,0],-pitch);a=np.linspace(0,2*np.pi,33)
            for q,B in((r,L),(r*.42,P)):B.append(c+(R+.012)*(np.stack([np.sin(q)*np.cos(a),np.sin(q)*np.sin(a),np.full(33,np.cos(q))],1)@M.T))
        return L,P
    def features(s,shut=False,yaw=0,pitch=0,brow=(0,0),age=.3,mouth=True,sad=0):
        """dict of line sets: lid, soft, brow, lip"""
        e=s.eL;O={};U,L=s.lids();O['lid']=U;O['soft']=list(L)
        for p in U:q=p.copy();q[:,1]+=.075+.02*np.sin(np.linspace(0,np.pi,len(q)));q=q[2:-1];pp,_=s.front(q[:,0],q[:,1]);O['soft'].append(pp+[0,0,.015])
        if not shut:
            i,p=s.iris(yaw,pitch)
            def clip(C_,k):   # only what lies between the lids
                u,l=U[k],L[k];x=C_[:,0];ok=(C_[:,1]<np.interp(x,u[:,0],u[:,1])-.004)&(C_[:,1]>np.interp(x,l[:,0],l[:,1])+.004)&(x>u[0,0])&(x<u[-1,0]);o=[];r=[]
                n=len(C_);st=next((j for j in range(n) if not ok[j]),0)
                for j in range(n+1):
                    q=(st+j)%(n-1)
                    if ok[q]:r.append(C_[q])
                    else:
                        if len(r)>2:o.append(np.array(r))
                        r=[]
                if len(r)>2:o.append(np.array(r))
                return o
            ky=lambda A:sorted(range(2),key=lambda j:-A[j][:,0].mean());U=[U[j] for j in ky(U)];L=[L[j] for j in ky(L)]
            O['iris']=clip(i[0],0)+clip(i[1],1);O['pupil']=clip(p[0],0)+clip(p[1],1)
        dy,gr=brow;b=[(e[0]-.235,e[1]+.175+dy+gr*.09),(e[0]-.05,e[1]+.265+dy+gr*.03),(e[0]+.17,e[1]+.285+dy-gr*.02),(e[0]+.36,e[1]+.17+dy-gr*.06)]
        O['brow']=[]
        for k in range(4):
            t=k/3-.5;O['brow']+=s.pf([(b[0][0]+.02*k,b[0][1]+t*.085),(b[1][0]+.012*k,b[1][1]+t*.080),(b[2][0],b[2][1]+t*.045),b[3]],off=.03)
        N=[]
        N+=s.pf([(.095,7.685),(.165,7.70),(.195,7.765),(.175,7.835),(.135,7.875)])      # wing of the nose
        N+=s.pf([(.035,7.70),(.075,7.715),(.115,7.70)]);N+=s.pf([(-.075,7.665),(0,7.645),(.075,7.665)],mir=False)
        N+=s.pf([(.105,8.02),(.075,7.95),(.07,7.90)]);O['nose']=N
        if mouth:
            c=-.035*sad;u=lambda x:7.445+c*(abs(x)/.25)**2;O['lip']=s.pf([(-.255,u(.25)),(-.13,7.465),(-.04,7.468),(0,7.455),(.04,7.468),(.13,7.465),(.255,u(.25))],mir=False,n=40,off=.02);O['soft']+=s.pf([(-.225,u(.25)+.012),(-.12,7.54),(-.05,7.562),(0,7.545),(.05,7.562),(.12,7.54),(.225,u(.25)+.012)],mir=False,n=40)+s.pf([(-.15,7.345),(-.07,7.30),(.07,7.30),(.15,7.345)],mir=False,n=24)
        F=s.pf([(.215,7.85),(.285,7.72),(.325,7.56),(.33,7.47)])
        if age>.15:F+=s.pf([(e[0]-.11,e[1]-.17),(e[0]+.01,e[1]-.205),(e[0]+.14,e[1]-.19)])
        if age>.25:F+=s.pf([(e[0]+.36,e[1]+.045),(e[0]+.44,e[1]+.075)],n=6)+s.pf([(e[0]+.36,e[1]-.0),(e[0]+.455,e[1]-.015)],n=6)
        if age>.4 or gr>.3:
            for k,y in enumerate((8.52,8.64,8.77)):F+=s.pf([(-.42+.05*k,y),(-.2,y+.035),(0,y+.01),(.2,y+.035),(.42-.05*k,y)],mir=False,n=30)
        if gr>.3 or age>.5:F+=s.pf([(.045,8.30),(.03,8.22),(.045,8.15)],n=8)
        O['fold']=F;return O
    # ---- hair
    def shell(s,lo,off=.16,top=None,n=72,m=14):
        """smooth cap of hair over the scalp; lo(az) = lower edge in degrees"""
        A=np.linspace(-180,180,n,endpoint=False);G=[]
        for a in A:
            el=np.linspace(lo(a),90,m);P,N=s.ray(s.c,s.sph(np.full(m,a),el))
            for k in range(m):
                if np.isnan(P[k]).any():P[k]=P[k-1] if k else s.c+[0,1,0];N[k]=N[k-1] if k else [0,1,0]
            G.append(P+N*(off*np.minimum(1,.25+np.arange(m)/3))[:,None])
        G=np.array(G);n_,k=G.shape[:2];I=np.arange(n_*k).reshape(n_,k);I=np.vstack([I,I[:1]]);F=np.concatenate([np.stack([I[:-1,:-1],I[1:,:-1],I[1:,1:]],-1).reshape(-1,3),np.stack([I[:-1,:-1],I[1:,1:],I[:-1,1:]],-1).reshape(-1,3)]);me=Mesh(G.reshape(-1,3),F,sugg=False,crease=None,border=False);me.con=False;return me
    def locks(s,lo,hi=lambda a:90,az=(-180,180),n=170,size=.34,curl=5.0,seed=0,down=False,off=.15,strands=4,flow=None,jit=.35,dens=.40):
        """comma-shaped locks spread evenly over the part of the head between lo(az) and hi(az)"""
        r=np.random.default_rng(seed);L=[];g=np.pi*(3-5**.5);k=0;i=0;M=n*8
        pts=[]
        for i in range(M):
            y=1-2*(i+.5)/M;el=np.degrees(np.arcsin(y));a=np.degrees((i*g+np.pi)%(2*np.pi)-np.pi)
            if az[0]<=a<=az[1] and lo(a)<=el<=hi(a):pts.append((a,el))
        r.shuffle(pts);S=[]
        D=s.sph(np.array([p[0] for p in pts]),np.array([p[1] for p in pts]));P,N=s.ray(s.c,D);chosen=[]
        dmin=size*dens
        for j in range(len(pts)):
            if np.isnan(P[j]).any() or (abs(P[j][0])>.765 and 7.3<P[j][1]<8.45 and P[j][2]<.75):continue
            if all(np.linalg.norm(P[j]-P[q])>dmin for q in chosen):chosen.append(j)
        for j in chosen:
            p,nn=P[j],N[j];nn=nn/np.linalg.norm(nn);dn=np.array([0,-1.,0]) if down else (p-(s.c+[0,1.45,-.35]))
            if flow is not None:dn=flow(p,nn)
            d=dn-nn*(dn@nn);d=d/(np.linalg.norm(d)+1e-9);b=np.cross(nn,d);w=r.normal(0,jit);d,b=d*np.cos(w)+b*np.sin(w),b*np.cos(w)-d*np.sin(w);sg=1 if (p[0]>0)^(r.random()<.22) else -1;z=size*r.uniform(.85,1.2);t=np.linspace(0,1,18)
            for q in range(strands):
                u=q/(strands-1)-.5;th=sg*curl*t**2.1*(1+.10*u);v=np.stack([np.cos(th),np.sin(th)],1)*(1-.62*t)[:,None];c=np.vstack([[0,0],np.cumsum((v[1:]+v[:-1])/2,0)])/17*z*1.25;wd=u*z*.42*(1-t)**.75
                x=c[:,0];y=c[:,1]+wd
                L.append(p+d*x[:,None]+b*y[:,None]+nn*(off*(.75+.5*np.sin(np.pi*np.clip(t*1.1,0,1))))[:,None]+(np.array([0,-1,0])*(.0))[None])
        return L
ROMAN=lambda a:(30 if abs(a)<42 else 30-(abs(a)-42)*1.25 if abs(a)<66 else 0 if abs(a)<96 else -30)   # hairline of short Roman hair
