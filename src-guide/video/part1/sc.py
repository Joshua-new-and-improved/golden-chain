# scenes of Part 1. Each returns (camera, objects, dict(bg=..., opts)) for local time t of duration D
import functools
from actors import *
ease=lambda x:(lambda x:x*x*(3-2*x))(np.clip(x,0,1));lerp=lambda a,b,t:np.asarray(a,float)*(1-t)+np.asarray(b,float)*t
cache=functools.lru_cache(None)
def flick(t,s=0):return 1+.10*np.sin(11*t+s)+.07*np.sin(23.7*t+2*s)+.05*np.sin(41*t+s*3)
def glow_at(cam,p,r,c):
    q=cam.proj(np.array([p],np.float32))[0]
    if q[2]<.1:return None
    return (q[0],q[1],max(r*cam.k/q[2],30),c)
def bgd(cam,L=(),top=(.018,.030,.062),bot=(.030,.034,.055)):
    return background(cam.W,cam.H,top,bot,[g for g in (glow_at(cam,*l) for l in L) if g])
def lod(cam,p,spacing,lo=2.5,hi=9):
    """fade fine pattern when it gets denser than the picture can hold"""
    z=max((np.array(p,float)-cam.p)@cam.R[2],1);px=spacing*cam.k/z*cam.W/1080;px=px*1080/cam.W;return float(np.clip((px-lo)/(hi-lo),0,1))
def flame(c,t,h=1.0,s=0,e=1.3):
    """flame: three nested teardrops that lick upwards"""
    L=[]
    for k,q in enumerate((1.,.68,.38)):
        u=np.linspace(0,1,15);w=.26*h*q*np.sin(np.pi*u**.75)*(1-.25*u);sway=.10*h*u**1.6*np.sin(7*t+s+k*.7+u*3);y=u*h*q*(1+.10*np.sin(13*t+s+k))
        a=np.stack([w+sway,y,0*u],1);b=np.stack([-w+sway,y,0*u],1);P=np.vstack([a,b[::-1]])
        for r in(0,np.pi/2):L.append(np.array(c)+P@np.array([[np.cos(r),0,np.sin(r)],[0,1,0],[0,0,1]]))
    return Lines(L,color=(1,.74,.32),e=e*flick(t,s),w=2.2,bias=.02)
def embers(c,t,n=26,h=9,r=1.6,s=0,e=.9):
    g=np.random.default_rng(s);a=g.uniform(0,1,n);v=g.uniform(.12,.3,n);u=(a+v*t)%1;x=g.normal(0,r,n);z=g.normal(0,r,n)
    P=np.stack([c[0]+x*u+.5*np.sin(6*u+a*9),c[1]+u*h,c[2]+z*u],1);return Dots(P,color=(1,.70,.32),e=e*np.sin(np.pi*u)*g.uniform(.4,1,n),r=1.4,size=.035)
def motes(lo,hi,t,n=140,s=0,e=.35,size=.03,color=(1,.86,.6)):
    g=np.random.default_rng(s);lo=np.array(lo,float);hi=np.array(hi,float);P=lo+g.uniform(0,1,(n,3))*(hi-lo);d=g.normal(0,.22,(n,3));P=lo+((P-lo+d*t+np.stack([.25*np.sin(.5*t+P[:,1]),0*t+.10*t*np.ones(n),0*P[:,0]],1))%(hi-lo));q=Dots(P,color=color,e=e*g.uniform(.25,1,n),r=1.2,size=size);q.cap=5.;return q
@cache
def stars(n=2600,s=5,R=6000):
    g=np.random.default_rng(s);a=g.uniform(0,2*np.pi,n);h=np.arcsin(g.uniform(.0,.98,n)**1.5);P=R*np.stack([np.cos(h)*np.sin(a),np.sin(h),np.cos(h)*np.cos(a)],1);return P,g.uniform(.08,1,n)**2.2
def sky(cam,t,e=1.):
    P,m=stars();return Dots(P+cam.p*[1,0,1],color=(.80,.87,1),e=e*m*(1+.35*np.sin(t*2.2+P[:,0]*.01)),r=1.35)
# ------------------------------------------------------------------ 1 castle
@cache
def hgt():
    g=np.random.default_rng(3);A=[(g.uniform(-1,1,2)*.004,g.uniform(0,6.28),g.uniform(8,26)) for _ in range(9)]
    def f(x,z):
        r=np.sqrt((x/1.25)**2+((z+20)/1.0)**2);y=-205-330*(1-np.exp(-((np.maximum(r-215,0))/330)**1.5));q=np.clip((r-190)/200,0,1)
        for k,p,a in A:y=y+q*a*np.sin(k[0]*x+k[1]*z+p)
        return y
    return f
def merlons(x0,x1,z,y,n,d=7,h=11,color=DIM,e=.6):
    L=[];w=(x1-x0)/(2*n-1)
    for i in range(n):L.append(box(((x0+2*i*w+w/2),y+h/2,z),(w,h,d),color=color,e=e,w=1.7))
    return L
def merge(ms):
    """join small hard-edged meshes with one style"""
    V=[];F=[];E=[];n=0
    for m in ms:V.append(m.V);F.append(m.F+n);E.append(m.crease+n);n+=len(m.V)
    o=object.__new__(Mesh);o.__dict__.update(ms[0].__dict__);o.V=np.concatenate(V);o.F=np.concatenate(F);o.N=np.zeros_like(o.V);o.crease=np.concatenate(E);o.border=np.zeros((0,2),int);o.hard=True;o.sugg=False;return o
@cache
def castle():
    from skimage.measure import find_contours
    S={};w,h=8.6,15.5;cx,cy=40,206;A=arch(w,h);W,H=80,330
    inn=[inarch(w,h,cx,cy,pad=1.6)]
    S['front']=holed((-40,-200,6),(1,0,0),(0,1,0),W,H,A,cx,cy);S['stone']=Lines(on(ashlar(W,H,3.6,7.5,1,holes=inn),(-40,-200,6),(1,0,0),(0,1,0),.02),color=DIM,e=.42,w=1.5)
    S['stoneR']=Lines(on(ashlar(W,H,3.6,7.5,2),(40,-200,6),(0,0,-1),(0,1,0),.02),color=DIM,e=.30,w=1.4);S['stoneL']=Lines(on(ashlar(W,H,3.6,7.5,3),(-40,-200,-74),(0,0,1),(0,1,0),.02),color=DIM,e=.30,w=1.4)
    ed=[np.array([[x,-200,z],[x,130,z]]) for x in(-40,40) for z in(6,-74)]+[np.array([[-40,y,6],[40,y,6],[40,y,-74],[-40,y,-74],[-40,y,6]]) for y in(130,126)]
    S['tower']=Lines(ed,color=GOLD,e=.95,w=2.2);S['tp']=[plane((40,-200,6),(0,0,-80),(0,330,0)),plane((-40,-200,-74),(0,0,80),(0,330,0)),plane((-40,-200,-74),(80,0,0),(0,330,0))]
    # window frame and splay
    fr=lambda A,z:np.c_[A,np.full(len(A),z)]+[0,6,0];L=[fr(A,6.05),fr(arch(w+1.5,h+.75),6.06),fr(A,2.6)];L+=[np.array([fr(A,6.05)[i],fr(A,2.6)[i]]) for i in(0,5,16,27,-1)]
    # voussoirs
    a=arch(w,h)[1:-1];o=arch(w+3.2,h+1.6)[1:-1]
    for i in range(0,len(a),3):L.append(np.array([[*a[i],6.07],[*o[i],6.07]])+[0,6,0])
    L.append(fr(arch(w+3.2,h+1.6),6.07));L.append(np.array([[-6.3,6,6.1],[6.3,6,6.1],[6.3,4.8,6.1],[-6.3,4.8,6.1],[-6.3,6,6.1]]));S['frame']=Lines(L,color=GOLD,e=1.,w=2.4)
    # cell behind
    S['cellst']=Lines(on(ashlar(40,30,2.6,5,7),(-20,0,-22),(1,0,0),(0,1,0)),color=AMB,e=.34,w=1.4);S['cellbk']=plane((-20,0,-22.1),(40,0,0),(0,30,0))
    bars=[lathe([(.21,5.5),(.21,21.6)],n=26,crease=None,c=(x,0,4.35),color=PALE,e=1.05,w=2.2) for x in(-1.55,1.55)]+[lathe([(.21,5.5),(.21,20)],n=26,crease=None,c=(x,0,4.35),color=PALE,e=1.05,w=2.2) for x in(-3.55,3.55)]
    S['bars']=bars;c=[]
    for y in(9.2,):
        q=ring(.2,0,20);G=np.stack([np.stack([np.full(21,x),y+q[:,0],4.35+q[:,2]],1) for x in np.linspace(-4.3,4.3,9)]);c.append(grid_mesh(G,color=PALE,e=.9,w=2,sugg=False,border=False))
    S['bars']=bars+c
    S['mer']=merge(merlons(-42,42,5,130,7,color=GOLD,e=.8)+merlons(-42,42,-74,130,7)+[box((s*40,135.5,-10-i*13),(7,11,6.5)) for s in(-1,1) for i in range(5)]);S['mer'].color=np.array(GOLD,np.float32);S['mer'].ec=.8;S['mer'].e=.8
    # curtain wall, round towers, hall
    hf=hgt();y0=-215;WL=[];ST=[];M=[]
    P=[(-260,70),(-90,118),(110,118),(270,60),(255,-150),(-240,-160)];n=len(P)
    for i in range(n):
        (xa,za),(xb,zb)=P[i],P[(i+1)%n];l=np.hypot(xb-xa,zb-za);u=np.array([(xb-xa)/l,0,(zb-za)/l]);WL.append(plane((xa,y0-60,za),u*l,(0,60+95,0)));ST+=on(ashlar(l,95,6,13,10+i),(xa,y0,za),u,(0,1,0),.05)
        k=int(l/22)
        for j in range(k):
            c=np.array([xa,0,za])+u*(j+.5)*l/k;R=np.stack([u,[0,1,0],np.cross(u,[0,1,0])],1);m=np.eye(4);m[:3,:3]=R;m[:3,3]=c+[0,y0+101,0];M.append(box((0,0,0),(11,12,6),M=m))
        ST.append(np.array([[xa,y0+95,za],[xb,y0+95,zb]]))
    S['wall']=WL;S['wst']=Lines(ST,color=DIM,e=.30,w=1.4);S['wm']=merge(M).style(color=DIM,e=.5,ec=.5,w=1.6)
    RT=[];RS=[]
    for i,(x,z) in enumerate(P):
        r=30 if i not in(1,2) else 26;ht=150 if i not in(1,2) else 135;RT.append(lathe([(r+4,y0-50),(r,y0+10),(r,y0+ht-10),(r+4,y0+ht-6),(r+4,y0+ht)],n=44,c=(x,0,z),color=GOLD,e=.75,w=2.0))
        for q in ashlar(2*np.pi*r,ht-12,6,13,30+i):
            a=q[:,0]/r;RS.append(np.stack([x+(r+.1)*np.cos(a),y0+q[:,1],z+(r+.1)*np.sin(a)],1))
        for j in range(11):
            a=2*np.pi*j/11;c,s=np.cos(a),np.sin(a);m=np.eye(4);m[:3,:3]=np.array([[c,0,-s],[0,1,0],[s,0,c]]);m[:3,3]=[x+(r+1.5)*c,y0+ht+6,z+(r+1.5)*s];RT.append(box((0,0,0),(5,12,10),color=GOLD,e=.6,w=1.6,M=m))
    S['rt']=[m for m in RT if not m.hard]+[merge([m for m in RT if m.hard])];S['rs']=Lines(RS,color=DIM,e=.26,w=1.3)
    # hall with gable
    hx,hz=-150,-60;g=[(-55,0),(55,0),(55,95),(0,150),(-55,95)];V=[(hx+a,y0+b,hz+s*70) for s in(1,-1) for a,b in g];T_=[(0,1,2),(0,2,4),(4,2,3),(5,7,6),(5,9,7),(9,8,7)]+[t for i in range(5) for t in((i,i+5,(i+1)%5+5),(i,(i+1)%5+5,(i+1)%5))];S['hall']=Mesh(V,T_,color=GOLD,e=.6,w=1.8,crease=20,sugg=False)
    ti=[np.array([[hx+s*55*(1-k/9),y0+95+55*k/9,hz-70],[hx+s*55*(1-k/9),y0+95+55*k/9,hz+70]]) for k in range(1,9) for s in(-1,1)];S['tiles']=Lines(ti,color=DIM,e=.35,w=1.3)
    # gate
    ga=arch(46,72);S['gate']=Lines([np.c_[a,np.full(len(a),118.6)]+[10,y0,0] for a in(ga,arch(54,78))]+[np.array([[10+x,y0,118.5],[10+x,y0+(72-23 if abs(x)>0 else 72)+np.sqrt(max(23**2-x*x,0))*(1 if abs(x)>0 else 0),118.5]]) for x in range(-18,19,6)]+[np.array([[10-23,y0+y,118.5],[10+23,y0+y,118.5]]) for y in range(8,50,9)],color=GOLD,e=.8,w=1.8)
    # ground
    x=np.linspace(-1500,1500,150);z=np.linspace(-1700,1300,150);X,Z=np.meshgrid(x,z,indexing='ij');Y=hf(X,Z);G=np.stack([X,Y,Z],-1);t=grid_mesh(G,sugg=False,border=False,color=SLATE,e=.5,w=1.6);t=Mesh(t.V,t.F[:,::-1],sugg=False,border=False,color=SLATE,e=.45,w=1.5);S['ground']=t
    C=[]
    for l in np.arange(-560,-206,11):
        for q in find_contours(Y,l):
            if len(q)>12:C.append(np.stack([np.interp(q[:,0],np.arange(150),x),np.full(len(q),l+.8),np.interp(q[:,1],np.arange(150),z)],1)[::2])
    S['iso']=Lines(C,color=SLATE,e=.20,w=1.3,bias=.006)
    # cypresses
    r=np.random.default_rng(8);cy=[];cl=[]
    for i in range(90):
        a=r.uniform(0,2*np.pi);R=r.uniform(300,950);px,pz=R*np.cos(a)*1.2,R*np.sin(a);px,pz=(px,pz) if not(pz>500 and -100<px<1000) else (px-1100,pz*.6);h_=r.uniform(38,70);yy=float(hf(px,pz))-2;u=np.linspace(0,1,14);rr=lambda q:.125*h_*np.minimum(1,.55+2.6*q)*np.clip(1-q,0,1)**.72;cy.append(lathe([(.012*h_,yy-3),(.012*h_,yy+.07*h_)]+list(zip(rr(u)+.01,yy+(.07+.93*u)*h_)),n=11,c=(px,0,pz),color=(.50,.62,.50),e=.42,w=1.5,crease=None))
        for j in range(7):
            b=r.uniform(0,6.28);q=np.linspace(r.uniform(0,.3),r.uniform(.6,.97),9);cl.append(np.stack([px+1.01*rr(q)*np.cos(b+q*.5),yy+(.07+.93*q)*h_,pz+1.01*rr(q)*np.sin(b+q*.5)],1))
    S['cy']=cy;S['cyl']=Lines(cl,color=(.50,.62,.50),e=.26,w=1.2)
    # far mountains
    mt=[]
    for k,(R,hh,e) in enumerate(((2300,300,.42),(3000,520,.3),(3900,760,.2))):
        a=np.linspace(-np.pi,np.pi,500);yy=sum(np.sin(a*f+k*7+f)*hh*.5/f**.8 for f in(3,5,8,13,21,34))*.55-480+hh*.75;P=np.stack([R*np.sin(a),yy,R*np.cos(a)],1);B=P.copy();B[:,1]=-3000;mt.append((P,B,e))
    S['mt']=[(Mesh(np.vstack([P,B]),np.concatenate([np.stack([np.arange(499),np.arange(499)+1,np.arange(499)+501],1),np.stack([np.arange(499),np.arange(499)+501,np.arange(499)+500],1)]),sugg=False,border=False),Lines([P],color=SLATE,e=e,w=1.6,bias=.02)) for P,B,e in mt]
    g=np.random.default_rng(4);v=[]
    for i in range(70):
        a=g.uniform(0,6.28);R=g.uniform(500,1250);px,pz=R*np.cos(a),R*np.sin(a);v.append((px,float(hf(px,pz))+6,pz))
    S['vil']=np.array(v);return S
def s_castle(t,D):
    S=castle();u=np.clip(t/D,0,1);v=ease(np.clip((t-.55)/(D-.75),0,1))
    d=np.exp(lerp(np.log(15.5),np.log(1350),v));az=np.radians(lerp(7,33,ease(v)));el=np.radians(lerp(2,8.5,v));tg=lerp((0,14.6,3),(-5,-95,0),v**2.6)
    pos=tg+d*np.array([np.sin(az)*np.cos(el),np.sin(el),np.cos(az)*np.cos(el)]);cam=Cam(pos,tg,40,W=CW,H=CH)
    fl=flick(t);O=[]
    if d<420:
        W=bake('window','window','thomas',hair='tonsure');k=float(np.clip(2-d/160,0,1))
        O+=put(W,e=1.05 if d<150 else .9)
        O+=S['bars']+[S['cellbk'],S['cellst'].style(e=.34*fl*lod(cam,(0,10,-22),2.6))]
    O+=S['tp']+[S['front'],S['tower'].style(e=.95*np.clip(d/60,0,1)),S['frame'].style(e=np.clip(1.1-d/900,.3,1)),S['mer']]
    for k,sp in(('stone',3.6),('stoneR',3.6),('stoneL',3.6)):
        f=lod(cam,(0,-20,0),sp)
        if f>.02:O.append(S[k].style(e=S[k].e*f))
    if d>40:
        O+=S['wall']+S['rt']+[S['wm'],S['wst'].style(e=.30*lod(cam,(0,-150,110),6,2.0,7)),S['rs'].style(e=.26*lod(cam,(0,-150,110),6,2.,7)),S['hall'],S['tiles'],S['gate'],S['ground'],S['iso'],S['cyl']]+S['cy']
        for m,l in S['mt']:O+=[m,l]
        O.append(Dots(S['vil'],color=(1,.78,.4),e=.8*flick(t*.6,1),r=1.6,size=1.2))
    O.append(sky(cam,t));w=float(np.clip((d-120)/200,0,1))
    if w>0:O.append(Dots([(0,14,8)],color=(1,.86,.55),e=1.7*w*fl,r=3.0,size=4.0))
    b=bgd(cam,[((0,13,-6),13,(.36*fl,.20*fl,.06*fl))] if d<500 else [((0,13,4),60,(.30*fl,.17*fl,.05*fl))],top=(.014,.024,.056),bot=(.024,.034,.062))
    return cam,O,dict(bg=b)
# ------------------------------------------------------------------ 2a the friar
@cache
def cloister():
    S={};L=[];M=[];n=9;w=13;z=-26
    for i in range(-n,n+1):
        x=i*w;A=arch(w-3,30);L+= [np.c_[a,np.full(len(a),z)]+[x,3,0] for a in(A,arch(w-1.6,30.7))]
        M.append(lathe([(1.5,3),(1.5,3.8),(1.0,4.4),(.85,4.8),(.80,21.5),(1.3,23),(1.7,23.4),(1.7,24.2)],n=18,c=(x+w/2,0,z),color=DIM,e=.5,w=1.7))
    S['ar']=Lines(L,color=DIM,e=.45,w=1.7);S['co']=M;S['st']=Lines(on(ashlar(2*n*w,14,2.6,6,5),(-n*w,34.5,z),(1,0,0),(0,1,0)),color=DIM,e=.22,w=1.3)
    S['cor']=Lines([np.array([[-n*w,y,z+.1],[n*w,y,z+.1]]) for y in(34,34.8,48.5,49.6)],color=DIM,e=.45,w=1.7)
    f=[]
    for k in range(-26,27):f.append(np.array([[k*5,0,-26],[k*5,0,40]]))
    for z_ in np.linspace(-26,40,15):f.append(np.array([[-130,0,z_],[130,0,z_]]))
    S['fl']=Lines(f,color=SLATE,e=.20,w=1.3);S['g']=plane((-200,-.05,200),(400,0,0),(0,0,-400));return S
def s_friar(t,D):
    S=cloister();u=ease(t/D*.9+.05);cam=Cam(lerp((5,6.5,29),(1.5,15.2,20),u),lerp((0,10.6,0),(0,14.6,0),u),36,W=CW,H=CH)
    O=put(bake('stand','stand','thomas',hair='tonsure'),e=1.08)+S['co']+[S['ar'],S['st'],S['cor'],S['fl'],S['g'],motes((-22,0,-20),(22,30,14),t,170,2)];return cam,O,dict(bg=bgd(cam,[((0,11,-4),17,(.20,.12,.04))]))
# ------------------------------------------------------------------ 2b the locked door
@cache
def helm():
    P=[(1.18,-.4),(1.24,.6),(1.26,1.6),(1.20,2.35),(1.02,2.62),(.0,2.75)];m=lathe(P,n=40,color=PALE,e=1.05,w=2.6,crease=28);L=[]
    f=lambda a,y,r=1.275:np.array([r*np.sin(np.radians(a)),y,r*np.cos(np.radians(a))])
    for s in(-1,1):
        q=[(8,1.52),(62,1.46),(62,1.32),(8,1.38),(8,1.52)];o=[]
        for (a,b),(c,d) in zip(q[:-1],q[1:]):o+= [f(a+(c-a)*k/8,b+(d-b)*k/8) for k in range(8)]
        L.append(np.array(o+[o[0]]))
        for i in range(4):
            for j in range(3):c0=(14+9*j,.95-.26*i);a=np.linspace(0,6.29,9);L.append(np.array([f(c0[0]+3*np.cos(z),c0[1]+.055*np.sin(z)) for z in a]))
    L.append(np.array([f(0,y,1.29) for y in np.linspace(-.4,2.4,8)]));
    for d in(-5,5):L.append(np.array([f(d,y,1.29) for y in np.linspace(-.4,2.4,8)]))
    for y in(1.22,1.66):L.append(np.array([f(a,y,1.285) for a in np.linspace(-90,90,37)]))
    for y in(-.4,-.25,2.28):L.append(np.array([f(a,y,1.262) for a in np.linspace(0,360,61)]))
    return m,Lines(L,color=GOLD,e=.85,w=1.8,bias=.01)
def sword(l=9.2):
    """point down, pommel at the origin"""
    b=.36;V=[(-b,-2.2,0),(0,-2.2,.10),(b,-2.2,0),(0,-2.2,-.10),(-b*.62,-l,0),(0,-l,.07),(b*.62,-l,0),(0,-l,-.07),(0,-l-1,0)];F=[]
    for i in range(4):j=(i+1)%4;F+=[(i,i+4,j+4),(i,j+4,j),(i+4,8,j+4)]
    return [Mesh(V,F,color=WHITE,e=1.05,w=2.2,crease=12,sugg=False),box((0,-2.05,0),(2.9,.30,.34),color=PALE,e=1.05,w=2.2),lathe([(.15,-1.95),(.19,-1.2),(.15,-.45)],n=10,color=GOLD,e=.8,w=1.8),lathe([(.05,-.5),(.36,-.25),(.42,0),(.36,.25),(.05,.45)],n=18,color=PALE,e=1.05,w=2.2)]
@cache
def knight():
    O=bake('knight','knight','knight',parts=('hands',));M=O['_head'];c=M[:3,:3]@np.array([0,7.35,.42])+M[:3,3];h,l=helm();H=np.eye(4);H[:3,3]=c-[0,.35,0]
    L=put(O,e=1.)+[h.moved(H),l.moved(H)];d=np.load('fig_knight.npz');hx=(d['full'][np.abs(mhb.V0[:,0])>4.9]).mean(0);hx=np.array([0,hx[1]+8.45,hx[2]]);L+=[o.moved(T(hx[0],hx[1]+.75,hx[2]+.12)) for o in sword(hx[1]-.4)]
    # cross on the surcoat follows the cloth: project a cross from the front
    from hair import Head
    t=O['tunic'];cr=[]
    def pr(P):
        R=[]
        for x,y in P:
            q=np.abs(t.V[:,0]-x)+np.abs(t.V[:,1]-y);i=np.flatnonzero((q<.35)&(t.N[:,2]>0));R.append([x,y,(t.V[i,2].max() if len(i) else 2)+.06])
        return np.array(R)
    for k in range(-5,6):   # old arms of the d'Aquino family: diagonal bands
        x=np.linspace(-1.75,1.75,26);y=12.6+k*.62-x*.8;ok=(y<14.3)&(y>10.7);
        if ok.sum()>4:cr.append(sm(pr(np.c_[x,y][ok]),3))
    L.append(Lines(cr,color=(1,.55,.30),e=.75,w=1.9,bias=.03))
    for s in(-1,1):   # mail leggings and shoes
        x=s*1.4;L.append(lathe([(.62,.5),(.60,1.4),(.78,3.2),(.80,5.6)],n=26,c=(x,0,-.1),color=GOLD,e=.85,w=2,crease=None));q=np.linspace(0,1,60)
        for o in range(6):
            for d in(-1,1):a=d*q*5+o*np.pi/3;r_=np.interp(q,[0,.2,.55,1],[.62,.61,.78,.80])+.02;L.append(Lines([np.stack([x+r_*np.cos(a),.5+5*q,-.1+r_*np.sin(a)],1)],color=DIM,e=.45,w=1.2,bias=.01))
        U,Vv=np.meshgrid(np.linspace(0,2*np.pi,25),np.linspace(0,np.pi,15),indexing='ij');G=np.stack([x+s*.12+.60*np.sin(Vv)*np.cos(U)*(1-.25*np.cos(Vv)),.42+.5*np.sin(Vv)*np.sin(U)*(1+.35*np.cos(Vv)*-1),.75-1.45*np.cos(Vv)*-1],-1);m=grid_mesh(G,sugg=False,border=False,color=PALE,e=.95,w=2.1);v=(m.N*(m.V-m.V.mean(0))).sum();m=m if v>0 else Mesh(m.V,m.F[:,::-1],sugg=False,border=False,color=PALE,e=.95,w=2.1);L.append(m)
    return L
@cache
def door():
    S={};w,h=13,25.5;W,H=110,46;A=arch(w,h,pointed=.35);S['wall']=holed((-55,0,0),(1,0,0),(0,1,0),W,H,A,55,0);S['st']=Lines(on(ashlar(W,H,2.9,6,11,holes=[inarch(w,h,55,0,pad=2.4,pointed=.35)]),(-55,0,.02),(1,0,0),(0,1,0)),color=DIM,e=.36,w=1.5)
    L=[np.c_[a,np.full(len(a),z)] for a,z in((A,.05),(arch(w+2,h+1,pointed=.35),.06),(arch(w+4.8,h+2.4,pointed=.35),.06),(A,-2.2))];a1=arch(w+2,h+1,pointed=.35);a2=arch(w+4.8,h+2.4,pointed=.35)
    for i in list(range(1,len(a1)-1,3)):L.append(np.array([[*a1[i],.07],[*a2[i],.07]]))
    for y in range(3,19,3):
        for s in(-1,1):L.append(np.array([[s*7.5,y,.07],[s*8.9,y,.07]]))
    S['fr']=Lines(L,color=GOLD,e=.75,w=2.0);S['back']=plane((-12,0,-2.3),(24,0,0),(0,30,0));ins=inarch(w,h,0,0,pad=-.05,pointed=.35)
    def clip(P):
        o=[];c=[]
        for q in P:
            if ins(q[0],q[1]):c.append(q)
            else:
                if len(c)>1:o.append(np.array(c));
                c=[]
        if len(c)>1:o.append(np.array(c))
        return o
    D=[]
    for x in np.arange(-6,6.1,2):D+=clip(np.stack([np.full(60,x),np.linspace(0,h,60)],1))
    g=np.random.default_rng(1)
    for x in np.arange(-7,7.1,2):
        for k in range(5):
            y=g.uniform(1,h-4);l=g.uniform(1.5,5);u=np.linspace(0,1,9);D+=clip(np.stack([x+g.uniform(-.6,.6)+.12*np.sin(5*u+k),y+l*u],1))
    S['pl']=Lines([np.c_[p,np.full(len(p),-2.15)] for p in D],color=DIM,e=.55,w=1.5);I=[]
    for y in(4.2,12.6,20.2):
        for b in(-.55,.55):I+=clip(np.stack([np.linspace(-7.5,7.5,60),np.full(60,y+b)],1))
        for x in np.arange(-7,7.1,1.4):
            if ins(x,y):I.append(circle(18,.22,(x,y)))
        for s in(1,-1):
            u=np.linspace(0,1,14);I+=clip(np.stack([1.2+2.6*u,y+s*(.55+1.9*np.sin(np.pi*u*.9)*(u**.8))],1))+clip(np.stack([-1.2-2.6*u,y+s*(.55+1.9*np.sin(np.pi*u*.9)*(u**.8))],1))
    S['ir']=Lines([np.c_[p,np.full(len(p),-2.05)] for p in I],color=PALE,e=.85,w=2.0)
    # lock and ring
    K=[np.array([(3.6,13.9),(6.0,13.9),(6.0,17.3),(3.6,17.3),(3.6,13.9)]),np.array([(3.85,14.15),(5.75,14.15),(5.75,17.05),(3.85,17.05),(3.85,14.15)]),np.vstack([circle(40,.30,(4.8,15.95))[33:41],circle(40,.30,(4.8,15.95))[0:28],[(4.45,14.75),(5.15,14.75),circle(40,.30,(4.8,15.95))[33]]]),circle(64,1.25,(4.8,11.0)),circle(64,1.0,(4.8,11.0)),circle(24,.35,(4.8,12.25))]+[circle(16,.10,(x,y)) for x in(3.98,5.62) for y in(14.28,16.92)]
    K=[k-[4.8,0] for k in K]
    S['lk']=Lines([np.c_[p,np.full(len(p),-1.95)] for p in K],color=PALE,e=1.15,w=2.3)
    f=[]
    for k,z in enumerate(np.linspace(0,60,14)):f.append(np.array([[-55,0,z],[55,0,z]]));f+= [np.array([[x+(k%2)*3.5,0,z],[x+(k%2)*3.5,0,z+60/13]]) for x in range(-56,56,7)]
    S['fl']=Lines(f,color=SLATE,e=.26,w=1.4);S['g']=plane((-80,-.05,80),(160,0,0),(0,0,-90));to=[]
    for s in(-1,1):
        x=s*10.9;to+=[lathe([(.25,17),(.5,19.4),(.85,20.4),(.95,20.8),(.7,20.8)],n=14,c=(x,0,2.6),color=PALE,e=.9,w=1.9),box((x,18.2,1.3),(.35,.35,2.6),color=GOLD,e=.8)]
    S['to']=to;return S
def s_knights(t,D):
    S=door();u=ease(t/D*1.15);cam=Cam(np.array([lerp(.5,0,u),lerp(15.9,12.0,u),np.exp(lerp(np.log(7.5),np.log(57),u))-2]),lerp((0,15.2,-2),(0,12.0,0),u),38,W=CW,H=CH);f=flick(t)
    O=[S['wall'],S['back'],S['g'],S['st'],S['fr'],S['pl'],S['ir'],S['lk'],S['fl']]+S['to'];K=knight()
    for s in(-1,1):O+=[o.moved(T(s*5.2,0,9.5,ry=s*-6)) for o in K]
    for s in(-1,1):O+=[flame((s*10.9,20.7,2.6),t,3.4,s*3),embers((s*10.9,22,2.6),t,16,9,1.0,s+5)]
    return cam,O,dict(bg=bgd(cam,[((s*10.9,22,2),12,(.34*f,.17*f,.045*f)) for s in(-1,1)]))
CW,CH=1080,1920
def shot(fn,t,D,W=1080,H=1920,i=0,glow=1.):
    global CW,CH
    CW,CH=W,H;cam,O,o=fn(t,D);b,Z=lines_buffer(cam,O,near=o.get('near',0),far=o.get('far',1e9),fade=o.get('fade',0));b*=o.get('gain',1);return compose(b,o['bg'],glow*o.get('glow',1.)),cam
if __name__=='__main__':
    import sys,time
    fn=globals()['s_'+sys.argv[1]];D=float(sys.argv[2]);ts=[float(x) for x in sys.argv[3].split(',')];sc=float(sys.argv[4]) if len(sys.argv)>4 else .5;ims=[]
    for t in ts:
        a=time.time();x,_=shot(fn,t,D,int(1080*sc),int(1920*sc));ims.append(finish(x));print(t,round(time.time()-a,2),flush=True)
    cv2.imwrite(f'p_{sys.argv[1]}.png',np.hstack(ims)[...,::-1])
