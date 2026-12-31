# second version of the renderer: contours are joined into long strokes, smoothed, tapered, and weighted
# (thick bright outline, fine inner line); golden glow on dark blue
from engine import *
import engine as E1
@njit(cache=True)
def zero_segs(V,g,F,Pz,keep):
    """zero set of g over the mesh: points on edges, with the edge ids so that pieces can be joined"""
    n=F.shape[0];nv=V.shape[0];P=np.empty((n*2,3),np.float32);K=np.empty((n*2),np.int64);T=np.empty(n,np.int32);m=0
    for t in range(n):
        if not keep[t]:continue
        a,b,c=g[F[t,0]],g[F[t,1]],g[F[t,2]]
        if (a>0)==(b>0) and (b>0)==(c>0):continue
        q=0
        for k in range(3):
            p=F[t,k];r=F[t,(k+1)%3];gp=g[p];gr=g[r]
            if (gp>0)!=(gr>0):
                if p>r:p,r=r,p;gp,gr=gr,gp
                s=gp/(gp-gr)
                for d in range(3):P[2*m+q,d]=V[p,d]+s*(V[r,d]-V[p,d])
                K[2*m+q]=np.int64(p)*nv+r;q+=1
        if q==2:T[m]=t;m+=1
    return P[:2*m],K[:2*m],T[:m]
@njit(cache=True)
def chain(K,order):
    """join segments (2i,2i+1) that share an edge id -> list of end indices and offsets"""
    n=len(K)//2;nb=np.full(2*n,-1,np.int64);i=0
    while i<2*n-1:
        if K[order[i]]==K[order[i+1]]:
            a,b=order[i],order[i+1];nb[a]=b;nb[b]=a;i+=2
        else:i+=1
    used=np.zeros(n,np.bool_);out=np.empty(3*n+2,np.int64);off=np.empty(n+2,np.int64);closed=np.empty(n+1,np.bool_);m=0;c=0;off[0]=0
    for ps in range(2):
        for s in range(n):
            if used[s]:continue
            if ps==0:
                if nb[2*s]==-1:e=2*s
                elif nb[2*s+1]==-1:e=2*s+1
                else:continue
            else:e=2*s
            out[m]=e;m+=1;cur=e
            while True:
                used[cur//2]=True;o=cur^1;out[m]=o;m+=1;x=nb[o]
                if x==-1 or used[x//2]:break
                cur=x
            c+=1;off[c]=m;closed[c-1]=ps==1
    return out[:m],off[:c+1],closed[:c]
@njit(cache=True,fastmath=True)
def strokes(P2,S,off,closed,Z,bias,w_in,w_out,jump,minl,sm,buf,C,e,near,far,fade,ei,tapr,free,rv,ein):
    """P2: projected points (x,y,z) of all chains; draws visible runs as smooth tapered strokes"""
    H,W=Z.shape
    for c in range(len(off)-1):
        a,b=off[c],off[c+1];n=b-a
        if n<2:continue
        x=np.empty(n,np.float32);y=np.empty(n,np.float32);z=np.empty(n,np.float32);s=np.empty(n,np.float32);r=np.empty(n,np.float32);m=0
        for i in range(a,b):
            if P2[i,2]<NEAR:
                m=-1;break
            if m and abs(P2[i,0]-x[m-1])+abs(P2[i,1]-y[m-1])<.35 and i<b-1:continue
            x[m]=P2[i,0];y[m]=P2[i,1];z[m]=P2[i,2];s[m]=S[i];r[m]=rv[i];m+=1
        if m<2:continue
        x=x[:m];y=y[:m];z=z[:m];s=s[:m];r=r[:m]
        # split long straight pieces so that hiding works along them
        tot=0;
        for i in range(m-1):
            l=np.sqrt((x[i+1]-x[i])**2+(y[i+1]-y[i])**2);tot+=1 if l>9000 else max(1,min(int(l/5),1500))
        X=np.empty(tot+1,np.float32);Y=np.empty(tot+1,np.float32);ZZ=np.empty(tot+1,np.float32);SS=np.empty(tot+1,np.float32);RR=np.empty(tot+1,np.float32);k=0
        for i in range(m-1):
            l=np.sqrt((x[i+1]-x[i])**2+(y[i+1]-y[i])**2);q=1 if l>9000 else max(1,min(int(l/5),1500))
            for j in range(q):
                t=j/q;X[k]=x[i]+(x[i+1]-x[i])*t;Y[k]=y[i]+(y[i+1]-y[i])*t;ZZ[k]=1/(1/z[i]+(1/z[i+1]-1/z[i])*t);SS[k]=s[i]+(s[i+1]-s[i])*t;RR[k]=r[i]+(r[i+1]-r[i])*t;k+=1
        X[k]=x[m-1];Y[k]=y[m-1];ZZ[k]=z[m-1];SS[k]=s[m-1];RR[k]=r[m-1];n=k+1
        vis=np.zeros(n,np.bool_);O=np.zeros(n,np.float32);anyv=False
        for i in range(n):
            cx=int(X[i]);cy=int(Y[i])
            if cx<-30 or cy<-30 or cx>W+30 or cy>H+30:continue
            if free:vis[i]=True;anyv=True;continue
            zm=0.0
            for yy in range(cy-1,cy+2):
                for xx in range(cx-1,cx+2):
                    if 0<=xx<W and 0<=yy<H:
                        if Z[yy,xx]>zm:zm=Z[yy,xx]
            if zm==0 or ZZ[i]<=zm*(1+bias):vis[i]=True;anyv=True
            if jump>0 and vis[i]:
                i0=max(i-1,0);i1=min(i+1,n-1);dx=X[i1]-X[i0];dy=Y[i1]-Y[i0];l=np.sqrt(dx*dx+dy*dy)+1e-6;nx=-dy/l;ny=dx/l;mxz=0.0
                for sg in(-1.,1.):
                    for dd in(4.,8.):
                        xx=int(X[i]+sg*nx*dd);yy=int(Y[i]+sg*ny*dd)
                        if 0<=xx<W and 0<=yy<H and Z[yy,xx]>mxz:mxz=Z[yy,xx]
                v=(mxz-ZZ[i])/jump;O[i]=0.0 if v<.4 else (1.0 if v>1.2 else (v-.4)/.8)
        if not anyv:continue
        # bridge tiny gaps
        i=0
        while i<n:
            if not vis[i]:
                j=i
                while j<n and not vis[j]:j+=1
                if i>0 and j<n and j-i<=3:
                    for q in range(i,j):vis[q]=True
                i=j
            else:i+=1
        for _ in range(3):
            pr=O[0]
            for i in range(1,n-1):
                cu=O[i];O[i]=.25*pr+.5*cu+.25*O[i+1];pr=cu
        i=0
        while i<n:
            if not vis[i]:i+=1;continue
            j=i
            while j<n and vis[j]:j+=1
            m=j-i
            if m>=2:
                xs=X[i:j].copy();ys=Y[i:j].copy();full=closed[c] and m==n
                for _ in range(sm):
                    px,py=xs[0],ys[0]
                    for q in range(1,m-1):
                        cx_,cy_=xs[q],ys[q];xs[q]=.25*px+.5*cx_+.25*xs[q+1];ys[q]=.25*py+.5*cy_+.25*ys[q+1];px,py=cx_,cy_
                L=np.empty(m,np.float32);L[0]=0
                for q in range(1,m):L[q]=L[q-1]+np.sqrt((xs[q]-xs[q-1])**2+(ys[q]-ys[q-1])**2)
                T=L[m-1];g=1.0
                if minl>0:
                    g=(T-minl*.4)/(minl*.9);g=0.0 if g<0 else (1.0 if g>1 else g);g=g*g*(3-2*g)
                if g>.01:
                    tl=min(tapr,.42*T)
                    for q in range(m-1):
                        ax,ay,bx,by=xs[q],ys[q],xs[q+1],ys[q+1];o=(O[i+q]+O[i+q+1])*.5;u=(L[q]+L[q+1])*.5;tp=1.0
                        if not full and tl>0:
                            d0=u if i>0 or not closed[c] else 1e9;d1=T-u;d=min(d0,d1)
                            if d<tl:tp=(d/tl)**.6
                        zz=(ZZ[i+q]+ZZ[i+q+1])*.5;f=1.0
                        if fade>0:f=min(1.0,max(0.0,(far-zz)/(far-near)))**fade
                        inten=e*(ein+(1-ein)*o if jump>0 else 1.0)*g*(.35+.65*tp)*f*(SS[i+q]+SS[i+q+1])*.5*(RR[i+q]+RR[i+q+1])*.5
                        if inten<.004:continue
                        w=(w_in+(w_out-w_in)*o)*(.35+.65*tp);ww=w*.5;rr=ww+1.0;dx=bx-ax;dy=by-ay;l2=dx*dx+dy*dy+1e-9
                        X0=max(int(min(ax,bx)-rr),0);X1=min(int(max(ax,bx)+rr+1),W-1);Y0=max(int(min(ay,by)-rr),0);Y1=min(int(max(ay,by)+rr+1),H-1)
                        for yy in range(Y0,Y1+1):
                            for xx in range(X0,X1+1):
                                px=xx+.5-ax;py=yy+.5-ay;h=(px*dx+py*dy)/l2;h=0.0 if h<0 else (1.0 if h>1 else h);d=np.sqrt((px-h*dx)**2+(py-h*dy)**2);cv=ww+.5-d
                                if cv<=0:continue
                                if cv>1:cv=1.0
                                v=cv*inten*min(1.0,w)
                                for k in range(3):
                                    qv=v*C[k]
                                    if qv>buf[yy,xx,k]:buf[yy,xx,k]=qv
            i=j
@njit(cache=True,fastmath=True)
def _kr(V,N,II,cam):
    nv=V.shape[0];kr=np.empty(nv,np.float32);nd=np.empty(nv,np.float32)
    for i in range(nv):
        v0=cam[0]-V[i,0];v1=cam[1]-V[i,1];v2=cam[2]-V[i,2];l=np.sqrt(v0*v0+v1*v1+v2*v2)+1e-9;v0/=l;v1/=l;v2/=l
        d=v0*N[i,0]+v1*N[i,1]+v2*N[i,2];nd[i]=d;w0=v0-d*N[i,0];w1=v1-d*N[i,1];w2=v2-d*N[i,2]
        kr[i]=(II[i,0,0]*w0*w0+II[i,1,1]*w1*w1+II[i,2,2]*w2*w2+2*(II[i,0,1]*w0*w1+II[i,0,2]*w0*w2+II[i,1,2]*w1*w2))
    return kr,nd
@njit(cache=True,fastmath=True)
def _sgkeep(V,F,kr,nd,cam,thr,ndv):
    n=F.shape[0];K=np.zeros(n,np.bool_);S=np.zeros(n,np.float32)
    for t in range(n):
        i,j,k=F[t,0],F[t,1],F[t,2];a,b,c=kr[i],kr[j],kr[k]
        if (a>0)==(b>0) and (b>0)==(c>0):continue
        q=(nd[i]+nd[j]+nd[k])/3
        if q<ndv:continue
        e1=V[j]-V[i];e2=V[k]-V[i];d1=b-a;d2=c-a
        g11=e1[0]*e1[0]+e1[1]*e1[1]+e1[2]*e1[2];g12=e1[0]*e2[0]+e1[1]*e2[1]+e1[2]*e2[2];g22=e2[0]*e2[0]+e2[1]*e2[1]+e2[2]*e2[2];det=g11*g22-g12*g12
        if det<1e-14:continue
        s1=(g22*d1-g12*d2)/det;s2=(g11*d2-g12*d1)/det
        x=cam[0]-V[i,0];y=cam[1]-V[i,1];z=cam[2]-V[i,2];l=np.sqrt(x*x+y*y+z*z);x/=l;y/=l;z/=l
        dw=(s1*e1[0]+s2*e2[0])*x+(s1*e1[1]+s2*e2[1])*y+(s1*e1[2]+s2*e2[2])*z;dw/=np.sqrt(max(1-q*q,1e-4))
        if dw<thr*.5:continue
        K[t]=True;S[t]=min(1.0,(dw-thr*.5)/(2.5*thr))
    return K,S
def vchain(E):
    """join vertex-index edges into polylines (indices, offsets, closed)"""
    if len(E)==0:return np.zeros(0,int),np.zeros(1,int),np.zeros(0,bool)
    from collections import defaultdict
    nb=defaultdict(list)
    for a,b in E:nb[int(a)].append(int(b));nb[int(b)].append(int(a))
    used=set();out=[];off=[0];cl=[]
    def walk(s,n):
        P=[s,n];used.add((min(s,n),max(s,n)))
        while len(nb[P[-1]])==2:
            a,b=nb[P[-1]];x=a if b==P[-2] else b
            if (min(P[-1],x),max(P[-1],x)) in used:break
            used.add((min(P[-1],x),max(P[-1],x)));P.append(x)
        return P
    for v in list(nb):
        if len(nb[v])!=2:
            for n in nb[v]:
                if (min(v,n),max(v,n)) not in used:P=walk(v,n);out+=P;off.append(len(out));cl.append(P[0]==P[-1])
    for v in list(nb):
        for n in nb[v]:
            if (min(v,n),max(v,n)) not in used:P=walk(v,n);out+=P;off.append(len(out));cl.append(P[0]==P[-1])
    return np.array(out),np.array(off),np.array(cl)
def tidy(V,F,it=6,lam=.5,mu=-.53):
    """Taubin smoothing: takes out the fine wrinkles and keeps the shape"""
    import scipy.sparse as sp
    n=len(V);E=np.unique(np.sort(np.concatenate([F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]]),1),axis=0);A=sp.coo_matrix((np.ones(len(E)*2),(np.r_[E[:,0],E[:,1]],np.r_[E[:,1],E[:,0]])),(n,n)).tocsr();d=np.maximum(np.asarray(A.sum(1)).ravel(),1);D=sp.diags(1/d);V=V.astype(np.float64)
    for _ in range(it):
        for l in(lam,mu):V=V+l*(D@(A@V)-V)
    return V.astype(np.float32)
def polys(o):
    """polylines of a Lines object, found from its segments"""
    if getattr(o,'_ply',None) is None:
        A,B=o.A,o.B;brk=np.r_[True,np.abs(A[1:]-B[:-1]).max(1)>1e-6] if len(A) else np.zeros(0,bool);st=np.flatnonzero(brk);en=np.r_[st[1:],len(A)];idx=[];off=[0];cl=[]
        n=len(A);tot=n+len(st);P=np.empty((tot,3),np.float32);pos=np.arange(n)+np.cumsum(brk)-1;P[pos]=A;last=en-1;P[pos[last]+1]=B[last];off=np.r_[0,np.cumsum(en-st+1)];cl=np.abs(A[st]-B[last]).max(1)<1e-5 if n else np.zeros(0,bool);seg=np.zeros(tot,int);seg[pos]=np.arange(n);seg[pos[last]+1]=last;o._ply=(off.astype(np.int64),cl,pos,last,seg)
    off,cl,pos,last,seg=o._ply;P=np.empty((len(seg),3),np.float32);P[pos]=o.A;P[pos[last]+1]=o.B[last];return P,off,cl,seg
def render(cam,objs,near=0,far=1e9,fade=0,bias=.004,reveal=None):
    W,H=cam.W,cam.H;ws=W/1080;Z=np.full((H,W),1e9,np.float32);pj=[];cp=cam.p.astype(np.float32);buf=np.zeros((H,W,3),np.float32)
    for o in objs:
        if isinstance(o,Mesh):
            P=cam.proj(o.V);pj.append(P)
            if not getattr(o,'ghost',False):raster(P,o.F,Z)
        else:pj.append(None)
    def go(P3,S,off,cl,b,wi,wo,jump,minl,sm,C,e,tap=26.,free=False,ein=.62):
        if len(P3)<2:return
        Q=cam.proj(P3);rv=np.ones(len(P3),np.float32) if reveal is None else reveal(P3).astype(np.float32)
        strokes(Q,np.asarray(S,np.float32),off.astype(np.int64),np.asarray(cl,bool),Z,float(b),float(wi*ws),float(wo*ws),float(jump),float(minl*ws),int(sm),buf,C.astype(np.float32),float(e),float(near),float(far),float(fade),0,float(tap*ws),free,rv,float(ein))
    for o,P in zip(objs,pj):
        if isinstance(o,Mesh):
            b=getattr(o,'bias',bias);wo=o.w*getattr(o,'ow',1.75);j=getattr(o,'jump',.9)
            if o.con and not o.hard:
                g=(o.N*(cp-o.V)).sum(1);bad=P[:,2]<NEAR;K=~bad[o.F].any(1);p,k,t=zero_segs(o.V,g,o.F,P[:,2],K)
                if len(k):idx,off,cl=chain(k,np.argsort(k,kind='stable'));go(p[idx],np.ones(len(idx)),off,cl,b,o.w,wo,j,getattr(o,'minl',26),5,o.color,o.e)
            if o.sugg and getattr(o,'sthr',1)>0:
                kr,nd=_kr(o.V,o.N,o.II,cp);K,S=_sgkeep(o.V,o.F,kr,nd,cp,np.float32(getattr(o,'sthr',1)),np.float32(getattr(o,'sndv',.12)));K&=~(P[:,2]<NEAR)[o.F].any(1);p,k,t=zero_segs(o.V,kr,o.F,P[:,2],K)
                if len(k):
                    idx,off,cl=chain(k,np.argsort(k,kind='stable'));s=S[t][idx//2]
                    s=np.convolve(s,np.ones(5)/5,'same') if len(s)>5 else s
                    go(p[idx],s,off,cl,b,o.w*getattr(o,'sw',.62),o.w,0,getattr(o,'sminl',58),6,o.color,o.e*getattr(o,'se',.62),tap=46)
            for nm,E_,ec in(('crease',o.crease,o.ec),('border',o.border,o.ec)):
                if len(E_):
                    key='_c'+nm
                    if getattr(o,key,None) is None:setattr(o,key,vchain(E_))
                    idx,off,cl=getattr(o,key);go(o.V[idx],np.ones(len(idx)),off,cl,b,o.w,o.w*getattr(o,'ow',1.45 if o.hard else 1.6),j,0,0 if o.hard else 5,o.color,ec,tap=0,ein=.72)
        elif isinstance(o,Lines):
            if len(o.A):
                p,off,cl,seg=polys(o);S=np.ones(len(p)) if o.ei is None else o.ei[seg];go(p,S,off,cl,bias if o.bias is None else o.bias,o.w,o.w,0,0,0,o.color,o.e if o.ei is None else 1.,tap=getattr(o,'tap',0),free=o.free)
        elif isinstance(o,Dots) and len(o.P):
            P=cam.proj(o.P);r=np.full(len(P),o.r*ws,np.float32);nf=1.
            if o.size:
                r=np.maximum(o.size*cam.k/np.maximum(P[:,2],.05),.7*ws).astype(np.float32);cap=getattr(o,'cap',0)*ws;nf=np.clip(1.6-r/cap,0,1) if cap else 1.
                if cap:r=np.minimum(r,cap)
            I=np.asarray(o.e*nf,np.float32)
            if fade:I=I*np.clip((far-P[:,2])/(far-near),0,1)**fade
            if reveal is not None:I=(I*reveal(o.P)).astype(np.float32)
            dots(P,I.astype(np.float32),o.color,r,Z,buf,o.free)
    return buf,Z
NAVY=((.010,.017,.040),(.018,.026,.052))
def bloom2(buf):
    H,W=buf.shape[:2];sc=W/1080;x=np.minimum(buf,2.2);g=np.zeros_like(buf)
    for kk,ss,l in((.50,2.0,1),(.62,3.2,2),(.50,4.4,4),(.26,5.0,10),(.13,6.0,26)):
        y=x if l==1 else cv2.resize(x,(max(W//l,1),max(H//l,1)),interpolation=cv2.INTER_AREA);y=cv2.GaussianBlur(y,(0,0),ss*max(sc,.4));g+=kk*(y if l==1 else cv2.resize(y,(W,H),interpolation=cv2.INTER_LINEAR))
    return g
def grade(buf,bg,glow=1.,rays=None):
    g=bloom2(buf);l=buf.max(2,keepdims=True)
    # the halo keeps the pure colour of the line, the core burns out to pale yellow
    x=bg+g*glow*np.array([1.0,.86,.62],np.float32)*1.15+buf*1.9
    x=x+np.maximum(l-.55,0)*np.array([.25,.42,.55],np.float32)*(buf/np.maximum(l,1e-4)+.35)
    if rays is not None:x=x+rays
    return 1-np.exp(-1.18*x)
