import sc
from poser import nz
from sc2 import *
# ------------------------------------------------------------------ 5 the Fathers
def mitre():
    """bishop's mitre: two curved shields"""
    L=[];O=[]
    for s in(1,-1):
        u=np.linspace(-1,1,21);v=np.linspace(0,1,10);U,Vv=np.meshgrid(u,v,indexing='ij');top=2.5-1.55*np.abs(U)**1.25;a=U*np.pi/2;r=1.13*(1-.25*Vv**2);G=np.stack([r*np.sin(a),Vv*top,s*(r*np.cos(a)*(1-.55*Vv)+.02)],-1);m=grid_mesh(G,sugg=False,border=True,color=PALE,e=1,w=2.2);m.con=False;O.append(m)
        f=lambda uu,vv:np.stack([1.15*(1-.25*vv**2)*np.sin(uu*np.pi/2),vv*(2.5-1.55*np.abs(uu)**1.25),s*(1.15*(1-.25*vv**2)*np.cos(uu*np.pi/2)*(1-.55*vv)+.05)],-1)
        q=np.linspace(-1,1,30)
        for h in(.13,.26):L.append(f(q,np.clip(h*2.5/(2.5-1.55*np.abs(q)**1.25),0,1)))
        t=np.linspace(.18,.92,14)
        for d in(-.09,.09):L.append(f(np.full(14,d),t))
        L.append(f(q,np.full(30,.90)))
    return O,Lines(L,color=GOLD,e=.75,w=1.5,bias=.015)
def halo(M,r=1.95,c=(0,8.35,-.1)):
    p=M@np.array([*c,1.]);R=M[:3,:3];out=[]
    for q in(r,r*.93):a=np.linspace(0,2*np.pi,73);out.append(p[:3]+(np.stack([q*np.cos(a),q*np.sin(a),0*a-.35],1))@R.T)
    return Lines(out,color=PALE,e=1.05,w=1.9,bias=.004)
def openbook(s=.62):
    """small open book for the hands, upright towards the holder"""
    L=[];O=[];u=np.linspace(0,1,8)
    for k in(-1,1):
        x=k*3.0*u;z=.55*np.sin(np.pi*u**.6)*.5;G=np.stack([np.stack([x,z*0+.10+z,np.full(8,q)],1) for q in(-2.1,2.1)]);m=grid_mesh(G,sugg=False,border=True,color=PALE,e=1,w=2);m.con=False;O.append(m)
        for i in range(7):q=1.6-i*.52;a=np.linspace(.12,.9,6);L.append(np.stack([k*3.0*a,.12+.55*np.sin(np.pi*a**.6)*.5+0*a,0*a+q],1))
        O.append(box((k*1.55,0,0),(3.2,.12,4.5),color=PALE,e=.95,w=2))
    return O,Lines(L,color=GOLD,e=.55,w=1.2,bias=.02)
@cache
def fathers():
    """five frozen figures: (lines, body that hides)"""
    import os,pickle
    p='fathers.pkl'
    if os.path.exists(p):return pickle.load(open(p,'rb'))
    R=[]
    def withx(O,ex):
        O=dict(O)
        for i,o in enumerate(ex):O[f'x{i}']=o
        return O
    def hat(O):
        m,l=mitre();M=O['_head'];H=M.copy();H[:3,3]=(M@np.array([0,8.22,.14,1.]))[:3];return [x.moved(H) for x in m]+[l.moved(H)]
    def cod(O,p,ry=0,rx=0,rz=0,s=.72):return [x.moved(T(*p,ry=ry,rx=rx,rz=rz,s=s)) for x in shutbook()]
    A=bake('fa','fa','old',beard=dict(length=1.5,seed=1,curl=.06));A2=bake('fa2','fa','old',beard=dict(length=1.0,wave=.12,seed=3),hair='long',hk=dict(length=1.3,n=70));A3=bake('fa3','fa','old',beard=dict(length=2.1,seed=5,wave=.08),hair='tonsure')
    B=bake('fb','fb','old',beard=dict(length=1.3,seed=6),hair='tonsure');b,l=openbook()
    cb=cod(A,(.9,10.2,3.0),rx=78,rz=-8);bk=[x.moved(T(0,10.25,4.6,rx=22,s=.72)) for x in b+[l]]
    V=[(A,hat(A)+cb+[halo(A['_head'])]),(A2,cb+[halo(A2['_head'])]),(B,bk+[halo(B['_head'])]),(A3,cb+[halo(A3['_head'])]),(B,hat(B)+bk+[halo(B['_head'])])]
    if os.path.exists('fig_fc.npz'):
        Cc=bake('fc','fc','old',beard=dict(length=1.7,seed=8));V.append((Cc,cod(Cc,(.7,10.7,3.1),rx=74,rz=-6)+[halo(Cc['_head'])]))
    R=[]
    for O,x in V:R.append(freeze(withx(O,x),view=(6,12,60),tgt=(0,9,0)))
    pickle.dump(R,open(p,'wb'));return R
@cache
def seats():
    g=np.random.default_rng(12);P=[];cnt=[5,7,9,11,14,16,18]
    for r,n in enumerate(cnt):
        R=24+r*11.5;y=r*6.6;half=np.radians(lerp(24,33,r/6))
        for i in range(n):
            a=(i/(n-1)-.5)*2*half+(0 if r%2==0 else half/(n-1)*.35);P.append((R*np.sin(a),y,-R*np.cos(a)+24,np.degrees(-a)+g.uniform(-6,6),r,i))
    return P
@cache
def heroes():
    A=bake('fa','fa','old',beard=dict(length=1.5,seed=1,curl=.06));m,l=mitre();M=A['_head'];H=M.copy();H[:3,3]=(M@np.array([0,8.22,.14,1.]))[:3]
    return put(A,e=1.1)+[x.moved(H) for x in m]+[l.moved(H),halo(M)]+[x.moved(T(.9,10.2,3.0,rx=78,rz=-8,s=.72)) for x in shutbook()]
NAMES=['Augustine','Chrysostom','Jerome','Ambrose','Gregory','Basil','Bede','Origen','Cyril','Hilary','Athanasius']
def s_fathers(t,D):
    F=fathers();P=seats();u=np.clip(t/D,0,1);v=ease(u*1.08);d=np.exp(lerp(np.log(13),np.log(128),v));a=np.radians(lerp(20,-9,v));tg=lerp((0,15.0,1),(0,37,-26),v**1.3);el=np.radians(lerp(3,8,v));pos=tg+d*np.array([np.sin(a)*np.cos(el),np.sin(el),np.cos(a)*np.cos(el)]);cam=Cam(pos,tg,40,W=sc.CW,H=sc.CH);O=[]
    n=len(P);order=sorted(range(n),key=lambda i:(P[i][4],abs(P[i][5]-(5+2*P[i][4])/2)));lab=[];cp=np.array(cam.p)
    lit=1+(n-1)*ease((t-.35)/(D*.62))
    for k,i in enumerate(order):
        x,y,z,ry,r,j=P[i];on_=np.clip(lit-k,0,1);M=T(x,y,z,ry=ry)
        if k<10:a0=np.radians(-ry);lab.append((k,(x+3.6*np.sin(-a0),y+8.0,z+3.6*np.cos(a0)),float(on_)))
        if k==0:
            if d<60:O+=[o.moved(M) for o in heroes()];continue
        q=(np.array([x,y+9,z])-cp)@cam.R[2]
        if q<2:continue
        L,oc=F[0 if k==0 else (i*7+r*3)%len(F)];e=(.10+.95*on_)*np.clip(1.15-r*.07,.5,1);l=L.moved(M);l.ei=np.where(L.ei<.605,L.ei*(1-.09*r),L.ei)*e;l.w=2.3 if q<50 else 1.7 if q<85 else 1.35;l.color=np.array(GOLD if (i+r)%3 else (1,.74,.38),np.float32);O+=[l,oc.moved(M)]
        
    # tiers
    tr=[]
    for r in range(8):
        R=24+r*11.5-5.2;aa=np.radians(np.linspace(-46,46,60))
        for yy in((r-1)*6.6,r*6.6) if r else (0,):tr.append(np.stack([R*np.sin(aa),np.full(60,max(yy,0)),-R*np.cos(aa)+24],1))
    O.append(Lines(tr,color=DIM,e=.34,w=1.5));
    G=[]
    for r in range(8):
        R=24+r*11.5-5.2;aa=np.radians(np.linspace(-46,46,40));G.append(np.stack([R*np.sin(aa),np.full(40,max((r-1)*6.6,0.)),-R*np.cos(aa)+24],1));G.append(np.stack([R*np.sin(aa),np.full(40,r*6.6),-R*np.cos(aa)+24],1))
    m=grid_mesh(np.array(G),sugg=False,border=False);m.con=False;O.append(m);O.append(sky(cam,t,.8));O.append(motes((-60,0,-60),(60,70,30),t,260,8,e=.5,size=.10))
    # threads of light that rise from the books and meet above
    s=np.clip((t-D*.60)/(D*.36),0,1)
    if s>0:
        TH=[];top=np.array([0,72,-34.])
        for k,i in enumerate(order[1:]):
            x,y,z,ry,r,j=P[i];a0=np.radians(-ry);p0=np.array([x+3*np.sin(-a0),y+10.6,z+3*np.cos(a0)]);c=p0*np.array([.55,1,1])+np.array([0,26,3]);q=np.linspace(0,1,26)*np.clip(s*1.5-.5*(k/n),0,1);q=q[:,None];TH.append((1-q)**2*p0+2*q*(1-q)*c+q*q*top)
        O.append(Lines(TH,color=(1,.80,.42),e=.62*s,w=1.4,bias=.01));O.append(Dots([p[-1] for p in TH],color=(1,.9,.62),e=1.3*np.clip((1-s)*2.2,0,1),r=2,size=.30))
        O.append(Dots([top],color=(1,.9,.6),e=2.4*s**3,r=3,size=1.1))
    return cam,O,dict(bg=bgd(cam,[((0,10,0),30,(.13,.08,.03)),((0,72,-34),30,(.24*s,.15*s,.05*s))]),labels=lab,count=int(round(lit)))
# ------------------------------------------------------------------ 6 the chain
@cache
def link(a=.62,b=.80,r=.235):
    n=64;t=np.linspace(0,1,n,endpoint=False);per=4*a+2*np.pi*b;s=t*per;C=[];Tn=[]
    for x in s:
        if x<2*a:C.append((x-a,b));Tn.append((0,1))
        elif x<2*a+np.pi*b:q=(x-2*a)/b;C.append((a+b*np.sin(q),b*np.cos(q)));Tn.append((np.sin(q),np.cos(q)))
        elif x<4*a+np.pi*b:y=x-2*a-np.pi*b;C.append((a-y,-b));Tn.append((0,-1))
        else:q=(x-4*a-np.pi*b)/b;C.append((-a-b*np.sin(q),-b*np.cos(q)));Tn.append((-np.sin(q),-np.cos(q)))
    C=np.array(C);Tn=np.array(Tn);p=np.linspace(0,2*np.pi,20,endpoint=False);G=np.stack([np.stack([C[:,0]+r*np.cos(q)*Tn[:,0],C[:,1]+r*np.cos(q)*Tn[:,1],np.full(n,r*np.sin(q)*1.0)],1) for q in p],1)
    I=np.arange(n*20).reshape(n,20);I=np.vstack([I,I[:1]]);I=np.hstack([I,I[:,:1]]);F=np.concatenate([np.stack([I[:-1,:-1],I[1:,:-1],I[1:,1:]],-1).reshape(-1,3),np.stack([I[:-1,:-1],I[1:,1:],I[:-1,1:]],-1).reshape(-1,3)]);V=G.reshape(-1,3)
    m=Mesh(V,F,sugg=False,border=False,color=PALE,e=1.1,w=2.6);c=(m.N[:, :2]*np.repeat(Tn,20,0)).sum(1)
    if ((m.N[:,:2]*(np.repeat(Tn,20,0)*np.tile(np.cos(p),n)[:,None])).sum()+ (m.N[:,2]*np.tile(np.sin(p),n)).sum())<0:m=Mesh(V,F[:,::-1],sugg=False,border=False,color=PALE,e=1.1,w=2.6)
    L=[]
    for q in(.9,1.25,np.pi-.9,np.pi-1.25,-.9,-np.pi+.9):
        P=np.stack([C[:,0]+(r+.004)*np.cos(q)*Tn[:,0],C[:,1]+(r+.004)*np.cos(q)*Tn[:,1],np.full(n,(r+.004)*np.sin(q))],1);L.append(np.vstack([P,P[:1]]))
    # hatch marks like chased gold
    for i in range(0,n,2):
        q=np.linspace(1.25,np.pi-1.25,4);L.append(np.stack([C[i,0]+(r+.004)*np.cos(q)*Tn[i,0],C[i,1]+(r+.004)*np.cos(q)*Tn[i,1],(r+.004)*np.sin(q)],1))
    return m,Lines(L,color=(1,.70,.32),e=.5,w=1.2,bias=.01),2*(a+b)-2*r+.02
def s_chain(t,D):
    m,l,p=link();N=26;R=N*p/(2*np.pi);u=np.clip(t/D,0,1);O=[];v=ease((t-.9)/(D-1.5));th0=np.radians(100)
    ang=th0-np.radians(lerp(0,95,ease(u*1.3)));c=np.array([R*np.cos(ang),R*np.sin(ang),0.]);near=c*1.0;d=np.exp(lerp(np.log(8.5),np.log(68),v));dirv=nz(lerp((.55*np.cos(ang-1.9),.55*np.sin(ang-1.9),.85),(.10*np.sin(t*.5),.05,1),v));tg=lerp(near,(0,-3.0,0),v);cam=Cam(tg+d*dirv,tg,38,W=sc.CW,H=sc.CH)
    made=np.clip(t/1.5,0,1)*N*1.02+3
    for i in range(N):
        k=(i-0)%N;a=th0+.35-2*np.pi*k/N;s=np.clip(made-k,0,1)
        if s<=0:continue
        X=np.array([-np.sin(a),np.cos(a),0]);Y=np.array([np.cos(a),np.sin(a),0]);tw=np.radians(45 if i%2 else -45);Zv=np.array([0,0,1.]);Y2=np.cos(tw)*Y+np.sin(tw)*Zv;Z2=np.cross(X,Y2);M=np.eye(4);drop=(1-ease(s))*3
        M[:3,:3]=np.stack([X,Y2,Z2],1);M[:3,3]=np.array([R*np.cos(a),R*np.sin(a),drop]);hot=np.exp(-((made-k-1)/1.6)**2);x=m.moved(M);O.append(x.style(e=1.35*ease(s)+.9*hot,w=2.7 if d<20 else 2.1))
        f=lod(cam,M[:3,3],.12,2.,6)
        if f>.02:O.append(l.moved(M).style(e=.8*f*s))
        if .05<hot and k<N and made<N+2:O.append(embers(M[:3,3],t,10,1.4,.7,i,e=.9*hot))
    # the sun of the logo grows inside the ring
    g=ease((t-1.55)/1.1)
    if g>0:
        ry=[]
        for k in range(40):
            a=2*np.pi*k/40+np.pi/2;r0=2.3;r1=[6.6,4.8,7.3,4.8][k%4];r1=r0+(r1-r0)*g;ry.append(np.array([[r0*np.cos(a),r0*np.sin(a),0],[r1*np.cos(a),r1*np.sin(a),0]]))
        O.append(Lines(ry,color=GOLD,e=.95*g,w=2.0));O.append(Lines([np.c_[circle(80,1.85),np.zeros(81)],np.c_[circle(80,1.58),np.zeros(81)]],color=PALE,e=1.0*g,w=2.1))
        O.append(Lines([np.array([[0,-.95,0],[0,.95,0]]),np.array([[-.62,.30,0],[.62,.30,0]])],color=PALE,e=1.1*g,w=2.6))
    O+=[motes((-20,-30,-14),(20,30,14),t,300,9,e=.5,size=.045),sky(cam,t,.7)]
    return cam,O,dict(bg=bgd(cam,[((0,0,0),11,(.24*g+.03,.145*g+.02,.045*g+.005)),(tuple(tg),4+4*v,(.10*(1-v),.06*(1-v),.02*(1-v)))]))
# ------------------------------------------------------------------ 7 the tomb
@cache
def tomb():
    S={};g=np.random.default_rng(6);n=(90,56);X=np.linspace(-60,60,n[0]);Y=np.linspace(0,52,n[1]);A,B=np.meshgrid(X,Y,indexing='ij')
    from scipy.ndimage import gaussian_filter
    N=sum(gaussian_filter(g.normal(0,1,n),q)*q*w for q,w in((1.1,.9),(2.6,2.0),(6,3.4)));face=-22+N+.0045*A**2*.6-.10*B-.004*np.maximum(B-30,0)**2;A0=arch(8.4,13.5)
    dx=np.abs(A);hole=(dx<6.4)&(B<16);face=np.where(hole,np.maximum(face,-21.2),face);k=np.exp(-((dx/9)**2+(np.maximum(B-6,0)/11)**2)**3);face=face*(1-k)-21*k
    G=np.stack([A,B,face],-1);m=grid_mesh(G[::-1],sugg=True,border=False,color=DIM,e=.8,w=1.6);m.sthr=.05;m.sndv=.10;m.se=.9
    ins=inarch(8.4,13.5,0,0,pad=.35);P=m.V;bad=np.array([ins(*q) for q in P[:,:2]]);m.F=m.F[~bad[m.F].any(1)];S['rock']=m
    C=[]  # cracks
    for i in range(460):
        x,y=g.uniform(-55,55),g.uniform(1,48);a=g.uniform(-.5,.5)+(np.pi/2 if g.random()<.65 else 0);p=[(x,y)]
        for _ in range(g.integers(4,13)):a+=g.normal(0,.35);p.append((p[-1][0]+.9*np.cos(a),p[-1][1]+.9*np.sin(a)))
        p=np.array(p)
        if (np.abs(p[:,0])<6.6).any() and (p[:,1]<17).any():continue
        zi=np.clip((p[:,0]+60)/120*(n[0]-1),0,n[0]-2);yi=np.clip(p[:,1]/52*(n[1]-1),0,n[1]-2);i0=zi.astype(int);j0=yi.astype(int);f=zi-i0;h=yi-j0;z=(face[i0,j0]*(1-f)*(1-h)+face[i0+1,j0]*f*(1-h)+face[i0,j0+1]*(1-f)*h+face[i0+1,j0+1]*f*h);C.append(np.c_[p,z+.25])
    S['cr']=Lines(C,color=DIM,e=.32,w=1.3,bias=.012)
    f=lambda a,z:np.c_[a,np.full(len(a),z)];B1=arch(11,15);S['fr']=Lines([f(A0,-20.7),f(B1,-20.6),f(A0,-24)]+[np.array([[*A0[i],-20.7],[*A0[i],-24]]) for i in(0,1,17,31,-1)],color=GOLD,e=.95,w=2.1,bias=.02)
    S['in']=[plane((-9,0,-31),(18,0,0),(0,18,0)),Lines([f(arch(4.2,8.5),-30.9),np.array([[-6,3.2,-26],[-2.6,3.2,-26],[-2.6,3.2,-30.9]]),np.array([[-2.6,0,-26],[-2.6,3.2,-26]])],color=AMB,e=.55,w=1.7)]
    # the round stone beside the door
    st=[];r=7.4;q=np.linspace(0,2*np.pi,72,endpoint=False);jag=1+.018*np.sin(5*q+1)+.012*np.sin(11*q);G=np.stack([np.stack([w*r*jag*np.cos(q),w*r*jag*np.sin(q),np.full(72,z)],1) for w,z in((.02,1.1),(.93,1.1),(1,.9),(1,-.9),(.93,-1.1),(.02,-1.1))],1);sm_=grid_mesh(G[::-1],closeu=True,sugg=False,border=False,color=PALE,e=.95,w=2.3,crease=40);sm_.hard=False;S['stone']=sm_
    cc=[]
    for i in range(26):
        a,ra=g.uniform(0,6.28),g.uniform(.5,6.2);p=[(ra*np.cos(a),ra*np.sin(a))];h=g.uniform(0,6.28)
        for _ in range(g.integers(3,7)):h+=g.normal(0,.5);p.append((p[-1][0]+.6*np.cos(h),p[-1][1]+.6*np.sin(h)))
        p=np.array(p)
        if (np.hypot(*p.T)<6.6).all():cc.append(np.c_[p,np.full(len(p),1.13)])
    S['stl']=Lines(cc,color=GOLD,e=.42,w=1.3,bias=.012);SM=T(11.4,7.35,-18.4);S['stone']=S['stone'].moved(SM);S['stl']=S['stl'].moved(SM)
    # ground: gentle rings, stones, grass
    x=np.linspace(-90,90,80);z=np.linspace(-24,110,80);XX,ZZ=np.meshgrid(x,z,indexing='ij');yy=-.35+.9*gaussian_filter(g.normal(0,1,(80,80)),5)*5*np.clip((np.hypot(XX,ZZ+4)-14)/20,0,1);yy=np.minimum(yy,-.02);gm=grid_mesh(np.stack([XX,yy,ZZ],-1),sugg=False,border=False,color=SLATE,e=.35,w=1.4);gm=Mesh(gm.V,gm.F[:,::-1],sugg=False,border=False,color=SLATE,e=.35,w=1.4);S['g']=gm
    R=[]
    for i in range(170):
        px,pz=g.uniform(-45,45),g.uniform(-19,70);s=g.uniform(.25,1.0);k=g.integers(5,8);a=np.sort(g.uniform(0,6.28,k));p=np.stack([px+s*np.cos(a),np.maximum(s*.55*np.sin(a),0)+.03,np.full(k,pz)],1);R.append(np.vstack([p,p[:1]]))
    for i in range(260):
        px,pz=g.uniform(-50,50),g.uniform(-18,80);h=g.uniform(.6,1.6);b=g.uniform(-.5,.5);R.append(np.array([[px,0,pz],[px+b*.3,h*.6,pz],[px+b,h,pz]]))
    S['gr']=Lines(R,color=(.62,.62,.46),e=.30,w=1.3,bias=.02)
    a=np.linspace(-np.pi,np.pi,400);H=[]
    for R_,hh,e in((220,26,.45),(330,48,.3)):yy=sum(np.sin(a*f+f)*hh*.4/f**.7 for f in(4,7,11,19))*.5+hh*.8;H.append(Lines([np.stack([R_*np.sin(a),yy,R_*np.cos(a)],1)],color=SLATE,e=e,w=1.6,bias=.02))
    S['h']=H;return S
def cross_halo(M,r=2.15):
    p=M@np.array([0,8.35,-.1,1.]);R=M[:3,:3];a=np.linspace(0,2*np.pi,91);out=[]
    for q in(r,r*.92):out.append(p[:3]+np.stack([q*np.cos(a),q*np.sin(a),0*a-.45],1)@R.T)
    for b in(0,90,180):
        for d in(-1,1):
            q=np.linspace(1.15,r*.92,6);w=.16+.12*(q-1.15);c,s=np.cos(np.radians(b)),np.sin(np.radians(b));out.append(p[:3]+np.stack([q*c-d*w*s,q*s+d*w*c,0*q-.45],1)@R.T)
    return Lines(out,color=PALE,e=1.0,w=1.9,bias=.004)
@cache
def jesus():
    C_=bake('christ','christ','christ',beard=dict(length=.75,wave=.09,seed=2,narrow=.6),hair='long',hk=dict(length=2.0,a0=50,seed=2),shut=True);return put(C_,e=1.2,color=(1,.92,.70),over=dict(mantle=dict(color=WHITE)))+[cross_halo(C_['_head'])]
@cache
def mourner():
    import os
    O=dict(bake('fcw','fc','woman',parts=('hands',)));return put(O,e=.75,w=2.1)
def s_tomb(t,D):
    S=tomb();u=ease(t/D*1.02);a=np.radians(lerp(208,333,u));r=lerp(20,47,u);tg=lerp((0,13.4,0),(.6,10.8,-9),u**2.2);pos=np.array([r*np.sin(a),lerp(14.5,16.5,u),r*np.cos(a)]);cam=Cam(pos,tg,lerp(36,40,u),W=sc.CW,H=sc.CH);p=.5+.5*np.sin(t*1.6);L=ease((t-D*.45)/(D*.5))
    O=[o.moved(T(0,0,0,ry=180)) for o in jesus()]+[S[k] for k in('rock','cr','fr','stone','stl','g','gr')]+S['in']+S['h']
    for x,z,ry in((10.2,-7.5,203),(14.6,-4.0,214)):O+=[o.moved(T(x,0,z,ry=ry,s=.90)) for o in mourner()]
    # light waiting inside the tomb
    q=np.linspace(-1,1,9);O.append(Lines([np.array([[x*3.4,.05,-24],[x*7.5,.05,-9]]) for x in q],color=WHITE,e=.45*L,w=1.5));O.append(motes((-4,0,-29),(4,12,-15),t,60,3,e=1.1*L,size=.05,color=WHITE))
    O+=[motes((-24,0,-16),(24,26,24),t,140,11,e=.35),sky(cam,t)]
    return cam,O,dict(bg=bgd(cam,[((0,6.5,-27),8.5,(.15*L,.20*L,.27*L)),((0,13,0),13,(.09,.065,.035))]))
# ------------------------------------------------------------------ 8 the tear
@cache
def face2():
    C_=bake('christ2','christ2','christ',beard=dict(length=.8,wave=.09,seed=2,narrow=.6),hair='long',hk=dict(length=2.1,a0=48,seed=2,n=130),shut=True,parts=('head',),lev=2);import cast
    H=Head(cast.body('christ'));M=C_['_head'];e=H.eL;x=np.linspace(0,1,40);px=e[0]+.02+.16*x**1.5;py=e[1]-.12-1.0*x;P,N=H.front(px,py);ok=~np.isnan(P).any(1);P=(P+N*.05)[ok]@M[:3,:3].T+M[:3,3]
    return put(C_,e=1.15,w=2.8,color=(1,.92,.70),over=dict(mantle=dict(color=WHITE))),P,M
def s_tear(t,D):
    O,P,M=face2();u=ease(t/D);c=(M@np.array([.1,7.55,.8,1.]))[:3];a=np.radians(lerp(40,22,u));r=lerp(10.5,8.4,u);cam=Cam(c+r*np.array([np.sin(a),-.10,np.cos(a)]),c+np.array([0,-.55,0]),27,W=sc.CW,H=sc.CH);O=list(O)
    s=np.clip((t-.75)/1.5,0,1);k=ease(s)*(len(P)-1);i=int(k);p=P[i]+(P[min(i+1,len(P)-1)]-P[i])*(k-i)
    tr=P[:i+1]
    if len(tr)>1:
        l=Lines([np.vstack([tr,p])],color=WHITE,e=.9,w=2.2,bias=.03);O.append(l)
    fall=max(t-2.3,0);q=p-np.array([0,4.9*fall**2*1.6,-.02]);
    if t>.35:O.append(Dots([q],color=(.92,.97,1),e=1.7*np.clip((t-.35)/.4,0,1),r=2.6,size=.042,free=True))
    O+=[motes(c-[6,6,6],c+[6,6,4],t,120,13,e=.45,size=.02),sky(cam,t,.6)]
    return cam,O,dict(bg=bgd(cam,[(tuple(c),3.6,(.13,.095,.055))]))
# ------------------------------------------------------------------ 9 the town tonight
@cache
def town():
    g=np.random.default_rng(21);M=[];R=[];W=[];Lt=[];D=[]
    for i in range(-9,10):
        for j in range(-3,16):
            if g.random()<.10 and not(i==0 and j==0) or (j<0 and i in(0,1,2)):continue
            x=i*19+g.uniform(-2.5,2.5);z=-j*21+g.uniform(-3,3);w,d,h=g.uniform(9,13),g.uniform(9,13),g.uniform(8,15);
            if i==0 and j==0:x,z,w,d,h=0,0,12,11,13
            k=g.random()
            if k<.72:
                rh=g.uniform(3.5,5.5);p=[(-w/2,0),(w/2,0),(w/2,h),(0,h+rh),(-w/2,h)];V=[(x+a,b,z+s*d/2) for s in(1,-1) for a,b in p];F=[(0,1,2),(0,2,4),(4,2,3),(5,7,6),(5,9,7),(9,8,7)]+[t for q in range(5) for t in((q,q+5,(q+1)%5+5),(q,(q+1)%5+5,(q+1)%5))];m=Mesh(V,F,color=DIM,e=.5,w=1.6,crease=15,sugg=False)
                for q in range(1,6):
                    for s in(-1,1):R.append(np.array([[x+s*w/2*(1-q/6),h+rh*q/6+.03,z-d/2],[x+s*w/2*(1-q/6),h+rh*q/6+.03,z+d/2]]))
            else:m=box((x,h/2+3,z),(w,h+6,d),e=.5,w=1.6)
            M.append(m)
            for a in(-.26,.26):
                for b in((.28,) if h<10 else (.25,.68)):
                    if i==0 and j==0 and a>0 and b>.5:continue
                    cx,cy=x+a*w,b*h;q=np.array([[cx-1,cy-1.25],[cx+1,cy-1.25],[cx+1,cy+1.25],[cx-1,cy+1.25],[cx-1,cy-1.25]]);W.append(np.c_[q,np.full(5,z+d/2+.04)]);W.append(np.array([[cx,cy-1.25,z+d/2+.04],[cx,cy+1.25,z+d/2+.04]]))
                    if g.random()<.13:D.append((cx,cy,z+d/2+.3))
    c=merge(M);st=[]
    for i in range(-10,10):st.append(np.array([[i*19+9.5,0,60],[i*19+9.5,0,-330]]))
    return c,Lines(R,color=DIM,e=.20,w=1.2,bias=.004),Lines(W,color=DIM,e=.45,w=1.4,bias=.004),np.array(D),Lines(st,color=SLATE,e=.3,w=1.4)
def s_town(t,D):
    c,R,W,Dt,st=town();u=ease(t/D*1.03);w0=np.array([.26*12,.68*13,5.6]);d=np.exp(lerp(np.log(120),np.log(6.2),u));pos=w0+d*np.array([lerp(.35,.05,u),lerp(.50,.04,u),1]);tg=lerp((0,4,-46),tuple(w0),ease(u*1.35));cam=Cam(pos,tg,40,W=sc.CW,H=sc.CH);cx,cy,cz=w0;O=[c,R,W,st,plane((-400,-.05,200),(800,0,0),(0,0,-700))]
    e=1.1;q=lambda s,z:np.array([[cx-s,cy-1.55*s/1.25,z],[cx+s,cy-1.55*s/1.25,z],[cx+s,cy+1.55*s/1.25,z],[cx-s,cy+1.55*s/1.25,z],[cx-s,cy-1.55*s/1.25,z]]);O.append(Lines([q(1.25,5.56),q(1.5,5.57)],color=PALE,e=e,w=2.2))
    O.append(Lines([np.array([[cx-1.7,cy-1.95,5.8],[cx+1.7,cy-1.95,5.8]]),np.array([[cx,cy-1.55,5.57],[cx,cy+1.55,5.57]])],color=GOLD,e=.9,w=2))
    f=.92+.08*np.sin(3*t);O.append(Dots(Dt,color=(1,.76,.38),e=.9,r=1.8,size=.5));O.append(Dots([(cx,cy,5.7)],color=(1,.86,.55),e=2.2*f*(1-u)**.5,r=3,size=.9));O.append(sky(cam,t))
    return cam,O,dict(bg=bgd(cam,[((cx,cy,5.2),2.6+3*(1-u),(.42*f,.27*f,.10*f))],top=(.012,.022,.052)))
if __name__=='__main__':
    import sys,time
    fn=globals()['s_'+sys.argv[1]];D=float(sys.argv[2]);ts=[float(x) for x in sys.argv[3].split(',')];k=float(sys.argv[4]) if len(sys.argv)>4 else .5;ims=[]
    for t in ts:
        a=time.time();x,_=sc.shot(fn,t,D,int(1080*k),int(1920*k));ims.append(finish(x));print(t,round(time.time()-a,2),flush=True)
    cv2.imwrite(f'p_{sys.argv[1]}.png',np.hstack(ims)[...,::-1])
