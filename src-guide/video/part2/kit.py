# ornament, furniture and buildings of Roman Africa, as line drawings
from act2 import *
from props import *
from props import circle,arch,inarch,on,ashlar,box,lathe,ring,plane,holed,glyphs,grid_mesh
import functools
cache=functools.lru_cache(None)
ease=lambda x:(lambda x:x*x*(3-2*x))(np.clip(x,0,1));lerp=lambda a,b,t:np.asarray(a,float)*(1-t)+np.asarray(b,float)*t
def flick(t,s=0):return 1+.09*np.sin(11*t+s)+.06*np.sin(23.7*t+2*s)+.04*np.sin(41*t+s*3)
def sp(P,n=24,closed=False):
    from scipy.interpolate import splprep,splev
    P=np.asarray(P,float)
    if closed:P=np.vstack([P,P[:1]])
    k=min(3,len(P)-1);t,_=splprep(P.T,s=0,k=k,per=closed);return np.stack(splev(np.linspace(0,1,n),t),1)
def rose(c,r,n=8):
    L=[circle(28,r,c),circle(12,r*.2,c)]
    for i in range(n):
        a=2*np.pi*i/n;q=np.linspace(0,1,9);w=.33*np.sin(np.pi*q);R=r*(.24+.62*q)
        L.append(np.vstack([np.stack([c[0]+R*np.cos(a+w*(.9-.4*q)),c[1]+R*np.sin(a+w*(.9-.4*q))],1),np.stack([c[0]+R*np.cos(a-w*(.9-.4*q)),c[1]+R*np.sin(a-w*(.9-.4*q))],1)[::-1]]))
    return L
def frieze(W,h,kind='rose',per=None):
    """ornament strip of length W, height h with its base at v=0"""
    per=per or h*1.25;n=max(1,int(round(W/per)));p=W/n;L=[np.array([[0,0],[W,0]]),np.array([[0,h],[W,h]]),np.array([[0,h*.10],[W,h*.10]]),np.array([[0,h*.90],[W,h*.90]])]
    for i in range(n):
        x=(i+.5)*p
        if kind=='rose':L+=rose((x,h/2),h*.33);L+=[np.array([[x+p/2,h*.38],[x+p/2+p*.07,h/2],[x+p/2,h*.62],[x+p/2-p*.07,h/2],[x+p/2,h*.38]])] if i<n-1 else []
        if kind=='meander':a,b=i*p,(i+1)*p;L.append(np.array([[a,.2],[a,.8],[a+.8*p,.8],[a+.8*p,.4],[a+.4*p,.4],[a+.4*p,.6],[a+.6*p,.6],[a+.6*p,.6]])*[1,h]);L.append(np.array([[a+.0*p,.2],[a+p,.2]])*[1,h])
        if kind=='egg':q=np.linspace(np.pi,2*np.pi,14);L+=[np.stack([x+p*.33*np.cos(q),h*.88+h*.62*np.sin(q)],1),np.stack([x+p*.22*np.cos(q),h*.88+h*.44*np.sin(q)],1),np.array([[x+p/2,h*.88],[x+p/2,h*.2]])]
        if kind=='vine':
            q=np.linspace(0,1,14);s=1 if i%2 else -1;L.append(np.stack([i*p+q*p,h/2+s*h*.16*np.sin(np.pi*q)],1));c=np.array([x,h/2-s*h*.06]);L.append(np.array([c+h*.20*(1-u*.75)*np.array([np.cos(u*7+s),s*np.sin(u*7+s)]) for u in np.linspace(0,1,20)]))
            for d in(-.28,.28):b=np.array([x+d*p,h/2+s*h*.20]);L.append(np.array([b,b+[p*.10,s*h*.14],b+[0,s*h*.20],b+[-p*.10,s*h*.14],b]))
        if kind=='guil':q=np.linspace(0,1,14);L+=[np.stack([i*p+q*p,h/2+h*.28*np.sin(np.pi*q)*(1 if i%2 else -1)],1),np.stack([i*p+q*p,h/2-h*.28*np.sin(np.pi*q)*(1 if i%2 else -1)],1),circle(10,h*.08,(x,h/2))]
    return L
def peacock(s=1.):
    """standing peacock facing right with a long tail, about 10 wide"""
    L=[sp([(3.0,7.2),(2.7,7.9),(3.0,8.45),(3.55,8.4),(3.75,8.0),(3.5,7.5),(3.55,6.6),(3.75,5.6),(3.3,4.2),(2.0,3.3),(.6,3.3),(-.4,4.0)],40),sp([(3.0,7.2),(2.75,6.3),(1.9,5.6),(.8,5.2),(-.4,4.0)],24),np.array([[3.72,8.12],[4.25,7.92],[3.75,7.86]]),circle(10,.10,(3.3,8.05))]
    for k in(-1,0,1):a=np.array([3.05+.12*k,8.45]);b=a+[-.12+.26*k,.75];L+=[np.array([a,b]),circle(9,.10,b+[0,.1])]
    L+=[sp([(2.2,4.0),(1.3,3.9),(.5,4.35),(0,4.9),(1.0,4.95),(2.0,4.75),(2.2,4.0)],24)]+[sp([(1.9-.45*i,4.1+.05*i),(1.5-.45*i,4.45),(1.55-.45*i,4.8)],8) for i in range(3)]
    for x in(1.3,2.1):L+=[np.array([[x,3.35],[x+.1,1.9],[x,.9]]),np.array([[x-.35,.75],[x,.95],[x+.5,.78]])]
    q=[(-.2,4.2),(-2.0,3.6),(-4.5,2.6),(-7.2,1.0)];u=[(.5,3.5),(-1.4,2.6),(-4.0,1.4),(-6.8,.35)];L+=[sp(q,24),sp(u,24),sp([q[-1],(-7.8,.55),u[-1]],8)];A=sp(q,30);B=sp(u,30)
    for i in range(3,30,2):
        c=(A[i]*(.5+.24*(-1)**(i//2))+B[i]*(.5-.24*(-1)**(i//2)));r=.14+.012*i;L+=[circle(14,r,c),circle(9,r*.45,c)]
    return [l*s for l in L]
def vase(s=1.):
    R=[(0,.0),(1.2,0),(1.1,.35),(.4,.7),(.35,1.1),(1.3,1.9),(1.9,3.0),(1.75,4.1),(1.15,4.7),(1.35,5.3)];a=sp(R[1:],36);L=[a,a*[-1,1],np.array([[-1.35,5.3],[1.35,5.3]]),np.array([[-1.2,0],[1.2,0]]),np.array([[-1.85,3.3],[1.85,3.3]]),np.array([[-1.88,2.8],[1.88,2.8]])]
    for k in(-1,1):L.append(sp([(k*1.2,4.8),(k*2.4,4.9),(k*2.6,3.8),(k*1.85,3.2)],16))
    for x in np.linspace(-1.5,1.5,7):L.append(np.array([[x,2.8],[x+.21,3.05],[x,3.3],[x-.21,3.05],[x,2.8]]))
    for k in range(-3,4):   # leaves and grapes growing out of it
        b=sp([(0,5.3),(.5*k,6.4),(.95*k,7.0+.25*(3-abs(k))),(1.25*k,6.9+.5*(3-abs(k)))],14);L.append(b)
        for q in(6,10,13):c=b[q];L.append(np.array([c,c+[.3,.18],c+[.1,.5],c+[-.25,.25],c]))
    return [l*s for l in L]
def fish(s=1.):return [l*s for l in(sp([(-2.4,0),(-1,.75),(.8,.7),(2.0,0),(.8,-.7),(-1,-.75),(-2.4,0)],40),np.array([[-2.3,0],[-3.2,.7],[-2.95,0],[-3.2,-.7],[-2.3,0]]),circle(9,.12,(1.45,.12)),sp([(1.05,.52),(.85,0),(1.05,-.52)],9))]+[s*sp([(x,.45),(x-.2,0),(x,-.45)],8) for x in(.3,-.2,-.7,-1.2)]
def chirho(s=1.):return [l*s for l in(np.array([[0,-1.5],[0,1.5]]),np.array([[-1,-1],[1,1]]),np.array([[-1,1],[1,-1]]),sp([(0,1.5),(.75,1.35),(.75,.65),(0,.5)],14),circle(40,1.9),circle(40,2.1))]
def put2d(L,o,u=(1,0,0),v=(0,1,0),off=.03,**k):
    o=np.array(o,float);u=np.array(u,float);v=np.array(v,float);n=np.cross(u,v);return [o+p[:,:1]*u+p[:,1:2]*v+off*n for p in L]
def ln(L,color=ORN,e=.6,w=1.7,bias=.006,tap=0):l=Lines(L,color=color,e=e,w=w,bias=bias);l.tap=tap;return l
def palm(h=40,seed=0,color=(.42,.66,.48),e=.55,w=1.7,n=15):
    r=np.random.default_rng(seed);L=[];b=r.uniform(-.08,.08,2)*h;u=np.linspace(0,1,12);c=np.stack([b[0]*u**2,h*u,b[1]*u**2],1);R=.030*h*(1.25-.45*u);m=grid_mesh(np.stack([np.stack([c[i]+R[i]*np.array([np.cos(a),0,-np.sin(a)]) for i in range(12)]) for a in np.linspace(0,2*np.pi,11)[:-1]]),closeu=True,sugg=False,border=False,color=color,e=e,w=w)
    for k in range(9):
        for d in(-1,1):a=d*u*9+k*2*np.pi/9;L.append(c+(R*1.03)[:,None]*np.stack([np.cos(a),0*a,np.sin(a)],1))
    tp=c[-1];F=[]
    for i in range(n):
        a=2*np.pi*i/n+r.uniform(-.15,.15);el=r.uniform(-.1,1.05);l=h*r.uniform(.38,.50);q=np.linspace(0,1,15);d=np.array([np.cos(a),0,np.sin(a)]);P=tp+d*(l*q*np.cos(el*.6)*(1-.12*q))[:,None]+np.array([0,1,0])*(l*(np.sin(el)*q*.95-.75*q**2.2))[:,None];F.append(P);s=np.cross(d,[0,1,0])
        for j in range(2,15):
            z=.16*l*np.sin(np.pi*min(q[j]*.85+.1,1))
            for sg in(1,-1):F.append(np.array([P[j],P[j]+s*sg*z*.8+d*z*.45-np.array([0,1,0])*z*.55]))
    return [m,ln(L,color,e*.55,w*.75,.02),ln(F,color,e,w*.9,.02,tap=0)]
def column(h,r=1.6,color=ORN,e=.6,w=1.9,flutes=16,c=(0,0,0),cap=True):
    L=[];c=np.array(c,float);m=lathe([(r*1.5,0),(r*1.5,.5*r),(r*1.35,.55*r),(r*1.45,.85*r),(r*1.1,1.05*r),(r,1.3*r),(r*.97,h*.5),(r*.86,h-2.6*r),(r*.95,h-2.5*r),(r*1.0,h-2.3*r),(r*1.45,h-.6*r),(r*1.55,h-.55*r),(r*1.55,h)],n=36,c=c,color=color,e=e,w=w)
    y=np.array([1.35*r,h*.5,h-2.65*r]);R=np.array([r,r*.97,r*.86])*1.012
    for a in np.linspace(0,2*np.pi,flutes,endpoint=False):L.append(np.stack([R*np.cos(a),y,R*np.sin(a)],1)+c)
    if cap:   # leaves of the capital
        for k,(y0,hh,rr,n) in enumerate(((h-2.3*r,.9*r,1.02,10),(h-1.75*r,1.0*r,1.18,10))):
            for i in range(n):
                a=2*np.pi*(i+.5*k)/n;q=np.linspace(0,1,9);w_=.24*np.sin(np.pi*(q*.85+.1))
                for s in(-1,1):L.append(np.stack([(r*rr+.32*r*q**2)*np.cos(a+s*w_),y0+hh*q,(r*rr+.32*r*q**2)*np.sin(a+s*w_)],1)+c)
    return [m,ln(L,color,e*.62,w*.75,.02)]
def flame(c,t,h=1.,s=0,e=1.25,color=(1,.72,.28),cam=None):
    rt=np.array([1.,0,0]) if cam is None else np.array([cam.R[0][0],0,cam.R[0][2]])/max(np.hypot(cam.R[0][0],cam.R[0][2]),1e-6)
    L=[]
    for k,q in enumerate((1.,.66,.36)):
        u=np.linspace(0,1,17);w=.27*h*q*np.sin(np.pi*u**.72)*(1-.25*u);sw=.11*h*u**1.6*np.sin(7*t+s+k*.7+u*3);y=u*h*q*(1+.10*np.sin(13*t+s+k));P=np.vstack([np.stack([w+sw,y,0*u],1),np.stack([-w+sw,y,0*u],1)[::-1]])
        L.append(np.array(c)+P[:,:1]*rt+P[:,1:2]*np.array([0,1.,0]))
    return ln(L,color,e*flick(t,s),2.6,.02)
def lampstand(c=(0,0,0),h=11.,color=G1,e=.95):
    """bronze stand on three curled feet with a bowl"""
    c=np.array(c,float);O=[lathe([(.18,1.3),(.42,1.5),(.18,1.8),(.15,h*.45),(.38,h*.47),(.15,h*.5),(.14,h-1.5),(.34,h-1.3),(.18,h-1.1),(.25,h-.8),(1.25,h-.2),(1.45,h),(1.2,h),(.2,h-.45)],n=26,c=c,color=color,e=e,w=2.1)];L=[]
    for a in(.5,2.6,4.7):
        q=sp([(0,1.6),(.9,1.5),(1.5,.7),(1.9,.1),(2.4,.25),(2.3,.6),(2.05,.5)],24)
        for d in(-.09,.09):L.append(np.stack([q[:,0]*np.cos(a+d*.6),q[:,1],q[:,0]*np.sin(a+d*.6)],1)+c)
    return O+[ln(L,color,e,2.1,.02)]
def hanglamp(c,l=9,color=G1,e=.9,r=1.0):
    c=np.array(c,float);O=[lathe([(.05,-.62*r),(.55*r,-.5*r),(1.0*r,.05*r),(1.12*r,.25*r),(.98*r,.25*r)],n=26,c=c,color=color,e=e,w=2.0)];L=[]
    for a in(.4,2.5,4.6):
        A=c+[r*np.cos(a),.25*r,r*np.sin(a)];B=c+[0,3.2*r,0];n=9
        for i in range(n):p,q=A+(B-A)*i/n,A+(B-A)*(i+1)/n;m=(p+q)/2;s=np.array([-np.sin(a),0,np.cos(a)])*.09*r;L.append(np.array([p,m+s,q,m-s,p]))
    L.append(np.array([c+[0,3.2*r,0],c+[0,l,0]]));return O+[ln(L,color,e*.7,1.6,.02)]
def mosaic(W,D,n=6,c=(0,0,0),color=ORN,e=.32,w=1.4,y=.02):
    """floor with interlaced circles, crosses and a plaited border"""
    L=[];b=min(W,D)*.05;s=(W-2*b)/n;m=int(round((D-2*b)/s));st=(D-2*b)/m
    for i in range(n):
        for j in range(m):
            q=((i+.5)*s+b,(j+.5)*st+b);L+=[circle(30,s*.47,q),circle(24,s*.38,q)]
            if (i+j)%2:L+=[l*s*.115+q for l in ([np.array([[-1,-.3],[-.3,-.3],[-.3,-1.6],[.3,-1.6],[.3,-.3],[1,-.3],[1,.3],[.3,.3],[.3,1],[-.3,1],[-.3,.3],[-1,.3],[-1,-.3]])])]
            else:L+=[l*s*.105+q for l in fish()]
            if i<n-1 and j<m-1:p=((i+1)*s+b,(j+1)*st+b);r=s*.16;L.append(np.array([[p[0]-r,p[1]],[p[0],p[1]-r],[p[0]+r,p[1]],[p[0],p[1]+r],[p[0]-r,p[1]]]))
    F=frieze(W,b,'guil')
    L+=[l for l in F]+[l*[1,-1]+[0,D] for l in F]+[np.stack([l[:,1],l[:,0]*D/W],1) for l in F]+[np.stack([W-l[:,1],l[:,0]*D/W],1) for l in F]
    c=np.array(c,float);return ln([np.stack([c[0]-W/2+l[:,0],np.full(len(l),c[1]+y),c[2]-D/2+l[:,1]],1) for l in L],color,e,w,.004)
def tiles(x0,x1,z0,z1,s=6,y=.02,color=SLATE,e=.3,w=1.4):
    L=[]
    for k,z in enumerate(np.arange(z0,z1+.01,s)):
        L.append(np.array([[x0,y,z],[x1,y,z]]))
        for x in np.arange(x0+(k%2)*s/2,x1+.01,s):L.append(np.array([[x,y,z],[x,y,min(z+s,z1)]]))
    return ln(L,color,e,w,.004)
def bread(gap=0.,r=1.15,color=G1,e=1.1):
    """round loaf marked with a cross, in two halves"""
    O=[];L=[]
    for s in(1,-1):
        a=np.linspace(-np.pi/2,np.pi/2,20);q=np.linspace(0,np.pi/2,9);G=np.stack([np.stack([s*(r*np.cos(a_)*np.cos(q)+gap),.62*r*np.sin(q)*.75+0*q,r*np.sin(a_)*np.cos(q)],1) for a_ in a]);m=grid_mesh(G if s<0 else G[::-1],sugg=False,border=True,color=color,e=e,w=2.6);O.append(m)
        rr=np.linspace(.0,1,24);g=np.random.default_rng(3).normal(0,.035,24)
        L.append(np.stack([np.full(24,s*gap)+g*s*(gap>0),.62*r*.75*np.sin(np.linspace(0,np.pi,24)),r*np.cos(np.linspace(0,np.pi,24))],1))
        b=np.linspace(.15,1.35,12);L.append(np.stack([s*(r*np.cos(b)+gap),.62*r*.75*np.sin(b)+.02,0*b],1))
        for k in(-.5,.5):
            c=np.array([s*(r*.5+gap),0,k*r*.95]);L+=[np.stack([c[0]+.13*np.cos(z),np.full(12,.62*r*.75*np.sqrt(max(1-(.5**2+(k*.95)**2),0))+.03),c[2]+.13*np.sin(z)],1) for z in[np.linspace(0,6.29,12)]]
    return O+[ln(L,PALE,e*.85,2.0,.012)]
def chalice(c=(0,0,0),s=1.,color=G1,e=1.1):
    c=np.array(c,float);P=np.array([(.9,0),(.92,.12),(.35,.35),(.2,.7),(.42,.95),(.2,1.2),(.45,1.45),(.95,1.9),(1.12,2.6),(1.15,3.0),(1.05,3.0)])*s;L=[]
    for i in range(10):
        a=2*np.pi*i/10;q=np.linspace(0,1,9);w=.26*np.sin(np.pi*q)
        for d in(-1,1):R=np.interp(q,[0,.3,1],[.5,.92,1.08])*s;L.append(np.stack([R*np.cos(a+d*w),(1.5+1.0*q)*s,R*np.sin(a+d*w)],1)+c)
    for d in(1,-1):q=sp([(1.12,2.6),(1.75,2.5),(1.75,1.8),(.9,1.75)],16)*s;L+=[np.stack([d*q[:,0]*k,q[:,1],0*q[:,0]],1)+c for k in(1.,.93)]
    return [lathe(P,n=36,c=c,color=color,e=e,w=2.5)]+[ln(L,ORN,e*.75,1.7,.012)]
def eagle(s=1.):
    """standing eagle with spread wings, front view"""
    L=[sp([(0,7.4),(.55,7.3),(.7,6.8),(.55,6.4),(1.1,5.6),(1.25,4.2),(.9,2.8),(.5,2.0)],30),sp([(0,7.4),(-.45,7.3),(-.55,6.9),(-.95,6.75),(-1.05,6.5),(-.6,6.55),(-.6,6.2),(-1.1,5.6),(-1.25,4.2),(-.9,2.8),(-.5,2.0)],36),circle(9,.08,(-.25,6.95))]
    for d in(1,-1):
        L.append(sp([(d*1.0,5.8),(d*2.6,6.9),(d*4.4,8.3),(d*5.2,9.6)],24))
        for i in range(9):
            u=i/8;a=sp([(1.0,5.8),(2.6,6.9),(4.4,8.3),(5.2,9.6)],9)[8-i];l=4.4-2.5*u;b=a+l*np.array([.62-.30*u,-.80-.10*u]);n=np.array([.25,.12]);q=np.vstack([sp([a,(a+b)/2+n*1.2,b],10),sp([b,(a+b)/2-n*1.2,a],10)]);L.append(q*[d,1])
        for i in range(3):L.append(np.array([[d*.25*i,2.2],[d*(.35*i+.1),.3],[d*(.35*i+.25),.4],[d*(.25*i+.2),2.2]]))
        L+=[np.array([[d*.7,2.3],[d*.75,1.5]]),sp([(d*.35,1.3),(d*.8,1.6),(d*1.2,1.2)],8)]
    for y in(5.6,5.0,4.4,3.8,3.2):
        for x in(-.7,-.25,.2,.65):L.append(sp([(x-.2,y),(x,y-.3),(x+.2,y)],7))
    return [l*s for l in L]
def shield(color=RED,e=.9,rx=2.0,ry=2.75):
    """oval shield, bulging towards +z"""
    a=np.linspace(0,2*np.pi,41)[:-1];q=np.linspace(0,1,7);G=np.stack([np.stack([rx*k*np.cos(a),ry*k*np.sin(a),.75*(1-k*k)+0*a],1) for k in q],1);m=grid_mesh(G,closeu=True,sugg=False,border=False,color=color,e=e,w=2.4);z=lambda P:np.c_[P*[rx,ry],.75*(1-(P**2).sum(1))+.04];L=[z(circle(50,k)) for k in(.998,.86,.30,.22)]
    for i in range(12):b=2*np.pi*i/12;d=np.array([np.cos(b),np.sin(b)]);n=np.array([-d[1],d[0]]);L.append(z(np.array([d*.30,d*.55+n*.09,d*.82,d*.55-n*.09,d*.30])))
    bk=grid_mesh(G[::-1],closeu=True,sugg=False,border=False);bk.con=False;return [m,bk,ln(L,color,e*.75,1.7,.02)]
def helmet(color=RED,e=1.):
    """late Roman ridge helmet with cheek guards, around the head (head centre at the origin, y up)"""
    P=[(1.02,.15),(1.06,.5),(1.03,.95),(.86,1.35),(.55,1.62),(.0,1.72)];m=lathe(P,n=36,color=color,e=e,w=2.4,crease=35);f=lambda a,y,r=1.07:np.array([r*np.sin(np.radians(a))*.90,y,r*1.08*np.cos(np.radians(a))]);m.V[:,0]*=.90;m.V[:,2]*=1.08;m.P=None;L=[]
    q=np.linspace(-1,1,24);c=np.stack([0*q,1.72*np.sqrt(np.clip(1-(q*.97)**2,0,1))+.02,q*1.10],1);c2=c*[1,1.0,1.02]+np.stack([0*q,.30*np.ones(24),0*q],1);L+=[c+[.06,0,0],c-[.06,0,0],c2]+[np.array([c[i],c2[i]]) for i in range(1,23)]
    for y in(.18,.42):L.append(np.array([f(a,y) for a in np.linspace(0,360,49)]))
    for a in range(0,360,15):L.append(np.array([f(a+3*np.cos(z),.30+.06*np.sin(z),1.09) for z in np.linspace(0,6.29,8)]))
    for s in(1,-1):L+=[np.array([f(s*a,y,1.04) for a,y in((38,.15),(34,-.35),(26,-.95),(40,-1.05),(66,-.7),(82,-.2),(84,.15))]),np.array([f(s*a,y,1.045) for a,y in((44,.05),(40,-.35),(34,-.82),(42,-.90),(62,-.6),(76,-.15),(78,.05))])]
    L+=[np.array([f(a,-.55-.0*abs(a),1.12) for a in np.linspace(120,240,15)])];return [Mesh(m.V,m.F,color=color,e=e,w=2.4,sugg=False,crease=None,border=True),ln(L,color,e*.8,1.8,.02)]
def spear(l=22,color=RED,e=.95):
    V=[(0,l,0),(.42,l-1.7,0),(0,l-1.9,.10),(-.42,l-1.7,0),(0,l-1.9,-.10),(0,l-2.9,0)];return [Mesh(V,[(0,1,2),(0,2,3),(0,3,4),(0,4,1),(5,2,1),(5,3,2),(5,4,3),(5,1,4)],color=color,e=e,w=2.2,crease=10,sugg=False),lathe([(.10,0),(.10,l-2.7)],n=8,color=color,e=e,w=2.0,crease=None)]
def merge(ms):
    V=[];F=[];E=[];n=0
    for m in ms:V.append(m.V);F.append(m.F+n);E.append(m.crease+n);n+=len(m.V)
    o=object.__new__(Mesh);o.__dict__.update(ms[0].__dict__);o.V=np.concatenate(V);o.F=np.concatenate(F);o.N=np.zeros_like(o.V);o.crease=np.concatenate(E);o.border=np.zeros((0,2),int);o.hard=True;o.sugg=False;o.__dict__.pop('_ccrease',None);return o
def joinl(Ls):
    """several Lines with one style as one object"""
    o=object.__new__(Lines);o.__dict__.update(Ls[0].__dict__);o.A=np.concatenate([l.A for l in Ls]);o.B=np.concatenate([l.B for l in Ls]);o._ply=None;o.ei=None if Ls[0].ei is None else np.concatenate([l.ei for l in Ls]);return o
@cache
def stars(n=2600,s=5,R=9000):
    g=np.random.default_rng(s);a=g.uniform(0,2*np.pi,n);h=np.arcsin(g.uniform(0,.98,n)**1.5);return R*np.stack([np.cos(h)*np.sin(a),np.sin(h),np.cos(h)*np.cos(a)],1),g.uniform(.08,1,n)**2.2
def sky(cam,t,e=1.):P,m=stars();return Dots(P+cam.p*[1,0,1],color=(.72,.86,1),e=e*m*(1+.35*np.sin(t*2.2+P[:,0]*.01)),r=1.35)
def motes(lo,hi,t,n=140,s=0,e=.35,size=.03,color=(1,.80,.45)):
    g=np.random.default_rng(s);lo=np.array(lo,float);hi=np.array(hi,float);P=g.uniform(0,1,(n,3))*(hi-lo);d=g.normal(0,.22,(n,3));P=lo+((P+d*t+np.stack([.25*np.sin(.5*t+P[:,1]),.10*t*np.ones(n),0*P[:,0]],1))%(hi-lo));q=Dots(P,color=color,e=e*g.uniform(.25,1,n),r=1.2,size=size);q.cap=5.;return q
def embers(c,t,n=26,h=9,r=1.6,s=0,e=.9,color=(1,.62,.24),size=.035):
    g=np.random.default_rng(s);a=g.uniform(0,1,n);v=g.uniform(.12,.3,n);u=(a+v*t)%1;x=g.normal(0,r,n);z=g.normal(0,r,n);P=np.stack([c[0]+x*(.4+u)+.5*np.sin(6*u+a*9),c[1]+u*h,c[2]+z*(.4+u)],1);return Dots(P,color=color,e=e*np.sin(np.pi*u)*g.uniform(.4,1,n),r=1.4,size=size)
def glow_at(cam,p,r,c):
    q=cam.proj(np.array([p],np.float32))[0]
    return None if q[2]<.1 else (q[0],q[1],max(r*cam.k/q[2],30),c)
def bgd(cam,L=(),top=NAVY[0],bot=NAVY[1],k=.48):return background(cam.W,cam.H,top,bot,[g for g in (glow_at(cam,p,r*.85,tuple(k*q for q in c)) for p,r,c in L) if g])
def lod(cam,p,spacing,lo=2.5,hi=9):
    z=max((np.array(p,float)-cam.p)@cam.R[2],1);px=spacing*cam.k/z*1080/cam.W;return float(np.clip((px-lo)/(hi-lo),0,1))
