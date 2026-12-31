# the whole of Part 2 as an anime film: animated scenes, light, words, sound
import sys,os,subprocess,time;sys.path.insert(0,'/home/claude/vid/art')
import clip as K
from clip import *
M=K.M;E=M._e;END=M.END
@functools.lru_cache(3)
def frames(n):return np.load(f'clips/{n}.npy',mmap_mode='r')
@functools.lru_cache(12)
def flow(n,i,r=False):
    f=frames(n);g=lambda k:cv2.cvtColor(cv2.resize(np.asarray(f[k]),(270,480),interpolation=cv2.INTER_AREA),cv2.COLOR_RGB2GRAY);d=cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM);a,b=(g(i+1),g(i)) if r else (g(i),g(i+1));w=d.calc(a,b,None);return cv2.GaussianBlur(w,(0,0),1.2)
def clip_(n,q,zoom=1.,c=(540,900),pan=(0,0),hold=False):
    """moment q (0..1) of an animated scene, with movement worked out between its drawings"""
    f=frames(n);N=len(f);p=float(np.clip(q,0,1))*(N-1);i=min(int(p),N-2);a=p-i;h,w=f.shape[1:3];s=w/W;z=1/max(zoom,1e-3);X=(c[0]+(xx-c[0])*z+pan[0])*s;Y=(c[1]+(yy-c[1])*z+pan[1])*h/H;g=lambda im,x,y:cv2.remap(np.asarray(im),x.astype(np.float32),y.astype(np.float32),cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE).astype(np.float32)/255
    if a<.04:return g(f[i],X,Y)
    if a>.96:return g(f[i+1],X,Y)
    F0=flow(n,i);F1=flow(n,i,True);r=lambda v:cv2.remap(v,(X*270/w).astype(np.float32),(Y*480/h).astype(np.float32),cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
    A=r(F0);B=r(F1);sx,sy=w/270,h/480;I0=g(f[i],X-a*A[...,0]*sx,Y-a*A[...,1]*sy);I1=g(f[i+1],X-(1-a)*B[...,0]*sx,Y-(1-a)*B[...,1]*sy)
    # where the two guesses disagree, take the nearer drawing instead of a double picture
    d=np.abs(I0-I1).max(2);d=cv2.GaussianBlur(d,(0,0),3);wt=np.clip(a+(.5-a)*0,0,1);k=np.clip((d-.10)/.14,0,1);wa=wt*(1-k)+(1. if a>.5 else 0.)*k;return I0*(1-wa[...,None])+I1*wa[...,None]
# captions: the same words and times, but easier to read over bright pictures
_ms=open('/home/claude/vid/e2/make3.py').read();_cs=_ms[_ms.index('def captions('):_ms.index('\ndef tag(')]
for _a,_b in(("yy=1400 if","yy=1075 if k=='bread' else 1400 if"),("(.38+.62*float","(_lo(k)+(1-_lo(k))*float"),("(.72 if k in('you2','you1') else .55 if k=='q2' else .45)*f","(.82 if k=='ans' else .72 if k in('you2','you1') else .66 if k=='q2' else .58)*f")):assert _cs.count(_a)==1;_cs=_cs.replace(_a,_b)
M.__dict__['_lo']=lambda k:.62 if k=='ans' else .46;exec(_cs,M.__dict__)
_ts=_ms[_ms.index('def tags('):_ms.index('# ----',_ms.index('def tags('))];assert _ts.count("tg('world',.65,.35")==1;exec(_ts.replace("tg('world',.65,.35",f"tg('world',.65,{M._e['book']-36.02:.3f}"),M.__dict__)   # the date goes away before the chalice is lifted
_gr=np.random.default_rng(3);_G=[(lambda g:cv2.GaussianBlur(g,(0,0),.7)*1.5)(_gr.normal(0,1,(H,W,1)).astype(np.float32)).reshape(H,W,1) for _ in range(6)]
U=lambda t,a,b:float(np.clip((t-a)/(b-a),0,1))
exec(open('shots.py').read())
def raw(t):
    j=max(k for k,s in enumerate(SH) if s[1]<=t+1e-6);n,a,fn,fade=SH[j];b=SH[j+1][1] if j+1<len(SH) else END;x=fn(t,a,b)
    if j and fade and t<a+fade:p=SH[j-1];w=ease((t-a)/fade);x=p[2](a-1e-3,p[1],a)*(1-w)+x*w
    return x,n
def frame(i):
    t=i/30;x,n=raw(t);x=np.clip(np.nan_to_num(x),0,3).astype(np.float32);x=screen(x,halation(x,.14,.80));x=(x-.5)*1.04+.5;a=np.clip(x,0,None);a=np.where(a>.92,.92+.08*(1-np.exp(-(a-.92)/.08)),a).astype(np.float32)
    if n not in('phone','end'):a*=1-.24*(((xx/W-.5)*1.25)**2+((yy/H-.5)*1.15)**2)[...,None]
    if t<.25:a*=.25+.75*t/.25
    words_(a,t,n)
    if t>END-.5:a*=float(np.clip((END-t)/.5,0,1))
    a=a+_G[(i//2)%6]*.011*(1.1-np.clip(a,0,1));return (np.clip(a,0,1)*255+.5).astype(np.uint8)
if __name__=='__main__':
    N=int(round(END*30))
    if sys.argv[1]=='t':
        o=[]
        for q in sys.argv[2].split(','):a=time.time();o.append(cv2.resize(frame(int(round(float(q)*30))),(540,960),interpolation=cv2.INTER_AREA));print(q,round(time.time()-a,2),flush=True)
        cv2.imwrite(sys.argv[3],np.hstack(o)[...,::-1])
    else:
        a,b,out=int(sys.argv[2]),min(int(sys.argv[3]),N),sys.argv[4];p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r','30','-i','-','-c:v','libx264','-preset','veryfast','-crf','12','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-g','30','tmp_'+out],stdin=subprocess.PIPE);t=time.time()
        for i in range(a,b):
            p.stdin.write(frame(i).tobytes())
            if (i-a)%60==0:print(out,i-a,'/',b-a,round(time.time()-t),flush=True)
        p.stdin.close();assert p.wait()==0;os.rename('tmp_'+out,out);print('ok',out,flush=True)
