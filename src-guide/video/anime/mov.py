# makes a painted picture live: camera depth, drifting clouds, wind, light rays, dust, sparks
import numpy as np,cv2,os
W,H=1080,1920
ease=lambda x:(lambda x:x*x*(3-2*x))(np.clip(x,0,1));lerp=lambda a,b,t:a*(1-t)+b*t
yy,xx=np.mgrid[0:H,0:W].astype(np.float32)
def smooth(a,b,x):return ease((x-a)/(b-a))
def blur(x,s):
    l=max(int(s/3),1)
    if l<2:return cv2.GaussianBlur(x,(0,0),s)
    y=cv2.resize(x,(x.shape[1]//l,x.shape[0]//l),interpolation=cv2.INTER_AREA);y=cv2.GaussianBlur(y,(0,0),s/l);return cv2.resize(y,x.shape[1::-1],interpolation=cv2.INTER_LINEAR)
_nz={}
def noise(seed,s=60):
    """smooth looping noise picture, about -1..1"""
    if (seed,s) not in _nz:g=np.random.default_rng(seed).normal(0,1,(H//s*2+4,W//s*2+4)).astype(np.float32);n=cv2.resize(g,(W,H),interpolation=cv2.INTER_CUBIC);_nz[(seed,s)]=n/2.2
    return _nz[(seed,s)]
def fill(im,w):
    """smooth filling of the places where w=0 from the places round them"""
    pyr=[(im*w[...,None],w)]
    while min(pyr[-1][1].shape)>6:
        q,v=pyr[-1];sz=(max(q.shape[1]//2,1),max(q.shape[0]//2,1));pyr.append((cv2.resize(cv2.GaussianBlur(q,(0,0),1),sz,interpolation=cv2.INTER_AREA),cv2.resize(cv2.GaussianBlur(v,(0,0),1),sz,interpolation=cv2.INTER_AREA)))
    F=pyr[-1][0]/np.maximum(pyr[-1][1],1e-4)[...,None]
    for q,v in pyr[-2::-1]:F=q+cv2.resize(F,q.shape[1::-1],interpolation=cv2.INTER_LINEAR)*(1-np.clip(v,0,1))[...,None]
    return F
class Pic:
    """picture with margin k around the frame; coordinates of points are given in frame pixels at rest"""
    def __init__(s,n,k=1.12,far=.0,flow=None,dep=None):
        im=cv2.imread(f'pic/{n}.png')[...,::-1].astype(np.float32)/255;s.h,s.w=im.shape[:2];s.k=s.h/H;s.im=im;s.bg=None;d=np.load(f'pic/{n}_d.npy').astype(np.float32) if dep is None else dep
        d=cv2.dilate(d,np.ones((9,9),np.uint8));s.d=cv2.GaussianBlur(d,(0,0),7);s.raw=np.load(f'pic/{n}_d.npy').astype(np.float32);s.ox=(s.w-W)/2;s.oy=(s.h-H)/2
        s.D=cv2.remap(s.d,xx+s.ox,yy+s.oy,cv2.INTER_LINEAR)
    def layers(s,f,grow=9):
        """cut the figure out: f(depth,y,x) says what belongs to it; the hole behind it is filled from its surroundings"""
        Y,X=np.mgrid[0:s.h,0:s.w].astype(np.float32);a=f(s.raw,Y-s.oy,X-s.ox).astype(np.float32);s.a=cv2.GaussianBlur(a,(0,0),1.1);hole=cv2.dilate((a>.02).astype(np.uint8),np.ones((2*grow+1,)*2,np.uint8)).astype(np.float32);hs=cv2.GaussianBlur(hole,(0,0),2)[...,None]
        s.bg=s.im*(1-hs)+fill(s.im,1-hole)*hs;d=np.repeat(s.raw[...,None],3,2);d=(d*(1-hole[...,None])+fill(d,1-hole)*hole[...,None])[...,0];s.Db=cv2.remap(cv2.GaussianBlur(d,(0,0),7),xx+s.ox,yy+s.oy,cv2.INTER_LINEAR);return s
    def mask(s,f):
        """f(depth, y in frame px, x) -> weight, kept in frame space"""
        r=cv2.remap(s.raw,xx+s.ox,yy+s.oy,cv2.INTER_LINEAR);return f(r,yy,xx).astype(np.float32)
    def draw(s,cam=(0,0),zoom=1.,c=(540,900),par=1.,dx=0.,dy=0.,flow=None,t=0.,rot=0.,focus=.5,bdx=0.,bdy=0.):
        """cam: sideways move in px of the nearest point against the farthest; flow: (vx,vy,mask,T)"""
        q=(s.D-focus);z=1/(1+(zoom-1)*(.55+.9*s.D));X=c[0]+(xx-c[0])*z-cam[0]*q+dx;Y=c[1]+(yy-c[1])*z-cam[1]*q+dy
        if rot:a=np.radians(rot);X,Y=c[0]+(X-c[0])*np.cos(a)-(Y-c[1])*np.sin(a),c[1]+(X-c[0])*np.sin(a)+(Y-c[1])*np.cos(a)
        X=(X+s.ox).astype(np.float32);Y=(Y+s.oy).astype(np.float32);g=lambda a,b:cv2.remap(s.im,a,b,cv2.INTER_CUBIC,borderMode=cv2.BORDER_REFLECT)
        if flow is None and s.bg is None:return np.clip(g(X,Y),0,1)
        if s.bg is not None:
            al=cv2.remap(s.a,X,Y,cv2.INTER_LINEAR)[...,None];fg=g(X,Y);sb=s.im;s.im=s.bg;q0=s.Db
            z=1/(1+(zoom-1)*(.55+.9*q0));q=q0-focus;X2=c[0]+(xx-c[0])*z-cam[0]*q+bdx+s.ox;Y2=c[1]+(yy-c[1])*z-cam[1]*q+bdy+s.oy;X2=X2.astype(np.float32);Y2=Y2.astype(np.float32);X,Y=X2,Y2
        
        if flow is None:B=g(X,Y);s.im=sb;return np.clip(B*(1-al)+fg*al,0,1)
        vx,vy,m,T=flow;p=(t/T)%1;q_=(p+.5)%1;w=abs(1-2*p);A=g(X-vx*m*(p-.5)*T,Y-vy*m*(p-.5)*T);B=g(X-vx*m*(q_-.5)*T,Y-vy*m*(q_-.5)*T);B=A*(1-w)+B*w
        if s.bg is not None:s.im=sb;B=B*(1-al)+fg*al
        return np.clip(B,0,1)
def wind(t,m,amp=5,f=.9,k=.011,s=0):
    """soft gusts moving over the mask"""
    g=.6+.4*np.sin(.7*t+s);a=2*np.pi*f*t;u=np.sin(xx*k+yy*k*.6-a+s)+.5*np.sin(xx*k*2.3-yy*k*1.1-a*1.7+1.3+s)+.6*noise(7+s,90);return amp*g*m*u,amp*.45*g*m*np.cos(xx*k*.8+yy*k*1.2-a*.9+s)
def rays(im,p,t,k=.5,thr=.72,col=(1.,.80,.48),L=.75,seed=3,spin=.10):
    """light rays that stream from point p; made from the bright parts of the picture"""
    q=6;sm=cv2.resize(im,(W//q,H//q),interpolation=cv2.INTER_AREA);b=np.clip((sm.max(2)-thr)/(1-thr),0,1)**1.5;c=(p[0]/q,p[1]/q);R=int(np.hypot(W,H)/q);n=720
    P=cv2.warpPolar(b,(R,n),c,R,cv2.WARP_POLAR_LINEAR|cv2.WARP_FILL_OUTLIERS|cv2.INTER_LINEAR);r=np.arange(R)
    # streak outwards
    a=P.copy()
    for j in(1,2,4,8,16,32):
        s=np.zeros_like(a);s[:,j:]=a[:,:-j];a=.5*a+.5*np.maximum(a*.0,s)*1.06
    th=np.linspace(0,2*np.pi,n,endpoint=False);g=np.random.default_rng(seed);mo=sum(np.sin(th*f+g.uniform(0,6.28)+t*spin*f*g.choice([-1,1])*.35)*w for f,w in((7,.5),(13,.45),(23,.4),(41,.3)));mo=np.clip(.55+.45*mo,0,1.6)[:,None].astype(np.float32)
    a=cv2.GaussianBlur(a*mo,(0,0),2.0);o=cv2.warpPolar(a,(W//q,H//q),c,R,cv2.WARP_POLAR_LINEAR|cv2.WARP_INVERSE_MAP|cv2.WARP_FILL_OUTLIERS|cv2.INTER_LINEAR);o=cv2.resize(cv2.GaussianBlur(o,(0,0),1.2),(W,H),interpolation=cv2.INTER_LINEAR);return k*o[...,None]*np.array(col,np.float32)
def glow(p,r,col,k=1.):d=((xx-p[0])**2+(yy-p[1])**2)/(r*r);return (k*np.exp(-d))[...,None]*np.array(col,np.float32)
def halation(x,k=.22,thr=.70):
    b=np.clip(x-thr,0,1)*2.2;return k*(blur(b,10)*np.array([1,.85,.7],np.float32)+blur(b,34)*np.array([1.,.62,.32],np.float32)*1.1+blur(b,110)*np.array([1.,.55,.25],np.float32)*.9)
def screen(a,b):return a+np.clip(b,0,.98)*(1-np.clip(a,0,1))
_disk={}
def disk(r,soft=.35):
    k=(int(r*4),soft)
    if k not in _disk:
        n=int(np.ceil(r*1.3))+2;y,x=np.mgrid[-n:n+1,-n:n+1].astype(np.float32);d=np.sqrt(x*x+y*y)/r;_disk[k]=np.clip((1-d)/soft,0,1)*(.72+.28*np.clip(d,0,1)**3)
    return _disk[k]
def add(x,p,s,c):
    h,w=s.shape;X=int(round(p[0]-w/2));Y=int(round(p[1]-h/2));a,b=max(X,0),min(X+w,W);u,v=max(Y,0),min(Y+h,H)
    if a<b and u<v:x[u:v,a:b]+=s[u-Y:v-Y,a-X:b-X,None]*np.asarray(c,np.float32)
def dust(x,t,n=90,seed=0,col=(1.,.80,.46),k=.6,v=(10,-26),big=.10,box=None):
    g=np.random.default_rng(seed);P=g.uniform(0,1,(n,2));z=g.uniform(.3,1.,n)**2;ph=g.uniform(0,6.28,n);sp=g.uniform(.6,1.4,n)
    for i in range(n):
        d=.3+1.4*z[i];px=((P[i,0]*W*1.2+v[0]*t*d*sp[i]+26*np.sin(t*.5*sp[i]+ph[i]))%(W*1.2))-.1*W;py=((P[i,1]*H*1.1+v[1]*t*d*sp[i]+18*np.cos(t*.43*sp[i]+ph[i]))%(H*1.1))-.05*H
        b=i<n*big;r=(9+22*z[i]) if b else 1.1+2.6*z[i];e=k*(.10+.10*np.sin(1.3*t+ph[i])**2 if b else .35+.65*np.sin(1.7*t*sp[i]+ph[i])**2);add(x,(px,py),disk(r,.25 if b else 1.),np.array(col)*e)
    return x
def star(x,p,s,col=(1,.86,.6),k=1.,w=2.2,rot=0.):
    """long thin gleam, as on an anime light"""
    dx,dy=xx-p[0],yy-p[1]
    if rot:c,q=np.cos(rot),np.sin(rot);dx,dy=dx*c+dy*q,-dx*q+dy*c
    f=lambda a,b,l,h:np.exp(-np.abs(a)/l-(b/h)**2);g=f(dx,dy,s,w*1.4)+.55*f(dy,dx,s*.42,w)+.9*np.exp(-(dx*dx+dy*dy)/(s*.10)**2)+.35*np.exp(-(dx*dx+dy*dy)/(s*.42)**2);return x+(k*g)[...,None]*np.array(col,np.float32)
_g=[np.random.default_rng(i).normal(0,1,(H,W,1)).astype(np.float32) for i in range(6)]
def finish(x,i,grain=.013,vig=.30,con=1.06):
    v=1-vig*(((xx/W-.5)*1.25)**2+((yy/H-.5)*1.15)**2)[...,None];x=np.clip(x,0,None)*v;x=np.where(x>.8,.8+.2*(1-np.exp(-(x-.8)/.2)),x);x=(x-.5)*con+.5;x=x+_g[(i//2)%6]*grain*(1.1-np.clip(x,0,1));return (np.clip(x,0,1)*255+.5).astype(np.uint8)
def page_tex(seed=0,w=150,h=200):
    from PIL import Image,ImageDraw,ImageFont
    F=ImageFont.truetype('/home/claude/vid/fonts/Corm600.ttf',17);T='In principio erat Verbum et Verbum erat apud Deum et Deus erat Verbum hoc erat in principio apud Deum omnia per ipsum facta sunt et sine ipso factum est nihil quod factum est in ipso vita erat et vita erat lux hominum et lux in tenebris lucet et tenebrae eam non comprehenderunt fuit homo missus a Deo cui nomen erat Ioannes'.split();i=Image.new('RGB',(w,h),(252,236,200));d=ImageDraw.Draw(i);k=seed*7;y=16
    while y<h-22:
        x=14
        while 1:
            q=T[k%len(T)];l=d.textlength(q+' ',F)
            if x+l>w-10:break
            d.text((x,y),q,(110,66,30),F);x+=l;k+=1
        y+=17
    return np.asarray(i).astype(np.float32)/255
def page(x,tex,p,s,a,b,c,lit=1.,alpha=1.,blurpx=0,ms=None):
    """a loose leaf turning in the air: angles a,b,c, slightly curled"""
    h,w=tex.shape[:2];q=np.array([[-w/2,-h/2,0],[w/2,-h/2,0],[w/2,h/2,0],[-w/2,h/2,0]])*s;ca,sa,cb,sb,cc,sc=np.cos(a),np.sin(a),np.cos(b),np.sin(b),np.cos(c),np.sin(c);R=np.array([[cc,-sc,0],[sc,cc,0],[0,0,1]])@np.array([[cb,0,sb],[0,1,0],[-sb,0,cb]])@np.array([[1,0,0],[0,ca,-sa],[0,sa,ca]]);q=q@R.T;f=900/(900+q[:,2]);P=(q[:,:2]*f[:,None]+p).astype(np.float32)
    if abs(np.cross(P[2]-P[0],P[3]-P[1]))<60 if np.__version__<'2' else abs((P[2]-P[0])[0]*(P[3]-P[1])[1]-(P[2]-P[0])[1]*(P[3]-P[1])[0])<60:return
    x0,y0=np.floor(P.min(0)-6-blurpx*2).astype(int);x1,y1=np.ceil(P.max(0)+6+blurpx*2).astype(int);X0,Y0,X1,Y1=max(x0,0),max(y0,0),min(x1,W),min(y1,H)
    if X0>=X1 or Y0>=Y1:return
    M=cv2.getPerspectiveTransform(np.float32([[0,0],[w,0],[w,h],[0,h]]),P-np.float32([X0,Y0]));sz=(X1-X0,Y1-Y0);n=R[:,2];sh=.55+.65*abs(n[1]*.4+n[0]*.5)+.25*abs(n[2]);t=cv2.warpPerspective(tex*np.array([1.,.93,.80],np.float32)*sh*lit,M,sz,flags=cv2.INTER_AREA);m=cv2.warpPerspective(np.ones((h,w),np.float32) if ms is None else ms,M,sz,flags=cv2.INTER_LINEAR)*alpha
    if blurpx>.6:t=cv2.GaussianBlur(t,(0,0),blurpx);m=cv2.GaussianBlur(m,(0,0),blurpx)
    m=m[...,None];x[Y0:Y1,X0:X1]=x[Y0:Y1,X0:X1]*(1-m)+t*(m>0)*np.minimum(1,m*1.0) if blurpx<=.6 else x[Y0:Y1,X0:X1]*(1-m)+t

def burnt_tex(seed=0,w=150,h=200):
    """a leaf that is burning: eaten edges, charred, with a glowing seam -> picture, outline"""
    g=np.random.default_rng(seed+500);y,x=np.mgrid[:h,:w].astype(np.float32);n=sum(cv2.resize(g.normal(0,1,(max(2,h//k),max(2,w//k))).astype(np.float32),(w,h),interpolation=cv2.INTER_CUBIC)*a for k,a in((40,15),(16,8),(7,3.5)));d=np.minimum(np.minimum(x*1.15+6,w-x+8),np.minimum(y+(-26 if seed%2 else 8),h-y+(8 if seed%2 else -26)))+n-9
    a=np.clip(d/1.6,0,1);t=page_tex(seed,w,h)*np.array([1.,.86,.64],np.float32);char=np.exp(-np.clip(d,0,None)/13.)[...,None];t=t*(1-.93*char)+np.array([.10,.05,.03],np.float32)*.93*char;e=np.exp(-((d-2.2)/2.6)**2)[...,None];t=t+e*np.array([2.6,1.05,.22],np.float32);return t.astype(np.float32),a.astype(np.float32)
