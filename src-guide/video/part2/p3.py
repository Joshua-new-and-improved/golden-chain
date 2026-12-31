# scenes of Part 2: the forty-nine of Abitinae
import sys,cv2
from crowd import *
from codex import codex,VUL
CW,CH=1080,1920
import json
TL=json.load(open('/home/claude/vid/e2/tl.json'));_e=TL['edge']
def cm(pos,tgt,fov):return Cam(pos,tgt,fov,W=CW,H=CH)
def path(t,D,a,b,k=1.):return ease(np.clip(t/D,0,1))*k
RY=lambda x,z,a,y=0,s=1:T(x,y,z,s=s,ry=a)
def halo(c,t,s=0,e=.55,n=14,r0=1.,r1=1.9,color=(1,.72,.30),cam=None):
    """short rays around a flame"""
    x,y=(cam.R[0],cam.R[1]) if cam is not None else (np.array([1,0,0]),np.array([0,1,0]));y=y if y[1]>0 else -y;L=[]
    for i in range(n):a=2*np.pi*i/n+.1*np.sin(t+s);d=np.cos(a)*x+np.sin(a)*y;k=1+.18*np.sin(5*t+i*2.3+s);L.append(np.stack([c+d*r0,c+d*(r0+(r1-r0)*k)]))
    return ln(L,color,e*flick(t,s),1.5,.05,tap=14)
# ---------------------------------------------------------------- 1 the house from above
@cache
def house():
    S={};W,D,h=62,74,25;z0,z1=-32,42;L=[];O=[]
    S['mos']=mosaic(W-1,D-1,7,(0,0,(z0+z1)/2),e=.40)
    S['g']=plane((-400,-.4,400),(800,0,0),(0,0,-800))
    dw,dh=11,18
    A=arch(dw,dh);wf=holed((-W/2,0,z1),(1,0,0),(0,1,0),W,h,A,W/2,0);S['walls']=[wf,plane((-W/2,0,z0),(W,0,0),(0,h,0)),plane((-W/2,0,z1),(0,0,-D),(0,h,0)),plane((W/2,0,z0),(0,0,D),(0,h,0))]
    # wall tops with thickness, inner paintings
    t=2.2;T_=lambda a,b:np.array([[-W/2-a,h+b,z0-a],[W/2+a,h+b,z0-a],[W/2+a,h+b,z1+a],[-W/2-a,h+b,z1+a],[-W/2-a,h+b,z0-a]]);L+=[T_(0,0),T_(t,0)]+[np.array([[x*(W/2+t),0,z],[x*(W/2+t),h,z]]) for x in(-1,1) for z in(z0-t,z1+t)]
    S['top']=ln(L,G1,.95,2.4,.01);P=[]
    P+=put2d(frieze(W,2.6,'rose'),(-W/2,h-4.2,z0));P+=put2d(frieze(W,2.0,'meander'),(-W/2,3.0,z0));P+=put2d(frieze(D,2.6,'rose'),(-W/2,h-4.2,z1),(0,0,-1));P+=put2d(frieze(D,2.0,'meander'),(-W/2,3.0,z1),(0,0,-1))
    P+=put2d(peacock(),(-11,7.5,z0));P+=put2d([l*[-1,1] for l in peacock()],(11,7.5,z0));P+=put2d(vase(1.15),(0,7.4,z0))
    for x in(-24,24):P+=put2d([l*1.5 for l in chirho()],(x,13,z0))
    for z in(-20,-4,12,28):P+=put2d(vase(1.1) if z in(-4,28) else [l*1.5 for l in fish()]+[l*2.2 for l in chirho()][4:],(-W/2,8 if z in(-4,28) else 13,z),(0,0,-1))
    S['paint']=ln(P,ORN,.62,1.6,.008)
    out=[np.c_[a,np.full(len(a),z1+.05)] for a in(A,arch(dw+1.6,dh+.8))]+on(ashlar(W,h,3.2,6.5,4,holes=[inarch(dw,dh,W/2,0,pad=1.2)]),(-W/2,0,z1+t),(1,0,0),(0,1,0),.03)
    S['front']=ln(out,TEAL,.42,1.5,.01);S['side']=ln(on(ashlar(D,h,3.2,6.5,5),(W/2+t,0,z1),(0,0,-1),(0,1,0),.03),TEAL,.34,1.4,.01)
    S['ow']=[plane((W/2+t,0,z1+t),(0,0,-D-2*t),(0,h,0)),holed((-W/2-t,0,z1+t),(1,0,0),(0,1,0),W+2*t,h,A,W/2+t,0),plane((W/2,h,z1+t),(t,0,0),(0,0,-D-2*t)),plane((-W/2-t,h,z1+t),(t,0,0),(0,0,-D-2*t)),plane((-W/2-t,h,z1+t),(W+2*t,0,0),(0,0,-t))]
    S['altar']=altar((0,0,-10));S['st']=[o for x,z in((-13,-16),(13,-16),(-27,8),(27,8),(-27,34),(27,34)) for o in lampstand((x,0,z),11)];return S
@cache
def altar(c=(0,0,0),w=11.,h=8.6,d=5.):
    c=np.array(c,float);O=[box(c+[0,h/2,0],(w,h,d),color=G1,e=1.05,w=2.6),box(c+[0,h+.2,0],(w+.9,.4,d+.9),color=G1,e=1.05,w=2.6)];f=c+[-w/2,0,d/2]
    P=put2d(frieze(w,1.5,'rose'),f+[0,h-2.1,0])+put2d(frieze(w,1.1,'vine'),f+[0,.5,0])+put2d([l*1.15 for l in chirho()],f+[w/2,3.9,0])+put2d([l*.72 for l in fish()],f+[w*.17,3.9,0])+put2d([l*[-.72,.72] for l in fish()],f+[w*.83,3.9,0])
    P+=put2d(frieze(d,1.5,'rose'),f+[w,h-2.1,0],(0,0,-1))+put2d(frieze(d,1.1,'vine'),f+[w,.5,0],(0,0,-1));fr=[np.array([f+[x,h+.0,.47],f+[x+.05*np.sin(x*9),h-.75,.5]]) for x in np.linspace(-.4,w+.4,64)]
    return O+[ln(P,ORN,.8,1.7,.008),ln(fr,G1,.6,1.4,.01)]
KIND=['orant','orantm','reader','orantm','orant','bound','orantm','orant']
@cache
def people():
    """47 people standing in rows before the altar; with the priest and the reader they are 49"""
    r=np.random.default_rng(12);P=[];rows=((3,-9),(9,8),(11,16.5),(12,25),(12,33.5));P=[]
    for n,z in rows[1:]:
        for i in range(n):
            x=(i-(n-1)/2)*(50/(n-1));x+=np.sign(x)*(1.6 if abs(x)<8 else 0);P.append((x+r.uniform(-.7,.7),z+r.uniform(-1.2,1.2)))
    P+=[(-22,-8),(22,-8),(-24,-18)];assert len(P)==47;out=[]
    for i,(x,z) in enumerate(P):
        a=np.degrees(np.arctan2(0-x,-14-z))+r.uniform(-8,8);out.append((KIND[r.integers(len(KIND))],x,z,a,r.uniform(.90,1.02)))
    return out
def placed(kinds,view,el,e=1.,w=2.0,color=None):
    """frozen figures for a camera that looks from azimuth view (degrees)"""
    O=[]
    for k,x,z,a,s in kinds:
        rel=((view-a+180)%360)-180;q=int(np.round(rel/30)*30);O+=fz(freeze2(fig(k),q,el,k),RY(x,z,a,s=s),e=e,w=w,color=color)
    return O
@cache
def crowd1():return placed(people(),24,40)
def batch(O):
    """join frozen figures of one style"""
    m=[o for o in O if isinstance(o,Mesh)];R=[]
    V=np.concatenate([o.V for o in m]);n=np.cumsum([0]+[len(o.V) for o in m][:-1]);F=np.concatenate([o.F+k for o,k in zip(m,n)]);c=Mesh.__new__(Mesh);c.__dict__.update(m[0].__dict__);c.V=V.astype(np.float32);c.F=F.astype(np.int32);c.N=np.zeros_like(c.V);c.border=np.zeros((0,2),int);c.crease=np.zeros((0,2),int);c.con=False;c.sugg=False;R.append(c);D_={}
    for o in O:
        if not isinstance(o,Mesh):D_.setdefault((tuple(np.round(o.color,3)),o.w),[]).append(o)
    return R+[joinl(v) for v in D_.values()]
@cache
def soldiers1():
    r=np.random.default_rng(3);O=[];tips=[];P=[(14+9*i,62+5.5*j,-92+r.uniform(-6,6),'torch' if (i+2*j)%4==0 else 'guard') for i in range(8) for j in range(2)]
    return {},P
    for k in('guard','torch'):
        L,tip=soldier(k);L=[o for o in L];
        d={str(i):o for i,o in enumerate(L)};
        for i,o in d.items():
            if isinstance(o,Mesh):o.sthr=getattr(o,'sthr',.5)
        q=int(round((((24+92)+180)%360-180)/30)*30);base[k]=(freeze2(d,q,40,'s_'+k,drop=()),tip)
    return base,P
@cache
def town1():
    r=np.random.default_rng(7);M=[];L=[];OC=[]
    for i in range(-6,9):
        for j in range(-7,6):
            x,z=i*62+r.uniform(-5,5),j*62+r.uniform(-5,5)
            if abs(x)<56 and -62<z<46:continue
            if 46<=z<92 and x>-60:continue
            w,d,h=r.uniform(34,50),r.uniform(34,50),r.uniform(16,34);b=box((x,h/2,z),(w,h,d),color=TEAL,e=.5,w=1.6);M.append(b);p=1.8
            L+=[np.array([[x+a*(w/2-p),h,z+c*(d/2-p)] for a,c in((-1,-1),(1,-1),(1,1),(-1,1),(-1,-1))])]
            for k in range(int(w/9)):
                q=x-w/2+6+k*9
                if r.random()<.65:L.append(np.array([[q-1.3,h*.5,z+d/2+.05],[q+1.3,h*.5,z+d/2+.05],[q+1.3,h*.5+4,z+d/2+.05],[q-1.3,h*.5+4,z+d/2+.05],[q-1.3,h*.5,z+d/2+.05]]))
            for k in range(int(d/9)):
                q=z-d/2+6+k*9
                if r.random()<.65:L.append(np.array([[x+w/2+.05,h*.5,q-1.3],[x+w/2+.05,h*.5,q+1.3],[x+w/2+.05,h*.5+4,q+1.3],[x+w/2+.05,h*.5+4,q-1.3],[x+w/2+.05,h*.5,q-1.3]]))
            a=arch(6,10);L.append(np.c_[a,np.full(len(a),z+d/2+.06)]+[x+r.uniform(-8,8),0,0])
            if r.random()<.35:sx,sz=x+r.uniform(-6,6),z+r.uniform(-6,6);M.append(box((sx,h+4,sz),(14,8,14),color=TEAL,e=.45,w=1.5))
    pv=[np.array([[-400,0,z],[500,0,z]]) for z in(50,88)]
    return merge(M).style(color=TEAL,e=.5,ec=.5,w=1.6),ln(L+pv,TEAL,.36,1.4,.006)
def s_house(t,D):
    S=house();u=np.clip((t-.45)/(D-.55),0,1);v=u*u*(3-2*u);d=np.exp(lerp(np.log(17),np.log(226),v));az=np.radians(lerp(-3,24,v));el=np.radians(lerp(9,41,ease(v/.24)));tg=lerp((0,12.6,-14.5),(3,-24,15),ease(v)**2.4);pos=tg+d*np.array([np.sin(az)*np.cos(el),np.sin(el),np.cos(az)*np.cos(el)]);c=cm(pos,tg,lerp(38,40,v));f=flick(t);far=float(np.clip((d-30)/90,0,1));O=[S['g'],S['mos'].style(e=.40*lod(c,(0,0,5),6))]
    O+=S['altar']+S['st']+[S['paint'].style(e=.34+.3*far)]
    pr=fig('priest');b=ease((t-.10)/.7);k=.30*b;hp=(handpos(pr,'L')+handpos(pr,'R'))/2;O+=put2(pr,RY(0,-16.5,0),e=1.1,w=lerp(3.2,2.3,far));O+=[o.moved(T(0,hp[1]+.55,-16.5+hp[2]+.02,rx=74)) for o in bread(k*.7,1.05)];O+=chalice((2.6,9.0,-10))
    if d<26:O+=[flash(np.array([0,hp[1]+.4,-16.5+hp[2]+.6]),c,1.2*np.exp(-((t-.35)/.30)**2),t)]
    if d>18:
        rd=fig('reader');O+=put2(rd,RY(-10,-15,18),e=1.0,w=2.2)+handbook(rd,RY(-10,-15,18));O+=S['walls'][1:]+[S['top']];ce=float(lerp(.62,.95,far))
        for k_,x_,z_,a_,s_ in people():
            if (c.R[2]@(np.array([x_,9,z_])-c.p))>2:O+=put2(lite(k_),RY(x_,z_,a_,s=s_),e=ce,w=2.1,orn=.7)
        a=float(np.clip((d-34)/60,0,1))
        if a>0:
            tw,tl=town1();O+=S['ow']+[S['front'].style(e=.42*a),S['side'].style(e=.34*a),tw.style(e=.5*a,ec=.5*a),tl.style(e=.36*a*lod(c,(0,0,0),4,1.5,5))]
            base,P=soldiers1()
            for i,(x,z,ang,kd) in enumerate(P):
                R=lite('s_'+kd);tip=R['_tip'];mx=x-7.5*max(t-1.2,0);y=.5*abs(np.sin(5*t+i));M=RY(mx,z,ang,y);O+=[o.moved(M).style(e=o.e*a,w=o.w*.78,**({'ec':o.e*a} if isinstance(o,Mesh) else {})) for k_,o in R.items() if k_[0]!='_']
                if kd=='torch':q=M[:3,:3]@tip+M[:3,3];O+=[flame(q,t,4.2,i,e=1.3*a,color=(1,.42,.14),cam=c)]
    fl=[(-13,11,-16),(13,11,-16),(-27,11,8),(27,11,8),(-27,11,34),(27,11,34)]
    O+=[flame(q,t,2.6,i,cam=c) for i,q in enumerate(fl)]+[halo(np.array(q)+[0,1.2,0],t,i,cam=c) for i,q in enumerate(fl[:2])]
    if d<60:O+=[motes((-12,6,-24),(12,22,0),t,120,3)]
    g=[((0,14,-4),46 if d>60 else 16,(.27*f*(.35+.65*far),.15*f*(.35+.65*far),.04*f))]
    if far>.2:g+=[((x-7.5*max(t-1.2,0),8,64),22,(.17*far*f,.03*far,.012*far)) for x in(20,48,74)]
    return c,O,dict(bg=bgd(c,g))
def flash(p,cam,e,t,n=26,r0=.5,r1=3.2,s=0):
    g=np.random.default_rng(s);x,y=cam.R[0],cam.R[1];L=[]
    for i in range(n):a=2*np.pi*(i+g.uniform(-.3,.3))/n;d=np.cos(a)*x+np.sin(a)*y;k=g.uniform(.45,1);L.append(np.stack([p+d*r0,p+d*(r0+(r1-r0)*k)]))
    return ln(L,(1,.82,.45),max(e,0.),1.8,.2,tap=30)
def handbook(O,M=np.eye(4),e=1.,open_=24,glow=0.):
    """an open book resting on both hands"""
    p=(handpos(O,'L')+handpos(O,'R'))/2+[0,.42,.10];w,h=1.55,2.5;B=T(*p,rx=-32);R=[];L=[];g=np.random.default_rng(2)
    for s in(1,-1):
        Q=T(0,0,0,rz=s*open_);R.append(box((s*w/2,-.05,0),(w,.10,h),color=G1,e=1.1*e,w=2.4,M=None).moved(B@Q));R.append(box((s*w/2*.97,.10,0),(w*.95,.20,h*.95),color=G1,e=.8*e,w=1.6).moved(B@Q));l=[]
        for c in range(1):
            for z in np.linspace(-h*.38,h*.38,13):
                x=w*.12
                while x<w*.84:q=min(g.uniform(.10,.30),w*.88-x);l.append(np.array([[s*x,.22,z],[s*(x+q),.22,z]]));x+=q+.06
        L.append(ln(l,PALE,(.75+glow)*e,1.6,.012).moved(B@Q))
    return R+L
# ---------------------------------------------------------------- 2 the fire
WORDS=['VERBVM','LVX','VITA','DEVS','PAX','VERITAS','GRATIA','VIA','PANIS','SPES','CARITAS','FIDES','IN PRINCIPIO','ERAT','GLORIA','CAELVM','SANCTVS','PATER','FILIVS','DOMINVS']
@cache
def wordline(w,size=1.):
    g,wd=glyphs(w,'Corm600',size=size);A=[];B=[]
    for _,p in g:p=p-[wd/2,size*.32];A.append(p[:-1]);B.append(p[1:])
    return np.concatenate(A),np.concatenate(B),wd
def words3(items):
    """items: (word,size,pos,right,up,brightness) -> one Lines"""
    A=[];B=[];I=[]
    for w,s,p,r,u,e in items:
        if e<.01:continue
        a,b,_=wordline(w);A.append(np.asarray(p)+s*(a[:,:1]*r+a[:,1:]*u));B.append(np.asarray(p)+s*(b[:,:1]*r+b[:,1:]*u));I.append(np.full(len(a),e))
    if not A:return Lines([])
    L=Lines([]);L.A=np.concatenate(A).astype(np.float32);L.B=np.concatenate(B).astype(np.float32);L.ei=np.concatenate(I).astype(np.float32);L.color=np.array(PALE,np.float32);L.w=2.2;L.bias=.01;return L
def bookbox(M,s=1.,color=(1,.55,.20),e=.95,seed=0,op=0.):
    g=np.random.default_rng(seed);w,h,d=3.6*s,1.0*s,4.8*s;O=[box((0,0,0),(w,h,d),color=color,e=e,w=2.2,M=M),]
    L=[np.array([[w/2+.02,y,-d*.48],[w/2+.02,y,d*.48]]) for y in np.linspace(-h*.34,h*.34,4)]+[np.array([[-w*.48,y,d/2+.02],[w*.48,y,d/2+.02]]) for y in np.linspace(-h*.34,h*.34,4)]
    r=[(-.40,-.42),(.40,-.42),(.40,.42),(-.40,.42),(-.40,-.42)];L+=[np.array([[x*w*k,h/2+.03,z*d*k] for x,z in r]) for k in(1,.86)]+[np.stack([l[:,0]*.55*s,np.full(len(l),h/2+.03),-l[:,1]*.55*s],1) for l in chirho()[:4]]
    return O+[ln(L,color,e*.7,1.6,.012).moved(M)]
@cache
def pile():
    r=np.random.default_rng(5);O=[]
    for i in range(16):
        k=0 if i<8 else 1 if i<13 else 2;a=r.uniform(0,6.28);R=[4.6,2.6,.6][k]*r.uniform(.5,1);O+=bookbox(T(R*np.cos(a),.7+1.35*k+r.uniform(0,.4),R*np.sin(a),ry=r.uniform(0,360),rx=r.uniform(-16,16),rz=r.uniform(-16,16)),1.,e=.85,seed=i)
    for i in range(6):
        a=r.uniform(0,6.28);M=T(6.2*np.cos(a),.75,6.2*np.sin(a),ry=r.uniform(0,360),rz=90);O.append(lathe([(.6,-2.6),(.62,-2.5),(.62,2.5),(.6,2.6),(.15,2.6),(.15,3.0)],n=16,color=(1,.55,.20),e=.8,w=2).moved(M))
    return O
@cache
def forum():
    S={};O=[]
    for x in(-21,21):
        for i in range(6):O+=column(40,2.0,color=ORN,e=.55,c=(x,3,-i*17+6))
    for i in range(2):O+=column(40,2.0,color=ORN,e=.55,c=((-7.5,7.5)[i],3,-86))
    B=[];
    for s in(-1,1):
        for y,h,k in((43,2.2,'egg'),(45.4,4.2,'rose'),(49.8,2.0,'meander')):B+=put2d(frieze(100,h,k),(s*18.8,y,14),(0,0,-1))
        B+=[np.array([[s*18.8,y,14],[s*18.8,y,-88]]) for y in(52.4,53.4)]+[np.array([[s*q,yy,14],[s*q,yy,-88]]) for q,yy in((17.5,0),(17.5,1.5),(18.6,1.5),(18.6,3.0),(24,3))]
        O.append(plane((s*18.9,43,14),(0,0,-102),(0,10.5,0)));O.append(plane((s*18.6,0,14),(0,0,-102),(0,3,0)))
    B+=put2d(frieze(38,3,'rose'),(-19,43,-84))+put2d([np.array([[0,0],[38,0],[19,11],[0,0]]),np.array([[3,1],[35,1],[19,9.6],[3,1]])],(-19,46.4,-84));O.append(plane((-19,43,-84.1),(38,0,0),(0,4,0)))
    B+=put2d(eagle(.62),(0,48.0,-83.9));S['o']=O;S['b']=ln(B,ORN,.50,1.6,.008);S['fl']=tiles(-18,18,-86,40,6,e=.34,color=(.55,.45,.42));S['g']=plane((-200,-.05,200),(400,0,0),(0,0,-500));return S
FALL=[(.55,(-8,19,2),(2.2,4.4,1),1),(1.35,(8,20,1),(-1.6,4.6,.5),2),(3.05,(-7,19,2),(.4,5.0,1.4),3),(4.0,(8,19,1),(1.4,5.0,0),4)]
def fire(c,t,cam,n=16,h=11.,w=6.4,color=(1,.40,.09),s=0,e=1.2):
    """tongues of flame; each one hides what is behind it"""
    g=np.random.default_rng(40+s);O=[];L=[];L2=[];L3=[];r=np.array([cam.R[0][0],0,cam.R[0][2]]);r/=np.linalg.norm(r);f=np.array([-r[2],0,r[0]]);f=f if f@(cam.p-np.array(c))>0 else -f;V=[];F=[];m=0
    for i in range(n):
        x=((i+.5)/n*2-1)*w*.62+g.normal(0,.5);dz=[0,1.5,-1.4,.7,-.6][i%5]*1.5;k=np.exp(-(x/w/.55)**2);ph=g.uniform(0,6.28);H=h*(.34+.78*k)*g.uniform(.72,1.1)*(1+.13*np.sin(6.1*t+ph)+.08*np.sin(13.3*t+2*ph));u=np.linspace(0,1,26);wd=min(H*.20,1.9)*np.sin(np.pi*u**.60)*(1-.25*u);sw=.11*H*u**1.4*np.sin(4.4*t+ph+u*5.0)+.05*H*u*np.sin(9*t+ph-u*7);p=np.array(c)+x*r+dz*f
        def tong(q,o=0.):
            b=p+f*o;return b+(wd*q+sw*q)[:,None]*r+(u*H*q)[:,None]*np.array([0,1.,0]),b+(-wd*q+sw*q)[:,None]*r+(u*H*q)[:,None]*np.array([0,1.,0])
        a_,b_=tong(1.);V+=[a_,b_];ix=np.arange(25);F.append(np.concatenate([np.stack([ix,ix+1,ix+27],1),np.stack([ix,ix+27,ix+26],1)])+m);m+=52
        L+=[np.vstack([a_,b_[::-1]])];q1=tong(.62,.03);q2=tong(.30,.05);L2.append(np.vstack([q1[0],q1[1][::-1]]));L3.append(np.vstack([q2[0],q2[1][::-1]]))
    M=Mesh(np.vstack(V),np.vstack(F),sugg=False,crease=None,border=False);M.con=False
    return [M,ln(L,color,e,2.8,.004),ln(L2,(1,.66,.22),e,2.4,.004),ln(L3,PALE,e*.9,2.2,.004)]
def s_fire(t,D):
    S=forum();u=ease(t/D);a=np.radians(lerp(-17,13,u));r=lerp(45,31,u);c=cm((r*np.sin(a),lerp(10.5,8.0,u),r*np.cos(a)),(0,lerp(12.5,11.0,u),0),lerp(44,40,u));f=flick(t);O=S['o']+[S['b'],S['fl'],S['g']]+pile()
    O+=fire((0,2.2,0),t,c)
    for k,(t0,p0,p1,s) in enumerate([(TL['books'][i][1]-_e['fire']-.62,*F_[1:]) for i,F_ in enumerate(FALL)]):   # books thrown on the fire
        q=(t-t0)/.62
        if 0<=q:
            q=min(q,1);p=lerp(p0,p1,q);p[1]=p0[1]+(p1[1]-p0[1])*q+6*q*(1-q);O+=bookbox(T(*p,ry=60*s+220*q,rx=170*q*(1 if s%2 else -1)+8,rz=40*(1-q)),1.1,e=1.15,seed=s)
            if .9<=q and t-t0-.62<.8:O.append(embers((p1[0],3.6,p1[2]),(t-t0)*3,46,10,2.6,s,e=1.3*(1-(t-t0-.62)/.8),size=.07))
    it=[]
    g=np.random.default_rng(9)
    for i in range(-6,26):   # the words rise out of the flames and do not burn
        t0=.3+i*.27;v=(t-t0)/3.4
        if 0<v<1:x=(-3.4,2.9,-.6,4.0,-4.4,1.2)[i%6]*(1+.35*v)+.8*np.sin(2.2*v+i);p=np.array([0,6+18.5*v**.95,0])+x*c.R[0]+3.2*nz_(np.array([c.p[0],0,c.p[2]]));it.append((WORDS[i%20],lerp(1.0,1.5,v),p,c.R[0],np.array([0,1.,0]),1.25*np.sin(np.pi*min(v*1.06,1))**.8*float(np.clip((c.proj(np.array([p],np.float32))[0][1]/c.H-.185)/.05,0,1))))
    O.append(words3(it))
    for s in(-1,1):
        L,_=soldier('guard');O+=[o.moved(RY(s*10.6,-9,s*-22)) for o in L]
    O+=[embers((0,3,0),t,130,30,4.2,1,e=1.05,size=.06),embers((0,3,0),t*1.3,60,18,3.0,2,e=.9,size=.045)]
    return c,O,dict(bg=bgd(c,[((0,8,0),13,(.50*f,.15*f,.03*f)),((0,3,0),7,(.45*f,.19*f,.045*f)),((0,26,-10),30,(.09*f,.025*f,.01*f))]))
# ---------------------------------------------------------------- 3 the town at night
@cache
def town():
    r=np.random.default_rng(21);M=[];L=[];S={};H=lambda x,z:0
    for i in range(-9,10):
        for j in range(-13,3):
            x,z=i*30+r.uniform(-3,3),j*32+r.uniform(-3,3)
            if (abs(x)<40 and z>-60) or (abs(x)<30 and z>20):continue
            w,d,h=r.uniform(17,25),r.uniform(17,25),r.uniform(12,27);M.append(box((x,h/2,z),(w,h,d),color=TEAL,e=.55,w=1.7));L.append(np.array([[x+a*(w/2-1),h+.02,z+c*(d/2-1)] for a,c in((-1,-1),(1,-1),(1,1),(-1,1),(-1,-1))]))
            for k in range(int(w/5.2)):
                q=x-w/2+3.2+k*5.2
                for y in(h*.62,):
                    if r.random()<.75:L+=[np.c_[arch(1.8,3.0),np.full(34,z+d/2+.05)]+[q,y,0]]
            a=arch(4.4,8.4);xx=x+r.uniform(-4,4);L+=[np.c_[a,np.full(len(a),z+d/2+.06)]+[xx,0,0],np.array([[xx,0,z+d/2+.06],[xx,8.4,z+d/2+.06]])]
            if r.random()<.30:M.append(box((x+r.uniform(-3,3),h+3,z+r.uniform(-3,3)),(8,6,8),color=TEAL,e=.5,w=1.5))
            elif r.random()<.25:L+=[l for l in []];M2=lathe([(5.5,h),(5.4,h+1.6),(4.6,h+3.6),(2.8,h+5.0),(.05,h+5.6)],n=26,c=(x,0,z),color=TEAL,e=.55,w=1.7,crease=None);S.setdefault('dome',[]).append(M2)
            if r.random()<.35:y0=h;L+=[np.array([[x-w/2+k*1.2,h-k*1.5,z+d/2+1.5],[x-w/2+k*1.2+1.2,h-k*1.5,z+d/2+1.5],[x-w/2+k*1.2+1.2,h-k*1.5-1.5,z+d/2+1.5]]) for k in range(int(h/1.5))]
    S['m']=merge(M).style(color=TEAL,e=.55,ec=.55,w=1.7);S['l']=ln(L,TEAL,.42,1.5,.006)
    # the house of Octavius Felix
    A=arch(6.4,11.5);S['hw']=[holed((-15,0,2),(1,0,0),(0,1,0),30,21,A,15,0),plane((15,0,2),(0,0,-26),(0,21,0)),plane((-15,0,-24),(0,0,26),(0,21,0)),plane((-15,21,2),(30,0,0),(0,0,-26))];P=[np.array([[-15,0,2],[-15,21,2],[15,21,2],[15,0,2]]),np.array([[15,21,2],[15,21,-24],[-15,21,-24],[-15,21,2]]),np.array([[15,0,-24],[15,21,-24]])]+[np.c_[a,np.full(len(a),2.05)] for a in(A,arch(8.,12.3))]
    S['h1']=ln(P,G1,1.0,2.4,.008);Q=on(ashlar(30,21,2.6,5,8,holes=[inarch(6.4,11.5,15,0,pad=1.0)]),(-15,0,2.03),(1,0,0),(0,1,0))+put2d(frieze(30,1.8,'rose'),(-15,18.4,2.04))
    for x in(-10,10):Q+=[np.c_[a,np.full(len(a),2.06)]+[x,9.5,0] for a in(arch(2.6,4.4),arch(3.4,4.9))]
    S['h2']=ln(Q,ORN,.48,1.5,.008);S['in']=[plane((-14,0,-10),(28,0,0),(0,20,0)),ln(put2d(frieze(28,2.2,'meander'),(-14,3,-9.9))+put2d(vase(1.3),(0,5.8,-9.9)),ORN,.8,1.6,.01)]
    Q_=T(0,0,0,s=1.7);S['hw']=[o.moved(Q_) for o in S['hw']];S['in']=[o.moved(Q_) for o in S['in']];S['h1']=S['h1'].moved(Q_);S['h2']=S['h2'].moved(Q_)
    S['g']=plane((-900,-.05,500),(1800,0,0),(0,0,-3000));S['pl']=[o.moved(T(x,0,z)) for x,z,h,s in((-35,16,50,1),(36,22,58,2),(-50,44,54,3),(98,-80,50,4),(-100,-120,54,5)) for o in palm(h,s)]
    st=[];
    for k,z in enumerate(np.arange(4,96,5)):st.append(np.array([[-16-.0*z,0,z],[16,0,z]]));st+=[np.array([[x+(k%2)*2.5,0,z],[x+(k%2)*2.5,0,z+5]]) for x in np.arange(-15,16,5)]
    S['st']=ln(st,TEAL,.26,1.4,.004)
    aq=[]
    for i in range(60):
        x=-620+i*21;aq+=[np.c_[a,np.full(len(a),-560)]+[x,0,0] for a in(arch(16,40),)]
    aq+=[np.array([[-640,y,-560],[640,y,-560]]) for y in(44,47,52)];S['aq']=[ln(aq,TEAL,.42,1.6,.01)]
    mt=[]
    for k,(R,hh,e) in enumerate(((1000,60,.60),(1500,125,.45),(2200,240,.34))):
        a=np.linspace(-1.2,1.2,420);y=hh*(.55+.45*sum(np.sin(a*f+k*5+f)/f**.7 for f in(3,5,8,13,21,34))*.42);P=np.stack([R*np.sin(a),np.maximum(y,3),-R*np.cos(a)],1);B=P.copy();B[:,1]=-50;n=420;mt+=[Mesh(np.vstack([B,P]),np.concatenate([np.stack([np.arange(n-1),np.arange(n-1)+1,np.arange(n-1)+n+1],1),np.stack([np.arange(n-1),np.arange(n-1)+n+1,np.arange(n-1)+n],1)]),sugg=False,border=False,crease=None),ln([P],TEAL,e,2.0,.02)]
    for m in mt:
        if isinstance(m,Mesh):m.con=False
    S['mt']=mt;return S
@cache
def pilgrims():
    E='../eng/act_stand.pkl';O=pickle.load(open(E,'rb'));R={k:o for k,o in O.items()};
    for k in('tunic','hood'):m=Mesh(tidy(R[k].V,R[k].F,8),R[k].F);m.sthr=.34;m.sndv=.16;R[k]=m
    return R
def s_town(t,D):
    S=town();u=ease(np.clip(t/(D*.98),0,1));c=cm(lerp((-52,96,190),(7.0,13.0,70),u),lerp((6,18,-80),(-.6,13.2,0),u**.8),lerp(44,40,u));f=flick(t);z=lod(c,(0,0,-60),3,1.2,4);O=S['mt']+S['aq']+[S['m'],S['l'].style(e=.42*z),S['g'],S['st'].style(e=.26*lod(c,(0,0,30),5,2,7)),S['h1'],S['h2'].style(e=.48*lod(c,(0,10,2),2.6))]+S.get('dome',[])+S['hw']+S['in']+S['pl']
    P=pilgrims()
    for i,(x,z0,sp_) in enumerate(((-1.6,31,8.4),(4.2,46,8.0),(-9,52,8.2))):
        q=z0-sp_*t;x=x*np.clip((q-2)/16,.2,1);y=.18*abs(np.sin(4.2*t+i));O+=put2(P,RY(x,q,180+x*1.5,y,s=.95),e=1.,w=2.5,drop=('hair','f_x'))
    L=lampstand((-8.6,0,-8),12)+lampstand((8.6,0,-8),12);O+=L+[flame((s*8.6,12,-8),t,3.2,s,cam=c) for s in(-1,1)]+[sky(c,t,1.),moon(c,t)]
    return c,O,dict(bg=bgd(c,[((0,9,0),13,(1.0*f*(.5+.5*u),.56*f*(.5+.5*u),.16*f)),((0,1,14),14,(.30*f*u,.17*f*u,.04)),((170,295,-1500),150,(.10,.24,.34))],top=(.010,.030,.066),bot=(.012,.040,.066)))
def moon(c,t):
    p=np.array([190,330,-1700.]);a=np.linspace(0,2*np.pi,60);r=62;x=np.array([1,0,0.]);y=np.array([0,1.,0]);L=[p+r*(np.cos(a)[:,None]*x+np.sin(a)[:,None]*y)];b=np.linspace(-1.9,1.9,40);L=[p+r*(np.sin(b)[:,None]*x+np.cos(b)[:,None]*y)*[1,1,1] for b in(np.linspace(-.35,3.5,46),)];q=np.linspace(-.35,3.5,46);L.append(p+[-30,9,0]+.82*r*(np.sin(q)[:,None]*x+np.cos(q)[:,None]*y));return ln(L,(.75,.90,1),1.1,2.6,.05,tap=30)
# ---------------------------------------------------------------- 4 the reading
@cache
def room():
    S={};P=[];w=46;P+=put2d(peacock(1.15),(-9.5,9,-14))+put2d([l*[-1,1] for l in peacock(1.15)],(9.5,9,-14))+put2d(vase(1.25),(0,8.6,-14))+put2d(frieze(w,2.8,'rose'),(-w/2,23.2,-14))+put2d(frieze(w,1.6,'egg'),(-w/2,26.3,-14))+put2d(frieze(w,2.0,'meander'),(-w/2,4.6,-14))+put2d(frieze(w,1.8,'vine'),(-w/2,20.9,-14))
    P+=[np.array([[x,7,-13.95],[x,20.5,-13.95]]) for x in(-20.5,-19.8,19.8,20.5)];S['p']=ln(P,ORN,.62,1.7,.008);S['w']=plane((-w/2,0,-14.05),(w,0,0),(0,44,0));S['st']=ln(on(ashlar(w,16,2.6,6.4,31),(-w/2,28.6,-14),(1,0,0),(0,1,0),.02),SLATE,.40,1.5,.008)
    Q=put2d(frieze(50,2.8,'rose'),(-w/2,23.2,36),(0,0,-1))+put2d(frieze(50,2.0,'meander'),(-w/2,4.6,36),(0,0,-1))+put2d(frieze(50,1.8,'vine'),(-w/2,20.9,36),(0,0,-1))
    for z in(24,8,-6):Q+=put2d(vase(1.25),(-w/2,8.4,z),(0,0,-1))
    S['q']=ln(Q,ORN,.45,1.6,.008);S['ws']=plane((-w/2-.05,0,36),(0,0,-50),(0,44,0));S['m']=mosaic(46,50,6,(0,0,11),e=.46,w=1.6);S['g']=plane((-60,-.05,60),(120,0,0),(0,0,-120));return S
def s_read(t,D):
    S=room();u=ease(t/D);c=cm(lerp((9.5,15.5,25),(5.2,15.0,17.5),u),lerp((0,12.6,-1),(-.1,13.0,.6),u),lerp(39,37,u));f=flick(t);R=fig('reader');O=[S[k] for k in('p','w','st','q','ws','m','g')];O+=put2(R,np.eye(4),e=1.12,w=3.3)+handbook(R,e=1.05,glow=.45);O+=lampstand((-7.4,0,-5),12.4)+lampstand((4.6,0,-6.5),12.4)+[flame((-7.4,12.4,-5),t,3.,1,cam=c),flame((4.6,12.4,-6.5),t,3.,2,cam=c),halo(np.array([-7.4,13.8,-5]),t,1,cam=c),halo(np.array([4.6,13.8,-6.5]),t,2,cam=c)]
    P=pilgrims()
    for x,z,a in((-4.9,6.6,160),(6.6,4.6,-150)):O+=put2(P,RY(x,z,a,-5.6),e=.55,w=2.6,drop=('hair',))
    g=np.random.default_rng(4);it=[];hb=(handpos(R,'L')+handpos(R,'R'))/2
    for i in range(16):
        v=(t+.5-i*.17)/1.6
        if 0<v<1:it.append((WORDS[(i*3)%20],lerp(.22,.52,v),hb+[(3.5 if i%2 else -3.5)*(.30+.85*v**.45)+.3*np.sin(i*2.1),.6+6.2*v,.9+.4*v],c.R[0],np.array([0,1.,0]),1.1*np.sin(np.pi*v)))
    O+=[words3(it),motes((-14,4,-10),(14,26,14),t,150,6)]
    return c,O,dict(bg=bgd(c,[((-7.4,13.5,-5),7,(.46*f,.26*f,.075*f)),((4.6,13.5,-6.5),7,(.46*f,.26*f,.075*f)),((0,12.5,3.5),4,(.34,.20,.06))]))
# ---------------------------------------------------------------- 5 the bread
def s_bread(t,D,tb=None):
    tb=[w for q,w in [o for o in TL['lines'] if o['k']=='bread'][0]['w']][2]-_e['bread']-.12
    S=room();u=ease(t/D);c=cm(lerp((-4.4,15.0,21.5),(-1.6,14.3,16.4),u),lerp((0,13.0,0),(0,12.9,.5),u),36);f=flick(t);R=fig('priest');hp=(handpos(R,'L')+handpos(R,'R'))/2;O=[S[k] for k in('p','w','st','m','g')];O+=put2(R,np.eye(4),e=1.12,w=3.3)
    k=ease((t-tb)/.35);O+=[o.moved(T(0,hp[1]+.55,hp[2]+.02,rx=74)) for o in bread(.02+.20*k,1.05)]
    al=[o.moved(T(0,0,7.0)) for o in altar((0,0,0),13)];O+=al+[o.moved(T(-2.7,9.0,5.6,s=.86)) for o in chalice()]+[lathe([(.0,.05),(1.3,.05),(1.6,.35),(1.7,.35)],n=30,c=(2.6,9.0,6.8),color=G1,e=1.0,w=2.2)]
    p=np.array([0,hp[1]+.55,hp[2]+.9]);O+=[flash(p,c,1.35*np.exp(-((t-tb-.12)/.26)**2)+.30*k,t,40,1.25,3.9)];g=np.random.default_rng(6);q=np.clip(t-tb,0,9)
    if q>0:n=44;v=g.normal(0,1,(n,3))*[1.6,1.1,.6]+[0,.9,.1];d_=Dots(p+v*q-np.array([0,3.2,0])*q*q,color=PALE,e=1.1*np.exp(-q*1.6)*np.ones(n),r=1.6,size=.018);d_.cap=4.;O.append(d_)
    for x,z,a,kd in((-9.2,-5,26,'orant'),(9.2,-5,-26,'orantm')):O+=put2(fig(kd),RY(x,z,a),e=.60,w=2.5)
    L=((-5.6,9.0,7),(5.7,9.0,7))
    for i,l in enumerate(L):O+=[lathe([(.8,0),(.8,.15),(.2,.35),(.16,1.6),(.34,1.75),(.16,1.9),(.16,2.6),(.75,3.0),(.85,3.2),(.7,3.2)],n=22,c=l,color=G1,e=1.,w=2.2),flame(np.array(l)+[0,3.2,0],t,2.2,i,cam=c),halo(np.array(l)+[0,4.2,0],t,i,cam=c,r0=.9,r1=1.7)]
    O+=[motes((-12,6,-8),(12,22,12),t,150,8)];kk=.4+.6*k
    return c,O,dict(bg=bgd(c,[(p,5,(.40*kk*f,.23*kk*f,.07*kk*f)),((-5.6,13,7),5,(.28*f,.16*f,.05*f)),((5.7,13,7),5,(.28*f,.16*f,.05*f))]))
# ---------------------------------------------------------------- 6 the soldiers
@cache
def gate():
    S={};w,h=13,23;W,H=60,46;A=arch(w,h);S['wall']=holed((-W/2,0,0),(1,0,0),(0,1,0),W,H,A,W/2,0);P=on(ashlar(W,H,3.0,6.6,41,holes=[inarch(w,h,W/2,0,pad=2.6)]),(-W/2,0,.03),(1,0,0),(0,1,0));S['st']=ln(P,(.62,.42,.34),.42,1.5,.008)
    a=arch(w+1.4,h+.7);b=arch(w+4.6,h+2.3);L=[np.c_[q,np.full(len(q),.06)] for q in(A,a,b)]+[np.array([[*a[i],.07],[*b[i],.07]]) for i in range(1,len(a)-1,3)]+[np.array([[s*(w/2+.7),y,.07],[s*(w/2+2.3),y,.07]]) for s in(-1,1) for y in np.arange(2.5,16,2.6)];S['fr']=ln(L,ORN,.85,2.0,.008);S['fz']=ln(put2d(frieze(W,2.8,'rose'),(-W/2,28.5,.05))+put2d(frieze(W,1.8,'meander'),(-W/2,32,.05)),ORN,.5,1.6,.008)
    # one leaf, hinged at x=0, going to +x
    lw=w/2;ins=lambda x,y:y<=(h-w/2)+np.sqrt(max((w/2)**2-(w/2-x)**2,0));x=np.linspace(0,lw,16);top=(h-w/2)+np.sqrt(np.clip((w/2)**2-(w/2-x)**2,0,None));V=[(q,0,0) for q in x]+[(q,y,0) for q,y in zip(x,top)];n=16;F=[t for i in range(n-1) for t in((i,i+1,i+n+1),(i,i+n+1,i+n))];leaf=Mesh(V,F,sugg=False,crease=None,border=False);leaf.con=False;L=[np.stack([x,top,0*x],1),np.array([[0,0,0],[lw,0,0],[lw,h,0]]),np.array([[0,0,0],[0,h-w/2,0]])]
    for q in np.arange(1.1,lw,1.1):L.append(np.array([[q,0,0],[q,(h-w/2)+np.sqrt((w/2)**2-(w/2-q)**2),0]]))
    for y in(3.5,11,17.5):
        L+=[np.array([[0,y+d,.0],[lw*.92,y+d,0]]) for d in(-.5,.5)]+[np.c_[circle(12,.22,(q,y)),np.zeros(13)] for q in np.arange(.8,lw*.9,1.15)]
    S['leaf']=(leaf,L);S['fl']=tiles(-30,30,-40,60,6,e=.34,color=(.7,.5,.42));S['g']=plane((-80,-.05,80),(160,0,0),(0,0,-160));return S
def s_raid(t,D,tb=None):
    tb=TL['burst']-_e['raid'];k1_,k2_=[q-_e['raid'] for q in TL['knocks']]
    S=gate();q=np.clip((t-tb)/.42,0,1);op=(1-(1-q)**3);sh=np.exp(-max(t-tb,0)*5)*(t>tb)*.55;kn=sum(np.exp(-((t-k)/.05)**2) for k in(k1_,k2_))*.12
    j=np.array([np.sin(t*71),np.cos(t*83),0])*(sh+kn);u=ease(t/D);c=cm(lerp((2.6,8.2,40),(1.2,7.6,32),u)+j,lerp((0,12.6,0),(0,11.6,-4),u)+j,40);O=[S[k] for k in('wall','st','fr','fz','fl','g')]
    leaf,L=S['leaf'];wob=(1.6*np.exp(-((t-k1_)/.06)**2)+1.8*np.exp(-((t-k2_)/.06)**2))
    for s in(-1,1):
        ang=s*(wob+op*lerp(104,96,np.clip((t-tb-.42)*2,0,1)));M=T(-s*6.5,0,-.5,ry=-ang if s>0 else -ang);
        if s<0:M=M@np.diag([-1.,1,1,1])
        lf=leaf.moved(M);O.append(lf);l=ln([x.copy() for x in L],G1 if op<.2 else (1,.52,.24),.95,2.1,.012).moved(M);O.append(l)
    g=np.random.default_rng(3)
    if op>0:
        for i,(x,z,k,d) in enumerate(((0,-9,'torch',0),(-7.6,-17,'guard',.10),(7.6,-17,'guard',.18),(-2.5,-28,'guard',.25),(5,-32,'torch',.3),(-9,-40,'torch',.4))):
            s_=max(t-tb-.10-d,0);zz=z+min(s_,2.2)*6.6*(1-.12*s_);y=.35*abs(np.sin(6.2*t+i*1.3));B,tip=soldier(k);M=RY(x*(1-.35*np.clip((zz+18)/14,0,1)*(abs(x)>6)),zz,[0,6,-6,4,-3,5][i],y);O+=[o.moved(M) for o in B]
            if tip is not None:p=M[:3,:3]@tip+M[:3,3];O+=[flame(p,t,4.4,i,1.35,(1,.42,.14),cam=c),embers(p,t,34,9,.8,i,e=1.1,color=(1,.45,.15),size=.05)]
        n=90;v=g.normal(0,1,(n,3))*[9,6,3]+[0,5,13];s_=t-tb;p=g.uniform(-1,1,(n,3))*[6,10,0]+[0,11,0];O.append(Dots(p+v*s_-np.array([0,7,0])*s_**2,color=(1,.62,.30),e=1.2*np.exp(-s_*2.2)*g.uniform(.3,1,n),r=2,size=.07))
    P=pilgrims()
    for x,z,a in((-6.6,20,176),(7.4,17,-172)):O+=put2(P,RY(x+np.sign(x)*1.2*op,z,a,-3.2),e=.55,w=2.8,drop=('hair',))
    e=op*flick(t);seam=.25+.75*np.exp(-((t-k1_)/.07)**2)+.75*np.exp(-((t-k2_)/.07)**2)
    return c,O,dict(bg=bgd(c,[((0,13,-10),13,(.62*e,.075*e,.028*e)),((0,5,8),18,(.12*e,.018*e,.010*e)),((0,10,0),4,(.16*seam*(1-op),.03*seam*(1-op),.01))],top=(.014,.014,.030),bot=(.024,.016,.030)),gain=1.)
# ---------------------------------------------------------------- 7 the judge
@cache
def court():
    S={};O=[];P=[]
    for i,x in enumerate((-20,-10.5,10.5,20)):O+=column(38,1.7,color=ORN,e=.72,c=(x,0,-30))
    for s in(-1,1):
        for z in(-16,0,16):O+=column(38,1.7,color=ORN,e=.55,c=(s*21,0,z))
    P+=put2d(frieze(60,1.8,'egg'),(-30,38,-30))+put2d(frieze(60,3.6,'rose'),(-30,40,-30))+put2d(frieze(60,2.0,'meander'),(-30,44.2,-30));a=arch(17,34);P+=[np.c_[q,np.full(len(q),-33)]+[0,3,0] for q in(a,arch(18.6,34.8),arch(21,36))];P+=put2d(eagle(1.12),(0,21.5,-33));w=np.vstack([circle(60,5.4,(0,27.2))]);P+=put2d([w,circle(60,5.9,(0,27.2))] if False else [],(0,0,-33))
    P+=put2d(frieze(16,2,'vine'),(-8,9.6,-33));S['b']=ln(P,ORN,.70,1.8,.008);S['w']=[plane((-60,0,-33.2),(120,0,0),(0,70,0)),plane((-30,38,-30.1),(60,0,0),(0,8.4,0))]
    st=[box((0,1.0,-19),(23,2.0,21),color=G1,e=.75,w=2.),box((0,3.0,-20),(19,2.0,17),color=G1,e=.75,w=2.),box((0,5.0,-21),(15,2.0,13),color=G1,e=.8,w=2.)];S['st']=st;S['sl']=ln(put2d(frieze(23,1.4,'meander'),(-11.5,.3,-8.45))+put2d(frieze(19,1.4,'rose',2),(-9.5,2.3,-11.45))+put2d(frieze(15,1.4,'vine'),(-7.5,4.3,-14.45)),ORN,.6,1.5,.006)
    # curule chair with a high back
    B=[box((0,4.0,-.6),(6.4,.5,5.2),color=G1,e=1.,w=2.2),box((0,8.2,-3.0),(6.4,12.4,.5),color=G1,e=1.,w=2.2)];q=put2d(frieze(6.4,1.3,'rose'),(-3.2,12.6,-2.72))+put2d([l*.42 for l in eagle()],(0,8.4,-2.72));X=[]
    for z in(-2.6,1.6):
        for s in(-1,1):X+=[np.stack([s*np.linspace(-2.9,2.9,14),3.9-3.9*np.sin(np.linspace(0,np.pi/2,14)),np.full(14,z+d)],1) for d in(-.2,.2)]
    A_=[lathe([(.42,3.9),(.5,5.0),(.34,5.4),(.45,6.2),(.6,6.6),(.1,7.1)],n=14,c=(s*3.0,0,1.7),color=G1,e=1.,w=2.) for s in(-1,1)]
    S['ch']=[o.moved(T(1.2,6,-21,s=1.1)) for o in B+A_+[ln(q,ORN,.8,1.6,.01),ln(X,G1,.9,2.,.01)]];S['m']=mosaic(42,60,5,(0,0,20),e=.40,w=1.5);S['g']=plane((-90,-.05,90),(180,0,0),(0,0,-200));return S
def chain_(p,q,n=9,sag=1.):
    p=np.array(p,float);q=np.array(q,float);L=[];u=np.linspace(0,1,n+1);P=p+(q-p)*u[:,None]-np.array([0,1.,0])*(sag*4*u*(1-u))[:,None]
    for i in range(n):
        d=P[i+1]-P[i];l=np.linalg.norm(d);d/=l;s=np.cross(d,[0,0,1.]) if i%2 else np.cross(d,[0,1.,.2]);s/=np.linalg.norm(s)+1e-9;a=np.linspace(0,2*np.pi,19);c=(P[i]+P[i+1])/2
        for k in(1.,.66):L.append(c+np.cos(a)[:,None]*d*l*.68*(k if k==1 else .74)+np.sin(a)[:,None]*s*l*.34*k)
    return L
_B={}
def bonds(O):
    if id(O) not in _B:_B[id(O)]=_bonds(O)
    return _B[id(O)]
def _bonds(O):
    a,b=handpos(O,'L'),handpos(O,'R');w=(a+b)/2;L=chain_(w+[-1.0,-.55,-.5],w+[1.0,-.55,-.5],7,.5)+chain_(w+[0,-.9,-.35],w+[.3,-7.6,.2],15,.0);return ln(L,(1,.90,.62),1.05,2.0,.03)
def s_judge(t,D):
    S=court();u=ease(t/D);c=cm(lerp((8.5,13.5,42),(4.2,15.5,33),u),lerp((-.6,14.0,-12),(-.4,15.6,-14),u),lerp(42,39,u));f=flick(t);O=S['w']+[S['b'],S['sl'],S['m'],S['g']]+court_cols()+S['st']+S['ch']
    J=fig('judge');O+=put2(J,RY(1.2,-19.6,-2,6.0,s=1.1),e=1.12,w=3.0);R=fig('bound');M=RY(-4.6,5.5,163);O+=put2(R,M,e=1.12,w=3.2)+[bonds(R).moved(M)]
    B,_=soldier('guard')
    for x,z,a in((-11.5,-1,150),(9.4,1.5,215)):O+=[o.moved(RY(x,z,a)) for o in B]
    for i,(x,z) in enumerate(((-7.5,-9.5),(7.5,-9.5))):O+=[o.moved(T(0,2,0)) for o in lampstand((x,0,z),13)]+[flame((x,15,z),t,3.6,i,cam=c),halo(np.array([x,16.4,z]),t,i,cam=c)]
    O+=[motes((-18,2,-24),(18,34,24),t,190,5)]
    return c,O,dict(bg=bgd(c,[((-7.5,16,-9.5),12,(.34*f,.17*f,.045*f)),((7.5,16,-9.5),12,(.34*f,.17*f,.045*f)),((0,28,-30),22,(.12,.06,.02))]))
@cache
def court_cols():
    O=[]
    for i,x in enumerate((-20,-10.5,10.5,20)):O+=column(38,1.7,color=ORN,e=.72,c=(x,0,-30))
    for s in(-1,1):
        for z in(-16,0,16):O+=column(38,1.7,color=ORN,e=.55,c=(s*21,0,z))
    return O
# ---------------------------------------------------------------- 8 the answer
def s_face(t,D):
    R=fig('bound');h=headM(R)[:3,3];u=ease(t/D);a=np.radians(lerp(34,20,u));r=lerp(11.6,9.0,u);c=cm(h+np.array([r*np.sin(a),lerp(-.6,-.2,u),r*np.cos(a)]),h+np.array([.12,lerp(-.35,-.10,u),0]),34);f=flick(t);O=put2(R,np.eye(4),e=1.15,w=lerp(3.6,4.2,u))
    B=[]
    for x in(-19,-7,8,20):B+=column(38,1.9,color=ORN,e=.34,c=(x,-2,-26))
    O+=B+[motes((-6,8,-8),(6,22,5),t,110,9,e=.45),embers((-4,9,-3),t,20,12,3,2,e=.5)]
    return c,O,dict(bg=bgd(c,[(h+[-2.5,.5,-4],5.5,(.24*f,.13*f,.036*f)),(h+[3,-3,-3],4,(.12,.05,.015))]))
# ---------------------------------------------------------------- 9 in my heart
@cache
def verse():
    r=np.random.default_rng(8);W=[w.strip('.').upper().replace('U','V') for w in VUL.split()][:150];return [(w,r.uniform(0,2*np.pi),r.uniform(-1,1),r.uniform(6.5,12),r.uniform(.50,.95),r.uniform(.6,1.1)) for w in W]
def s_heart(t,D,th=None):
    th=TL['th']-_e['heart']
    R=fig('bound');u=ease(t/D);a=np.radians(lerp(-16,7,u));r=lerp(33,17.5,u);c=cm((r*np.sin(a),lerp(9.5,13.0,u),r*np.cos(a)),lerp((0,10.8,0),(0,13.4,0),u),38);f=flick(t);H=np.array([.42,13.0,1.75]);k=ease((t-th)/.55);O=put2(R,np.eye(4),e=1.08+.1*k,w=3.2)+[bonds(R)];it=[]
    for i,(w,ph,y,rad,sz,sp_) in enumerate(verse()):
        t0=.05+1.3*(i/150);q=np.clip((t-t0)/1.1,0,1);b=ease(q);te=th-.95+.95*(i%50)/50;g=np.clip((t-te)/.62,0,1);g=g*g*(3-2*g);an=ph+sp_*.42*t+2.4*g;yy=11+9.5*y-(1-b)*10;ra=rad*(1-g)+.0;p=np.array([ra*np.cos(an),yy*(1-g)+H[1]*g,ra*np.sin(an)])+H*[1,0,1]*g
        rt=np.array([-np.sin(an),0,np.cos(an)]);n_=np.array([np.cos(an),0,np.sin(an)]);v=c.p-p;fs=1 if n_@v>0 else -1;rt=-rt if fs>0 else rt;rt=nz_(rt*(1-g)+c.R[0]*g);e=(.85 if fs>0 else .42)*b*(1-.9*float(fs>0)*np.exp(-((p[0]/3.0)**4+((p[1]-16.4)/2.6)**4))*(1-g))*(1-np.clip((g-.86)/.14,0,1))*(.75+.25*np.sin(3*t+i));it.append((w,sz*(1-.72*g),p,rt,np.array([0,1.,0]),e))
    O.append(words3(it));beat=1+.35*max(0,np.sin((t-th)*2*np.pi*1.15))**6
    if k>0:
        O.append(flash(H+[0,0,.35],c,1.25*k*beat,t,30,.55,lerp(1.2,3.6,k)*beat));x,y=c.R[0],c.R[1];y=y if y[1]>0 else -y;q=np.linspace(0,2*np.pi,60);hx=16*np.sin(q)**3/17;hy=(13*np.cos(q)-5*np.cos(2*q)-2*np.cos(3*q)-np.cos(4*q))/17;s_=.80*k*beat
        for z in(1.,.62):O.append(ln([H+[0,0,.4]+s_*z*(hx[:,None]*x+hy[:,None]*y)],PALE,1.5*k,3.0,.2))
        for d in(.0,.42):
            v=((t-th)*.75+d)%1.2;O.append(ln([H+[0,0,.4]+(1+8*v)*(np.cos(q)[:,None]*x+np.sin(q)[:,None]*y)],G1,.55*k*max(1-v/1.1,0)**1.5,1.8,.2))
    pre=np.clip((t-(th-.95))/.95,0,1)
    O+=[motes((-9,2,-6),(9,24,8),t,160,11,e=.5)];return c,O,dict(bg=bgd(c,[(H,4+3*k,((.14+.26*pre+.50*k)*f*beat,(.077+.15*pre+.28*k)*f*beat,(.02+.04*pre+.08*k)*f)),((0,8,-6),14,(.05,.035,.03))]))
def nz_(a):return a/(np.linalg.norm(a)+1e-9)
# ---------------------------------------------------------------- 10 the whole world
def chaik(P,n=3):
    cl=np.linalg.norm(P[0]-P[-1])<1e-6
    for _ in range(n):
        a=P[:-1]*.75+P[1:]*.25;b=P[:-1]*.25+P[1:]*.75;Q=np.empty((2*len(a),3));Q[::2]=a;Q[1::2]=b;P=np.vstack([Q,Q[:1]]) if cl else np.vstack([P[:1],Q,P[-1:]])
    return P/np.linalg.norm(P,axis=1,keepdims=True)*10.02
@cache
def globe():
    import shapefile;b='/home/claude/vid/geo/';R=10.;X=lambda lo,la,r=R:np.stack([r*np.cos(la)*np.sin(lo),r*np.sin(la),r*np.cos(la)*np.cos(lo)],-1);L=[];cn=[];polys_=[]
    r=shapefile.Reader(b+'naturalearth_lowres.shp');edges={}
    for s,rec in zip(r.shapes(),r.records()):
        p=np.array(s.points);q=list(s.parts)+[len(p)]
        for a,e in zip(q[:-1],q[1:]):
            P=p[a:e];polys_.append((P,float(rec['pop_est'])))
            for i in range(len(P)-1):
                k=tuple(sorted((tuple(np.round(P[i],3)),tuple(np.round(P[i+1],3)))));edges[k]=edges.get(k,0)+1
    def seg(ks):
        out=[]
        for a,b_ in ks:
            a=np.array(a);b_=np.array(b_);n=max(1,int(np.linalg.norm(b_-a)/3));z=a+(b_-a)*np.linspace(0,1,n+1)[:,None];z=np.radians(z);out.append(X(z[:,0],z[:,1],R*1.002))
        return out
    co=[k for k,n in edges.items() if n==1 and abs(k[0][0])<179.9];bo=[k for k,n in edges.items() if n>1]
    # join coast segments into long lines
    def join(ks):
        V={};E=[]
        for a,b_ in ks:
            for z in(a,b_):V.setdefault(z,len(V))
            E.append((V[a],V[b_]))
        P=np.radians(np.array(list(V)));i,o,c=vchain(np.array(E));W=X(P[:,0],P[:,1],R*1.002);return [chaik(W[i[a:b_]]) for a,b_ in zip(o[:-1],o[1:])]
    G=[X(np.full(73,np.radians(l)),np.radians(np.linspace(-90,90,73)),R) for l in range(-180,180,15)]+[X(np.radians(np.linspace(-180,180,145)),np.full(145,np.radians(l)),R) for l in range(-75,76,15)]
    u=np.radians(np.linspace(-90,90,41));v=np.linspace(0,2*np.pi,72,endpoint=False);g=np.stack([X(np.full(41,a),u,R*.999) for a in v]);m=grid_mesh(g,closeu=True,sugg=False,border=False,color=TEAL,e=1.0,w=2.6)
    # lights: cities, and more points on land where many people live
    c=np.array([s.points[0] for s in shapefile.Reader(b+'naturalearth_cities.shp').shapes()]);rg=np.random.default_rng(1);from_=[]
    from matplotlib.path import Path
    for P,pop in polys_:
        ar=abs(np.trapezoid(P[:,1],P[:,0]))
        if ar<6:continue
        n=int(np.clip(ar*.035+(pop/1e6)**.62*.9*(ar>20),1,70));q=rg.uniform(P.min(0),P.max(0),(n*4,2));q=q[Path(P).contains_points(q)][:n];from_.append(q)
    c=np.vstack([c]+from_);c=c[(c[:,1]<70)&(c[:,1]>-56)];A=np.radians(c);return dict(m=m,co=join(co),bo=seg(bo),gr=G,c=X(A[:,0],A[:,1],R*1.006),ab=X(np.radians(9.6),np.radians(36.6),R*1.006),X=X,R=R)
def s_world(t,D):
    S=globe();R=S['R'];u=ease(np.clip((t-.1)/(D*.80),0,1));lo=np.radians(lerp(9.6,2,u)+max(t-1,0)*4.2);la=np.radians(lerp(36,12,u));d=np.exp(lerp(np.log(15.5),np.log(57),u));n=np.array([np.cos(la)*np.sin(lo),np.sin(la),np.cos(la)*np.cos(lo)]);c=cm(n*d,lerp(n*R,(0,-2.7,0),ease(u*1.6)),38);f=flick(t);cosd=np.clip(S['c']@S['ab']/(R*1.006)**2,-1,1);an=np.arccos(cosd);w=np.clip((t-.75),0,9)*.62;lit=np.clip((w**1.25-an)/.10,0,1);pulse=np.exp(-((w**1.25-an)/.13)**2)
    O=[S['m'],ln(S['co'],G1,1.0,2.3,.004),ln(S['gr'],TEAL,.22,1.3,.004)]
    if d<30:O.append(ln(S['bo'],SLATE,.35*np.clip((30-d)/12,0,1),1.2,.004))
    up=S['c']/np.linalg.norm(S['c'],axis=1,keepdims=True);h=(.20+.55*pulse)*lit;k=(lit>.02)
    if k.any():
        L=Lines([]);L.A=S['c'][k].astype(np.float32);L.B=(S['c'][k]+up[k]*h[k][:,None]).astype(np.float32);L.ei=(.65*lit[k]+.9*pulse[k]).astype(np.float32);L.color=np.array((1,.76,.34),np.float32);L.w=2.2;L.bias=.002;O.append(L);O.append(Dots(S['c'][k]+up[k]*h[k][:,None],color=PALE,e=(1.0*lit[k]+1.2*pulse[k])*(.85+.15*np.sin(5*t+np.arange(k.sum()))),r=2.6))
    ab=S['ab'];x=nz_(np.cross([0,1.,0],ab));y=nz_(np.cross(ab,x));q=np.linspace(0,2*np.pi,40);O+=[ln([ab*1.002+r_*(np.cos(q)[:,None]*x+np.sin(q)[:,None]*y)],PALE,1.1*max(1-r_/1.0,0),2.2,.004) for r_ in(((t*.6)%1)*1.0,((t*.6+.5)%1)*1.0)];O.append(Dots([ab*1.003],color=PALE,e=2.0,r=5))
    # chains of light from Abitinae across the world
    tg=[(-46.6,-23.5),(-99.1,19.4),(28.2,-25.7),(121,14.6),(-74,40.7),(12.5,41.9),(151,-33.8),(77.2,28.6),(3.4,6.5),(-58.4,-34.6),(126.9,37.5),(36.8,-1.3),(21,52.2)];C=[]
    for i,(a,b) in enumerate(tg):
        B=S['X'](np.radians(a),np.radians(b),1.);A_=ab/np.linalg.norm(ab);om=np.arccos(np.clip(A_@B,-1,1));q=np.clip((t-.8-.10*i)/1.5,0,1);q=ease(q)
        if q>0:s=np.linspace(0,q,46);P=(np.sin((1-s)*om)[:,None]*A_+np.sin(s*om)[:,None]*B)/np.sin(om);C.append(P*(R*1.006+(.6+1.5*om)*np.sin(np.pi*s)[:,None]))
    if C:O.append(ln(C,ORN,.75,1.9,.004))
    O.append(sky(c,t,1.));return c,O,dict(bg=bgd(c,[((0,0,0),13.5,(.030,.085,.125)),((0,0,0),11,(.10*min(t/3,1),.055*min(t/3,1),.015))],top=(.007,.015,.036),bot=(.010,.022,.044)))
# ---------------------------------------------------------------- 11 the book
BM=T(0,7.0,0,s=.98)
@cache
def desk2():
    S={};S['t']=[box((0,6.6,0),(30,.8,20),color=G1,e=.8,w=2.2)];S['e']=ln(put2d(frieze(30,.8,'vine',1.2),(-15,6.2,10.02))+[np.array([[-15,7.03,z],[15,7.03,z]]) for z in(-6.5,-3.2,.1,3.4,6.6)],ORN,.35,1.4,.006);return S
def s_book(t,D,tz=None):
    tz=[o for o in TL['lines'] if o['k']=='you2'][0]['a']-_e['book']-.12
    S=desk2();S0=room();O0,l,wd,rl,orn=codex();u=ease(t/tz*.9) if t<tz else ease(.9);v=ease((t-tz)/(D-tz-.12));el=np.radians(lerp(lerp(24,47,ease(t/tz)),89.6,v));az=np.radians(180+lerp(lerp(26,9,ease(t/tz)),0,v));d=lerp(lerp(24,17.5,ease(t/tz)),11.4,v);tg=lerp((0,8.0,.3),(2.48*1.0,7.6,.15),v);p=tg+d*np.array([np.sin(az)*np.cos(el),np.sin(el),np.cos(az)*np.cos(el)]);c=cm(p,tg,38);f=flick(t);O=S['t']+[S['e']]+[x.moved(BM).style(color=G1) for x in O0]+[l.moved(BM).style(color=G1,w=2.0),rl.moved(BM).style(color=ORN,e=.35),orn.moved(BM).style(color=ORN,e=.75,w=1.7)];LN=max(q[1] for q in wd)+1;q=np.clip((t-.25)/(tz-.1),0,1)*1.15
    A=[];B=[];I=[]
    for c_,ln_,L,m in wd:
        k=(c_*LN+ln_)/(4*LN);g=np.exp(-((q-k)/.05)**2);w=L.moved(BM);dn=1/(1+np.exp((k-q)/.012));e=.42+.36*dn+1.0*g+.45*v*(c_<2);A.append(w.A);B.append(w.B);I.append(np.full(len(w.A),e))
    W=Lines([]);W.A=np.concatenate(A);W.B=np.concatenate(B);W.ei=np.concatenate(I).astype(np.float32);W.color=np.array(PALE,np.float32);W.w=lerp(1.7,2.0,v);W.bias=.012;O.append(W)
    for i,x in enumerate((-8.6,8.6)):O+=[lathe([(1.0,0),(1.0,.15),(.25,.4),(.2,1.7),(.4,1.9),(.2,2.1),(.18,3.1),(.9,3.6),(1.0,3.8),(.8,3.8)],n=24,c=(x,7.0,-1.5),color=G1,e=1.,w=2.2),flame((x,10.8,-1.5),t,2.6,i,cam=c,e=1.25*(1-.6*v)),halo(np.array([x,11.9,-1.5]),t,i,cam=c,e=.55*(1-v))]
    g=np.random.default_rng(4);it=[]
    for i in range(15):
        z=(t+.4-i*.17)/1.7
        if 0<z<1:it.append((WORDS[(i*7)%20],lerp(.35,.85,z),np.array([(4.6,-4.2,1.6,-2.0,5.4)[i%5]*(1+.3*z),8.3+5.2*z,(2.2,2.6,3.2)[i%3]]),c.R[0],np.array([0,1.,0]) if v<.3 else nz_(np.cross(c.R[0],c.R[2]))*1.,.8*np.sin(np.pi*z)*(1-v)))
    # wall behind
    wl=[];P=put2d(peacock(1.1),(9.5,9,14),(-1,0,0))+put2d([l_*[-1,1] for l_ in peacock(1.1)],(-9.5,9,14),(-1,0,0))+put2d(vase(1.2),(0,9,14),(-1,0,0))+put2d(frieze(60,2.6,'rose'),(30,23,14),(-1,0,0))+put2d(frieze(60,1.8,'vine'),(30,20.6,14),(-1,0,0))
    O+=[words3(it),ln(P,ORN,.45*(1-v),1.6,.01),motes((-10,7,-8),(10,20,10),t,120,12,e=.4*(1-v)+.05)]
    return c,O,dict(bg=bgd(c,[((-8.6,11.5,-1.5),8,(.34*f,.19*f,.055*f)),((8.6,11.5,-1.5),8,(.34*f,.19*f,.055*f)),((0,8,0),7,(.12,.07,.022))]))
def shot(fn,t,D,W=1080,H=1920,**k):
    global CW,CH
    CW,CH=W,H;c,O,o=fn(t,D);b,Z=render(c,O,bias=o.get('bias',.004));b*=o.get('gain',1);return grade(b,o['bg'],o.get('glow',1.)),c
if __name__=='__main__':
    fn=globals()['s_'+sys.argv[1]];D=float(sys.argv[2]);ts=[float(x) for x in sys.argv[3].split(',')];sc=float(sys.argv[4]) if len(sys.argv)>4 else .5;ims=[]
    import time
    for t in ts:a=time.time();x,_=shot(fn,t,D,int(1080*sc),int(1920*sc));ims.append(finish(x));print(t,round(time.time()-a,2),flush=True)
    cv2.imwrite(f'p_{sys.argv[1]}.png',np.hstack(ims)[...,::-1])
