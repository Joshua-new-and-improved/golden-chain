# Part 2, sound: orchestra (recorded samples), real choir, real field recordings, new narrator. Timed from tl.json
import json,sys,numpy as np,soundfile as sf,librosa
from scipy.signal import fftconvolve,butter,sosfilt,sosfiltfilt,resample_poly
from gm import Part,nn
SR=48000;TL=json.load(open('/home/claude/vid/e2/tl.json'));S={k:v for k,v in TL['edge'].items()};W={o['k']:o for o in TL['lines']};D=TL['end'];N=int(D*SR);g=np.random.default_rng(5);R='/home/claude/vid/snd/raw/'
def bus():return np.zeros((N+SR*8,2),np.float32)
BUS={k:bus() for k in('mus','fx','amb','chant')};WET={k:bus() for k in BUS}
_c={};import os;BX=float(os.environ.get('BX','1'));WX=float(os.environ.get('WX','1'));TX=float(os.environ.get('TX','1'))
def raw(n,a=None,b=None,semi=0.,mono=False):
    """recording n from a to b seconds, optionally repitched"""
    k=(n,)
    if k not in _c:x,_=librosa.load(R+n+'.mp3',sr=SR,mono=False);x=np.atleast_2d(x);_c[k]=(np.vstack([x,x]) if len(x)==1 else x[:2]).T.astype(np.float32)
    x=_c[k];x=x[int((a or 0)*SR):int(b*SR) if b else None]
    if semi:x=np.stack([librosa.resample(x[:,i],orig_sr=SR*2**(semi/12),target_sr=SR) for i in(0,1)],1)
    if mono:x=np.repeat(x.mean(1,keepdims=True),2,1)
    return x.copy()
def filt(x,lo=None,hi=None,o=2):
    if lo:x=sosfilt(butter(o,lo,'high',fs=SR,output='sos'),x,axis=0)
    if hi:x=sosfilt(butter(o,hi,'low',fs=SR,output='sos'),x,axis=0)
    return x.astype(np.float32)
def fades(x,i=.005,o=.05):
    n=len(x);a=min(int(i*SR),n//2);b=min(int(o*SR),n//2);x=x.copy()
    if a:x[:a]*=(np.sin(np.linspace(0,np.pi/2,a))**2)[:,None]
    if b:x[-b:]*=(np.cos(np.linspace(0,np.pi/2,b))**2)[:,None]
    return x
def norm(x,pk=1.):return x*(pk/max(abs(x).max(),1e-6))
def rms(x,v=.1):return x*(v/max(float(np.sqrt((x**2).mean())),1e-6))
def onset(x,th=.15):
    e=abs(x).max(1);i=np.flatnonzero(e>th*e.max());return int(i[0]) if len(i) else 0
def put(b,x,at,v=1.,wet=.0,pan=0.,sync=False):
    """sync: the loud moment of x (its first attack) falls on `at`"""
    i=int(at*SR)-(onset(x) if sync else 0)
    if i<0:x=x[-i:];i=0
    x=x[:len(BUS[b])-i]*v
    if pan:x=x*[np.cos((pan+1)*np.pi/4)*1.414,np.sin((pan+1)*np.pi/4)*1.414]
    BUS[b][i:i+len(x)]+=x.astype(np.float32)
    if wet:WET[b][i:i+len(x)]+=(x*wet).astype(np.float32)
def loop(x,L,xf=.6):
    n=int(L*SR);f=int(xf*SR);o=np.zeros((n+len(x),2),np.float32);i=0
    while i<n:o[i:i+len(x)]+=fades(x,xf if i else .01,xf);i+=len(x)-f
    return o[:n]
def curve(x,pts):
    t=np.arange(len(x))/SR;return x*np.interp(t,[p[0] for p in pts],[p[1] for p in pts])[:,None].astype(np.float32)
E=S;A=lambda k,i=0:W[k]['w'][i][1];END=lambda k:W[k]['b']
# =========================================================== orchestra
P={}
def part(k,prog,pan=0.,wet=.3,v=1.):P[k]=(Part(prog,0,pan,k),wet,v);return P[k][0]
bass=part('bass',43,.15,.22,1.15);cel=part('cel',42,.28,.30,.80);low=part('low',48,.1,.30,1.05);hi=part('hi',48,-.25,.40,.95);slow=part('slow',49,0,.45,.85);trem=part('trem',44,-.1,.35,.9)
chr_=part('chr',52,0,.60,1.0);ooh=part('ooh',53,0,.60,.9);horn=part('horn',60,-.3,.45,.85);tbn=part('tbn',57,.25,.35,.75);harp=part('harp',46,-.35,.40,3.4);timp=part('timp',47,.1,.35,2.2);bell=part('bell',14,.2,.55,2.0);eh=part('eh',69,.12,.50,.80);oud=part('oud',24,-.2,.35,1.0);piz=part('piz',45,.0,.35,3.0);pia=part('pia',0,-.1,.45,2.6);cela=part('cela',8,.3,.55,3.6);spic=part('spic',48,.05,.22,1.0)
def ch(p,ns,a,b,v=70,rel=.0):
    for n in ns.split():p.note(n,a,b+rel,v+g.integers(-4,5))
def swell(p,*pts):p.swell(pts)
for p,_,_ in P.values():p.cc(0,11,100)
e=E
# --- hook: one breath of light, then the pull up into danger
h0,h1=0,e['fire'];ch(slow,'D3 A3 D4 F4',h0,h0+1.7,74);ch(ooh,'D4 A4 F4',h0,h0+1.7,66);bass.note('D2',h0,h1,78);ch(low,'D3 A3',h0+1.2,h1,70);ch(trem,'D4 F4 A4',h0+1.3,h1-.02,64);ch(trem,'Bb3 D4 F4',h0+2.4,h1-.02,72);ch(horn,'Bb2 F3',h0+2.4,h1-.05,74)
swell(trem,(0,20),(1.3,30),(h1-.1,122),(h1,30));swell(low,(0,40),(1.2,50),(h1-.1,120),(h1,90));swell(ooh,(0,60),(.7,100),(1.9,40));timp.note('D2',h1-.95,h1-.90,60);[timp.note('D2',h1-.9+.9*(i/13)**.9,h1-.88+.9*(i/13)**.9,40+5*i) for i in range(13)]
# --- fire: driving low strings
f0,f1=e['fire'],e['town'];bt=.326
H=[('D','D2 D3','D3 F3 A3','D F E D'),('Bb','Bb1 Bb2','D3 F3 Bb3','F D'),('G','G1 G2','D3 G3 Bb3','G Bb'),('A','A1 A2','C#3 E3 A3','A')]
n=int(round((f1-f0)/bt));sec=[0,8,13,17,n]
for q in range(4):
    a,b=f0+sec[q]*bt,min(f0+sec[q+1]*bt,f1);nm,bs,cs,_=H[q]
    for x in bs.split():bass.note(x,a,b-.03,86) if x==bs.split()[0] else low.note(x,a,b-.03,74)
    ch(low,cs,a,b-.02,64);ch(chr_,cs.replace('3','4'),a,b-.02,50 if q<3 else 66)
    root=nn(bs.split()[1]);pat=[0,0,12,0,7,0,12,7]
    for i in range(sec[q],min(sec[q+1],n)):t=f0+i*bt;spic.note(root+pat[i%8],t+g.uniform(-.006,.006),t+.13,98 if i%4==0 else 76);spic.note(root+pat[i%8]+12,t+.004,t+.12,70 if i%4==0 else 52);piz.note(root+pat[i%8],t,t+.15,84 if i%4==0 else 62)
for t,nt,l,v in((0,'D4',.95,74),(1.0,'F4',.62,78),(1.63,'E4',.95,74),(2.61,'D4',.62,80),(3.26,'F4',.95,84),(4.24,'G4',.62,86),(4.9,'A4',1.1,94)):
    if f0+t+l<f1+.1:horn.note(nt,f0+t,f0+t+l,v);horn.note(nn(nt)-12,f0+t,f0+t+l,v-12)
swell(spic,(f0,95),(f1-.8,118),(f1,60));swell(chr_,(f0,60),(f1-.6,110),(f1,40));swell(low,(f0,104),(f1-.5,118),(f1,50))
# --- town: night, a lonely reed over a held fifth, plucked low strings
t0,t1=e['town'],e['read'];bass.note('D2',t0,t1+.05,60);ch(slow,'D3 A3',t0,t1,50);ch(slow,'D4',t0+1.6,t1,40);swell(slow,(t0,40),(t0+1.4,92),(t1,60))
for t,nt,l in((.25,'A4',.75),(1.0,'Bb4',.22),(1.22,'A4',.45),(1.67,'G4',.22),(1.89,'F#4',.55),(2.44,'G4',.2),(2.64,'Eb4',.30),(2.94,'D4',1.1)):
    if t0+t<t1:eh.note(nt,t0+t,min(t0+t+l+.03,t1+.3),74)
swell(eh,(t0,50),(t0+.7,104),(t0+1.9,96),(t1,60))
for i,nt in enumerate(('D2','A2','D3','Eb3','D3','A2','F#2','A2','D3','A2')):
    t=t0+.1+i*.40
    if t<t1:oud.note(nt,t,t+1.1,66 if i%4==0 else 52)
# --- reading and bread: warm, harp, the choir of the Church
r0,r1,b1=e['read'],e['bread'],e['raid'];ch(slow,'F3 C4 F4 A4',r0,r1+.05,66);bass.note('F2',r0,r1,66);ch(slow,'Bb3 D4 F4',r1,b1,72);bass.note('Bb1',r1,b1,74);cel.note('A3',r0+.2,r0+1.3,66);cel.note('C4',r0+1.3,r1,70);cel.note('D4',r1,r1+1.0,80);cel.note('F4',r1+1.0,b1-.05,84);swell(slow,(r0,70),(r1,92),(b1-.35,112),(b1,20));swell(cel,(r0,70),(r1+.8,112),(b1,30))
for i,nt in enumerate('F3 A3 C4 F4 A4 C5 A4 F4 C4 A3 F3 C4'.split()):
    t=r0+.05+i*.21
    if t<r1:harp.note(nt,t,t+1.4,58+g.integers(-5,6))
for i,nt in enumerate('Bb2 F3 Bb3 D4 F4 Bb4 D5 F5 Bb5 F5 D5'.split()):
    t=r1+.05+i*.19
    if t<b1-.3:harp.note(nt,t,t+1.4,62+g.integers(-5,6))
tb=A('bread',2);bell.note('Bb4',tb,tb+3,70);bell.note('D5',tb+.02,tb+3,54);ch(chr_,'Bb3 D4 F4 Bb4',tb,b1-.05,58);swell(chr_,(r0,40),(tb,60),(b1-.4,104),(b1,10))
# --- the raid
bu=TL['burst'];j0,j1=bu,e['judge'];[p.note(x,j0,j0+1.15,v) for p,x,v in((tbn,'D2',118),(tbn,'A2',110),(tbn,'Eb3',104),(horn,'D3',112),(horn,'Eb3',108),(bass,'D1',118),(bass,'D2',112),(low,'D2',112),(low,'Eb3',104),(chr_,'D4',92),(chr_,'Eb4',88))];timp.note('D2',j0,j0+1,122)
bt2=.29;i=0
while j0+i*bt2<j1-.05:
    t=j0+i*bt2;nt=['D2','D2','Eb2','D2','D2','F2','Eb2','D2'][i%8]
    spic.note(nn(nt),t,t+.12,112 if i%4==0 else 92);spic.note(nn(nt)+12,t,t+.12,96 if i%4==0 else 78);piz.note(nn(nt)+12,t,t+.15,96 if i%4==0 else 74);i+=1
ch(trem,'D4 Eb4 Ab4',j0,j1+.15,92);swell(trem,(j0,118),(j0+.6,80),(j1-.1,124),(j1+.15,20));tbn.note('D2',j0+1.2,j1,96);tbn.note('Ab2',j0+1.2,j1,90)
# --- the court: a held low note and a slow drum
c0,c1=e['judge'],e['face'];bass.note('D2',c0,c1,74);bass.note('D1',c0,c1,60);ch(trem,'D4 Eb4',c0+.6,c1,44);swell(trem,(c0+.6,20),(c0+2.2,70),(c1-.3,96),(c1,10));cel.note('D3',c0+.1,c0+1.7,64);cel.note('Eb3',c0+1.7,c0+2.7,68);cel.note('D3',c0+2.7,c1-.2,64);swell(cel,(c0,40),(c0+1.6,92),(c1-.3,70),(c1,10))
t=c0+.02;i=0
while t<c1-.4:timp.note('D2',t,t+.5,92 if i%2==0 else 58);t+=[.30,1.05][i%2];i+=1
# --- his answer: almost nothing, then the harmony opens
a0,a1=e['face'],e['heart'];w0=A('ans',2);w1=A('ans',4);cel.note('D3',a0,w1,58);bass.note('D2',a0+.1,w1,50);ch(slow,'D3 A3',a0+.2,w1,40);bass.note('Bb1',w1,a1-.05,72);ch(slow,'D3 F3 Bb3 D4',w1,a1-.02,62);cel.note('F4',w1+.05,w1+.9,84);cel.note('E4',w1+.9,w1+1.3,80);cel.note('D4',w1+1.3,a1-.02,78);ch(chr_,'F3 Bb3 D4',w1+.2,a1-.05,46);swell(cel,(a0,40),(w1-.2,64),(w1+.7,116),(a1,50));swell(slow,(a0,30),(w1,60),(w1+.9,104),(a1,30));swell(chr_,(w1,20),(w1+1.,88),(a1,20))
# --- the words gather in his heart
q0,q1=e['heart'],e['world'];th=TL['th'];bass.note('A1',q0,th-.02,62);ch(trem,'A3 D4 E4',q0,th-.9,50);ch(trem,'A3 C#4 E4 G4',th-.9,th-.02,72);ch(trem,'A4 C#5 E5',th-.9,th-.02,60);swell(trem,(q0,20),(th-1.2,70),(th-.05,126),(th,10))
nts='A3 D4 E4 A4 D5 E5 A5 D6'.split();k=26
for i in range(k):t=q0+.25+(th-q0-.35)*(i/k)**.72;harp.note(nts[i%8],t,t+.9,40+int(46*i/k));cela.note(nts[(i*3)%8],t+.03,t+.6,30+int(40*i/k))
ch(slow,'F3 A3 C4 F4 A4',th,q1+.1,96);ch(chr_,'F3 A3 C4 F4 A4 C5',th,q1+.1,92);ch(horn,'F3 C4',th,q1+.1,88);bass.note('F1',th,q1,104);bass.note('F2',th,q1,96);ch(low,'F2 C3',th,q1,92);timp.note('F2',th,th+1,112);bell.note('F4',th,th+4,96);bell.note('C5',th+.01,th+4,76);ch(hi,'A4 C5 F5',th,q1+.1,82);swell(chr_,(q0,30),(th-.02,40),(th+.15,122),(q1,100));swell(slow,(th-.05,90),(th+.1,120),(q1,104));swell(hi,(th-.05,80),(th+.2,116),(q1,100))
# --- the whole world: F  C  Dm  Bb, wide melody, choir, drums
z0,z1=e['world'],e['book'];pr=[('F1 F2','F3 A3 C4 F4','C5'),('C2 C3','E3 G3 C4 E4','E5'),('D2 D3','F3 A3 D4 F4','F5'),('Bb1 Bb2','F3 Bb3 D4 F4','D5')];m=(z1-z0)/4
for q,(bs,cs,_) in enumerate(pr):
    a,b=z0+q*m,z0+(q+1)*m
    for x in bs.split():bass.note(x,a,b-.02,94)
    ch(low,cs,a,b-.01,82);ch(slow,cs,a,b+.05,80);ch(chr_,cs+' '+cs.split()[0].replace('3','5').replace('4','5'),a,b-.01,78);ch(horn,' '.join(cs.split()[:2]),a,b-.03,80);timp.note(bs.split()[1] if nn(bs.split()[1])<53 else bs.split()[0],a,a+.8,100);piz.note(nn(cs.split()[0])+12,a,a+.4,60)
    al=[nn(x)+12 for x in cs.split()]
    for i in range(int(m/.185)):t=a+i*.185;harp.note(al[[0,1,2,3,2,1][i%6]],t,t+.8,52+g.integers(-6,7))
for q_,nt in enumerate(('C5','E5','F5','D5')):bell.note(nt,z0+q_*m,z0+q_*m+3,78);bell.note(nn(nt)-12,z0+q_*m+.01,z0+q_*m+3,70)
for f,nt,l,v in((0,'C5',.62,96),(.62,'F5',.38,100),(1.0,'E5',.62,104),(1.62,'G5',.38,104),(2.0,'F5',.62,110),(2.62,'A5',.38,112),(3.0,'Bb5',.45,114),(3.45,'A5',.25,108),(3.7,'F5',.30,100)):
    a=z0+f*m;b=a+l*m;hi.note(nt,a,b+.03,v);hi.note(nn(nt)-12,a,b+.03,v-8);horn.note(nn(nt)-24,a,b,v-14)
swell(hi,(z0,76),(z0+1.5*m,104),(z0+3.2*m,122),(z1-.2,70),(z1,30));swell(chr_,(z0,84),(z0+3*m,120),(z1-.1,70),(z1,30));swell(slow,(z0,90),(z0+3*m,118),(z1,40));swell(low,(z0,90),(z0+3*m,118),(z1,50));swell(horn,(z0,80),(z0+3*m,112),(z1,40))
# --- the book: close and quiet, then turning towards the light
k0,k1=e['book'],e['phone'];mid=W['you2']['a']-.1;bass.note('D2',k0,mid,58);ch(slow,'D3 A3 D4',k0,mid,48);bass.note('Bb1',mid,k1-.02,66);ch(slow,'D3 F3 Bb3 D4',mid,k1-.02,60);ch(trem,'F4 Bb4',mid+.4,k1-.02,46);swell(slow,(k0,40),(k0+1,84),(mid,80),(k1-.05,118),(k1,40));swell(trem,(mid+.4,20),(k1-.05,110),(k1,10))
for t,ns,v in((.1,'D3 A3 F4',58),(.75,'A4',54),(1.4,'D3 G4',54),(2.0,'F4',52)):
    if k0+t<mid:ch(pia,ns,k0+t,k0+t+1.6,v)
for i,nt in enumerate('Bb2 F3 Bb3 D4 F4 Bb4 D5 F5'.split()):
    t=mid+.05+i*.17
    if t<k1-.1:pia.note(nt,t,t+1.,50+3*i);harp.note(nt,t+.01,t+1.,44+4*i)
# --- the app: light and moving
p0,p1=e['phone'],e['end'];pg=[('F2','F3 A3 C4 F4 A4 F4 C4 A3'),('C2','E3 G3 C4 E4 G4 E4 C4 G3'),('D2','F3 A3 D4 F4 A4 F4 D4 A3'),('Bb1','F3 Bb3 D4 F4 Bb4 F4 D4 Bb3')];m=(p1-p0)/4
for q,(bs,ar) in enumerate(pg):
    a,b=p0+q*m,p0+(q+1)*m;bass.note(bs,a,b-.02,68);ns=ar.split();ch(slow,' '.join(ns[:4]),a,b+.05,54);st=m/8
    for i,nt in enumerate(ns):t=a+i*st;piz.note(nt,t,t+.3,74 if i%4==0 else 60);pia.note(nt,t+.005,t+.7,46 if i%4==0 else 38);harp.note(nn(nt)+12,t+.01,t+.7,38)
swell(slow,(p0,60),(p0+2*m,84),(p1-.2,110),(p1,90))
# --- the end card
x0=e['end'];bass.note('F1',x0,D-.4,92);bass.note('F2',x0,D-.4,84);ch(slow,'F3 A3 C4 F4 A4',x0,D-.5,84);ch(chr_,'F3 A3 C4 F4 C5',x0,D-.8,74);ch(horn,'F3 C4',x0,D-1.2,70);ch(hi,'A4 C5 F5',x0,D-.9,66);timp.note('F2',x0,x0+1,92);bell.note('F4',x0,x0+5,84);bell.note('C5',x0+.02,x0+5,66)
for i,nt in enumerate('F3 A3 C4 F4 A4 C5 F5 A5 C6'.split()):harp.note(nt,x0+.05+i*.11,x0+3,62);
for i,nt in enumerate(('A5','C6','F6')):cela.note(nt,x0+1.1+i*.16,x0+4,50)
for p in(slow,chr_,hi,horn,bass):swell(p,(x0,96),(x0+.5,116),(D-2.0,92),(D-.35,0))
for k,(p,w,v) in P.items():
    if not p.ev:continue
    x=p.render(D+1.5)*v;x=x[:N+SR];BUS['mus'][:len(x)]+=x;WET['mus'][:len(x)]+=x*w
# =========================================================== the real choir and the rooms
CT=22/100   # the recording is 22 cents flat
def chant(at,a,b,v,hi_=5200,lo=140,fi=.6,fo=.8):put('chant',fades(filt(raw('chant_rome',a,b,CT),lo,hi_),fi,fo),at,v,.35)
chant(.0,12.0,12.0+h1+.05,.62,2600,fi=.5,fo=.12)                         # heard from inside the house
chant(r0-.2,5.6,5.6+(b1-r0)+.05,.62,4600,fi=.7,fo=.10);chant(z0-.1,57.0,57.0+min(7.8,z1-z0+.4),.50,6000,fi=.9,fo=1.2)
put('amb',fades(loop(filt(raw('church_murmur',4,30),120,4500),h1),.05,.1),0,.5);put('amb',fades(loop(filt(raw('sanctuary',5,35),60,3500),b1-r0+.3),.3,.05),r0,2.4);put('amb',fades(loop(filt(raw('church_murmur',30,60),120,4000),b1-r0),.3,.05),r0,.4)
fb=raw('fire_close',0,60);put('amb',curve(loop(filt(fb,60),f1-f0+.6),[(0,.2),(.25,1),(f1-f0,1),(f1-f0+.6,0)]),f0,1.35,.05);put('amb',fades(loop(filt(raw('fire_kind',5,40),50),f1-f0+.4),.1,.4),f0,1.2,.05);put('amb',fades(loop(filt(raw('torchsw',.5,6),40,900),f1-f0+.4),.2,.5),f0,.55)   # low roar
put('amb',fades(loop(filt(raw('crickets',2,30),900,9000),t1-t0+.5),.35,.45),t0-.15,2.3);put('amb',fades(loop(filt(raw('desert',3,60),80),t1-t0+.5),.4,.4),t0-.1,4.)
put('amb',fades(loop(filt(raw('sanctuary',40,80),40,2400),c1-c0+.4),.1,.4),c0,7.);put('amb',fades(loop(filt(fb[:SR*30],200,7000),c1-c0),.2,.4),c0,.55);put('amb',fades(loop(filt(raw('fire_kind',10,30),200,7000),k1-k0),.4,.4),k0,.35)
# =========================================================== effects on the picture
ONE=dict(taiko1=('taiko_seq',4.395,4.925),taiko2=('taiko_seq',4.925,5.470))
def fx(n,at,v,a=None,b=None,semi=0,wet=.15,pan=0.,lo=None,hi=None,fi=.003,fo=.08,sync=True):
    if n in ONE:n,a,b=ONE[n];fo=.30;wet+=.15
    put('fx',fades(norm(filt(raw(n,a,b,semi),lo,hi)),fi,fo),at,v,wet,pan,sync)
fx('bread2',.06,.50,wet=.3,hi=7500);fx('bread1',.12,.40,wet=.3,hi=7500);fx('imp3',.02,.36,wet=.2,hi=700);fx('shimmer',.12,.16,wet=.5)
fx('whoosh1',.55,.30,wet=.2,sync=False,semi=-3)
mc=raw('march_loop',0,8);put('fx',curve(fades(loop(norm(filt(mc,50)),h1-1.7+.1),.4,.06),[(0,0),(.8,.35),(h1-1.7,1)]),1.7,.25,.25);put('fx',curve(fades(norm(filt(raw('march_army',4,4+h1-1.4),80)),.4,.05),[(0,.1),(h1-1.4,1)]),1.45,.20,.25)
for i in range(4):fx('taiko2',2.15+i*(h1-2.15)/4,.26+.06*i,wet=.25,semi=-2)
fx('riser2',h1-2.5,.22,0,2.5,wet=.2,sync=False,fi=.4,fo=.02)
fx('imp4',f0,.36,0,3,wet=.2,hi=3500,fo=1.5);fx('imp2',f0,.30,wet=.2);fx('torchsw',f0+.02,.24,1,2.6,wet=.1)
for k,(t,q) in enumerate(TL['books']):
    fx('whoosh2',q-.48,.20,wet=.15,semi=-5,sync=False,pan=(-.4,.4)[k%2]);fx(('bookdrop','heavyfall','book2','heavyfall')[k%4],q,.32,wet=.18,semi=-3,pan=(.15,-.15)[k%2]);fx('torchsw',q+.03,.20,6+4*k,7.2+4*k,wet=.1,hi=3500);fx('fire_kind',q+.05,.30,12+3*k,13+3*k,wet=.05)
for i in range(4):fx('taiko1',f0+i*(f1-f0)/4,.20,wet=.25,semi=-3)
fx('scream',f0+1.2,.09,3,9,wet=.5,hi=2200,sync=False,fi=1.,fo=1.5)
put('fx',fades(norm(filt(raw('steps_grp',1,1+t1-t0),150,8000)),.2,.25),t0+.1,.34,.25);fx('steps_stone',t0+.3,.18,2,2+t1-t0-.4,wet=.3,sync=False,fi=.2,fo=.3)
fx('page',r0+.25,.17,wet=.3);fx('page',r0+1.45,.12,wet=.3,semi=1);[put('fx',fades(norm(raw('sparkle')),.05,.5),r0+.5,.05,.6)]
fx('bread2',tb+.04,.56,wet=.35,hi=7500);fx('bread1',tb+.10,.46,wet=.35,hi=7500);fx('sparkle',tb+.10,.16,wet=.7);fx('magshim',tb-1.2,.10,2,7.5,wet=.4,sync=False,fi=.8,fo=.8)
# the door: far boots and a low hum while the line is spoken, then it bursts
y0=e['raid'];put('fx',curve(fades(filt(norm(raw('march_army',4,4+bu-y0+.05)),50,420),.3,.05),[(0,.35),(bu-y0,1)]),y0,.40,.3);put('fx',curve(fades(filt(norm(raw('drone4',20,20+bu-y0+.1)),35,260),.2,.04),[(0,.3),(bu-y0,1)]),y0,.30,.1);fx('riser2',bu-1.6,.16,0,1.6,wet=.2,sync=False,fi=.3,fo=.02)
for i,t in enumerate(TL['knocks']):fx('doorbang2',t,.46+.06*i,0,.44,wet=.35,semi=-4);fx('knock_heavy',t,.40,0,.33,wet=.3,semi=-3,fo=.05);fx('taiko1',t,.30,wet=.25,semi=-6)
fx('doorkick',bu,.62,wet=.35,semi=-2);fx('doorbreak',bu,.56,wet=.35,semi=-3);fx('imp3',bu,.46,wet=.25);fx('imp4',bu+.01,.28,0,3,wet=.25,fo=1.);fx('imp_sub',bu+.02,.26,0,2.4,wet=.05,sync=False,fo=1.);fx('gasp',bu+.16,.24,wet=.4);fx('gasp_shock',bu+.45,.20,wet=.5,hi=5000);fx('scream',bu+.35,.16,8,10.6,wet=.6,hi=3500,sync=False,fi=.15,fo=.8)
put('fx',fades(loop(norm(filt(mc,40)),j1-bu+.1),.05,.25),bu+.25,.27,.25);put('fx',fades(norm(filt(raw('march_army',10,10+j1-bu),60)),.1,.25),bu+.2,.26,.25);fx('chain2',bu+.3,.16,1,4,wet=.3,sync=False,fo=.5);fx('sword',bu+.55,.18,wet=.4);fx('torchsw',bu+.1,.30,10,12.4,wet=.1,sync=False,fi=.1,fo=.6)
i=0
while bu+.02+i*.58<j1-.1:fx('taiko2',bu+.02+i*.58,.36,wet=.3,semi=-4);fx('taiko1',bu+.31+i*.58,.20,wet=.3,semi=-2);i+=1
# the court
fx('imp1',c0,.30,wet=.4);fx('boom',c0,.16,wet=.3,hi=300);[fx('chain2',c0+t,.13,a,a+.8,wet=.45,pan=-.35) for t,a in((.9,2.),(2.3,7.),(3.1,12.))]
q=A('judge',5);fx('imp1',END('judge')+.05,.22,wet=.5,hi=1200)
fx('imp3',w1,.20,wet=.4,hi=350);fx('chain2',a0+.5,.07,10,11.2,wet=.4,pan=-.2)
# the words, then the heart
fx('magshim',q0+.1,.17,0,9,wet=.4,sync=False,fi=.6,fo=1.);[fx('whoosh3',q0+.5+(th-q0-.9)*(i/9)**.8,.07+.012*i,wet=.5,semi=(-3,0,2)[i%3],pan=(-.7,.6,-.2,.7)[i%4]) for i in range(10)];fx('riser1',th-2.75,.30,0,2.8,wet=.25,sync=False,fi=.3,fo=.03);fx('revcym',th-1.55,.30,0,1.55,wet=.3,sync=False,fi=.2,fo=.02)
fx('imp3',th,.38,wet=.3,hi=2500);fx('imp_sub',th,.20,0,2.,wet=.05,sync=False,fo=1.2);fx('shimmer',th,.24,wet=.6);fx('sparkle',th+.1,.18,wet=.7)
hb=norm(filt(raw('heart',0,9.9),None,900));o=onset(hb,.35);
for i in range(4):
    t=th+.42+i*.60
    if t<q1+.1:put('fx',fades(hb[max(o-800,0):o+int(.52*SR)],.003,.08),t-.016,.62-.06*i,.1)
# the world: church bells from everywhere
fx('whoosh1',z0-.35,.26*WX,wet=.3,semi=-5);put('fx',curve(fades(filt(raw('bells1',6,6+z1-z0+1,-1.5),340,3200),.5,1.2),[(0,.0),(1.2,.5),((z1-z0)*.7,1),(z1-z0+1,.3)]),z0+.3,.42*BX,.55,-.45);put('fx',curve(fades(filt(raw('bells5',3,3+z1-z0,-2.7),400,3200),.8,1.2),[(0,0),(2.0,.4),(z1-z0,1)]),z0+1.2,.30*BX,.55,.5);put('fx',curve(fades(filt(raw('bells2',6,6+z1-z0,-3.2),200,3500),1,1.5),[(0,0),(3.,.6),(z1-z0,1)]),z0+2.2,.05*BX,.6,.1)
for q_ in range(4):fx('taiko1',z0+q_*(z1-z0)/4,.30*TX,wet=.3,semi=-3);fx('taiko2',z0+(q_+.5)*(z1-z0)/4,.15*TX,wet=.3,semi=-3)
fx('imp3',z0+.02,.32*TX,wet=.3,hi=1500)
# book, phone, end
fx('page',k0+.15,.26,wet=.2);fx('page',k0+1.2,.15,wet=.2,semi=-1);fx('sparkle',mid,.10,wet=.6);fx('revcym',k1-1.7,.22,0,1.7,wet=.3,sync=False,fi=.3,fo=.02);fx('whoosh1',k1-.35,.26,wet=.25)
fx('shimmer',k1,.16,wet=.5)
def tap(t,v=.30):n_=int(.045*SR);tt=np.arange(n_)/SR;x=(np.sin(2*np.pi*1150*tt)*np.exp(-tt*150)+.6*np.sin(2*np.pi*420*tt)*np.exp(-tt*110));put('fx',np.repeat((x*np.minimum(tt/.0006,1))[:,None],2,1).astype(np.float32),t,v,.08)
tap(TL['tap1']);fx('whoosh3',TL['tap1']+.18,.13,wet=.2);fx('whoosh2',TL['tap1']+1.0,.08,wet=.2,semi=4);tap(TL['tap2']);fx('whoosh3',TL['tap2']+.12,.12,wet=.2,semi=2);fx('sparkle',TL['quote'],.14,wet=.6)
fx('imp3',x0,.34,wet=.35,hi=1100);fx('shimmer',x0+.05,.18,wet=.6);put('fx',fades(filt(raw('bells1',22,22+D-x0-.3,-1.5),200,4500),1.,2.5),x0+.4,.12*BX,.6)
# =========================================================== room
def hall(L=3.4,seed=1,pre=.018):
    r=np.random.default_rng(seed);n=int(L*SR);t=np.arange(n)/SR;o=np.zeros((n,2))
    for lo,hi,rt in((90,300,2.9),(300,900,2.7),(900,2500,2.2),(2500,6000,1.4),(6000,12000,.8)):
        b=butter(2,[lo,hi],'band',fs=SR,output='sos')
        for c in(0,1):o[:,c]+=sosfilt(b,r.normal(0,1,n))*10**(-3*t/rt)
    o*=np.minimum(t/.03,1)[:,None];p=int(pre*SR);o=np.vstack([np.zeros((p,2)),o])
    for k in range(9):i=int(r.uniform(.009,.06)*SR);o[i,k%2]+=r.uniform(.3,1)*4
    return (o/np.sqrt((o**2).sum(0))).astype(np.float32)
IR=hall();rv=lambda x:np.stack([fftconvolve(x[:,c],IR[:,c])[:len(x)] for c in(0,1)],1)
for k in BUS:BUS[k]=(BUS[k]+rv(WET[k])*(1.5 if k=='mus' else 1.1))[:N]
# =========================================================== voice
v,_=sf.read('/home/claude/vid/tts2/vo3.wav',dtype='float32');v=resample_poly(v,2,1).astype(np.float32);v=np.pad(v,(0,max(0,N-len(v))))[:N]
v=filt(v[:,None],72)[:,0];v=v+.18*sosfilt(butter(1,[120,260],'band',fs=SR,output='sos'),v)-.16*sosfilt(butter(1,[350,650],'band',fs=SR,output='sos'),v)+.24*sosfilt(butter(1,[3000,7000],'band',fs=SR,output='sos'),v)+.12*sosfilt(butter(1,8500,'high',fs=SR,output='sos'),v)
def comp(x,th,ratio,at=.004,re=.09):
    e=np.maximum(abs(x),1e-6);a,r=np.exp(-1/(at*SR)),np.exp(-1/(re*SR));from_=e[::8];o=np.empty(len(from_));y=0.;a,r=a**8,r**8
    for i,q in enumerate(from_):y=(a if q>y else r)*y+(1-(a if q>y else r))*q;o[i]=y
    o=np.repeat(o,8)[:len(x)];return x*np.where(o>th,(np.maximum(o,1e-6)/th)**(1/ratio-1),1.)
v=v/np.sqrt((v[abs(v)>.02]**2).mean())*.13;v=comp(v,.13,2.6);v=v/np.sqrt((v[abs(v)>.02]**2).mean())*.155
V=v[:,None]*np.ones(2);V=V+rv(filt(V,250,5500).astype(np.float32))*.050
en=np.sqrt(np.maximum(sosfiltfilt(butter(1,1.8,'low',fs=SR,output='sos'),v*v),0));dk=np.clip(en/.075,0,1)
LV=dict(mus=float(sys.argv[1]) if len(sys.argv)>1 else 1.,fx=float(sys.argv[2]) if len(sys.argv)>2 else 1.,amb=float(sys.argv[3]) if len(sys.argv)>3 else 1.,chant=float(sys.argv[4]) if len(sys.argv)>4 else 1.);DK=dict(mus=.60,fx=.45,amb=.45,chant=.55);mix=V.copy();out={}
for k in BUS:
    b=BUS[k]*LV[k];pr_=sosfilt(butter(1,[1000,4200],'band',fs=SR,output='sos'),b,axis=0);b=b-pr_*(.45*dk)[:,None]  # make room for the words
    out[k]=(b*(1-DK[k]*dk)[:,None]).astype(np.float32);print(k,'rms %.3f'%np.sqrt((out[k]**2).mean()),'peak %.2f'%abs(out[k]).max());mix+=out[k]
print('voice rms %.3f'%np.sqrt((v[abs(v)>.02]**2).mean()))
def limit(x,c=.89,la=.004,re=.12):
    n=int(la*SR);p=abs(x).max(1);from scipy.ndimage import maximum_filter1d,uniform_filter1d;p=maximum_filter1d(p,2*n+1);gn=np.minimum(1,c/np.maximum(p,1e-6));r=np.exp(-1/(re*SR));y=np.empty(len(gn));s=1.
    for i in range(0,len(gn),4):s=min(gn[i:i+4].min(),1-(1-s)*r**4);y[i:i+4]=s
    return x*uniform_filter1d(y,n)[:,None]
mix[-int(.35*SR):]*=(np.linspace(1,0,int(.35*SR))**1.3)[:,None];pk=abs(mix).max();print('mix peak',round(float(pk),2));mix=limit(np.tanh(mix*.9)/.9 if pk>1.5 else mix)
sf.write('mix3.wav',mix,SR,subtype='PCM_24');[sf.write(f'stem_{k}.wav',out[k],SR) for k in out];sf.write('stem_voice.wav',V,SR)
