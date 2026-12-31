# scene by scene; run inside reel.py
W1=np.array([1.,.80,.48],np.float32)
def an(n,q=(0,1),z=(1.02,1.07),c=(540,900),p=((0,0),(0,0)),fx=None,warp=None):
    def f(t,a,b):
        u=(t-a)/(b-a);v=lambda k:lerp(np.array(p[0],float),np.array(p[1],float),k);x=clip_(n,lerp(q[0],q[1],u),zoom=lerp(z[0],z[1],u),c=c,pan=v(u) if warp is None else warp(t,a,b,u));return fx(x,t,a,b,u) if fx else x
    return f
def sun(p,k=.4,n=80,v=(10,-24),seed=0,big=.12,thr=.72,col=(1.,.80,.46)):
    def f(x,t,a,b,u):x=screen(x,rays(x,p,t,k=k,thr=thr,seed=seed+2));return dust(x,t,n,seed+50,k=.55,v=v,big=big,col=col)
    return f
def fire(p,n=150,seed=0,k=.35):
    def f(x,t,a,b,u):
        fl=.75+.25*np.sin(19*t+seed)+.14*np.sin(37*t);x=screen(x,glow(p,620,(1.,.42,.12),k*fl));x=dust(x,t,n,seed+70,col=(1.,.55,.18),k=.95,v=(26,-150),big=.05);return dust(x,t,40,seed+90,col=(1.,.42,.12),k=.5,v=(60,-240),big=.5)
    return f
def lamp(ps,n=70,seed=0,k=.30):
    def f(x,t,a,b,u):
        for i,p in enumerate(ps):x=screen(x,glow(p[:2],p[2],(1.,.62,.26),k*(1+.16*np.sin(13*t+i*2)+.10*np.sin(29*t+i))))
        return dust(x,t,n,seed+30,k=.5,v=(4,-18),big=.12)
    return f
def snow(x,t,a,b,u):x=lamp([(520,860,260),(300,1500,200),(800,1500,200)],10,6)(x,t,a,b,u);x=dust(x,t,240,44,col=(.86,.92,1.),k=.75,v=(-34,120),big=.0);return dust(x,t,46,45,col=(.80,.88,1.),k=.7,v=(-70,240),big=.8)
TB=[w for l in M.TL['lines'] if l['k']=='bread' for w in l['w']][2][1]
_jr=np.random.default_rng(17);_jy=np.arange(0,1921,34);_jag=np.interp(np.arange(H),_jy,_jr.uniform(-15,15,len(_jy)))+np.interp(np.arange(H),np.arange(0,1921,9),_jr.uniform(-4,4,len(np.arange(0,1921,9))))
def bread(t,a,b):
    """he prays over the loaf, then breaks it: the two halves part in his hands and light comes out"""
    u=(t-a)/(b-a);z=lerp(1.05,1.13,ease(u));C=(540,640);x=clip_('loafa',lerp(.0,1,u),zoom=z,c=C).astype(np.float32);P=np.array([532.,lerp(1492,1462,u)]);px,py=(np.array(C)+(P-np.array(C))*z);R=(228*z,150*z)
    q=np.clip((t-TB)/.42,0,1);op=(1-(1-q)**3)*66+max(t-TB-.3,0)*10 if t>=TB else 0.
    el=((xx-px)/R[0])**2+((yy-py)/R[1])**2;lm=smooth(1.10,.86,el)[...,None];g=x@np.array([.299,.587,.114],np.float32);cr=np.clip(g[...,None]**1.05*np.array([1.16,.66,.30],np.float32),0,1.15);hi=smooth(.80,1.0,g)[...,None];cr=cr*(1-hi)+np.array([1.05,.86,.56],np.float32)*hi;x=x*(1-lm*.90)+cr*lm*.90   # crust instead of gold
    if op>0:
        ck=px+_jag[:,None]*z;top=py-R[1]*1.02;bot=py+R[1]*1.62;w=smooth(R[0]*2.0,R[0]*1.05,np.abs(xx-px))*smooth(bot+10,py+R[1]*.75,yy);d=op*w*(1+.42*np.clip((py-yy)/R[1],-1,1));sd=np.where(xx>ck,1.,-1.);sx=xx-sd*d;gap=np.abs(xx-ck)<d
        def Mk(X,Y):e1=((X-px)/(R[0]*1.03))**2+((Y-py)/(R[1]*1.03))**2;lo=smooth(R[0]*2.1,R[0]*1.7,np.abs(X-px))*smooth(py-10,py+40,Y)*smooth(bot+70,bot,Y);return np.maximum(smooth(1.06,.94,e1),lo)
        m0=Mk(xx,yy);m1=Mk(sx,yy)*(~gap);S=cv2.remap(x,sx.astype(np.float32),yy.astype(np.float32),cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE);L=np.ones_like(x)*np.array([1.10,.98,.74],np.float32);hd=smooth(py+R[1]*.95,py+R[1]*1.35,yy)[...,None];L=L*(1-hd)+np.array([.50,.24,.08],np.float32)*hd
        gm=(m0*np.clip(1-m1,0,1))[...,None];y=x*(1-gm)+L*gm;y=y*(1-m1[...,None])+S*m1[...,None];ed=np.exp(-((np.abs(xx-ck)-d)/9.)**2)*(np.abs(xx-ck)>=d)*Mk(sx,yy)*smooth(bot,py+R[1]*.6,yy);x=y+ed[...,None]*np.array([.9,.66,.30],np.float32)
    x=np.ascontiguousarray(x.astype(np.float32));x=lamp([(60,330,240),(1010,330,240)],80,3)(x,t,a,b,u);p=(px,py-20);k=float(ease((t-TB)/.25));e=float(np.exp(-max(t-TB,0)/.35))*(t>=TB);x=screen(x,glow(p,330,(1.,.58,.22),.12+.08*u))
    if k>0:x=screen(x,rays(x,p,t,k=.34*k,thr=.66,seed=8));x=screen(x,glow(p,300,(1.,.72,.34),.55*e+.22*k));x=star(x,(px,py-40),lerp(120,330,k),k=.75*e+.35*k,w=2.4);x=dust(x,t,90,33,k=.9*e+.3,v=(10,-150),big=.0)
    return x
def skyrace(t,a,b):
    u=(t-a)/(b-a);v=1-(1-u)**2.2;h=smooth(1640,300,yy)**.9;x=clip_('sky',lerp(0,1,v),zoom=lerp(1.46,1.40,u),c=(560,1660),pan=(lerp(165,-140,v)*h,lerp(50,-60,v)*h)).astype(np.float32)
    ph=np.clip((t-a-.10)/1.30,0,1);ph=1-(1-ph)**1.5;n=.5-.5*np.cos(2*np.pi*2*ph);n=n**1.2*(1 if ph<1 else 0)   # two nights
    lum=(x@np.array([.299,.587,.114],np.float32))[...,None];ng=lum*np.array([.20,.31,.62],np.float32)+np.array([.004,.012,.035],np.float32);x=x*(1-.90*n)+ng*.90*n
    sx_=float(lerp(1180,-120,(3*ph)%1)) if ph<1 else 600.;arc=np.sin(np.pi*(((3*ph)%1)));p=(600,1690)
    if n>.02:x=dust(x,t*.15,150,8,col=(.86,.92,1.),k=.9*n,v=(0,0),big=0)
    x=screen(x,rays(x,p,t,k=.45*(1-.85*n),thr=.72,seed=5));x=screen(x,glow(p,520,(1.,.66,.30),.35*(1-n)));return dust(x,t,60,53,k=.5*(1-n),v=(-60,-20),big=.12)
_FC=np.array([[0,185,230,259,237],[8,188,237,258,240],[16,179,233,256,238],[24,174,227,249,235],[32,179,227,242,235]],float)
def march(t,a,b):
    u=(t-a)/(b-a);z=lerp(1.03,1.27,u);c=(545,690);x=clip_('marchb',u,zoom=z,c=c,pan=(lerp(34,-34,u)*smooth(520,60,yy),0)).astype(np.float32)
    for k in(1,3):   # faces stay in the shadow of the hood, against the sun
        p=[np.interp(u*32,_FC[:,0],_FC[:,k+i])*2.5 for i in(0,1)];X,Y=[c[i]+(p[i]-c[i])*z for i in(0,1)];m=np.exp(-(((xx-X)/(25*z))**2+((yy-Y-2)/(31*z))**2)**2)[...,None];x=x*(1-m)+x*np.array([.36,.27,.25],np.float32)*m
    x=screen(x,rays(x,(445,175+20*u),t,k=.44,thr=.70,seed=3));return dust(x,t,170,51,k=.65,v=(-150,-26),big=.16)
def judgec(t,a,b):
    """the judge speaks: his jaw follows the voice"""
    u=(t-a)/(b-a);z=lerp(1.02,1.10,u);c=(560,760);X=c[0]+(xx-c[0])/z;Y=c[1]+(yy-c[1])/z;cx=lerp(550,613,u);cu=lerp(803,813,u);dx=(X-cx).astype(np.float32);yu=cu+.0088*dx*dx+.06*dx;h=26*np.clip(1-(dx/68)**2,.12,1);mo=mouth_(t);d=lerp(-17,17,mo**.8)
    q=np.clip((Y-yu)/h,0,1)*np.clip(1-(Y-yu-h)/125,0,1);w=smooth(92,48,np.abs(dx));return sun((760,300),.38,90,(12,-22),7)(clip_('judged',u,zoom=z,c=c,pan=(2.2*np.sin(t*2.1),-d*q*w+3*np.sin(t*2.7))),t,a,b,u)
def door(t,a,b):return K.s_door(t)
def gate(t,a,b):
    q=t-BU;u=(t-a)/(b-a);e=float(np.exp(-q/.15));sh=shake(t,15*np.exp(-q/.22));x=clip_('gate',lerp(0,1,u),zoom=lerp(1.10,1.03,ease(u)),c=(520,900),pan=tuple(sh));x=screen(x,rays(x,(449,470),t,k=.5,thr=.64,seed=4));x=dust(x,t,120,7,k=.65,v=(-20,-30),big=.16);f=float(np.clip(e*1.15,0,1));return x*(1-f)+np.array([1.06,1.0,.90],np.float32)*f
def face(t,a,b):
    TI=24.80
    def A(t):
        u=(t-a)/1.3;x=clip_('face',lerp(0,.62,np.clip(u,0,1)),zoom=lerp(1.03,1.09,u),c=(620,650));return sun(FP,.42,80,(-26,-16),5)(x,t,a,b,u)
    if t<TI-.10:return A(t)
    if t<TI+.14:
        q=(t-TI+.10)/.24;e=-200+1500*q;s=xx+.35*(yy-900);m=smooth(-90,90,e-s)[...,None];return A(t)*(1-m)+K.s_face(max(t,TI+.141))*m+(np.exp(-((s-e)/95)**2)*1.6)[...,None]*np.array([1.,.82,.46],np.float32)
    return K.s_face(t)
def heart(t,a,b):
    u=(t-a)/(b-a);x=clip_('heart',lerp(0,1,u),zoom=lerp(1.02,1.10,ease(u)),c=HC);pr=float(np.clip((t-(TH-1.0))/1.0,0,1));k=float(ease((t-TH)/.35));bt=1+.35*max(0,np.sin((t-TH)*2*np.pi*1.15))**6 if t>TH else 1.;f=1+.08*np.sin(15*t)
    x=screen(x,glow(HC,230,(1.,.72,.34),(.10+.22*pr+.40*k)*f*bt));x=screen(x,glow(HC,760,(1.,.58,.24),(.04+.10*pr+.24*k)*f*bt));x=screen(x,rays(x,HC,t,k=.20+.35*k,thr=.74,seed=6));x=dust(x,t,120,41,k=.7,v=(10,-40),big=.14)
    x=np.ascontiguousarray(x.astype(np.float32));L=[]
    for q in K.pages():   # loose pages circle him and go into the heart
        t0=29.75+(q['t0']-28.)*.45
        if t<t0:continue
        te=TH-.55-q['e'];g=float(np.clip((t-te)/(.55+q['e']*.9),0,1))**2.2;b_=float(ease((t-t0)/.4));an_=q['an']+q['w']*1.3*(t-28)+2.6*g;R=q['r']*(1-g);d=np.sin(an_);c=np.array([540+R*np.cos(an_),1000+q['h']+70*np.sin(.9*t+q['an'])-60*(t-28)]);c=c*(1-g)+np.array(HC)*g;sd_=1. if np.cos(q['an']+q['w']*1.3*(te-28))>0 else -1.;lm_=330*np.sqrt(max(0.,1-((c[1]-600*1.02)/470)**2))
        if lm_>0 and g>0:c[0]=540+sd_*max(sd_*(c[0]-540),lm_)
        s_=q['s']*(1+.55*d)*(1-.88*g);A=q['a']+q['v']*(t-28)*(1+1.5*g)
        if 330<c[0]<760 and 330<c[1]<900 and g<.02:continue   # never over his face
        L.append((d,c,s_,A,b_*(1-smooth(.93,1.,g)),q['x'],g))
    for d,c,s_,A,b_,X,g in sorted(L,key=lambda q:q[0]):
        if b_>.01 and s_>.03:page(x,X,c,s_*1.0,A[0],A[1],A[2],lit=.86+.7*g+.2*max(0,-d),alpha=b_,blurpx=3.2*max(0,s_-1.35)*2)
    if k>0:x=star(x,HC,lerp(110,330,min(1,(t-TH)/.5))*bt,k=.85*k*bt*float(np.exp(-max(t-TH-.4,0)/2.2)*.6+.4),w=2.5);x=screen(x,glow(HC,820,(1.,.80,.48),.45*float(np.exp(-(t-TH)/.22))))
    return x
_gf=np.random.default_rng(31);FPG=[dict(t0=-1.6+4.2*i/30,x=_gf.uniform(-40,1120),vx=_gf.uniform(-150,190),vy=_gf.uniform(-1050,-560),a=_gf.uniform(0,6.28,3),v=_gf.uniform(-4,4,3),s=(_gf.uniform(1.5,2.3) if i%6==0 else _gf.uniform(.38,1.05)),w=_gf.uniform(0,6.28),T=burnt_tex(i)) for i in range(30)]
def flowfire(n,q,zoom,c,t,v=190.,T=.62,wob=1.,extra=None):
    """the painted flames themselves stream upward: two copies, each half a beat apart, that fade into each other"""
    hx,hy=heat(t,0,wob);ex=extra or (lambda x:(0,0));x0=clip_(n,q,zoom=zoom,c=c);sm=cv2.resize(x0,(W//4,H//4),interpolation=cv2.INTER_AREA);r,g,b=sm[...,0],sm[...,1],sm[...,2];m=np.clip((r-.42)/.22,0,1)*np.clip((r-1.55*b-.08)/.22,0,1);m=cv2.resize(cv2.GaussianBlur(cv2.dilate(m.astype(np.float32),np.ones((5,5))),(0,0),5),(W,H),interpolation=cv2.INTER_LINEAR)
    ax,ay=ex(sm);o=[];sw=np.sin(yy*.017-t*7+2.2*np.sin(xx*.008))
    for k in(0,.5):
        ph=(t/T+k)%1;d=v*T*(ph-.5);o.append((clip_(n,q,zoom=zoom,c=c,pan=(m*(hx+16*(ph-.5)*sw)+ax,m*(d+hy)+ay)),1-abs(2*ph-1)))
    return o[0][0]*o[0][1]+o[1][0]*o[1][1],m
def bannerflap(t):
    def f(sm):   # the red banner waves and the soldiers ride past
        r,g,b=sm[...,0],sm[...,1],sm[...,2];Yq,Xq=np.mgrid[:H//4,:W//4]*4.;up=lambda k,s:cv2.resize(cv2.GaussianBlur(k.astype(np.float32),(0,0),s),(W,H),interpolation=cv2.INTER_LINEAR)
        w=up((r>.45)*(g<.42*r+.06)*(b>.10)*(Yq<720)*(Xq>560),7);dk=up((sm.max(2)<.17)*(Yq>1330),9);p=xx*.021+yy*.008-t*11;bob=np.sin(2*np.pi*1.5*t+xx*.006)
        return w*9*np.cos(p)+dk*5*np.sin(2*np.pi*.75*t+xx*.004),w*15*np.sin(p)+dk*11*bob
    return f
def heat(t,y0=700,k=1.):   # the air trembles above the fire
    a=k*smooth(y0,y0+700,yy);return (a*(3.2*np.sin(yy*.031-t*12+2*np.sin(xx*.009+t))+1.8*np.sin(yy*.067-t*19+xx*.012)),a*1.6*np.sin(yy*.043-t*15+xx*.021))
def flying(x,t,a,k=1.,y0=2080,sel=1):
    for q in sorted(FPG[::sel],key=lambda q:q['s']):
        w=t-a-q['t0'];y=y0+q['vy']*w*(1+.10*w);s_=q['s']*k
        if w>0 and y>-260:X,Al=q['T'];page(x,X,np.array([q['x']+q['vx']*w+55*np.sin(2.1*w+q['w']),y]),s_,*(q['a']+q['v']*w),lit=1.08+.16*np.sin(17*t+q['w']),blurpx=max(0,(s_-1.2)*5),ms=Al)
def burn(t,a,b):
    u=(t-a)/(b-a);x,m=flowfire('burn',u,lerp(1.12,1.02,u),(500,1300),t,240,.60,1.4,bannerflap(t));x=fire((420,1600),170,1)(x,t,a,b,u);x=np.ascontiguousarray(x.astype(np.float32));flying(x,t,a,.50,1800,2);return dust(x,t,60,96,col=(1.,.52,.16),k=.9,v=(60,-380),big=.25)
def burnb(t,a,b):
    u=(t-a)/(b-a);x,m=flowfire('burnb',.72*u,lerp(1.02,1.12,u),(560,1000),t,300,.55,1.7);x=fire((820,500),160,4,.30)(x,t,a,b,u);x=np.ascontiguousarray(x.astype(np.float32));flying(x,t,a);return dust(x,t,70,95,col=(1.,.52,.16),k=.9,v=(70,-420),big=.25)
_gb=np.random.default_rng(21);BP=[dict(t0=-.9+3.2*i/26,vx=_gb.uniform(-420,420),vy=_gb.uniform(-900,-520),a=_gb.uniform(0,6.28,3),v=_gb.uniform(-3.4,3.4,3),s=_gb.uniform(.35,.8),x=page_tex(i+20)) for i in range(26)]
def bookfx(x,t,a,b,u):
    x=np.ascontiguousarray(screen(x,rays(x,(700,1330),t,k=.45,thr=.66,seed=12)).astype(np.float32))
    for q in BP:   # pages burst out of the book towards us
        w=t-a-q['t0']
        if 0<w<1.7:z=1+1.5*w*w;page(x,q['x'],np.array([720+q['vx']*w*(1+.5*w),1290+q['vy']*w+90*w*w]),q['s']*z,*(q['a']+q['v']*w),lit=.95+.5*np.exp(-w*2),alpha=min(1,w*6)*float(np.clip((1.7-w)*4,0,1)),blurpx=max(0,(q['s']*z-1.5)*3))
    return dust(x,t,140,61,k=.8,v=(8,-90),big=.10)
# ---- phone in front of the sunrise
_s=M.__dict__;_src=open('/home/claude/vid/e2/make3.py').read();_a=_src.index('\ndef phone_frame(')+1;_b=_src.index('# ----',_a);_pf=_src[_a:_b];_i=_pf.index("    # behind the phone");_j=_pf.index("    sd=cv2.resize(cv2.GaussianBlur");_pf=_pf[:_i]+"    X=BACK(t,D);y_,x_=grid(W,H)\n"+_pf[_j:]
_pf=_pf.replace("X=X*(1-.6*sd)","X=X*(1-.45*sd)");_ns=dict(M.__dict__)
def BACK(t,D):
    x=clip_('sky',np.clip(t/D,0,1)*.98,zoom=1.18,c=(540,1500));s=cv2.resize(x,(W//3,H//3),interpolation=cv2.INTER_AREA);s=cv2.GaussianBlur(s,(0,0),4.2);x=cv2.resize(s,(W,H),interpolation=cv2.INTER_LINEAR);x=x*np.array([.62,.58,.60],np.float32);x=dust(x,t+3,70,71,k=.55,v=(6,-26),big=.45)
    for q in PG:
        v=(t*.16*q['w']+q['e'])%1;page(x,q['x'],np.array([q['px']+40*np.sin(t*.7+q['an']),lerp(2080,-160,v)]),q['s'],q['a'][0]+q['v'][0]*t*.35,q['a'][1]+q['v'][1]*t*.35,q['a'][2]+q['v'][2]*t*.2,lit=.86,alpha=.92,blurpx=q['b'])
    return x
_g0=np.random.default_rng(8);PG=[dict(w=_g0.uniform(.7,1.3),e=i/12,px=(_g0.uniform(20,190) if i%2 else _g0.uniform(890,1060)),s=_g0.uniform(.45,1.0),an=_g0.uniform(0,6),a=_g0.uniform(0,6.28,3),v=_g0.uniform(-2,2,3),b=_g0.choice([0,0,1.6,3.0]),x=page_tex(i+3)) for i in range(12)]
_ns['BACK']=BACK;exec(_pf,_ns);_phone=_ns['phone_frame']
def phone(t,a,b):x=_phone(max(t-a,0),b-a).astype(np.float32);f=float(np.exp(-((t-a)/.12)**2)*.6);return screen(x,glow((540,760),700,(1,.86,.56),f)) if f>.01 else x
# ---- end card over the little church
def endcard(t,a,b):
    q=t-a;D=b-a;x=clip_('end',np.clip(q/D,0,1)*.98,zoom=lerp(1.07,1.12,q/D),c=(640,1500),pan=(lerp(60,-60,q/D)*smooth(1480,700,yy)**1.3,2.2*np.sin(xx*.05+yy*.02-t*5)*smooth(1690,1800,yy)));x=screen(x,rays(x,(420,1250),t,k=.35,thr=.70,seed=15));x=dust(x,t,90,81,k=.6,v=(12,-20),big=.14)
    e=1-(1-np.clip((q-.05)/.5,0,1))**3;c=(540,600);dk=np.exp(-(((xx-540)/640)**2+((yy-900)/620)**2)**1.5);x=x*(1-.62*float(e)*dk[...,None]);x=screen(x,glow(c,520,(1.,.74,.34),.38*float(e)))
    S_=sunburst(c,250,430,t,float(e),64);x=screen(x,(S_*.85)[...,None]*np.array([1.,.86,.52],np.float32))
    s=int(lerp(300,452,e)/2)*2;L=cv2.resize(M.logo(1024),(s,s),interpolation=cv2.INTER_AREA);X0,Y0=int(c[0]-s/2),int(c[1]-s/2);A=L[...,3:]*min(float(e)*1.4,1);r=x[Y0:Y0+s,X0:X0+s];r*=1-A;r+=L[...,:3]*A;x=np.ascontiguousarray(x.astype(np.float32));f=lambda d,w=.4:M.fade(q,d,99,w)
    M.line(x,['Golden Chain'],540,990,'c',136,[f(.35)],[(255,238,198)]);M.line(x,['The daily Mass, with the saints beside you'],540,1166,'m',39,[f(.7)*.95],[(246,236,212)]);M.line(x,['PART 2  ·  THE DAILY MASS'],540,1250,'b',37,[f(.95)],[M.GLD]);M.line(x,['Next: the Academy'],540,1308,'m',35,[f(1.2)*.9],[(238,226,196)]);return x
def words_(a,t,n):
    if n=='end':M.captions(a,t);return
    if n=='phone':M.captions(a,t);return
    if not (BU-.02<t<E['judge']):M.captions(a,t) if t<E['fire']-.02 else M.captions(a,t,y=1500)
    if n!='judgec' or t<E['face']:M.tags(a,t)
FP=(420,420);HC=(470,1350)
SH=[('march',0.,march,0),
('burn',E['fire'],burn,.12),
('burnb',6.62,burnb,.10),
('town',E['town'],an('town',z=(1.10,1.02),c=(560,1100),fx=lamp([(180,760,240),(700,600,200),(820,1180,160)],60,2)),.17),
('read',E['read'],an('read',z=(1.02,1.07),c=(560,800),fx=lamp([(200,1640,300),(1000,120,360)],70,1)),.17),
('bread',E['bread'],bread,.13),
('door',E['raid'],door,.04),('gate',BU,gate,0),
('judge',E['judge'],lambda t,a,b:K.s_judge(t),.13),('judgec',22.42,judgec,0),
('face',E['face'],face,0),('q2',E['heart'],an('q2',z=(1.02,1.08),c=(540,700),fx=sun((540,420),.42,100,(-12,-22),9)),.13),('heart',29.72,heart,.10),
('sky',E['world'],skyrace,.20),('wcath',34.92,an('wcath',z=(1.02,1.08),c=(540,600),fx=sun((540,300),.40,90,(6,-16),13)),.10),('wafr',36.02,an('wafr',q=(1,0),z=(1.10,1.03),c=(560,500),fx=sun((900,120),.40,90,(10,-20),14)),.08),('wasia',37.06,an('wasia',z=(1.12,1.03),c=(520,900),fx=snow),.08),
('book',E['book'],an('book',z=(1.02,1.10),c=(700,1300),fx=bookfx),.20),('girl',40.98,an('girl',z=(1.02,1.09),c=(620,650),fx=sun((900,420),.34,80,(6,-16),16)),.12),
('phone',E['phone'],phone,.13),('end',E['end'],endcard,.20)]
