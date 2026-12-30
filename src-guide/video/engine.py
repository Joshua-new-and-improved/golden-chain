# Glowing line-drawing renderer: smooth contours, suggestive contours, creases and drawn curves of 3D meshes, with hidden lines removed
import numpy as np,cv2
from numba import njit
def norm(a):return a/np.maximum(np.linalg.norm(a,axis=-1,keepdims=True),1e-12)
class Mesh:
    def __init__(s,V,F,color=(1,.86,.52),e=1.0,w=2.4,crease=None,sugg=True,smooth=True,border=True,ec=None,name=''):
        s.V=np.asarray(V,np.float32);s.F=np.asarray(F,np.int32);s.color=np.array(color,np.float32);s.e=e;s.w=w;s.sugg=sugg;s.name=name;s.con=True
        s.ec=e if ec is None else ec
        s.build(crease,border)
    def build(s,crease,border):
        V,F=s.V,s.F;a,b,c=V[F[:,0]],V[F[:,1]],V[F[:,2]];fn=np.cross(b-a,c-a);s.fn=norm(fn)
        vn=np.zeros_like(V)
        for k in range(3):np.add.at(vn,F[:,k],fn)
        s.N=norm(vn).astype(np.float32)
        # edges
        E=np.sort(np.concatenate([F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]]),1);T=np.tile(np.arange(len(F)),3)
        key=E[:,0].astype(np.int64)*len(V)+E[:,1];o=np.argsort(key,kind='stable');k=key[o];T=T[o];E=E[o]
        first=np.r_[True,k[1:]!=k[:-1]];idx=np.flatnonzero(first);cnt=np.diff(np.r_[idx,len(k)])
        s.border=E[idx[cnt==1]] if border else np.zeros((0,2),int)
        two=idx[cnt==2];dn=(s.fn[T[two]]*s.fn[T[two+1]]).sum(1)
        s.crease=E[two[dn<np.cos(np.radians(crease))]] if crease else np.zeros((0,2),int)
        s.hard=crease is not None and not s.sugg
        s.kr=None
        if s.sugg:s.curv()
    def curv(s):
        # per-vertex curvature tensor (II) by averaging per-face estimates
        V,F,N=s.V.astype(np.float64),s.F,s.N.astype(np.float64);n=len(V)
        A=np.zeros((n,3,3));W=np.zeros(n)
        for i,j in((0,1),(1,2),(2,0),(1,0),(2,1),(0,2)):
            p,q=F[:,i],F[:,j];d=V[q]-V[p];l2=(d*d).sum(1)+1e-12
            k=2*(N[p]*-d).sum(1)/l2  # normal curvature along d (positive = convex)
            t=d-(d*N[p]).sum(1,keepdims=True)*N[p];t=norm(t)
            w=np.sqrt(l2);np.add.at(A,p,(w*k)[:,None,None]*t[:,:,None]*t[:,None,:]);np.add.at(W,p,w)
        A/=np.maximum(W,1e-9)[:,None,None]
        # Taubin: eigenvalues m1,m2 -> k1=3m1-m2 ; apply correction as k(t)= 2*(t'At)*... use linear map: K = 2A - tr(A)/2*... on tangent plane
        tr=np.trace(A,axis1=1,axis2=2);P=np.eye(3)[None]-N[:,:,None]*N[:,None,:]
        s.II=(4*A-tr[:,None,None]*P)  # k1=3m1-m2 => 4m1-(m1+m2)
        for _ in range(2):s.II=s.smooth_attr(s.II)
        s.II=s.II.astype(np.float32)
    def smooth_attr(s,A):
        B=A.copy();c=np.ones(len(A))
        for i,j in((0,1),(1,2),(2,0),(1,0),(2,1),(0,2)):np.add.at(B,s.F[:,i],A[s.F[:,j]]);np.add.at(c,s.F[:,i],1)
        return B/c.reshape((-1,)+(1,)*(A.ndim-1))
    def moved(s,M):
        """rigid / uniform-scale copy; shares attributes"""
        o=object.__new__(Mesh);o.__dict__.update(s.__dict__);R=M[:3,:3];sc=np.cbrt(abs(np.linalg.det(R)));Q=R/sc
        o.V=(s.V@R.T+M[:3,3]).astype(np.float32);o.N=(s.N@Q.T).astype(np.float32)
        if s.sugg:o.II=(np.einsum('ij,njk,lk->nil',Q,s.II,Q)/sc).astype(np.float32)
        return o
    def style(s,**k):
        o=object.__new__(Mesh);o.__dict__.update(s.__dict__)
        for a,b in k.items():setattr(o,a,np.array(b,np.float32) if a=='color' else b)
        return o
class Lines:
    """drawn 3D polylines: list of (n,3) arrays"""
    def __init__(s,P,color=(1,.8,.45),e=.5,w=1.6,bias=None,free=False):
        s.color=np.array(color,np.float32);s.e=e;s.w=w;s.free=free;s.bias=bias
        A=[p[:-1] for p in P if len(p)>1];B=[p[1:] for p in P if len(p)>1]
        s.A=np.concatenate(A).astype(np.float32) if A else np.zeros((0,3),np.float32);s.B=np.concatenate(B).astype(np.float32) if B else np.zeros((0,3),np.float32)
        s.ei=None
    def moved(s,M):
        o=object.__new__(Lines);o.__dict__.update(s.__dict__);o.A=(s.A@M[:3,:3].T+M[:3,3]).astype(np.float32);o.B=(s.B@M[:3,:3].T+M[:3,3]).astype(np.float32);return o
    def style(s,**k):
        o=object.__new__(Lines);o.__dict__.update(s.__dict__)
        for a,b in k.items():setattr(o,a,np.array(b,np.float32) if a=='color' else b)
        return o
class Dots:
    def __init__(s,P,color=(1,.8,.4),e=1.0,r=1.6,size=0.0,free=False):
        s.P=np.asarray(P,np.float32).reshape(-1,3);s.color=np.array(color,np.float32);s.e=np.broadcast_to(np.asarray(e,np.float32),(len(s.P),)).copy();s.r=r;s.size=size;s.free=free
def T(x=0,y=0,z=0,s=1,ry=0,rx=0,rz=0):
    def r(a,i,j):
        m=np.eye(4);c,q=np.cos(np.radians(a)),np.sin(np.radians(a));m[i,i]=c;m[j,j]=c;m[i,j]=-q;m[j,i]=q;return m
    M=r(-ry,0,2)@r(rx,1,2)@r(rz,0,1);M[:3,:3]*=s;M[:3,3]=(x,y,z);return M
class Cam:
    def __init__(s,pos,tgt,fov=40,up=(0,1,0),W=1080,H=1920,roll=0,sh=(0,0)):
        s.p=np.array(pos,np.float64);f=norm(np.array(tgt,np.float64)-s.p);r=norm(np.cross(f,np.array(up,float)));u=np.cross(r,f)
        if roll:
            a=np.radians(roll);r,u=np.cos(a)*r+np.sin(a)*u,np.cos(a)*u-np.sin(a)*r
        s.R=np.stack([r,u,f]);s.W,s.H=W,H;s.k=.5*H/np.tan(np.radians(fov)/2);s.cx=W/2+sh[0]*W;s.cy=H/2+sh[1]*H
    def proj(s,V):
        q=(V-s.p.astype(np.float32))@s.R.T.astype(np.float32);z=q[:,2];zz=np.maximum(z,1e-3)
        return np.stack([s.cx+s.k*q[:,0]/zz,s.cy-s.k*q[:,1]/zz,z],1).astype(np.float32)
NEAR=0.05
@njit(cache=True,fastmath=True)
def raster(P,F,Z):
    H,W=Z.shape
    for t in range(F.shape[0]):
        a=P[F[t,0]];b=P[F[t,1]];c=P[F[t,2]]
        if a[2]<NEAR or b[2]<NEAR or c[2]<NEAR:continue
        x0=min(a[0],b[0],c[0]);x1=max(a[0],b[0],c[0]);y0=min(a[1],b[1],c[1]);y1=max(a[1],b[1],c[1])
        if x1<0 or y1<0 or x0>=W or y0>=H:continue
        d=(b[0]-a[0])*(c[1]-a[1])-(c[0]-a[0])*(b[1]-a[1])
        if abs(d)<1e-9:continue
        ia,ib,ic=1/a[2],1/b[2],1/c[2];inv=1/d
        ix0=max(int(np.floor(x0)),0);ix1=min(int(np.ceil(x1)),W-1);iy0=max(int(np.floor(y0)),0);iy1=min(int(np.ceil(y1)),H-1)
        for y in range(iy0,iy1+1):
            py=y+.5
            for x in range(ix0,ix1+1):
                px=x+.5
                u=((px-a[0])*(c[1]-a[1])-(c[0]-a[0])*(py-a[1]))*inv
                v=((b[0]-a[0])*(py-a[1])-(px-a[0])*(b[1]-a[1]))*inv
                if u>=-1e-5 and v>=-1e-5 and u+v<=1.00001:
                    z=1/(ia*(1-u-v)+ib*u+ic*v)
                    if z<Z[y,x]:Z[y,x]=z
@njit(cache=True,fastmath=True)
def contours(V,N,F,P,cam):
    n=F.shape[0];A=np.empty((n,3),np.float32);B=np.empty((n,3),np.float32);m=0
    g=np.empty(V.shape[0],np.float32)
    for i in range(V.shape[0]):g[i]=N[i,0]*(cam[0]-V[i,0])+N[i,1]*(cam[1]-V[i,1])+N[i,2]*(cam[2]-V[i,2])
    for t in range(n):
        i,j,k=F[t,0],F[t,1],F[t,2];a,b,c=g[i],g[j],g[k]
        if (a>0)==(b>0) and (b>0)==(c>0):continue
        if P[i,2]<NEAR or P[j,2]<NEAR or P[k,2]<NEAR:continue
        q=0
        for (p,r,gp,gr) in ((i,j,a,b),(j,k,b,c),(k,i,c,a)):
            if (gp>0)!=(gr>0):
                s=gp/(gp-gr)
                for d in range(3):
                    val=V[p,d]+s*(V[r,d]-V[p,d])
                    if q==0:A[m,d]=val
                    else:B[m,d]=val
                q+=1
        if q==2:m+=1
    return A[:m],B[:m]
@njit(cache=True,fastmath=True)
def suggestive(V,N,II,F,P,cam,thr,ndv):
    nv=V.shape[0];kr=np.empty(nv,np.float32);nd=np.empty(nv,np.float32)
    for i in range(nv):
        v0=cam[0]-V[i,0];v1=cam[1]-V[i,1];v2=cam[2]-V[i,2];l=np.sqrt(v0*v0+v1*v1+v2*v2)+1e-9;v0/=l;v1/=l;v2/=l
        d=v0*N[i,0]+v1*N[i,1]+v2*N[i,2];nd[i]=d;w0=v0-d*N[i,0];w1=v1-d*N[i,1];w2=v2-d*N[i,2]
        kr[i]=(II[i,0,0]*w0*w0+II[i,1,1]*w1*w1+II[i,2,2]*w2*w2+2*(II[i,0,1]*w0*w1+II[i,0,2]*w0*w2+II[i,1,2]*w1*w2))
    n=F.shape[0];A=np.empty((n,3),np.float32);B=np.empty((n,3),np.float32);S=np.empty(n,np.float32);m=0
    for t in range(n):
        i,j,k=F[t,0],F[t,1],F[t,2];a,b,c=kr[i],kr[j],kr[k]
        if (a>0)==(b>0) and (b>0)==(c>0):continue
        q=(nd[i]+nd[j]+nd[k])/3
        if q<ndv or P[i,2]<NEAR or P[j,2]<NEAR or P[k,2]<NEAR:continue
        # gradient of kr in triangle along w
        e1=V[j]-V[i];e2=V[k]-V[i];d1=b-a;d2=c-a
        g11=e1[0]*e1[0]+e1[1]*e1[1]+e1[2]*e1[2];g12=e1[0]*e2[0]+e1[1]*e2[1]+e1[2]*e2[2];g22=e2[0]*e2[0]+e2[1]*e2[1]+e2[2]*e2[2];det=g11*g22-g12*g12
        if det<1e-14:continue
        s1=(g22*d1-g12*d2)/det;s2=(g11*d2-g12*d1)/det
        x=cam[0]-V[i,0];y=cam[1]-V[i,1];z=cam[2]-V[i,2];l=np.sqrt(x*x+y*y+z*z);x/=l;y/=l;z/=l
        dw=(s1*e1[0]+s2*e2[0])*x+(s1*e1[1]+s2*e2[1])*y+(s1*e1[2]+s2*e2[2])*z
        dw/=np.sqrt(max(1-q*q,1e-4))
        if dw<thr:continue
        r=0
        for (p,o,gp,gr) in ((i,j,a,b),(j,k,b,c),(k,i,c,a)):
            if (gp>0)!=(gr>0):
                s=gp/(gp-gr)
                for d in range(3):
                    val=V[p,d]+s*(V[o,d]-V[p,d])
                    if r==0:A[m,d]=val
                    else:B[m,d]=val
                r+=1
        if r==2:S[m]=min(1.0,(dw-thr)/(3*thr));m+=1
    return A[:m],B[:m],S[:m]
@njit(cache=True,fastmath=True)
def draw(P,Q,I,C,w,Z,buf,bias,free,near,far,fade,clipt):
    """max-blended antialiased segments with depth test in ~5 px steps"""
    H,W=Z.shape
    for t in range(P.shape[0]):
        x0,y0,z0=P[t,0],P[t,1],P[t,2];x1,y1,z1=Q[t,0],Q[t,1],Q[t,2]
        if z0<NEAR or z1<NEAR:continue
        if (x0<-40 and x1<-40) or (y0<-40 and y1<-40) or (x0>W+40 and x1>W+40) or (y0>H+40 and y1>H+40):continue
        L=np.sqrt((x1-x0)**2+(y1-y0)**2)
        if L>8000:continue
        ns=max(1,int(L/5));iz0=1/z0;iz1=1/z1
        for s in range(ns):
            a=s/ns;b=(s+1)/ns;ax=x0+(x1-x0)*a;ay=y0+(y1-y0)*a;bx=x0+(x1-x0)*b;by=y0+(y1-y0)*b
            mx=(ax+bx)/2;my=(ay+by)/2
            if mx<-8 or my<-8 or mx>W+8 or my>H+8:continue
            z=1/(iz0+(iz1-iz0)*(a+b)/2)
            if not free:
                cx=int(mx);cy=int(my);zm=0.0
                for yy in range(cy-1,cy+2):
                    for xx in range(cx-1,cx+2):
                        if 0<=xx<W and 0<=yy<H:
                            if Z[yy,xx]>zm:zm=Z[yy,xx]
                if zm>0 and z>zm*(1+bias):continue
            f=1.0
            if fade>0:
                f=min(1.0,max(0.0,(far-z)/(far-near)));f=f**fade
            if f<=0.004:continue
            ww=w*.5;r=ww+1.0;dx=bx-ax;dy=by-ay;l2=dx*dx+dy*dy+1e-9
            X0=max(int(min(ax,bx)-r),0);X1=min(int(max(ax,bx)+r+1),W-1);Y0=max(int(min(ay,by)-r),0);Y1=min(int(max(ay,by)+r+1),H-1)
            inten=I[t]*f
            for y in range(Y0,Y1+1):
                for x in range(X0,X1+1):
                    px=x+.5-ax;py=y+.5-ay;h=(px*dx+py*dy)/l2;h=0.0 if h<0 else (1.0 if h>1 else h)
                    d=np.sqrt((px-h*dx)**2+(py-h*dy)**2);cv=ww+.5-d
                    if cv<=0:continue
                    if cv>1:cv=1.0
                    v=cv*inten*min(1.0,w)
                    for c in range(3):
                        q=v*C[c]
                        if q>buf[y,x,c]:buf[y,x,c]=q
@njit(cache=True,fastmath=True)
def dots(P,I,C,r,Z,buf,free):
    H,W=Z.shape
    for t in range(P.shape[0]):
        x,y,z=P[t,0],P[t,1],P[t,2]
        if z<NEAR or x<-9 or y<-9 or x>W+9 or y>H+9 or I[t]<=0:continue
        ix=int(x);iy=int(y)
        if not free and 0<=ix<W and 0<=iy<H and Z[iy,ix]<z*.999:continue
        R=r[t];k=int(R*2.5)+1
        for yy in range(max(iy-k,0),min(iy+k+1,H)):
            for xx in range(max(ix-k,0),min(ix+k+1,W)):
                d2=(xx+.5-x)**2+(yy+.5-y)**2;v=I[t]*np.exp(-d2/(R*R))
                if v<.004:continue
                for c in range(3):
                    buf[yy,xx,c]+=v*C[c]
def lines_buffer(cam,objs,near=0,far=1e9,fade=0,bias=.004):
    W,H=cam.W,cam.H;Z=np.full((H,W),1e9,np.float32);pj=[]
    cp=cam.p.astype(np.float32)
    for o in objs:
        if isinstance(o,Mesh):
            P=cam.proj(o.V);pj.append(P)
            if not getattr(o,'ghost',False):raster(P,o.F,Z)
        else:pj.append(None)
    buf=np.zeros((H,W,3),np.float32)
    ws=W/1080
    def dr(A,B,I,C,w,free=False,b=bias):
        if len(A):draw(cam.proj(A),cam.proj(B),np.asarray(I,np.float32),C.astype(np.float32),float(w*ws),Z,buf,float(b),free,float(near),float(far),float(fade),0.0)
    for o,P in zip(objs,pj):
        if isinstance(o,Mesh):
            b=getattr(o,'bias',bias)
            if o.con and not o.hard:
                A,B=contours(o.V,o.N,o.F,P,cp);dr(A,B,np.full(len(A),o.e),o.color,o.w,b=b)
            if o.sugg and getattr(o,'sthr',1)>0:
                A,B,S=suggestive(o.V,o.N,o.II,o.F,P,cp,np.float32(getattr(o,'sthr',1)),np.float32(getattr(o,'sndv',.12)));dr(A,B,S*o.e*getattr(o,'se',.7),o.color,o.w*getattr(o,'sw',.75),b=b)
            if len(o.crease):dr(o.V[o.crease[:,0]],o.V[o.crease[:,1]],np.full(len(o.crease),o.ec),o.color,o.w,b=b)
            if len(o.border):dr(o.V[o.border[:,0]],o.V[o.border[:,1]],np.full(len(o.border),o.ec),o.color,o.w,b=b)
        elif isinstance(o,Lines):
            dr(o.A,o.B,np.full(len(o.A),o.e) if o.ei is None else o.ei,o.color,o.w,o.free,bias if o.bias is None else o.bias)
        elif isinstance(o,Dots) and len(o.P):
            P=cam.proj(o.P);r=np.full(len(P),o.r*ws,np.float32)
            if o.size:r=np.maximum(o.size*cam.k/np.maximum(P[:,2],.05),.7*ws).astype(np.float32)
            cap=getattr(o,'cap',0)*ws
            nf=np.clip(1.6-r/cap,0,1) if cap else 1.
            if cap:r=np.minimum(r,cap)
            I=o.e*nf
            I=np.asarray(I,np.float32)
            if fade:I*=np.clip((far-P[:,2])/(far-near),0,1)**fade
            dots(P,I,o.color,r,Z,buf,o.free)
    return buf,Z
def bloom(buf,k=(.55,.42,.34,.20),s=(2.2,3.0,3.6,4.5)):
    """halo at widths of about 2, 7, 20 and 60 px"""
    H,W=buf.shape[:2];sc=W/1080;g=np.zeros_like(buf);x=np.minimum(buf,2.5)
    lv=[1,2,4,12]
    for kk,ss,l in zip(k,s,lv):
        y=x if l==1 else cv2.resize(x,(max(W//l,1),max(H//l,1)),interpolation=cv2.INTER_AREA)
        y=cv2.GaussianBlur(y,(0,0),ss*max(sc,.4))
        g+=kk*(y if l==1 else cv2.resize(y,(W,H),interpolation=cv2.INTER_LINEAR))
    return g
_yx={}
def grid(W,H):
    if (W,H) not in _yx:_yx[(W,H)]=np.mgrid[0:H,0:W].astype(np.float32)
    return _yx[(W,H)]
def compose(buf,bg,glow=1.0,expo=1.0):
    g=bloom(buf)
    x=bg+expo*(buf*1.0+g*glow*np.array([1.0,.80,.52],np.float32)*1.0)
    # hot cores go towards pale yellow-white
    l=np.maximum(buf.max(2)-.75,0)[...,None];x=x+l*np.array([.10,.22,.40],np.float32)*1.2
    return 1-np.exp(-1.25*x)
def background(W,H,top=(.018,.030,.062),bot=(.030,.036,.060),lights=()):
    y,x=grid(W,H);t=(y/H)[...,None];b=np.array(top,np.float32)*(1-t)+np.array(bot,np.float32)*t
    for lx,ly,r,c in lights:
        d=((x-lx)**2+(y-ly)**2)/(r*r);b=b+np.exp(-d*1.6)[...,None]*np.array(c,np.float32)
    return b
_n=[np.random.default_rng(i).normal(0,1,(1920,1080,1)).astype(np.float32) for i in range(4)]
def finish(x,i=0):
    H,W=x.shape[:2];y,xx=grid(W,H);v=1-.38*(((xx/W-.5)*1.25)**2+((y/H-.5)*1.15)**2)[...,None]
    x=x*v+_n[i%4][:H,:W]*.0045
    return (np.clip(x,0,1)*255+.5).astype(np.uint8)
