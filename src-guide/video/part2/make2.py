import json,sys,subprocess,os,time
import p2
from p2 import *
from PIL import Image,ImageDraw,ImageFont,ImageFilter
W,H=1080,1920;FPS=30;END=58.45
VO={o['k']:o for o in json.load(open('/home/claude/vid/tts/kokoro-multi-lang-v1_0/words2.json'))}
SH=[('house',s_house,0,4.05),('fire',s_fire,4.05,10.55),('town',s_town,10.55,14.5),('read',s_read,14.5,16.92),('bread',s_bread,16.92,19.2),('raid',s_raid,19.2,21.95),('judge',s_judge,21.95,25.75),('face',s_face,25.75,29.35),('heart',s_heart,29.35,34.65),('world',s_world,34.65,40.75),('book',s_book,40.75,45.95),('phone',None,45.95,53.3),('end',None,53.3,END)]
XF={4.05:5/30,10.55:5/30,14.5:5/30,16.92:5/30,19.2:1/60,21.95:4/30,25.75:4/30,29.35:5/30,34.65:6/30,40.75:6/30,45.95:4/30,53.3:6/30}
FT='/usr/share/fonts/opentype/inter/';F=lambda n,s:ImageFont.truetype(n,s)
def fnt(kind,s):return {'b':F(FT+'Inter-Bold.otf',s),'x':F(FT+'Inter-ExtraBold.otf',s),'i':F(FT+'Inter-BoldItalic.otf',s) if os.path.exists(FT+'Inter-BoldItalic.otf') else F(FT+'Inter-SemiBoldItalic.otf',s),'m':F(FT+'Inter-Medium.otf',s),'c':F('/home/claude/vid/fonts/Corm600.ttf',s),'ci':F('/home/claude/vid/fonts/Corm600i.ttf',s)}[kind]
WHT=(255,255,255);GLD=(255,206,104)
_src=open('../eng/make.py').read();_a=_src.index('@cache\ndef word(');_b=_src.index('CH_={');exec(_src[_a:_b])
CH_={'ban1':[('It was the year 304.',[0,1,2,3,4])],'ban2':['The Emperor had banned','the Bible,','and banned','Sunday Mass.'],'meet':['In a small town','in Africa,','they met anyway.'],'read':['One man read','the Scriptures.'],'bread':['A priest','broke the bread.'],'raid':['Then the soldiers came.'],'judge':['The judge asked the reader:','why did you let them in?'],'ans':[('He said:',None),('without Sunday,',None),('we cannot live.',None)],'q2':['Do you have','any Scriptures?'],'heart':['I have them','in my heart.'],'world':['Seventeen hundred','years later,','that same Mass','is still offered,','all over the world.'],'you1':['They risked their lives','to hear these words.'],'you2':['You can open them','right now.'],'app1':['Open Golden Chain.','Tap Mass.'],'app2':["Every day's readings,",'and what the saints','saw in them.'],'end':['It is free.','The link is in our bio.']}
Q={'without Sunday,','we cannot live.','I have them','in my heart.','why did you let them in?','Do you have','any Scriptures?'};GQ={'without Sunday,','we cannot live.','I have them','in my heart.'}
GW={'304.','Bible,','Mass.','anyway.','bread.','Scriptures.','soldiers','Golden','Chain.','free.','Mass','readings,','saints'}
SEG=[]
for k,cs in CH_.items():
    o=VO[k];i=0;st=[]
    for c in cs:
        c=c[0] if isinstance(c,tuple) else c
        if c.endswith('304.'):st.append((c,[b for _,b in o['w'][:5]]));i=len(o['w']);continue
        n=len(c.split());w=o['w'][i:i+n];assert [a for a,_ in w]==c.split(),(k,c,w);st.append((c,[b for _,b in w]));i+=n
    for j,(c,t) in enumerate(st):SEG.append((k,c,t,t[0]-.10,(st[j+1][1][0]-.10) if j+1<len(st) else o['b']+.38))
QO={'why did you let them in?':('“','”'),'without Sunday,':('“',''),'we cannot live.':('','”'),'Do you have':('“',''),'any Scriptures?':('','”'),'I have them':('“',''),'in my heart.':('','”')}
def fade(t,a,b,i=.14,o=.14):return float(np.clip((t-a)/i,0,1)*np.clip((b-t)/o,0,1))
@cache
def _sh():
    x=(np.arange(W)-W/2)/(W/2);return np.exp(-(np.abs(x)/.98)**5)[None,:,None].astype(np.float32)
def shade(x,y0,y1,k):
    """soft dark cloud behind words"""
    if k<=0:return
    a,b=max(int(y0-60),0),min(int(y1+60),H);y=np.arange(a,b)[:,None,None];m=np.clip((y-y0+60)/150,0,1)*np.clip((y1+60-y)/150,0,1);x[a:b]*=1-k*(m*m*(3-2*m)).astype(np.float32)*_sh()
def captions(x,t,y=1290):
    if t<4.0:
        w=VO['hook']['w'];tm=[b for _,b in w];p=lambda b:0. if t<b-.16 else .28+.72*float(np.clip((t-b+.03)/.12,0,1));f=fade(t,0,3.95,.01,.16);z=np.clip((t-tm[0]+.05)/.22,0,1);z=1-(1-z)**3
        if t>=tm[0]-.05:
            shade(x,1060,1560,.40*f);s=int(round(lerp(330,250,z)/2)*2);line(x,['49'],540,1130-(s-250)*.62,'x',s,[f*z],[GLD])
        line(x,['PEOPLE','WERE','KILLED'],540,1385,'x',74,[p(b)*f for b in tm[1:4]],[WHT]*3);line(x,['FOR','GOING','TO','MASS'],540,1470,'x',74,[p(b)*f for b in tm[4:]],[WHT]*3+[GLD]);return
    for k,c,ts,a,b in SEG:
        if a<=t<b:
            f=fade(t,a,b,.10,.10);ws=c.split();yy=1400 if k in('app1','app2') else 1435 if k=='end' else y;al=[f*(.38+.62*float(np.clip((t-z+.03)/.10,0,1))) for z in ts];sz=60
            shade(x,yy-90,yy+150,(.72 if k in('you2','you1') else .55 if k=='q2' else .45)*f) if k not in('app1','app2','end') else shade(x,yy-55,yy+130,(.88 if k!='end' else 0)*f)
            if c in QO:o_,c_=QO[c];ws=[o_+ws[0]]+ws[1:-1]+[ws[-1]+c_] if len(ws)>1 else [o_+ws[0]+c_]
            if c in GQ:sz=70 if k=='ans' else 66
            line(x,ws,540,yy,'i' if c in Q else 'b',sz,al,[GLD if (c in GQ or (w in GW and c not in Q)) else WHT for w in ws])
def tag(x,t,a,b,big,small=None,y=215,size=84,cx=540,sm=36):
    f=fade(t,a,b,.35,.3)
    if f>0:
        shade(x,y-60,y+(200 if small else 140),.5*f);line(x,[big],cx,y,'c',size,[f],[(255,236,190)])
        if small:line(x,[small],cx,y+size*1.20,'m',sm,[f*.9],[(236,222,190)])
def tags(x,t):
    tag(x,t,4.45,10.3,'AD 304','the persecution of Diocletian');tag(x,t,11.0,14.3,'Abitinae','in today’s Tunisia');tag(x,t,22.35,25.55,'Carthage','before the proconsul Anulinus');tag(x,t,26.0,29.1,'Emeritus, the reader','“Sine dominico non possumus”',size=78);tag(x,t,35.3,40.4,'1,700 years later',None,y=230,size=80)
# ---------------------------------------------------------------- phone
APP=json.load(open('/home/claude/vid/app2/app.json'))
@cache
def img(n):return cv2.imread(f'/home/claude/vid/app2/{n}')[...,::-1]
T0=45.95;TAP1=VO['app1']['w'][3][1]-T0+.22;TS1=TAP1+.52;TS2=TS1+.62;TAP2=VO['app2']['w'][1][1]-T0+.62;TS3=TAP2+.42;TQ=TS3+.78
e3=lambda q:(lambda k:k*k*(3-2*k))(float(np.clip(q,0,1)));eo=lambda q:1-(1-float(np.clip(q,0,1)))**3
def ripple(x,cx,cy,q,R0=20,R1=95):
    if 0<q<1:h,w=x.shape[:2];a=np.zeros((h,w),np.float32);cv2.circle(a,(int(cx),int(cy)),int(R0+(R1-R0)*q),1,-1,cv2.LINE_AA);x+=(a*(1-q)*.5)[...,None]*np.array([1,.9,.66],np.float32)
def screen(t):
    h,w=1688,780;home=img('home.png').astype(np.float32)/255;nav=img('mass.png')[h-122:];mx,my,mw,mh=[v*2 for v in APP['mass']]
    g=e3((t-(TAP1-.75))/.35);x=home.copy()
    if g>0:a=np.zeros((h,w),np.float32);cv2.ellipse(a,(int(mx+mw/2),int(my+mh/2)),(74,52),0,0,360,1,-1,cv2.LINE_AA);a=cv2.GaussianBlur(a,(0,0),14);x+=a[...,None]*g*np.array([.42,.29,.08],np.float32)*(1+.25*np.sin(t*9))
    ripple(x,mx+mw/2,my+mh/2,(t-TAP1)/.45);op=eo((t-TAP1-.12)/.40)
    if op<=0:return np.clip(x,0,1)
    T_=img('tall.png');T1=img('tall1.png');I=int((APP['host'][1])*2);HH=int(APP['host'][3]*2);y1=(APP['cardy']-70)*2;y2=(APP['v1'][1]-190)*2;y3=(APP['verse'][1]-235)*2;y4=(APP['quote'][0][1]-560)*2
    def pos(t):return y1*e3((t-TS1)/.50)+(y2-y1)*e3((t-TS2)/.62)+(y3-y2)*e3((t-(TAP2-.95))/.60)+(y4-y3)*e3((t-TS3)/.70)
    r=e3((t-TAP2-.05)/.42)
    def view(s):
        s=int(round(s));blk=int(min(HH,2600)*r)
        if s+h<=I and blk==0:return T1[s:s+h].astype(np.float32)/255
        a=T_[s:min(I+blk,s+h)];n_=h-len(a);return (np.vstack([a,T1[I:I+n_]]) if n_>0 else a)[:h].astype(np.float32)/255
    p0,p1=pos(t-.010),pos(t+.010);s=pos(t);y=view(max(s,0));n=int(abs(p1-p0))|1
    if n>3:y=cv2.blur(y,(1,min(n,401)))
    y=np.ascontiguousarray(y);k=float(np.clip((s-y1-150)/120,0,1))
    if k>0:st=img('open.png')[:118].astype(np.float32)/255;y[:118]=y[:118]*(1-k)+st*k
    # glow on the Gospel words, then on the verse button, then the quotation
    vx,vy,vw,vh=[v*2 for v in APP['v1']];g=fade(t,TS2+.55,TAP2-.85,.2,.2)
    if g>0:a=np.zeros((h,w),np.float32);cv2.rectangle(a,(int(vx-10),int(vy-s-4)),(int(vx+vw+6),int(vy-s+vh+2)),1,-1);a=cv2.GaussianBlur(a,(0,0),6);y+=a[...,None]*g*np.array([.30,.20,.06],np.float32)
    bx,by,bw,bh=[v*2 for v in APP['btn']];ripple(y,bx+90,by-s+bh/2,(t-TAP2)/.45)
    q=np.clip((t-TQ)/.5,0,1)
    if q>0:
        a=np.zeros((h,w),np.float32)
        for i,(qx,qy,qw,qh) in enumerate(APP['quote']):kk=float(np.clip(q*2-i,0,1));cv2.rectangle(a,(int(qx*2-8),int(qy*2-s-3)),(int(qx*2-8+(qw*2+16)*kk),int(qy*2-s+qh*2+3)),1,-1)
        a=cv2.GaussianBlur(a,(0,0),4)[...,None];y+=a*np.array([.44,.30,.08],np.float32)*(.85+.15*np.sin(t*4))
    y[h-122:]=nav.astype(np.float32)/255
    if op<1:d=int((1-op)*w*.35);z=x*(1-op);y2_=np.zeros_like(y);y2_[:,d:]=y[:,:w-d];y=z+y2_*op
    return np.clip(y,0,1)
_a=_src.index('@cache\ndef bezel(');_b=_src.index('def phone_frame(');exec(_src[_a:_b])
def phone_frame(t,D):
    o,i1,scr,b=bezel();s=screen(t);h,w=o.shape;im=np.zeros((h,w,3),np.float32)+np.array([.02,.018,.016],np.float32);im[b:b+s.shape[0],b:b+s.shape[1]]=s;im=im*scr[...,None]+(1-scr[...,None])*np.array([.030,.027,.024],np.float32)
    yy=np.linspace(0,1,h)[:,None,None];rim=(o-i1)[...,None];im=im+rim*(np.array([1,.80,.42],np.float32)*(1.15-.45*yy));isl=Image.new('L',(w,h),0);ImageDraw.Draw(isl).rounded_rectangle((w//2-118,b+18,w//2+118,b+18+62),31,fill=255);isl=np.asarray(isl,np.float32)[...,None]/255;
    e=1-(1-np.clip(t/.8,0,1))**3;z=e3((t-(TQ-.55))/.9);sc_=lerp(lerp(.80,.690,e),.86,z);cx=540;cy=lerp(lerp(700,742,e),610,z);ry=np.radians((lerp(-14,-2,ease(t/D))+3*np.sin(t*.8))*(1-.7*z)*float(e));rx=np.radians(2.4*np.cos(t*.6))
    f=2600;P=np.array([[-w/2,-h/2,0],[w/2,-h/2,0],[w/2,h/2,0],[-w/2,h/2,0]])*sc_;Ry=np.array([[np.cos(ry),0,np.sin(ry)],[0,1,0],[-np.sin(ry),0,np.cos(ry)]]);Rx=np.array([[1,0,0],[0,np.cos(rx),-np.sin(rx)],[0,np.sin(rx),np.cos(rx)]]);q=P@Ry.T@Rx.T;d=np.stack([cx+q[:,0]*f/(f+q[:,2]),cy+q[:,1]*f/(f+q[:,2])],1).astype(np.float32);M=cv2.getPerspectiveTransform(np.array([[0,0],[w,0],[w,h],[0,h]],np.float32),d);S=np.diag([2.,2.,1.])
    a=cv2.resize(cv2.warpPerspective(o,S@M,(2*W,2*H),flags=cv2.INTER_LINEAR),(W,H),interpolation=cv2.INTER_AREA);c=cv2.resize(cv2.warpPerspective(im*o[...,None],S@M,(2*W,2*H),flags=cv2.INTER_LINEAR),(W,H),interpolation=cv2.INTER_AREA)
    # behind the phone: a slowly turning ornament and drifting words
    cam=Cam((0,0,30),(0,0,0),40,W=W,H=H);L=[];ang=.10*t
    for R,n,kd in((7.6,24,'rose'),(9.7,36,'vine')):
        fr=frieze(2*np.pi*R,1.5,kd,2*np.pi*R/n);L+=[np.stack([(R+l[:,1])*np.cos(l[:,0]/R+ang*(1 if n==24 else -1)),(R+l[:,1])*np.sin(l[:,0]/R+ang*(1 if n==24 else -1))+3.3,0*l[:,0]-3],1) for l in fr]
    g=np.random.default_rng(5);it=[]
    for i in range(26):v=(t*.11+i/26)%1;x=g.uniform(-7.2,7.2);it.append((WORDS[i%20],g.uniform(.4,.75),(x,-13+28*v,-2),np.array([1.,0,0]),np.array([0,1.,0]),.34*np.sin(np.pi*v)))
    buf,Z=render(cam,[ln(L,ORN,.34*float(e),1.5,.1),words3(it),motes((-9,-14,-8),(9,14,10),t+3,150,17,e=.5,size=.04)]);y_,x_=grid(W,H);g_=np.exp(-(((x_-cx)/470)**2+((y_-cy)/760)**2))[...,None]*np.array([.095,.055,.018],np.float32);X=grade(buf,background(W,H,*NAVY)+g_)
    sd=cv2.resize(cv2.GaussianBlur(cv2.resize(a,(W//4,H//4)),(0,0),9),(W,H))[...,None];X=X*(1-.6*sd);gl=cv2.GaussianBlur(cv2.resize(np.clip(cv2.warpPerspective(o-i1,M,(W,H)),0,1),(W//2,H//2)),(0,0),6);X=X+cv2.resize(gl,(W,H))[...,None]*np.array([1.,.66,.22],np.float32)*1.5
    return X*(1-a[...,None])+c
# ---------------------------------------------------------------- end card
@cache
def logo(sz=1024):return np.asarray(Image.open('/home/claude/vid/logo_disc.png').convert('RGBA').resize((sz,sz),Image.LANCZOS),np.float32)/255
_sl=open('../eng/sc3.py').read();_a=_sl.index('def link(');_b=_sl.index('def ',_sl.index('def link(')+5);
exec('@cache\n'+_sl[_a:_b].replace('@cache',''))
def end_frame(t,D):
    r_=link();m,l,p=r_;N=26;R=N*p/(2*np.pi);cam=Cam((1.4*np.sin(t*.5),-11.0+.4*np.cos(t*.4),79-1.1*t),(0,-11.0,0),38,W=W,H=H);O=[];a0=np.radians(-6*t)
    for i in range(N):
        a=a0+2*np.pi*i/N;X=np.array([-np.sin(a),np.cos(a),0]);Y=np.array([np.cos(a),np.sin(a),0]);tw=np.radians(45 if i%2 else -45);Zv=np.array([0,0,1.]);Y2=np.cos(tw)*Y+np.sin(tw)*Zv;M=np.eye(4);M[:3,:3]=np.stack([X,Y2,np.cross(X,Y2)],1);M[:3,3]=Y*R;sh=np.exp(-((((i/N-t*.33)%1)-.5)/.05)**2);O.append(m.moved(M).style(e=1.05+.9*sh,w=2.4,color=np.array(G1)));O.append(l.moved(M).style(e=.30,color=np.array(ORN)))
    ry=[]
    for k in range(48):a=2*np.pi*k/48+.02*t;r1=[8.3,7.5,8.9,7.5][k%4];ry.append(np.array([[6.6*np.cos(a),6.6*np.sin(a),0],[r1*np.cos(a),r1*np.sin(a),0]]))
    fr=[]
    for y0,kd in((12.4,'rose'),(-36.6,'rose')):fr+=put2d(frieze(44,2.6,kd,2.75),(-22,y0,0))
    O+=[ln(ry,G1,.85,2.0),ln(fr,ORN,.45*fade(t,.2,99,.6),1.5,.05),motes((-20,-32,-14),(20,30,14),t,260,9,e=.5,size=.045),sky(cam,t,.7)]
    c=cam.proj(np.zeros((1,3),np.float32))[0];buf,Z=render(cam,O);x=grade(buf,bgd(cam,[((0,0,0),14,(.34,.20,.065))]))
    e=1-(1-np.clip((t-.05)/.5,0,1))**3;s=int(lerp(300,452,e)/2)*2;L=cv2.resize(logo(1024),(s,s),interpolation=cv2.INTER_AREA);X0,Y0=int(c[0]-s/2),int(c[1]-s/2);A=L[...,3:]*min(e*1.4,1);r=x[Y0:Y0+s,X0:X0+s];r*=1-A;r+=L[...,:3]*A
    line(x,['Golden Chain'],540,990,'c',136,[fade(t,.35,99,.4)],[(255,238,198)]);line(x,['The daily Mass, with the saints beside you'],540,1166,'m',39,[fade(t,.7,99,.4)*.95],[(240,228,200)])
    line(x,['PART 2  ·  THE DAILY MASS'],540,1250,'b',37,[fade(t,.95,99,.4)],[GLD]);line(x,['Next: the Academy'],540,1308,'m',35,[fade(t,1.2,99,.4)*.85],[(230,216,182)]);return x
# ---------------------------------------------------------------- frame
def raw(j,T):
    n,fn,a,b=SH[j];t=T-a;D=b-a
    if n=='phone':return phone_frame(max(t,0),D)
    if n=='end':return end_frame(max(t,0),D)
    return shot(fn,max(t,0),D,W,H)[0]
def frame(i):
    T=i/FPS;j=max(k for k,s in enumerate(SH) if s[2]<=T);x=raw(j,T)
    for d in(-1,1):
        k=j+d
        if 0<=k<len(SH):
            edge=SH[j][2] if d<0 else SH[j][3];h_=XF[edge]/1.;q=abs(T-edge)
            if q<h_ and h_>.02:w_=.5+.5*q/h_;x=x*w_+raw(k,T)*(1-w_)
    x=x.copy()
    fl=np.exp(-((T-45.95)/.12)**2)*.75
    if fl>.01:y_,x_=grid(W,H);x=1-(1-x)*(1-fl*np.exp(-(((x_-540)/620)**2+((y_-760)/900)**2))[...,None]*np.array([1,.80,.46],np.float32)).astype(np.float32)
    if T<.2:x*=.4+.6*T/.2
    if T>END-.45:x*=float(np.clip((END-T)/.45,0,1))
    tags(x,T);captions(x,T);return finish(x,i)
if __name__=='__main__':
    m=sys.argv[1]
    if m=='t':
        ims=[]
        for t in sys.argv[2].split(','):a=time.time();ims.append(cv2.resize(frame(int(round(float(t)*30))),(540,960),interpolation=cv2.INTER_AREA));print(t,round(time.time()-a,2),flush=True)
        cv2.imwrite(sys.argv[3],np.hstack(ims)[...,::-1])
    elif m=='r':
        a,b,out=int(sys.argv[2]),int(sys.argv[3]),sys.argv[4];p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r','30','-i','-','-c:v','libx264','-preset','veryfast','-crf','12','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-g','30','tmp_'+out],stdin=subprocess.PIPE);t=time.time()
        for i in range(a,b):
            p.stdin.write(frame(i).tobytes())
            if (i-a)%60==0:print(out,i-a,'/',b-a,round(time.time()-t),flush=True)
        p.stdin.close();r=p.wait();assert r==0;os.rename('tmp_'+out,out);print('ok',out,round(time.time()-t),flush=True)
