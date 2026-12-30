import json,sys,subprocess,os,time
from sc3 import *
import sc
from PIL import Image,ImageDraw,ImageFont,ImageFilter
W,H=1080,1920;FPS=30
VO={o['k']:o for o in json.load(open('/home/claude/vid/tts/kokoro-multi-lang-v1_0/words.json'))}
SH=[('castle',s_castle,0,3.55),('friar',s_friar,3.55,5.95),('knights',s_knights,5.95,8.35),('read',s_read,8.35,14.6),('pope',s_pope,14.6,22.0),('fathers',s_fathers,22.0,28.5),('chain',s_chain,28.5,33.5),('tomb',s_tomb,33.5,40.5),('tear',s_tear,40.5,44.55),('town',s_town,44.55,47.05),('phone',None,47.05,53.55),('end',None,53.55,58.65)]
XF=5/30  # half a crossfade
FT='/usr/share/fonts/opentype/inter/';F=lambda n,s:ImageFont.truetype(n,s)
def fnt(kind,s):return {'b':F(FT+'Inter-Bold.otf',s),'x':F(FT+'Inter-ExtraBold.otf',s),'i':F(FT+'Inter-BoldItalic.otf',s) if os.path.exists(FT+'Inter-BoldItalic.otf') else F(FT+'Inter-SemiBoldItalic.otf',s),'m':F(FT+'Inter-Medium.otf',s),'c':F('/home/claude/vid/fonts/Corm600.ttf',s),'ci':F('/home/claude/vid/fonts/Corm600i.ttf',s)}[kind]
WHT=(255,255,255);GLD=(255,206,104)
@cache
def word(txt,kind,size,col):
    """(rgb premultiplied, alpha, shadow, offset) of one word"""
    f=fnt(kind,size);l=int(f.getlength(txt));p=40;im=Image.new('L',(l+2*p,int(size*1.6)+2*p),0);d=ImageDraw.Draw(im);d.text((p,p),txt,font=f,fill=255);a=np.asarray(im,np.float32)/255;sh=np.asarray(im.filter(ImageFilter.GaussianBlur(9)),np.float32)/255;sh2=np.asarray(im.filter(ImageFilter.GaussianBlur(3)),np.float32)/255
    c=np.array(col,np.float32)/255;C_=np.ones(a.shape+(3,),np.float32)*c
    if col==GLD:  # soft vertical gold gradient
        y=np.linspace(-.25,1.15,a.shape[0])[:,None,None];C_=np.clip(np.array([1,.90,.60],np.float32)*(1-y)+np.array([.96,.70,.28],np.float32)*y,0,1)*np.ones(a.shape+(3,),np.float32)
    return C_,a,np.clip(sh*1.1+sh2*.5,0,1),p,f.getlength(txt)
def paste(x,w,px,py,al=1.,sh=.75):
    C_,a,s,p,_=w;X0,Y0=int(round(px-p)),int(round(py-p));h,wd=a.shape;x0,y0=max(X0,0),max(Y0,0);x1,y1=min(X0+wd,W),min(Y0+h,H)
    if x1<=x0 or y1<=y0:return
    q=(slice(y0-Y0,y1-Y0),slice(x0-X0,x1-X0));r=x[y0:y1,x0:x1];r*=1-(s[q]*sh*al)[...,None];A=(a[q]*al)[...,None];r*=1-A;r+=C_[q]*A
def line(x,ws,cx,y,kind,size,alphas,cols,sp=None):
    sp=size*.26 if sp is None else sp;W_=[word(t,kind if not isinstance(kind,list) else kind[i],size,cols[i]) for i,t in enumerate(ws)];tot=sum(w[4] for w in W_)+sp*(len(ws)-1);px=cx-tot/2
    for w,a in zip(W_,alphas):
        if a>0:paste(x,w,px,y,a)
        px+=w[4]+sp
CH_={'friar':['Thomas wanted to be','a poor friar.'],'knights':['His family','had other plans.'],'read1':['They kept him there','for about a year.'],'read2':['So he read his Bible,','until he knew much','of it by heart.'],'pope1':['Years later, the Pope','gave him a job.'],'pope2':['Gather what the','Church Fathers said','about the Gospels,','line by line.'],'fath1':['He wove together','about eighty voices.'],'fath2':['Greek and Latin.','Some of them','a thousand years old.'],'chain1':['Link by link.'],'chain2':['People called it','the Golden Chain.'],'tomb1':['Take one line.','And Jesus wept.'],'tomb2':['Why would he cry,','if he was about to raise','his friend from the dead?'],'tear':['Saint Augustine answered:','to teach men to weep.'],'town':['What verse','do you need tonight?'],'app1':['Open Golden Chain.','Tap the verse.'],'app2':['And read what the saints','said about it.'],'end':['It is free.','The link is in our bio.']}
Q={'And Jesus wept.','to teach men to weep.'};GW={'eighty','Golden','Chain.','heart.','free.'}
SEG=[]
for k,cs in CH_.items():
    o=VO[k];i=0;st=[]
    for c in cs:
        n=len(c.split());w=o['w'][i:i+n];assert [a for a,_ in w]==c.split(),(k,c,w);st.append((c,[b for _,b in w]));i+=n
    for j,(c,t) in enumerate(st):SEG.append((k,c,t,t[0]-.10,(st[j+1][1][0]-.10) if j+1<len(st) else o['b']+.32))
def fade(t,a,b,i=.14,o=.14):return float(np.clip((t-a)/i,0,1)*np.clip((b-t)/o,0,1))
def captions(x,t,y=1290):
    if t<3.5:
        w=VO['hook']['w'];al=[(.0 if t<b-.16 else .28+.72*np.clip((t-b+.03)/.12,0,1))*fade(t,0,3.5,.01,.16) for _,b in w];T=[a.upper() for a,_ in w];line(x,T[:3],540,1180,'x',84,al[:3],[GLD]*3);line(x,T[3:5],540,1282,'x',84,al[3:5],[WHT]*2);line(x,T[5:],540,1384,'x',84,al[5:],[WHT]*3);return
    for k,c,ts,a,b in SEG:
        if a<=t<b:
            f=fade(t,a,b,.10,.10);ws=c.split();q=c in Q;yy=1405 if k in('app1','app2') else 1425 if k=='end' else y
            if c=='the Golden Chain.':
                al=[f*(.25+.75*np.clip((t-z+.03)/.12,0,1)) for z in ts];line(x,['THE'],540,1312,'x',64,al[:1],[WHT]);line(x,['GOLDEN','CHAIN'],540,1382,'x',104,al[1:],[GLD]*2);return
            if q:ws=['“'+ws[0]]+ws[1:-1]+[ws[-1]+'”']
            line(x,ws,540,yy,'i' if q else 'b',54,[f*(.38+.62*np.clip((t-z+.03)/.10,0,1)) for z in ts],[GLD if q or (w in GW) else WHT for w in ws])
def tag(x,t,a,b,big,small=None,y=290,size=74,cx=540):
    f=fade(t,a,b,.35,.3)
    if f>0:
        line(x,[big],cx,y,'c',size,[f],[(255,236,190)]);
        if small:line(x,[small],cx,y+size*1.18,'m',33,[f*.85],[(226,212,178)])
def tags(x,t,o,cam):
    tag(x,t,2.05,3.5,'Roccasecca, Italy','1244');tag(x,t,15.3,19.4,'Pope Urban IV','around 1263');tag(x,t,34.9,39.3,'John 11:35')
    f=fade(t,22.35,28.3,.3,.3)
    if f>0 and 'count' in o:
        y_,x_=grid(W,H);x*=1-.62*f*np.exp(-(((x_-540)/330)**4+((y_-360)/120)**2))[...,None];line(x,[f"{o['count']} "+('voice' if o['count']==1 else 'voices')],540,275,'c',92,[f],[(255,236,190)])
    if f>0 and 'count' in o:
        nm=['Augustine','Chrysostom','Jerome','Ambrose','Gregory','Bede','Origen','Hilary','Basil','Cyril','Theophylact','Remigius','Alcuin'];q=(t-22.6)/.40
        if 0<=q<len(nm):k=int(q);r=q-k;line(x,[nm[k]],540,385,'ci',52,[f*min(1,r*5)*min(1,(1-r)*6)],[(255,226,160)])
    tag(x,t,31.6,33.35,'Catena Aurea','Latin for “golden chain”',y=196,size=78)
# ---------------------------------------------------------------- phone
APP=json.load(open('/home/claude/vid/app/app.json'))
@cache
def appimg(n):
    im=cv2.imread(f'/home/claude/vid/app/{n}')[...,::-1].astype(np.float32)/255;return im
def screen(t):
    """what the phone shows at local time t (seconds after the shot starts)"""
    rd=appimg('read.png');h,w=rd.shape[:2];tap=APP['T_tap'];op=np.clip((t-tap-.12)/.42,0,1);op=1-(1-op)**3;x=rd.copy();vx,vy,vw,vh=[v*2 for v in APP['verse']]
    g=np.clip((t-(tap-.95))/.35,0,1)*(1-op)
    if g>0:
        a=np.zeros((h,w),np.float32);cv2.rectangle(a,(int(vx-10),int(vy-4)),(int(vx+vw*.62),int(vy+vh+2)),1,-1);a=cv2.GaussianBlur(a,(0,0),5);x=x+a[...,None]*g*np.array([.34,.23,.07],np.float32)
    r=np.clip((t-tap)/.45,0,1)
    if 0<r<1:
        a=np.zeros((h,w),np.float32);cv2.circle(a,(int(vx+300),int(vy+vh/2)),int(18+70*r),1,-1,cv2.LINE_AA);x=x+(a*(1-r)*.45)[...,None]*np.array([1,.9,.66],np.float32)
    if op>0:
        s0=t-(tap+.95);n=APP['n'];u=np.clip(s0/1.55,0,1);e=lambda q:(lambda k:k*k*(3-2*k))(np.clip(q,0,1))
        if 0<u<1:
            fr=[appimg(f's{int(round(np.clip((s0+d)/1.55,0,1)*(n-1))):02d}.jpg') for d in(-.03,-.01,.01,.03)];sh=sum(fr)/4
        else:sh=appimg('s00.jpg' if u==0 else f's{n-1:02d}.jpg')
        top=int(APP['sheet']['sy']*2);d=int((1-op)*(h-top));y=x*(1-op)+sh*op;y[top+d:]=sh[top:h-d];
        if d>0:y[top:top+d]=rd[top:top+d]*(1-.55*op)
        x=y;q=np.clip((s0-1.6)/.45,0,1)
        if q>0:
            a=np.zeros((h,w),np.float32)
            for i,(qx,qy,qw,qh) in enumerate(APP['quote']):
                k=np.clip(q*2-i,0,1);cv2.rectangle(a,(int(qx*2-8),int(qy*2-4)),(int(qx*2-8+(qw*2+16)*k),int(qy*2+qh*2+4)),1,-1)
            a=cv2.GaussianBlur(a,(0,0),4)[...,None];x=x*(1-a*.0)+a*np.array([.42,.29,.08],np.float32)*(.85+.15*np.sin(t*3))
    return np.clip(x,0,1)
APP['T_tap']=VO['app1']['w'][3][1]-47.05+.30
@cache
def bezel():
    w,h=780,1688;b=26;Wd,Hd=w+2*b,h+2*b;S=2
    def rr(m,r,v=255):
        im=Image.new('L',(Wd*S,Hd*S),0);ImageDraw.Draw(im).rounded_rectangle((m*S,m*S,(Wd-m)*S-1,(Hd-m)*S-1),r*S,fill=v);return np.asarray(im.resize((Wd,Hd),Image.LANCZOS),np.float32)/255
    return rr(0,118),rr(4,114),rr(b,94),b
def phone_frame(t,D,k=0):
    o,i1,scr,b=bezel();s=screen(t);h,w=o.shape;im=np.zeros((h,w,3),np.float32)+np.array([.02,.018,.016],np.float32);im[b:b+s.shape[0],b:b+s.shape[1]]=s;im=im*scr[...,None]+(1-scr[...,None])*np.array([.030,.027,.024],np.float32)
    yy=np.linspace(0,1,h)[:,None,None];rim=(o-i1)[...,None];im=im+rim*(np.array([1,.84,.5],np.float32)*(1.0-.45*yy))
    # island
    cv2.rectangle(im,(w//2-105,b+22),(w//2+105,b+22),(0,0,0),1);isl=Image.new('L',(w,h),0);ImageDraw.Draw(isl).rounded_rectangle((w//2-118,b+18,w//2+118,b+18+62),31,fill=255);
    tap=APP['T_tap'];e=1-(1-np.clip(t/.75,0,1))**3;z=ease((t-(tap+2.35))/.9);sc_=lerp(.665,.80,z);cx=540;cy=lerp(735+(1-e)*1100,640,z);ry=np.radians(lerp(-9,-3,ease(t/D))*(1-.6*z)+4*np.sin(t*.7)*.5);rx=np.radians(3.5*np.cos(t*.6)*.6)
    # perspective warp
    f=2600;P=np.array([[-w/2,-h/2,0],[w/2,-h/2,0],[w/2,h/2,0],[-w/2,h/2,0]])*sc_;Ry=np.array([[np.cos(ry),0,np.sin(ry)],[0,1,0],[-np.sin(ry),0,np.cos(ry)]]);Rx=np.array([[1,0,0],[0,np.cos(rx),-np.sin(rx)],[0,np.sin(rx),np.cos(rx)]]);q=P@Ry.T@Rx.T;d=np.stack([cx+q[:,0]*f/(f+q[:,2]),cy+q[:,1]*f/(f+q[:,2])],1).astype(np.float32)
    M=cv2.getPerspectiveTransform(np.array([[0,0],[w,0],[w,h],[0,h]],np.float32),d);fl=cv2.INTER_AREA if sc_<.7 else cv2.INTER_LINEAR
    # antialias by drawing at 2x and shrinking
    S=np.diag([2.,2.,1.]);a=cv2.warpPerspective(o,S@M,(2*W,2*H),flags=cv2.INTER_LINEAR);c=cv2.warpPerspective(im*o[...,None],S@M,(2*W,2*H),flags=cv2.INTER_LINEAR);a=cv2.resize(a,(W,H),interpolation=cv2.INTER_AREA);c=cv2.resize(c,(W,H),interpolation=cv2.INTER_AREA)
    cam=Cam((0,0,30),(0,0,0),40,W=W,H=H);buf,Z=lines_buffer(cam,[motes((-14,-22,-12),(14,22,10),t+3,150,17,e=.5,size=.05)]);y_,x_=grid(W,H);g=np.exp(-(((x_-cx)/520)**2+((y_-cy)/800)**2))[...,None]*np.array([.17,.105,.035],np.float32)*(.6+.4*e)
    X=compose(buf,background(W,H,(.016,.016,.020),(.030,.024,.018))+g);sd=cv2.GaussianBlur(cv2.resize(a,(W//4,H//4)),(0,0),9);sd=cv2.resize(sd,(W,H))[...,None];X=X*(1-.55*sd);gl=cv2.GaussianBlur(cv2.resize(np.clip(cv2.warpPerspective((o-i1),M,(W,H)),0,1),(W//2,H//2)),(0,0),6);X=X+cv2.resize(gl,(W,H))[...,None]*np.array([.9,.62,.24],np.float32)*1.1
    return X*(1-a[...,None])+c
# ---------------------------------------------------------------- end card
@cache
def logo(sz=440):
    im=Image.open('/home/claude/vid/logo_disc.png').convert('RGBA').resize((sz,sz),Image.LANCZOS);return np.asarray(im,np.float32)/255
def end_frame(t,D):
    m,l,p=link();N=26;R=N*p/(2*np.pi);cam=Cam((1.4*np.sin(t*.5),-11.0+.4*np.cos(t*.4),79-1.1*t),(0,-11.0,0),38,W=W,H=H);O=[];a0=np.radians(-6*t)
    for i in range(N):
        a=a0+2*np.pi*i/N;X=np.array([-np.sin(a),np.cos(a),0]);Y=np.array([np.cos(a),np.sin(a),0]);tw=np.radians(45 if i%2 else -45);Zv=np.array([0,0,1.]);Y2=np.cos(tw)*Y+np.sin(tw)*Zv;M=np.eye(4);M[:3,:3]=np.stack([X,Y2,np.cross(X,Y2)],1);M[:3,3]=Y*R;sh=np.exp(-((((i/N-t*.33)%1)-.5)/.05)**2);O.append(m.moved(M).style(e=1.25+1.1*sh,w=2.2));O.append(l.moved(M).style(e=.35))
    ry=[];
    for k in range(48):
        a=2*np.pi*k/48+.02*t;r1=[8.3,7.5,8.9,7.5][k%4];ry.append(np.array([[6.6*np.cos(a),6.6*np.sin(a),0],[r1*np.cos(a),r1*np.sin(a),0]]))
    O+=[Lines(ry,color=GOLD,e=.8,w=1.8),motes((-20,-32,-14),(20,30,14),t,300,9,e=.5,size=.045),sky(cam,t,.7)];c=cam.proj(np.zeros((1,3),np.float32))[0];buf,Z=lines_buffer(cam,O);x=compose(buf,bgd(cam,[((0,0,0),14,(.22,.135,.045))]))
    e=1-(1-np.clip((t-.05)/.5,0,1))**3;s=int(lerp(300,452,e)/2)*2;L=cv2.resize(logo(1024),(s,s),interpolation=cv2.INTER_AREA);X0,Y0=int(c[0]-s/2),int(c[1]-s/2);A=L[...,3:]*min(e*1.4,1);r=x[Y0:Y0+s,X0:X0+s];r*=1-A;r+=L[...,:3]*A
    line(x,['Golden Chain'],540,990,'c',132,[fade(t,.35,99,.4)],[(255,238,198)]);line(x,['The Bible, with the saints beside you'],540,1160,'m',38,[fade(t,.7,99,.4)*.95],[(236,224,196)])
    line(x,['PART 1  ·  THE BIBLE'],540,1245,'b',36,[fade(t,.95,99,.4)],[GLD]);line(x,['Next: the daily Mass'],540,1300,'m',34,[fade(t,1.2,99,.4)*.85],[(226,212,178)]);return x
# ---------------------------------------------------------------- frame
def raw(j,T):
    n,fn,a,b=SH[j];t=T-a;D=b-a
    if n=='phone':return phone_frame(max(t,0),D),{},None
    if n=='end':return end_frame(max(t,0),D),{},None
    sc.CW,sc.CH=W,H;cam,O,o=fn(max(t,0),D);buf,Z=lines_buffer(cam,O,bias=o.get('bias',.004));return compose(buf,o['bg']),o,cam
def frame(i):
    T=i/FPS;j=max(k for k,s in enumerate(SH) if s[2]<=T);x,o,cam=raw(j,T)
    for d in(-1,1):
        k=j+d
        if 0<=k<len(SH):
            edge=SH[j][2] if d<0 else SH[j][3];q=abs(T-edge)
            if q<XF:y,o2,c2=raw(k,T);w=.5+.5*q/XF;x=x*w+y*(1-w)
    x=x.copy();
    if T<.25:x*=.35+.65*T/.25
    if T>58.2:x*=np.clip((58.65-T)/.45,0,1)
    tags(x,T,o,cam);captions(x,T);return finish(x,i)
if __name__=='__main__':
    m=sys.argv[1]
    if m=='t':
        ims=[]
        for t in sys.argv[2].split(','):a=time.time();ims.append(cv2.resize(frame(int(round(float(t)*30))),(540,960),interpolation=cv2.INTER_AREA));print(t,round(time.time()-a,2))
        cv2.imwrite(sys.argv[3],np.hstack(ims)[...,::-1])
    elif m=='r':
        a,b,out=int(sys.argv[2]),int(sys.argv[3]),sys.argv[4];p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r','30','-i','-','-c:v','libx264','-preset','medium','-crf','15','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-g','30','tmp_'+out],stdin=subprocess.PIPE);t=time.time()
        for i in range(a,b):
            p.stdin.write(frame(i).tobytes())
            if (i-a)%60==0:print(out,i-a,'/',b-a,round(time.time()-t),flush=True)
        p.stdin.close();r=p.wait();assert r==0;os.rename('tmp_'+out,out);print('ok',out,round(time.time()-t),flush=True)
