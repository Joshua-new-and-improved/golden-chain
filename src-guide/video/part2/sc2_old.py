import sc
from sc import *
# ------------------------------------------------------------------ 3 the cell: reading
VUL="In principio erat Verbum et Verbum erat apud Deum et Deus erat Verbum. Hoc erat in principio apud Deum. Omnia per ipsum facta sunt et sine ipso factum est nihil quod factum est. In ipso vita erat et vita erat lux hominum et lux in tenebris lucet et tenebrae eam non comprehenderunt. Fuit homo missus a Deo cui nomen erat Ioannes. Hic venit in testimonium ut testimonium perhiberet de lumine ut omnes crederent per illum. Non erat ille lux sed ut testimonium perhiberet de lumine. Erat lux vera quae illuminat omnem hominem venientem in hunc mundum. In mundo erat et mundus per ipsum factus est et mundus eum non cognovit. In propria venit et sui eum non receperunt. Quotquot autem receperunt eum dedit eis potestatem filios Dei fieri his qui credunt in nomine eius qui non ex sanguinibus neque ex voluntate carnis neque ex voluntate viri sed ex Deo nati sunt. Et Verbum caro factum est et habitavit in nobis et vidimus gloriam eius gloriam quasi unigeniti a Patre plenum gratiae et veritatis."
def layout(words,w,size,lead,cols,n):
    """justified words in columns: list of (page/col index, x, baseline from the top, word width, text)"""
    from props import glyphs
    ww=[]
    for x in words:
        if glyphs(x,size=size)[1]>w*.98:h=len(x)//2+1;ww+=[x[:h]+'-',x[h:]]
        else:ww.append(x)
    W=[(x,glyphs(x,size=size)[1]) for x in ww];sp=size*.26;out=[];i=0
    for c in range(cols):
        for l in range(n):
            row=[];t=0
            while i<len(W) and t+W[i][1]+(sp if row else 0)<=w:t+=W[i][1]+(sp if row else 0);row.append(W[i]);i+=1
            if not row:i=i%max(len(W),1);
            if i>=len(W):i=0
            g=(w-sum(r[1] for r in row))/max(len(row)-1,1) if len(row)>1 else 0;g=min(g,sp*2.2);x=0
            for a,b in row:out.append((c,l,x,l*lead,b,a));x+=b+g
    return out
@cache
def codex(open_=True,pw=5.0,ph=7.0,th=.75,size=.36,lead=.50):
    """open book lying flat: spine along z, reader at -z (text upright for him); returns occluders, lines and one Lines object per word"""
    f=lambda u:th*(np.sin(np.pi*np.clip(u,0,1)**.55)*.62+.38*(1-u)) # height over the board across a page, u from spine to edge
    def pg(s,u,v,o=0.):  # u 0..1 from the spine, v 0..1 from the top of the page
        return np.stack([s*(u*pw+.02),f(u)+.12+o,(ph/2-v*ph)],-1)
    O=[];L=[];u=np.linspace(0,1,24);v=np.linspace(0,1,4)
    for s in(-1,1):
        U,Vv=np.meshgrid(u,v,indexing='ij');G=pg(s,U,Vv);O.append(grid_mesh(G,sugg=False,border=False));O[-1].con=False
        for k in range(5):
            q=k*.055*th/.5;e=pg(s,u,np.zeros(24),-q);b=pg(s,u,np.ones(24),-q);m=lambda P:np.maximum(P,[-99,.10,-99]);L+=[m(b)]+([m(e)] if k==0 else [m(e)]);L.append(m(np.stack([pg(s,np.array([1.]),np.array([a]),-q)[0] for a in(0,1)])))
        O.append(box((s*(pw/2+.12),.05,0),(pw+.35,.1,ph+.5),color=GOLD,e=.9,w=2))
    L.append(np.array([pg(1,np.array([0.]),np.array([a]),0)[0] for a in(0,1)]))
    words=[];mx,mt=.10,.09;colw=(1-2*mx-.07)/2*pw;lay=layout(VUL.split(),colw,size,lead,4,int((ph*(1-2*mt))/lead))
    for n,(c,l,x,y,w,txt) in enumerate(lay):
        s=1 if c<2 else -1  # reader's left page is at +x (he looks along -z...)
        g,_=glyphs(txt,size=size);P=[]
        for _,p in g:
            X=(x+p[:,0])/pw+mx+(c%2)*(colw/pw+.07);X=X if s==-1 else 1-X;Y=(y+size*.75-p[:,1])/ph+mt;q=pg(s,np.clip(X,0,1),Y,.015);P.append(q)
        big=l==0 and c==0 and n==0
        words.append((c,l,Lines(P,color=PALE,e=.62,w=1.3,bias=.012),np.concatenate(P).mean(0)))
    # ruled margins and an ornament at the start
    R=[]
    for s in(-1,1):
        for c in(0,1):
            a=mx+c*(colw/pw+.07);b=a+colw/pw;q=[(a,mt),(b,mt),(b,1-mt+.01),(a,1-mt+.01),(a,mt)];z=[]
            for (x0,y0),(x1,y1) in zip(q[:-1],q[1:]):t=np.linspace(0,1,12);z.append(pg(s,x0+(x1-x0)*t,y0+(y1-y0)*t,.012))
            R.append(np.vstack(z))
    v_=np.linspace(0,1,60);orn=[pg(1,1-(.045+.018*np.sin(v_*38+k*np.pi)),.08+.84*v_,.014) for k in(0,1)];
    return O,Lines(L,color=GOLD,e=.8,w=1.8,bias=.01),words,Lines(R,color=(1,.55,.35),e=.18,w=1.1,bias=.012),Lines(orn,color=(1,.62,.32),e=.6,w=1.4,bias=.012)
def rotM(ry=0,rx=0,rz=0,p=(0,0,0),s=1):return T(*p,s=s,ry=ry,rx=rx,rz=rz)
@cache
def cell():
    S={};W=[]
    S['desk']=[box((0,6.65,6.0),(15,.5,9.6),color=GOLD,e=.9,w=2.1),box((-6.6,3.2,6),(.9,6.4,8.4),color=GOLD,e=.6),box((6.6,3.2,6),(.9,6.4,8.4),color=GOLD,e=.6),box((0,1.2,6),(12.4,.7,.7),color=GOLD,e=.5)]
    S['stool']=[box((0,2.9,-.6),(6,.6,4.4),color=GOLD,e=.7)]
    A=arch(6.4,11);ins=[inarch(6.4,11,46,17,pad=.9)]
    S['bk']=holed((-40,0,-16),(1,0,0),(0,1,0),80,46,A,46,17);S['st']=Lines(on(ashlar(80,46,3.3,6.6,21,holes=ins),(-40,0,-15.98),(1,0,0),(0,1,0)),color=DIM,e=.34,w=1.5)
    S['sl']=plane((-26,0,30),(0,0,-46),(0,46,0));S['stl']=Lines(on(ashlar(46,46,3.3,6.6,22),(-25.98,0,30),(0,0,-1),(0,1,0)),color=DIM,e=.26,w=1.4)
    S['sr']=plane((26,0,-16),(0,0,46),(0,46,0));S['str']=Lines(on(ashlar(46,46,3.3,6.6,23),(25.98,0,-16),(0,0,1),(0,1,0)),color=DIM,e=.26,w=1.4)
    f=lambda a,z:np.c_[a,np.full(len(a),z)]+[6,17,0];S['wf']=Lines([f(A,-15.95),f(arch(8.2,11.9),-15.94),f(A,-17.6)]+[np.array([[6+x,17,-16.6],[6+x,28,-16.6]]) for x in(-1.6,0,1.6)]+[np.array([[2.9,21,-16.6],[9.1,21,-16.6]])],color=GOLD,e=.75,w=2)
    f=[];
    for k,z in enumerate(np.arange(-16,30,4)):f.append(np.array([[-26,0,z],[26,0,z]]));f+= [np.array([[x+(k%2)*2.5,0,z],[x+(k%2)*2.5,0,z+4]]) for x in range(-26,27,5)]
    S['fl']=Lines(f,color=SLATE,e=.26,w=1.4);S['g']=plane((-30,-.05,40),(60,0,0),(0,0,-60))
    S['can']=[lathe([(1.1,6.9),(1.1,7.05),(.35,7.2),(.28,7.5),(.75,7.65),(.75,7.8)],n=22,c=(-5.4,0,5.2),color=PALE,e=.95,w=1.9),lathe([(.42,7.8),(.42,10.0),(.36,10.15),(.05,10.2)],n=20,c=(-5.4,0,5.2),color=PALE,e=.95,w=1.9)]
    S['ink']=[lathe([(.55,6.9),(.7,7.2),(.6,7.7),(.35,7.85),(.4,8.0)],n=18,c=(5.6,0,7.6),color=GOLD,e=.8,w=1.7)]
    q=np.linspace(0,1,20);base=np.array([5.6,7.6,7.6]);d=np.array([1.1,4.2,-.5]);s_=[base+np.outer(q,d)+np.outer(np.sin(q*np.pi)*.25,[1,0,0])]
    for k in np.linspace(.3,.98,22):
        p=base+k*d+np.sin(k*np.pi)*np.array([.25,0,0])
        for s in(-1,1):s_.append(np.array([p,p+np.array([s*.55*np.sin(np.pi*(k*.8+.15)),.45,0])]))
    S['quill']=Lines(s_,color=WHITE,e=.65,w=1.4)
    bk=[]
    for (x,y,z,w,h,d,r) in((9.0,7.3,3.2,5,.95,3.6,14),(9.1,8.2,3.2,4.6,.8,3.4,-6),(8.9,9.0,3.3,4.2,.75,3.0,22)):bk.append(box((0,0,0),(w,h,d),color=GOLD,e=.7,w=1.7,M=rotM(ry=r,p=(x-2.7,y,z-1.2))))
    S['bk2']=bk;return S
BOOKM=rotM(ry=0,p=(0,6.95,6.6),s=.80,rx=0)
def s_read(t,D):
    S=cell();u=ease(t/D);a=np.radians(lerp(28,136,u));r=lerp(25,10.5,ease(u*1.1));h=lerp(15.0,23.0,ease(u*1.05));tg=lerp((0,9.0,2.5),(.9,7.0,6.9),ease(u*1.2));pos=np.array([r*np.sin(a),h,4.5+r*np.cos(a)*.95]);cam=Cam(pos,tg,lerp(38,36,u),W=sc.CW,H=sc.CH);f=flick(t)
    O=put(bake('read','read','thomas',hair='tonsure',parts=('head','hands')),e=1.05)+S['desk']+S['can']+S['ink']+S['stool']+[S[k] for k in('bk','st','sl','stl','sr','str','wf','fl','g','quill')]
    o,l,wd,rl,orn=codex();O+=[x.moved(BOOKM) for x in o]+[l.moved(BOOKM),rl.moved(BOOKM),orn.moved(BOOKM)];N=len(wd);LN=max(q[1] for q in wd)+1;head=np.array([0,14.6,3.4])
    p=np.clip((t-.6)/(D-1.4),0,1)*1.25  # reading position over the two pages
    for i,(c,ln,L,m) in enumerate(wd):
        k=(c*LN+ln+i*.001)/(4*LN);g=np.exp(-((p-k)/.05)**2);q=L.moved(BOOKM)
        if g>.02:q=q.style(e=.62+1.1*g,w=1.3+.7*g)
        O.append(q)
        # some words rise from the page towards him
        if i%5==0:
            s=np.clip((t-(.9+k*2.6))/2.2,0,1)
            if 0<s<1:
                m0=BOOKM[:3,:3]@m+BOOKM[:3,3];e=ease(s);tgt=head+np.array([1.2*np.sin(i),.4*np.cos(i*2),.6*np.sin(i*3)]);c1=m0+np.array([2.2*np.sin(i*1.7),5.5,1.5*np.cos(i)]);b=(1-e)**2*m0+2*e*(1-e)*c1+e*e*tgt
                M=np.eye(4);sc_=.8*(1.25-.75*e);w=np.array([[-1,0,0],[0,0,1],[0,1,0]],float)
                P=[(np.array([a_,b_])-m)@BOOKM[:3,:3].T/.8 for a_,b_ in zip(L.A,L.B)];A=np.array(P)
                # tilt the word upright and face the camera
                R=np.stack([cam.R[0],cam.R[1],-cam.R[2]],1);loc=np.stack([-A[...,0]*1,A[...,2]*1,0*A[...,1]],-1)*sc_;W=loc@R.T+b
                x=object.__new__(Lines);x.__dict__.update(L.__dict__);x.A=W[:,0].astype(np.float32);x.B=W[:,1].astype(np.float32);x.color=np.array(PALE,np.float32);x.e=1.15*np.sin(np.pi*min(s*1.02,1))**.7;x.w=1.5;x.bias=.0;O.append(x)
    O+=[flame((-5.4,10.15,5.2),t,1.9),embers((-5.4,10.6,5.2),t,9,5,.5,3,e=.6),motes((-12,6,-6),(12,24,14),t,130,4,e=.4),sky(cam,t,.8)]
    return cam,O,dict(bg=bgd(cam,[((-5.4,11,5.2),9,(.46*f,.25*f,.075*f)),((0,9,6.5),8,(.10,.06,.02))]))
# ------------------------------------------------------------------ 4 the Pope
@cache
def tiara():
    u=np.linspace(0,1,14);P=[(1.10*np.cos(q*np.pi/2)**.62+.02,.2+3.0*q) for q in u];m=lathe([(1.12,-.1)]+P,n=40,color=PALE,e=1.,w=2.4,crease=None);L=[]
    for y,r in((-.05,1.14),(.32,1.14)):L.append(ring(r,y,60))
    a=np.radians(np.linspace(0,360,121));z=.32+.42*np.abs(np.sin(a*4))**.6;L.append(np.stack([1.16*np.cos(a),z,1.16*np.sin(a)],1))
    for k in range(16):
        b=np.radians(k*22.5);L.append(np.stack([1.15*np.cos(b+.05*np.cos(q))+0*q if False else 1.155*np.cos(b+.06*np.cos(q)) for q in[np.linspace(0,6.28,9)]]+[.13+.07*np.sin(np.linspace(0,6.28,9))]+[1.155*np.sin(b+.06*np.cos(np.linspace(0,6.28,9)))],1))
    for k in range(10):
        b=2*np.pi*k/10;L.append(np.array([[ (r+.02)*np.cos(b),y,(r+.02)*np.sin(b)] for r,y in P[1:]]))
    return m,Lines(L,color=GOLD,e=.8,w=1.7,bias=.01),lathe([(.02,3.15),(.2,3.35),(.02,3.55)],n=14,color=PALE,e=1,w=2,crease=None)
def cosma(cx,cz,s,n):
    """interlaced floor of circles (a cosmatesque pattern)"""
    L=[]
    for i in range(n):
        z=cz+i*s*2;L+=[np.c_[circle(48,s*.96),np.zeros(49)][:,[0,2,1]]+[cx,0,z],np.c_[circle(48,s*.78),np.zeros(49)][:,[0,2,1]]+[cx,0,z],np.c_[circle(30,s*.36),np.zeros(31)][:,[0,2,1]]+[cx,0,z]]
        for k in range(8):
            a=k*np.pi/4;L.append(np.array([[cx+s*.36*np.cos(a),0,z+s*.36*np.sin(a)],[cx+s*.57*np.cos(a+.39),0,z+s*.57*np.sin(a+.39)],[cx+s*.36*np.cos(a+.785),0,z+s*.36*np.sin(a+.785)]]));L.append(np.array([[cx+s*.57*np.cos(a+.39),0,z+s*.57*np.sin(a+.39)],[cx+s*.78*np.cos(a+.39),0,z+s*.78*np.sin(a+.39)]]))
        for x in(-1,1):L+=[np.c_[circle(40,s*.96),np.zeros(41)][:,[0,2,1]]*[.62,1,.62]+[cx+x*s*1.62,0,z+s],np.c_[circle(24,s*.5),np.zeros(25)][:,[0,2,1]]*[.62,1,.62]+[cx+x*s*1.62,0,z+s]]
    return L
def column(x,z,h=60,r=2.2,**k):
    m=lathe([(r*1.7,0),(r*1.7,1.2),(r*1.35,1.6),(r*1.5,2.4),(r*1.1,3.0),(r,3.6),(r*.88,h-8),(r*1.1,h-7.6),(r*1.0,h-7),(r*1.7,h-2.2),(r*1.9,h-2),(r*1.9,h)],n=28,c=(x,0,z),color=GOLD,e=.55,w=1.8);L=[]
    for i in range(14):a=i*2*np.pi/14;L.append(np.array([[x+(r+.03)*np.cos(a),3.8,z+(r+.03)*np.sin(a)],[x+(r*.88+.03)*np.cos(a),h-8.2,z+(r*.88+.03)*np.sin(a)]]))
    for i in range(12):
        a=i*2*np.pi/12;q=np.linspace(0,1,8);R=r*(1.0+.62*q**2)+.05+.25*np.sin(q*np.pi)
        for s in(-1,1):w=s*.24*np.sin(q*np.pi);L.append(np.stack([x+R*np.cos(a+w),h-7+4.6*q,z+R*np.sin(a+w)],1))
    return m,L
@cache
def hall():
    S={'c':[]};L=[]
    for z in(-6,14,34,54):
        for s in(-1,1):m,l=column(s*21,z);S['c'].append(m);L+=l
    S['cl']=Lines(L,color=DIM,e=.42,w=1.4);AR=[]
    for s in(-1,1):
        for z in(4,24,44):
            a=arch(16.2,22);a=a[(a[:,1]>13)];AR+=[np.stack([np.full(len(a),s*(21-1.9)),a[:,1]+47,z+a[:,0]],1),np.stack([np.full(len(a),s*(21-1.9)),a[:,1]*1.0+48.6,z+a[:,0]*1.1],1)]
    for z in(-6,14,34,54):
        a=arch(38,30);a=a[a[:,1]>10];AR+=[np.stack([a[:,0],a[:,1]+49,np.full(len(a),z)],1),np.stack([a[:,0]*1.06,a[:,1]*1.03+50,np.full(len(a),z)],1)]
    S['ar']=Lines(AR,color=GOLD,e=.42,w=1.7)
    S['fl']=Lines(cosma(0,2,6.2,7),color=GOLD,e=.42,w=1.5);S['g']=plane((-80,-.05,120),(160,0,0),(0,0,-160))
    # apse wall with a niche, a cross and rays
    S['w']=plane((-60,0,-17),(120,0,0),(0,90,0));A=arch(24,48);B=arch(28,50.5);R=[np.c_[a,np.full(len(a),-16.9)] for a in(A,B,arch(30,51.6))]
    for i in range(1,len(A)-1):R.append(np.array([[*A[i],-16.9],[*B[i],-16.9]]))
    c=np.array([0,38.5]);
    for k in range(48):
        a=2*np.pi*k/48;R.append(np.array([[*(c+4.6*np.array([np.cos(a),np.sin(a)])),-16.9],[*(c+(7.2 if k%2 else 8.8)*np.array([np.cos(a),np.sin(a)])),-16.9]]))
    R+=[np.c_[circle(60,4.4,c),np.full(61,-16.9)],np.c_[circle(60,4.0,c),np.full(61,-16.9)]];w=.55;q=[(-w,3.4),(w,3.4),(w,w),(3.4,w),(3.4,-w),(w,-w),(w,-3.4),(-w,-3.4),(-w,-w),(-3.4,-w),(-3.4,w),(-w,w),(-w,3.4)];R.append(np.array([[c[0]+x,c[1]+y,-16.85] for x,y in q]));S['ap']=Lines(R,color=(1,.72,.36),e=.6,w=1.7)
    S['apst']=Lines([p for p in on(ashlar(120,60,3.2,7,31,holes=[inarch(31,52,60,0)]),(-60,0,-16.95),(1,0,0),(0,1,0))],color=DIM,e=.2,w=1.3)
    # steps and throne
    st=[box((0,1.0-.0,-6+i*0),(30-i*6,2.0,20-i*4),color=GOLD,e=.0) for i in()]
    S['th']=[box((0,.8,-6),(30,1.6,20),color=GOLD,e=.85,w=2),box((0,2.4,-7),(24,1.6,16),color=GOLD,e=.85,w=2),box((0,4.0,-8),(18,1.6,12),color=GOLD,e=.85,w=2)]
    y=4.8;S['th']+=[box((0,y+1.6,-10),(9.4,3.2,5.4),color=PALE,e=.9,w=2),box((0,y+9.5,-13),(9.4,19,.8),color=PALE,e=.95,w=2)]+[box((s*4.4,y+5.4,-10),(.7,.7,6),color=PALE,e=.9,w=2) for s in(-1,1)]+[box((s*4.4,y+4,-7.3),(.7,3.2,.7),color=PALE,e=.8,w=1.8) for s in(-1,1)]
    P=[np.c_[a,np.full(len(a),-12.55)]+[0,y+17.5,0] for a in(arch(9.4,7),arch(7.4,5.6))]+[np.array([[-3.7,y+1,-12.55],[-3.7,y+18,-12.55],[3.7,y+18,-12.55],[3.7,y+1,-12.55]])]+[np.c_[circle(28,1.5,(0,y+20)),np.full(29,-12.55)]]
    for s in(-1,1):P.append(np.c_[circle(24,.7,(s*4.7,y+19.8)),np.full(25,-12.55)])
    dia=[]
    for i in range(-2,3):
        for j in range(8):x0,y0=i*1.45,y+3+j*2;dia.append(np.array([[x0,y0-.9,-12.55],[x0+.65,y0,-12.55],[x0,y0+.9,-12.55],[x0-.65,y0,-12.55],[x0,y0-.9,-12.55]]))
    S['tl']=Lines(P,color=GOLD,e=.9,w=1.9,bias=.02);S['td']=Lines(dia,color=GOLD,e=.4,w=1.3,bias=.02)
    tr=[]
    for k in range(3):
        for s in(1,-1):
            for x in np.arange(-14+k*3,14.1-k*3,1.6):zf=4-k*3+.02;yy=1.6*k;tr.append(np.array([[x-.6,yy+.8,zf],[x,yy+.3,zf],[x+.6,yy+.8,zf],[x,yy+1.3,zf],[x-.6,yy+.8,zf]]))
    S['tr']=Lines(tr,color=GOLD,e=.4,w=1.3,bias=.01)
    cs=[]
    for s in(-1,1):cs+=[lathe([(1.5,0),(1.5,.4),(.5,1.2),(.4,2),(.8,3),(.4,4),(.35,11),(.9,12),(1.3,12.5),(1.3,13)],n=20,c=(s*12.5,0,7.5),color=PALE,e=.85,w=1.9),lathe([(.6,13),(.6,17),(.05,17.2)],n=18,c=(s*12.5,0,7.5),color=PALE,e=.85,w=1.9)]
    S['cs']=cs;return S
@cache
def shutbook():
    O=[box((0,0,0),(4.2,1.15,5.6),color=PALE,e=1.1,w=2.4)];L=[np.array([[-2.1,y,2.83],[2.1,y,2.83]]) for y in np.linspace(-.42,.42,6)]
    a=.6;L+=[np.array([[-2.1+a,.6,-2.8+a],[2.1-a,.6,-2.8+a],[2.1-a,.6,2.8-a],[-2.1+a,.6,2.8-a],[-2.1+a,.6,-2.8+a]])];c=circle(30,.75);L.append(np.stack([c[:,0],np.full(31,.6),c[:,1]],1))
    for k in range(4):
        b=k*np.pi/2;L.append(np.array([[.75*np.cos(b),.6,.75*np.sin(b)],[1.35*np.cos(b),.6,1.9*np.sin(b)]]))
    return O+[Lines(L,color=GOLD,e=.85,w=1.6,bias=.01)]
@cache
def pope():
    O=bake('pope','pope','pope',beard=dict(length=.9,wave=.08,seed=7),hair='tonsure');L=put(O,e=1.08);M=O['_head'];c=M@np.array([0,8.35,.18,1.]);H=M.copy();H[:3,3]=c[:3];m,l,k=tiara();return L+[m.moved(H),l.moved(H),k.moved(H)]
def s_pope(t,D):
    S=hall();u=ease(t/D);a=np.radians(lerp(24,-20,u));r=lerp(60,40,u);cam=Cam((r*np.sin(a),lerp(17,14,u),-2+r*np.cos(a)),lerp((0,15.5,-3),(-.5,12.4,1),u),lerp(39,36,u),W=sc.CW,H=sc.CH);f=flick(t)
    O=S['c']+[S[k] for k in('cl','ar','fl','g','w','ap','apst','tl','td','tr')]+S['th']+S['cs']
    O+=[o.moved(T(0,4.8+3.2-4.15+.1,-10.2)) for o in pope()]
    K=put(bake('kneel','kneel','thomas',hair='tonsure'),e=1.1);MK=T(0,0,16.5,ry=180);O+=[o.moved(MK) for o in K];O+=[o.moved(MK@T(0,9.95+.05*np.sin(t),5.9,rx=8,s=.86)) for o in shutbook()]
    for s in(-1,1):O+=[flame((s*12.5,17.1,7.5),t,2.2,s*2)]
    O.append(motes((-18,2,-10),(18,40,40),t,220,6,e=.4));gl=(1+np.sin(t*2.2))*.5
    return cam,O,dict(bg=bgd(cam,[((s*12.5,18,7.5),11,(.28*f,.15*f,.045*f)) for s in(-1,1)]+[((0,10,10),7,(.16+.05*gl,.10,.035)),((0,38,-17),20,(.10,.06,.02))]))
if __name__=='__main__':
    import sys,time
    fn=globals()['s_'+sys.argv[1]];D=float(sys.argv[2]);ts=[float(x) for x in sys.argv[3].split(',')];k=float(sys.argv[4]) if len(sys.argv)>4 else .5;ims=[]
    for t in ts:
        a=time.time();x,_=sc.shot(fn,t,D,int(1080*k),int(1920*k));ims.append(finish(x));print(t,round(time.time()-a,2),flush=True)
    cv2.imwrite(f'p_{sys.argv[1]}.png',np.hstack(ims)[...,::-1])
