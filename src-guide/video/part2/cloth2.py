# embroidery: scalar fields in the flat (undraped) garment, cut out as curves on the draped cloth
from ink import *
import cloth as C
def fine(V,F,R,mask,lev=2,A=None):
    """linear 4:1 subdivision of the faces in mask; V draped, R rest"""
    F=F[mask]
    if len(F)==0:return None
    u,i=np.unique(F,return_inverse=True);F=i.reshape(F.shape);V=V[u].astype(np.float64);R=R[u].astype(np.float64)
    for _ in range(lev):
        E=np.sort(np.concatenate([F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]]),1);q,inv=np.unique(E,axis=0,return_inverse=True);n=len(F);m=len(V);inv=inv.reshape(-1)+m;a,b,c=inv[:n],inv[n:2*n],inv[2*n:]
        V=np.vstack([V,(V[q[:,0]]+V[q[:,1]])/2]);R=np.vstack([R,(R[q[:,0]]+R[q[:,1]])/2]);F=np.concatenate([np.stack([F[:,0],a,c],1),np.stack([a,F[:,1],b],1),np.stack([c,b,F[:,2]],1),np.stack([a,b,c],1)])
    return V.astype(np.float32),F.astype(np.int32),R
def curves(V,F,g,off=.012,jump=None,N=None):
    """zero lines of the vertex field g as polylines"""
    keep=np.ones(len(F),bool)
    if jump is not None:keep&=~jump[F].any(1) if jump.dtype==bool else (np.ptp(jump[F],axis=1)<1.)
    p,k,t=zero_segs(V.astype(np.float32),g.astype(np.float32),F.astype(np.int32),V[:,0].astype(np.float32),keep)
    if not len(k):return []
    if N is not None:pass
    idx,off_,cl=chain(k,np.argsort(k,kind='stable'));return [p[idx[a:b]] for a,b in zip(off_[:-1],off_[1:]) if b-a>4]
tri=lambda u:2*np.abs(u-np.round(u))        # 0..1 zigzag
def zone(V,F,R,fn,lev=2):
    """fn(R)-> True where the pattern lives"""
    k=fn(R)[F].any(1);return fine(V,F,R,k,lev)
def band(z,x,y,y0,h,per,kind='diamond'):
    """ornament band between y0 and y0+h; x runs along the band"""
    if z is None:return []
    V,F,R=z;u=x/per;v=(y-y0)/h;L=[];jump=x
    J=np.ptp(x[F],axis=1)<per*2;F=F[J];g=lambda f:L.extend(curves(V,F,f))
    inside=lambda f:np.maximum(f,np.maximum(-v+.0,v-1.0))
    g(v);g(v-1)
    if kind!='plain':g(v+.16);g(v-1.16)
    du=(u-np.round(u))*per;dv=(v-.5)*h
    if kind=='diamond':
        g(np.abs(du)/(per*.42)+np.abs(dv)/(h*.40)-1);g(np.abs(du)/(per*.18)+np.abs(dv)/(h*.17)-1)
    if kind=='zig':g(inside(tri(u)*.8+.1-v));
    if kind=='disc':
        r=np.hypot(du,dv);g(r-min(h,per)*.38);g(r-min(h,per)*.13);d2=(u-.5-np.round(u-.5))*per;g(np.abs(d2)/(per*.09)+np.abs(dv)/(h*.30)-1)
    if kind=='vine':
        w=np.sin(2*np.pi*u)*h*.24;g(np.maximum(dv-w,np.abs(v-.5)-.5));s=np.sign(np.sin(2*np.pi*(u)));q=(u*2-np.floor(u*2)-.5)/2*per;L.extend(curves(V,F,np.hypot(q,dv+s*h*.14)-h*.13))
    if kind=='cross':
        a=np.maximum(np.abs(du)-h*.06,np.abs(dv)-h*.33);b=np.maximum(np.abs(du)-h*.24,np.abs(dv-h*.08)-h*.06);g(np.minimum(a,b))
    return L
def roundel(z,cx,cy,r,x,y,seg=8):
    if z is None:return []
    V,F,R=z;L=[];d=np.hypot(x-cx,y-cy);a=np.arctan2(y-cy,x-cx);g=lambda f:L.extend(curves(V,F,f));g(d-r);g(d-r*.86);g(d-r*(.50+.20*np.cos(seg*a)));g(d-r*.18);return L
def tunic_ornament(d,style='clavi',kind='diamond',hem=True):
    """d = npz of the figure"""
    V=tidy(d['tv'],d['tf'],8);F=d['tf'];R=d['tr'].astype(float);ne=d['arms'][:,0].mean(0);L=[]
    lo=R[:,1].min();th=np.arctan2(R[:,0],R[:,2]);W,E=d['arms'][:,2],d['arms'][:,1]
    trunk=lambda R:np.abs(R[:,0])<2.75
    if hem:
        z=zone(V,F,R,lambda R:(R[:,1]<lo+1.9)&(np.abs(R[:,0])<5));Rz=z[2];t=np.arctan2(Rz[:,0],Rz[:,2]);n=26 if kind!='vine' else 13;rad=2.6;x=t*rad;per=2*np.pi*rad/n;L+=band(z,x,Rz[:,1],lo+.42,.72,per,kind)
    if 'clavi' in style:      # two stripes from the shoulders down
        x0,w=.92,.34;top=ne[1]+1.2
        z=zone(V,F,R,lambda R:(np.abs(np.abs(R[:,0])-x0)<w+.25)&(R[:,1]>lo+1.75)&(R[:,1]<top));
        if z:
            V2,F2,R2=z;n=0
            fr=(R2[:,1]>lo+1.75)
            for s in(1,-1):
                k=(s*R2[:,0]>0)[F2].all(1);zz=(V2,F2[k],R2);L+=band(zz,R2[:,1],s*R2[:,0],x0-w/2,w,.62,'disc' if kind!='plain' else 'plain')
    if 'round' in style:
        for s in(1,-1):
            for cy in(lo+3.2,):
                z=zone(V,F,R,lambda R:(np.hypot(R[:,0]-s*1.85,R[:,1]-cy)<1.0)&(R[:,2]>0))
                if z:L+=roundel(z,s*1.85,cy,.62,z[2][:,0],z[2][:,1])
    # cuffs and arm bands
    for i in(0,1):
        v=W[i]-E[i];l=np.linalg.norm(v);v=v/l;q=lambda R:(R-E[i])@v;rr=lambda R:np.linalg.norm(R-E[i]-np.outer(q(R),v),axis=1);b1=np.cross(v,[0,0,1.]);b1/=np.linalg.norm(b1);b2=np.cross(v,b1);sd=lambda R:np.sign(R[:,0])==np.sign(W[i][0])
        z=zone(V,F,R,lambda R:(q(R)>l-1.35)&(rr(R)<2.6)&sd(R)&(np.abs(R[:,0])>2.2))
        if z:
            Rz=z[2];a=np.arctan2((Rz-E[i])@b1,(Rz-E[i])@b2);x=a*1.3;L+=band(z,x,q(Rz),l-.95,.55,2*np.pi*1.3/13,kind)
    return L
def cape_ornament(d,kind='vine',y='cr',column=True,h=.7,per=.95):
    """hem band of a bell cloak and, down the front, a broad stripe"""
    V=tidy(d['cv'],d['cf'],8);F=d['cf'];R=d['cr'].astype(float);lo=R[:,1].min();hi=R[:,1].max();L=[]
    z=zone(V,F,R,lambda R:R[:,1]<lo+1.8);Rz=z[2];t=np.arctan2(Rz[:,0]/1.3,Rz[:,2]);x=t*3.05;n=round(2*np.pi*3.05/per);L+=band(z,x,Rz[:,1],lo+.38,h,2*np.pi*3.05/n,kind)
    if column:
        z=zone(V,F,R,lambda R:(np.abs(R[:,0])<.75)&(R[:,1]>lo+1.35)&(R[:,1]<hi-.75))
        if z:
            Rz=z[2]
            for s in(1,-1):
                k=(s*Rz[:,2]>0)[z[1]].all(1);L+=band((z[0],z[1][k],Rz),Rz[:,1],Rz[:,0],-.36,.72,.92,'cross' if s>0 else 'plain')
    return L

def edge_band(V,F,gap=.10,h=.55,per=.7,kind='diamond'):
    """ornament along the free edge of a cloak"""
    from collections import Counter
    E=np.sort(np.concatenate([F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]]),1);q,c=np.unique(E,axis=0,return_counts=True);B=q[c==1];idx,off,cl=vchain(B);L=[]
    for a,b in zip(off[:-1],off[1:]):
        I=idx[a:b]
        if len(I)<40:continue
        P=V[I];l=np.r_[0,np.cumsum(np.linalg.norm(np.diff(P,axis=0),axis=1))];n=max(1,round(l[-1]/per));l=l*n*per/l[-1]
        from scipy.spatial import cKDTree
        D,i=cKDTree(P).query(V);D=D.astype(float);s=l[i];
        for _ in range(3):pass
        R=np.stack([s,D,0*D],1);z=fine(V,F,R,(D<h+gap+.35)[F].any(1),2)
        if z is None:continue
        V2,F2,R2=z;D2,i2=cKDTree(P).query(V2);ii=np.clip(i2,1,len(P)-2);t=P[ii+1]-P[ii-1];t=t/np.maximum(np.linalg.norm(t,axis=1,keepdims=True),1e-9);dl=V2-P[ii];u=(dl*t).sum(1);R2=np.stack([l[ii]+u,np.sqrt(np.maximum((dl**2).sum(1)-u**2,0)),0*u],1);L+=band((V2,F2,R2),R2[:,0],R2[:,1],gap,h,per,kind)
    return L
