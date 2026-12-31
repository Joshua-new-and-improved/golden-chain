# moving test in the new anime look: from the closed door to "in my heart", with the sound of Part 2
import sys,os,subprocess,time;sys.path.insert(0,'/home/claude/vid/art')
from mov import *
cw=os.getcwd();os.chdir('/home/claude/vid/e2');sys.path.insert(0,'/home/claude/vid/e2');import make3 as M;os.chdir(cw)
_sh0=M.shade;M.shade=lambda x,a,b,k:_sh0(x,a,b,k*.62)
import functools;cache=functools.lru_cache(None)
C0,C1=16.70,33.75;BU=19.065;TH=31.669;KN=(16.995,17.335)
P=lambda x,y:(x*3.025-65,y*3.025-115)   # from the 400 px overview to frame pixels
WARM=np.array([1.,.80,.50],np.float32)
@cache
def pic(n,**k):return Pic(n,**k)
def shake(t,a,f=17,s=0):return a*np.array([np.sin(f*t*2.1+s)+.5*np.sin(f*t*3.7+1),np.cos(f*t*1.9+s)+.5*np.sin(f*t*4.3+2)])
def bump(t,a,d):return np.exp(-max(t-a,0)/d)*(t>=a)
@cache
def door_():return Pic('door_11')
@cache
def judge_():return Pic('judge_31').layers(lambda d,y,x:smooth(.10,.16,d))
@cache
def face_():return Pic('face_31').layers(lambda d,y,x:smooth(.05,.12,d))
@cache
def heart_():return Pic('heart_22').layers(lambda d,y,x:smooth(.10,.20,d))
def s_door(t):
    if t<BU:
        p=pic(CD);u=(t-C0)/(BU-C0);k=sum(bump(t,q,.10) for q in KN);sh=shake(t,9*k);z=lerp(1.0,1.09,u)+.012*k
        x=p.draw(zoom=z,c=(540,1000),cam=(lerp(-8,8,u),0),dx=sh[0],dy=sh[1]);l=np.clip((x.max(2)-.45)/.5,0,1)[...,None]
        f=1+.10*np.sin(23*t)+.07*np.sin(41*t)-.35*np.clip(np.sin(9.5*t+1),.75,1)*np.clip(u*1.6,0,1);x=x*(.60+.08*u)+x*l*(.35*f+.12*u+.25*k);x=screen(x,rays(x,DP,t,k=.55+.35*u,thr=.55,seed=2));ck=(np.exp(-np.abs(xx-552)/(2.2+3.*u))+.30*np.exp(-np.abs(xx-552)/46.))*smooth(760,900,yy)*smooth(1770,1700,yy)*f;x=x+(ck*(.35+.9*u+.8*k))[...,None]*np.array([1.,.78,.42],np.float32);x=dust(x,t,80,3,k=.5);x=dust(x,t,int(60*k)+1,5,k=.7*k,v=(4,60));return x*float(ease((t-C0)/.35))
    p=door_();q=t-BU;u=q/(M._e['judge']-BU);e=float(np.exp(-q/.16));sh=shake(t,16*np.exp(-q/.22));sky=p.mask(lambda d,y,x:cv2.erode(((d<.10)&(y<640)).astype(np.float32),np.ones((49,49),np.uint8)));fl=p.mask(lambda d,y,x:smooth(560,480,y)*0+((d>.12)&(d<.5)&(y>640)&(y<1000)&(x<620)&(x>150)));fl=blur(fl.astype(np.float32),26)
    wx,wy=wind(t,fl,9,1.1);x=p.draw(zoom=lerp(1.13,1.03,ease(u*.9+.1)),c=(520,900),cam=(lerp(-16,14,u),lerp(10,-6,u)),dx=wx+sh[0],dy=wy+sh[1],flow=(-14,3,blur(sky,14),3.2),t=t);f=1+.05*np.sin(19*t)
    x=screen(x,rays(x,P(168,196),t,k=.62*f,thr=.62,seed=4));x=screen(x,glow(P(168,196),330,WARM,.20*f));x=dust(x,t,120,7,k=.65,v=(-20,-30),big=.16);fl_=float(np.clip(e*1.15,0,1));x=x*(1-fl_)+np.array([1.06,1.0,.90],np.float32)*fl_;return x
def s_judge(t):
    p=judge_();a=M._e['judge'];u=(t-a)/(M._e['face']-a);sky=blur(p.mask(lambda d,y,x:(d<.14)*smooth(1150,900,y)),14);pur=p.mask(lambda d,y,x:(d>.1)*1.);im=cv2.remap(p.im,xx+p.ox,yy+p.oy,1);pm=((im[...,2]>im[...,1]*1.22)&(im[...,2]>.12)).astype(np.float32);pm=blur(pm*(yy<1000)*(yy>420),16)
    wx,wy=wind(t,pm,10,.8);x=p.draw(zoom=lerp(1.02,1.12,ease(u)),c=(600,560),cam=(lerp(18,-16,u),lerp(-26,10,u)),dy=lerp(-15,-104,ease(u))+wy,dx=wx,flow=(16,-3,sky,3.4),t=t);x=screen(x,rays(x,(560,470),t,k=.55,thr=.66,seed=9));x=dust(x,t,120,11,k=.6,v=(12,-22),big=.14);return x
def sunburst(c,r0,r1,t,k,n=72):
    """the sun of our logo as a halo of fine gold rays"""
    X=xx-c[0];Y=yy-c[1];r=np.hypot(X,Y);a=np.arctan2(Y,X)+.02*np.sin(t);v=a*n/(2*np.pi);i=np.floor(v+.5);d=np.abs(v-i)*2*np.pi/n*r;L=np.where(i.astype(int)%2==0,1.,.72);w=2.1;e=r1*L*k+r0*(1-k);m=np.clip(w+.5-d,0,1)*smooth(r0-1,r0+1,r)*np.clip((e-r)/3,0,1);g=(np.arctan2(Y,X)/(2*np.pi)*360*k>-1);ring=np.clip(3.2-np.abs(r-r0+16),0,1)+.8*np.clip(1.8-np.abs(r-r0+30),0,1);tw=.75+.35*np.sin(a*9+t*3.)+.25*np.sin(a*23-t*4.7);return (np.maximum(m,ring*k)*tw).astype(np.float32)
@cache
def icon_():
    p=pic('icong_52');im=cv2.remap(p.im,xx+p.ox,yy+p.oy,1);r=cv2.remap(p.raw,xx+p.ox,yy+p.oy,1);p.D=blur(p.D,16);hs=cv2.cvtColor(im,cv2.COLOR_RGB2HSV);l=im.mean(2);sd=np.sqrt(np.maximum(blur(l*l,9)-blur(l,9)**2,0));g=smooth(.40,.62,hs[...,1])*smooth(.34,.60,hs[...,2])*smooth(30,37,hs[...,0])*smooth(62,54,hs[...,0])*smooth(.045,.10,sd);gc=np.full((H,W),cv2.GC_PR_BGD,np.uint8);gc[(r>.47)&(yy>300)]=cv2.GC_PR_FGD;gc[(r>.60)&(yy>300)]=cv2.GC_FGD;hd=(l<.24)&(np.abs(xx-551)<300)&(yy>330)&(yy<830);gc[cv2.morphologyEx(hd.astype(np.uint8),cv2.MORPH_OPEN,np.ones((7,7),np.uint8))>0]=cv2.GC_FGD;gc[yy<300]=cv2.GC_BGD;gc[(np.abs(xx-551)>330)&(yy<800)]=cv2.GC_BGD;sm=cv2.resize((im*255).astype(np.uint8),(W//2,H//2),interpolation=cv2.INTER_AREA);gs=cv2.resize(gc,(W//2,H//2),interpolation=cv2.INTER_NEAREST);cv2.grabCut(sm,gs,None,np.zeros((1,65)),np.zeros((1,65)),4,cv2.GC_INIT_WITH_MASK);fig=((gs==1)|(gs==3)).astype(np.uint8);fig=cv2.morphologyEx(cv2.morphologyEx(fig,cv2.MORPH_OPEN,np.ones((5,5),np.uint8)),cv2.MORPH_CLOSE,np.ones((15,15),np.uint8));lb,no,st,_=cv2.connectedComponentsWithStats(fig)[0:1]+cv2.connectedComponentsWithStats(fig)[1:4];fig=(no==1+st[1:,4].argmax()).astype(np.float32);fig=blur(cv2.resize(fig,(W,H),interpolation=cv2.INTER_LINEAR),2);gr=np.random.default_rng(1);n=[cv2.resize(gr.uniform(0,1,(H//13+2,W//13+2)).astype(np.float32),(W,H),interpolation=cv2.INTER_CUBIC) for _ in range(2)]
    q=g*(1-fig);K=[];c=q.copy()
    for _ in range(26):   # places for small gleams: the brightest bits of gold, well apart
        k=int((c*l+gr.uniform(0,.12,c.shape)*(c>.5)).argmax());y,x=divmod(k,W);K.append((x,y,gr.uniform(0,6.28),gr.uniform(.5,1.1)));cv2.circle(c,(x,y),95,0,-1)
    return p,g.astype(np.float32),fig.astype(np.float32),n,K,l
@cache
def hair_():
    p=icon_()[0];im=cv2.remap(p.im,xx+p.ox,yy+p.oy,1);return blur(((im.max(2)<.30)&(np.abs(xx-551)<290)&(yy>330)&(yy<830)).astype(np.float32)*np.clip((np.hypot((xx-530)/1.0,(yy-570)/1.15)-105)/90,0,1),8)
@cache
def env_():
    import soundfile as sf
    v,sr=sf.read('/home/claude/vid/tts2/vo3.wav');h=int(sr*.02);e=np.array([np.sqrt((v[i:i+h]**2).mean()) for i in range(0,len(v)-h,h)]);e=np.convolve(e,np.ones(4)/4,'same');return e/np.percentile(e,97)
def mouth_(t):e=env_();return float(np.clip(np.interp(t/.02-1,np.arange(len(e)),e)*1.1-.12,0,1))
def s_face(t):
    a=M._e['face'];TI=24.80;b=M._e['heart']
    def A():
        p=face_();u=(t-a)/1.3;sky=blur(p.mask(lambda d,y,x:(d<.08)*smooth(1560,1350,y)),16);hair=blur(p.mask(lambda d,y,x:(d>.03)*smooth(760,620,y)*smooth(560,640,x)),12);wx,wy=wind(t,hair,8,1.0,.013);x=p.draw(zoom=lerp(1.03,1.09,u),c=(800,650),cam=(lerp(20,2,u),0),dx=wx,dy=wy,flow=(-20,0,sky,3.0),t=t);x=screen(x,rays(x,(620,220),t,k=.45,thr=.70,seed=5));x=dust(x,t,90,21,k=.6,v=(-26,-16),big=.12);g=np.exp(-((t-24.45)/.16)**2);return star(x,(833,592),150,k=.9*g,w=2.) if g>.02 else x
    def B():
        p,g,fig,n,K,l=icon_();u=(t-TI)/(b-TI);z=lerp(1.10,1.0,1-(1-np.clip((t-TI)/1.5,0,1))**3)+.045*u;c=(551,560);zz=1+(z-1)*.98;at=lambda a_,b_:(c[0]+(a_-c[0])*zz,c[1]+(b_-c[1])*zz);wx,wy=wind(t,hair_(),6,.7,.016);dy=wy-3.2*np.sin(2*np.pi*.33*t)*np.exp(-((xx-520)/330)**2-((yy-1000)/330)**2)
        bk=max(np.exp(-((t-25.02)/.055)**4),np.exp(-((t-26.22)/.06)**4),np.exp(-((t-27.45)/.06)**4))
        if bk>.02:
            for a_,b_ in((477,524),(580,532)):ex,ey=at(a_,b_);dy=dy-bk*21*np.exp(-((xx-ex)/36)**2)*smooth(ey-34,ey+4,yy)*(1-smooth(ey+11,ey+16,yy))
        mo=mouth_(t);mx_,my_=at(499,624);tl=.30*(xx-mx_)
        if mo>.03:dy=dy-mo*11*np.exp(-((xx-mx_)/46)**2)*smooth(my_+tl-1,my_+tl+2,yy)*np.exp(-np.clip(yy-my_-tl,0,999)/46)
        x=p.draw(zoom=z,c=c,cam=(lerp(-10,10,u),0),t=t,dx=wx,dy=dy)
        if mo>.03:
            v=(yy-my_-tl-mo*5.5)/(mo*6.+.6);h=(xx-mx_)/(26+8*mo);m_=np.clip(1.15-(v*v+h*h),0,1)[...,None]*min(1,mo*3);x=x*(1-m_)+np.array([.24,.085,.075],np.float32)*m_
        Z=lambda m:cv2.warpAffine(m,np.float32([[zz,0,c[0]*(1-zz)],[0,zz,c[1]*(1-zz)]]),(W,H),flags=cv2.INTER_LINEAR)
        g_=Z(g);f_=Z(fig);s=xx*.8+yy*.6;B1=np.exp(-((s-(-300+2700*((t-TI-.02)/1.25)))/150)**2)+.9*np.exp(-((s-(-300+2700*((t-26.25)/1.5)))/180)**2);tw=.5+.5*np.sin(6.28*(n[0]*2.4+t*.55+n[1]));lf=.10+.16*tw**3   # leaf gold is never still
        k=1-(1-np.clip((t-25.30)/.6,0,1))**3;hc=(551,545);S=sunburst(hc,318,560,t,k)*(1-f_) if k>0 else 0*g_
        if k>0:x=x*(1-.22*k*(1-f_)*np.exp(-((xx-hc[0])**2+(yy-hc[1])**2)/430**2))[...,None]
        # the gold leaf paints itself outward from his head
        R=lerp(210,1700,ease((t-TI+.05)/1.55));rr=np.hypot(xx-551,(yy-480)*.86)+85*n[1]+60*noise(21,120);ins=np.maximum(1-smooth(R-50,R+25,rr),f_)[...,None];x=x*ins+x*np.array([.10,.13,.23],np.float32)*(1-ins);ed=np.exp(-((rr-R+20)/60)**2)*(R<1650);x=screen(x,(ed*(1-f_)*(.25+1.0*g_))[...,None]*np.array([1.,.80,.38],np.float32));g_=g_*ins[...,0]
        x=screen(x,((lf+B1*(.45+.55*tw)*.85)*g_*(.35+.9*Z(l)))[...,None]*np.array([1.,.84,.46],np.float32));x=screen(x,glow(hc,400,(1.,.74,.32),.34*k)*(1-f_)[...,None]);x=screen(x,(S*.95)[...,None]*np.array([1.,.86,.50],np.float32))
        for (a_,b_,ph,sp) in K:
            e=max(0,np.sin(1.9*sp*t+ph))**14+.9*float(np.exp(-((a_*.8+b_*.6-(-300+2700*((t-TI-.02)/1.25)))/120)**2))
            if e>.05:X=np.array([c[0]+(a_-c[0])*zz,c[1]+(b_-c[1])*zz]);h=46;Y0,Y1,X0,X1=max(int(X[1])-h,0),min(int(X[1])+h,H),max(int(X[0])-h,0),min(int(X[0])+h,W);dx=np.abs(xx[Y0:Y1,X0:X1]-X[0]);dy=np.abs(yy[Y0:Y1,X0:X1]-X[1]);m=np.exp(-dx/9-(dy/1.5)**2)+.8*np.exp(-dy/7-(dx/1.4)**2);x[Y0:Y1,X0:X1]=screen(x[Y0:Y1,X0:X1],(min(e,1)*m)[...,None]*np.array([1.,.93,.72],np.float32))
        x=dust(x,t,60,31,k=.5,v=(4,-24),big=.10);return x
    if t<TI-.10:return A()
    if t<TI+.14:   # the light runs across and leaves gold behind
        q=(t-TI+.10)/.24;e=-200+1500*q;s=xx+.35*(yy-900);m=smooth(-90,90,e-s)[...,None];return A()*(1-m)+B()*m+(np.exp(-((s-e)/95)**2)*1.6)[...,None]*np.array([1.,.82,.46],np.float32)
    return B()
@cache
def wing_():
    p=heart_();im=cv2.remap(p.im,xx+p.ox,yy+p.oy,1);b=((im.max(2)>.80)&(im[...,1]>.62)&(yy<900)).astype(np.uint8);return np.clip(blur(cv2.dilate(b,np.ones((31,31),np.uint8)).astype(np.float32),18),0,1)
@cache
def pages():
    g=np.random.default_rng(12);n=26;return [dict(t0=28.0+1.7*g.random(),an=g.uniform(0,6.28),r=g.uniform(420,1050),h=g.uniform(-1250,250),s=g.uniform(.45,1.25),w=g.uniform(.5,1.1),a=g.uniform(0,6.28,3),v=g.uniform(-2.4,2.4,3),x=page_tex(i),e=g.uniform(0,.35)) for i in range(n)]
def s_heart(t):
    p=heart_();a=M._e['heart'];u=(t-a)/(33.6-a);HP=np.array(P(176,498));sky=blur(p.mask(lambda d,y,x:(d<.10)*1.),16);hair=blur(p.mask(lambda d,y,x:(d>.1)*smooth(1080,960,y)*smooth(700,780,y)),10);wx,wy=wind(t,hair,6,.9,.014);cl=blur(p.mask(lambda d,y,x:(d>.1)*smooth(1100,1300,y)*(smooth(480,300,x)+smooth(620,760,x))),20);vx,vy=wind(t,cl,5,.6,.008,2)
    z=lerp(1.0,1.10,ease(u));pr=float(np.clip((t-(TH-1.3))/1.3,0,1));k=float(ease((t-TH)/.35));beat=1+.35*max(0,np.sin((t-TH)*2*np.pi*1.15))**6 if t>TH else 1.
    fi=blur(np.exp(-((xx-HP[0])**2/170**2+(yy-HP[1])**2/230**2)).astype(np.float32),2);fx=fi*(5*np.sin(yy*.045-t*13)+3*np.sin(yy*.09-t*21+xx*.03))
    x=p.draw(zoom=z,c=(500,1050),cam=(lerp(14,-14,u),lerp(-20,6,u)),dy=lerp(-40,0,ease(u*1.5))+wy+vy,dx=wx+vx+fx,flow=(18,-5,sky*(1-wing_()),3.4),t=t);hp=HP+(HP-[500,1050])*(z-1)*.98-np.array([0,lerp(-40,0,ease(u*1.5))])
    f=1+.10*np.sin(17*t)+.07*np.sin(31*t+1);x=screen(screen(x,glow(hp,170,(1.,.70,.32),(.14+.26*pr+.42*k)*f*beat)),glow(hp,600,(1.,.52,.22),(.05+.12*pr+.22*k)*f*beat));x=screen(x,rays(x,(560,1700),t,k=.30,thr=.72,seed=6))
    L=[]
    for q in pages():
        if t<q['t0']:continue
        te=TH-.55-q['e'];g=float(np.clip((t-te)/(.55+q['e']*.9),0,1));g=g**2.2;b=float(ease((t-q['t0'])/.5));an=q['an']+q['w']*(t-28)+2.6*g;R=q['r']*(1-g);d=np.sin(an);c=np.array([540+R*np.cos(an),1000+q['h']+70*np.sin(.9*t+q['an'])-60*(t-28)]);c=c*(1-g)+hp*g;s=q['s']*(1+.55*d)*(1-.88*g);A=q['a']+q['v']*(t-28)*(1+1.5*g);L.append((d,c,s,A,b*(1-smooth(.93,1.,g)),q['x'],g))
    for d,c,s,A,b,X,g in sorted(L,key=lambda q:q[0]):
        if b>.01 and s>.03:page(x,X,c,s*1.05,A[0],A[1],A[2],lit=.80+.75*g+.25*max(0,-d),alpha=b,blurpx=3.2*max(0,s-1.35)*2)
    x=dust(x,t,130,41,k=.7,v=(10,-34),big=.14)
    if k>0:x=star(x,hp,lerp(120,360,min(1,(t-TH)/.5))*beat,k=.95*k*beat*float(np.exp(-max(t-TH-.4,0)/2.2)*.6+.4),w=2.6);e=float(np.exp(-(t-TH)/.20));x=screen(x,glow(hp,820,(1.,.80,.48),.55*e))
    return x
def scene(t):
    E=M._e
    if t<E['judge']:return s_door(t)
    if t<E['face']:return s_judge(t)
    if t<E['heart']:return s_face(t)
    return s_heart(t)
XF={'judge':.13,'heart':.17}
def frame(i):
    t=C0+i/30;x=scene(t)
    for k,d in XF.items():
        b=M._e[k]
        if b<=t<b+d:w=(t-b)/d;y=scene(b-.001) if k!='judge' else s_door(t-0*d-.0) if t<b else s_door(b-.001);x=y*(1-w)+x*w
    x=np.clip(x,0,3).astype(np.float32);x=screen(x,halation(x,.15,.78));x=(x-.5)*1.05+.5;x=np.clip(np.nan_to_num(x),0,None)
    x=x.astype(np.float32);x=1-(1-np.clip(x,0,1)) if False else x
    a,b=(x if x.dtype==np.float32 else x.astype(np.float32)),t
    a=np.where(a>.92,.92+.08*(1-np.exp(-(a-.92)/.08)),a).astype(np.float32)
    v=1-.24*(((xx/W-.5)*1.25)**2+((yy/H-.5)*1.15)**2)[...,None];a*=v
    M.captions(a,t,y=1500) if not BU-.02<t<M._e['judge'] else 0;M.tags(a,t)
    a*=float(1-ease((t-(C1-.55))/.5));a+=_G[(i//2)%6]*.011*(1.1-np.clip(a,0,1));return (np.clip(a,0,1)*255+.5).astype(np.uint8)
from mov import _g as _G
CD='cdoor_42';DP=(552,1300)
if __name__=='__main__':
    N=int(round((C1-C0)*30))
    if sys.argv[1]=='t':
        o=[]
        for q in sys.argv[2].split(','):a=time.time();o.append(cv2.resize(frame(int(round((float(q)-C0)*30))),(540,960),interpolation=cv2.INTER_AREA));print(q,round(time.time()-a,2),flush=True)
        cv2.imwrite(sys.argv[3],np.hstack(o)[...,::-1])
    else:
        a,b,out=int(sys.argv[2]),min(int(sys.argv[3]),N),sys.argv[4];p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r','30','-i','-','-c:v','libx264','-preset','veryfast','-crf','12','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-g','30','tmp_'+out],stdin=subprocess.PIPE);t=time.time()
        for i in range(a,b):
            p.stdin.write(frame(i).tobytes())
            if i%60==0:print(out,i-a,'/',b-a,round(time.time()-t),flush=True)
        p.stdin.close();p.wait();os.rename('tmp_'+out,out);print('ok',out)
