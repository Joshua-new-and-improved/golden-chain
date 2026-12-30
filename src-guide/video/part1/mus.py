import numpy as np,json,wave
from scipy.signal import fftconvolve,butter,sosfilt,resample_poly
SR=48000;D=58.65;N=int(D*SR);g=np.random.default_rng(1);t=np.arange(N)/SR
W={o['k']:o for o in json.load(open('/home/claude/vid/tts/kokoro-multi-lang-v1_0/words.json'))}
f=lambda n:440*2**((n-69)/12)
def nn(s):
    a={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}[s[0]];k=1
    if s[1]=='b':a-=1;k=2
    elif s[1]=='#':a+=1;k=2
    return a+12*(int(s[k:])+1)
def bus():return np.zeros((N+SR*4,2),np.float64)
dry,wet=bus(),bus()
def add(x,at,pan=0.,g_=1.,rv=.3):
    i=int(at*SR)
    if i<0:x=x[-i:];i=0
    x=x[:len(dry)-i];l,r=np.cos((pan+1)*np.pi/4),np.sin((pan+1)*np.pi/4);s=np.stack([x*l,x*r],1)*g_
    dry[i:i+len(x)]+=s;wet[i:i+len(x)]+=s*rv
def env(n,a,r):
    e=np.ones(n);A=min(int(a*SR),n);R=min(int(r*SR),n);e[:A]*=np.sin(np.linspace(0,np.pi/2,A))**2;e[-R:]*=np.cos(np.linspace(0,np.pi/2,R))**2;return e
def tone(n,L,amps,det=(0,),vib=.0,rate=5.,ph=None):
    n_=int(L*SR);tt=np.arange(n_)/SR;x=np.zeros(n_)
    for d in det:
        f0=f(n)*2**(d/1200);p0=g.uniform(0,6.28);v=vib*np.minimum(tt/1.2,1)/(2*np.pi*rate)*np.sin(2*np.pi*rate*tt+p0)*2*np.pi;ph_=2*np.pi*f0*(tt+0)+f0*v
        for k,a in enumerate(amps,1):
            if f0*k>9000 or a<1e-4:continue
            x+=a*np.sin(k*ph_+g.uniform(0,6.28))
    return x/len(det)
def pad(n,a,b,v=.05,pan=0,at=.9,re=1.4,bright=1.7):
    L=b-a+re;amps=[1/k**bright for k in range(1,16)];x=tone(n,L,amps,(-7,0,6),.0012,.35);add(x*env(len(x),at,re),a,pan,v,.45)
def choir(n,a,b,v=.05,pan=0,at=.55,re=1.1,vow='a'):
    L=b-a+re;F={'a':((680,130,1.),(1100,140,.55),(2650,220,.16)),'o':((430,110,1.),(780,120,.45),(2500,220,.08))}[vow];f0=f(n);am=[]
    for k in range(1,34):q=f0*k;am.append((sum(A*np.exp(-((q-c)/w)**2/2) for c,w,A in F)+.10/k)*(1/k**.35))
    m=max(am);x=tone(n,L,[a_/m for a_ in am],(-9,-3,4,10),.0045,5.1)
    br=sosfilt(butter(2,[900,3200],'band',fs=SR,output='sos'),g.normal(0,1,len(x)))*.03;add((x+br)*env(len(x),at,re),a,pan,v,.75)
def pluck(n,a,v=.06,pan=0,L=2.2):
    n_=int(L*SR);tt=np.arange(n_)/SR;x=sum(np.sin(2*np.pi*f(n)*k*(1+.0004*k*k)*tt)*np.exp(-tt*(1.7+.9*k))/k**1.15 for k in range(1,11) if f(n)*k<12000);x*=np.minimum(tt/.004,1);add(x,a,pan,v,.5)
def bell(n,a,v=.06,pan=0,L=5.,br=1.):
    n_=int(L*SR);tt=np.arange(n_)/SR;x=sum(A*np.sin(2*np.pi*f(n)*r*tt+g.uniform(0,6.28))*np.exp(-tt*d) for r,A,d in((.5,.55,.5),(1,1,.8),(1.19,.5,1.1),(1.5,.35,1.4),(2,.55*br,1.7),(2.74,.3*br,2.6),(3.76,.18*br,3.6),(5.4,.1*br,5.)));x*=np.minimum(tt/.003,1);add(x,a,pan,v,.8)
def boom(a,v=.5,f0=78,f1=36,L=2.2):
    n_=int(L*SR);tt=np.arange(n_)/SR;fr=f1+(f0-f1)*np.exp(-tt*9);x=np.sin(2*np.pi*np.cumsum(fr)/SR)*np.exp(-tt*2.3);x+=.25*sosfilt(butter(2,300,'low',fs=SR,output='sos'),g.normal(0,1,n_))*np.exp(-tt*16);x*=np.minimum(tt/.004,1);add(x,a,0,v,.35)
def whoosh(a,L=1.0,v=.12,lo=300,hi=2600,pan=(-.4,.4),peak=.62):
    n_=int(L*SR);u=np.linspace(0,1,n_);x=g.normal(0,1,n_);out=np.zeros(n_);K=14;c=lo*(hi/lo)**np.linspace(0,1,K)
    for i,q in enumerate(c):b=sosfilt(butter(2,[q*.75,min(q*1.3,20000)],'band',fs=SR,output='sos'),x);w=np.exp(-((u-(i/(K-1))*peak/.62*.62-.1)/.16)**2);out+=b*w
    e=np.where(u<peak,(u/peak)**2,((1-u)/(1-peak))**1.6);out*=e/np.sqrt((out**2).mean()+1e-9)*.35;i=int(a*SR);p=np.linspace(*pan,n_);add(out*np.cos((p+1)*np.pi/4),a,-1,v,.4);add(out*np.sin((p+1)*np.pi/4),a,1,v,.4)
def noise(a,b,lo,hi,v,mod=.3,rate=.4,pan=0,fi=.5):
    n_=int((b-a)*SR);x=sosfilt(butter(2,[lo,hi],'band',fs=SR,output='sos'),g.normal(0,1,n_));tt=np.arange(n_)/SR;m=1+mod*np.sin(2*np.pi*rate*tt+1)+mod*.6*np.sin(2*np.pi*rate*2.3*tt);x=x/np.sqrt((x**2).mean())*m*env(n_,fi,fi);add(x,a,pan,v,.25)
def crackle(a,b,v=.05,dens=22,pan=0):
    n_=int((b-a)*SR);x=np.zeros(n_+4000)
    for i in range(int((b-a)*dens)):
        p=g.integers(0,n_);l=g.integers(60,700);x[p:p+l]+=g.normal(0,1,l)*np.exp(-np.arange(l)/(l/5))*g.uniform(.1,1)**3
    x=sosfilt(butter(2,[900,7000],'band',fs=SR,output='sos'),x)[:n_]*env(n_,.3,.3);add(x,a,pan,v*3,.15);noise(a,b,60,260,v*.45,.35,2.1,pan)
def clink(a,v=.05,pan=0,p=1.):
    L=.9;n_=int(L*SR);tt=np.arange(n_)/SR;x=sum(A*np.sin(2*np.pi*q*p*tt+g.uniform(0,6))*np.exp(-tt*d) for q,A,d in((1840,1,16),(2710,.8,20),(3920,.6,24),(5230,.4,30),(7150,.25,36)));x+=g.normal(0,1,n_)*np.exp(-tt*300)*.5;add(x,a,pan,v,.55)
# ---- harmony
CH=[(0,3.55,'D2 A2 D3 F3 A3'),(3.55,5.95,'D2 A2 D3 F3 A3'),(5.95,8.35,'Bb1 F2 D3 F3 Bb3'),(8.35,10.6,'F2 C3 F3 A3 C4'),(10.6,12.6,'C2 G2 E3 G3 C4'),(12.6,14.6,'D2 A2 D3 F3 A3'),(14.6,17.4,'G1 D2 G2 Bb3 D4'),(17.4,20.0,'D2 A2 F3 A3 D4'),(20.0,22.0,'Bb1 F2 D3 Bb3 D4'),(22.0,23.8,'D2 A2 D3 F3 A3'),(23.8,25.4,'F2 C3 F3 A3 C4'),(25.4,27.0,'G2 D3 G3 Bb3 D4'),(27.0,28.7,'A1 E2 A3 C#4 E4'),(28.7,31.25,'A1 E2 A2 D4 E4'),(31.25,33.6,'D2 A2 D3 F#3 A3 D4'),(33.6,37.0,'D2 A2 D3 F3'),(37.0,40.5,'Bb1 F2 D3 F3'),(40.5,43.0,'G1 D2 Bb2 D3 G3'),(43.0,44.7,'F2 C3 F3 A3'),(44.7,47.1,'C2 G2 E3 G3'),(47.1,49.4,'F2 C3 A3 C4'),(49.4,51.5,'C2 G2 G3 E4'),(51.5,53.6,'Bb1 F2 D3 Bb3 D4'),(53.6,59.0,'F2 C3 F3 A3 C4 F4')]
LV={0:.8,33.6:.62,37.0:.62,40.5:.55,43.0:.65}
for a,b,c in CH:
    ns=[nn(x) for x in c.split()];v=LV.get(a,.85)
    for i,n in enumerate(ns):pad(n,a,min(b+.1,D),(.075 if i==0 else .055 if i==1 else .034)*v,[0,-.2,.35,-.45,.5,0][i%6],1.1 if a else .5)
def chr_(a,b,s,v,vow='a'):
    for i,x in enumerate(s.split()):choir(nn(x),a,b,v,[-.35,.35,-.6,.6][i%4],vow=vow)
chr_(1.0,3.4,'D3 A3',.045,'o');chr_(5.95,8.2,'Bb2 F3',.036,'o');chr_(14.6,17.3,'G3 D4',.032,'o');chr_(17.4,19.9,'F3 A3',.034);chr_(20,21.9,'F3 Bb3',.036)
chr_(22.4,23.7,'D3 A3',.036);chr_(23.8,25.3,'F3 C4 A3',.045);chr_(25.4,26.9,'G3 D4 Bb3',.058);chr_(27.0,28.5,'A3 E4 C#4',.074);chr_(31.25,33.4,'D3 A3 D4 F#4',.080)
# solo voice over the tomb: a small falling line
for a,b,x in((33.9,35.0,'A3'),(35.0,35.7,'G3'),(35.7,36.9,'F3'),(37.1,38.2,'D3'),(38.2,39.0,'F3'),(39.0,40.3,'E3'),(40.7,42.2,'D3'),(43.1,44.5,'C3')):choir(nn(x)+12,a,b,.040,0,.35,.7)
chr_(47.4,49.3,'A3 F3',.024);chr_(51.5,53.4,'Bb3 F3',.030);chr_(53.6,57.0,'C4 F3 A3',.045)
# harp
def arp(a,b,notes,step=.24,v=.040):
    ns=[nn(x) for x in notes.split()];i=0;s=a
    while s<b:pluck(ns[i%len(ns)],s+g.uniform(-.008,.008),v*(.8+.35*(i%4==0)),-.3+.6*((i*3)%5)/4);s+=step;i+=1
arp(8.5,10.6,'F3 A3 C4 F4 C4 A3',.27);arp(10.6,12.6,'E3 G3 C4 E4 C4 G3',.27);arp(12.6,14.4,'D3 F3 A3 D4 A3 F3',.27);arp(14.8,17.3,'G3 Bb3 D4 G4 D4 Bb3',.31,.026);arp(17.4,19.9,'F3 A3 D4 F4 D4 A3',.31,.026);arp(20,21.8,'F3 Bb3 D4 F4 D4 Bb3',.31,.026)
arp(47.2,49.4,'F3 A3 C4 F4 A4 F4 C4 A3',.23);arp(49.4,51.5,'E3 G3 C4 E4 G4 E4 C4 G3',.23);arp(51.5,53.5,'D3 F3 Bb3 D4 F4 D4 Bb3 F3',.23);arp(53.6,57.2,'F3 A3 C4 F4 A4 C5 A4 F4 C4 A3',.23,.036)
# ---- sounds that follow the picture
boom(.02,.55);bell(nn('D3'),.05,.055);whoosh(.75,2.0,.16,200,1500,(0,.6),.55);noise(1.5,3.7,120,520,.030,.45,.35,.2,.7);boom(3.55,.22)
boom(5.98,.42);[add(sosfilt(butter(2,[300,2600],'band',fs=SR,output='sos'),g.normal(0,1,int(.18*SR)))*np.exp(-np.arange(int(.18*SR))/(SR*.018)),a,0,.16,.5) for a in(6.0,6.09,6.27)];whoosh(6.6,1.2,.10,250,1700,(.3,-.3));crackle(6.9,8.4,.05,30)
crackle(8.4,14.5,.030,13,-.3)
for i in range(16):pluck(nn(['A4','C5','D5','F5','G5','A5'][i%6])+(0 if i%2 else 0),9.6+i*.19+g.uniform(0,.08),.010,g.uniform(-.7,.7),1.4)
whoosh(11.0,2.2,.05,500,3200,(-.6,.6));boom(14.62,.26);crackle(14.7,21.9,.018,9,.4)
from math import sin
for k in range(80):   # one small bell for every voice
    u=(k)/79;q=.5-np.sin(np.arcsin(1-2*u)/3);T0=22.0+.35+q*(6.5*.62);sc_=['D5','F5','G5','A5','C6','D6','F6','G6','A6'];bell(nn(sc_[int(u*8.99)]),T0,.0065+.006*u,g.uniform(-.8,.8),1.6,.6)
whoosh(22.6,4.0,.10,200,2400,(-.5,.5),.8);whoosh(26.4,2.1,.16,500,6000,(-.3,.3),.85);boom(28.5,.34)
for i in range(19):clink(28.55+i*.083+g.uniform(-.012,.012),.024*(1-.02*i),g.uniform(-.6,.6),g.uniform(.86,1.12))
whoosh(29.4,2.0,.13,250,3200,(.5,-.3),.8);boom(31.27,.60,86,36,2.8);bell(nn('D4'),31.27,.085,-.2,6);bell(nn('A4'),31.27,.05,.25,5);bell(nn('D5'),31.30,.035,0,4)
noise(33.5,44.5,110,420,.016,.5,.22,-.2,1.2);boom(33.55,.22);noise(37.2,40.6,900,4200,.006,.4,.5,-.3,1.4)
def plink(a,v=.12):
    n_=int(1.2*SR);tt=np.arange(n_)/SR;fr=1250+650*np.exp(-tt*55);x=np.sin(2*np.pi*np.cumsum(fr)/SR)*np.exp(-tt*11);add(x*np.minimum(tt/.002,1),a,.15,v,1.3)
plink(43.22,.13);bell(nn('A5'),43.25,.018,.2,4)
whoosh(44.4,2.6,.09,200,1500,(-.3,.2),.75);noise(44.6,47.0,150,600,.012,.4,.4,.1,.6)
TAP=W['app1']['w'][3][1]+.30
whoosh(46.95,.8,.12,400,3000,(-.3,.3),.5)
def click(a,v=.2):n_=int(.05*SR);tt=np.arange(n_)/SR;add((np.sin(2*np.pi*1500*tt)*.6+np.sin(2*np.pi*900*tt))*np.exp(-tt*130),a,0,v,.15)
click(TAP,.16);whoosh(TAP+.10,.5,.07,600,3000,(0,0),.5);whoosh(TAP+1.0,1.3,.035,900,3800,(0,0),.5);bell(nn('C6'),TAP+2.55,.022,.1,2.5);bell(nn('F6'),TAP+2.70,.016,-.1,2.5)
boom(53.58,.34);bell(nn('F4'),53.6,.07,0,6);bell(nn('C5'),53.62,.04,.3,5);bell(nn('A5'),54.1,.018,-.3,4)
# ---- room
n_=int(3.6*SR);tt=np.arange(n_)/SR;ir=np.stack([g.normal(0,1,n_)*np.exp(-tt*2.0)*np.minimum(tt/.012,1) for _ in(0,1)],1);ir=np.stack([sosfilt(butter(1,[180,5200],'band',fs=SR,output='sos'),ir[:,i]) for i in(0,1)],1);ir/=np.sqrt((ir**2).sum(0))
rev=np.stack([fftconvolve(wet[:,i],ir[:,i])[:len(dry)] for i in(0,1)],1);mus=(dry+rev*.9)[:N]
mus=np.stack([sosfilt(butter(2,28,'high',fs=SR,output='sos'),mus[:,i]) for i in(0,1)],1)
# ---- voice: gentle low cut, warmth, light compression, a little of the same room
w=wave.open('/home/claude/vid/tts/kokoro-multi-lang-v1_0/vo.wav');v=np.frombuffer(w.readframes(-1),'<i2').astype(np.float64)/32768;v=resample_poly(v,2,1);v=np.pad(v,(0,max(0,N-len(v))))[:N]
v=sosfilt(butter(2,75,'high',fs=SR,output='sos'),v);v=v+.22*sosfilt(butter(1,[110,260],'band',fs=SR,output='sos'),v)+.18*sosfilt(butter(1,[2800,6500],'band',fs=SR,output='sos'),v)
e=np.sqrt(np.maximum(sosfilt(butter(1,12,'low',fs=SR,output='sos'),v*v),1e-9));th=.09;gn=np.where(e>th,(e/th)**-.38,1.);v=v*gn;v*=.16/np.sqrt((v[np.abs(v)>.01]**2).mean())
rv=np.stack([fftconvolve(v,ir[:,i])[:N] for i in(0,1)],1);V=v[:,None]*np.ones(2)+rv*.055
d=np.sqrt(np.maximum(sosfilt(butter(1,2.2,'low',fs=SR,output='sos'),v*v),0));duck=1-.38*np.clip(d/.07,0,1)
m=mus*duck[:,None];print('rms music',np.sqrt((m**2).mean()),'voice',np.sqrt((v[np.abs(v)>.01]**2).mean()),'peak',np.abs(m).max())
mix=V+m*float(__import__('sys').argv[1] if len(__import__('sys').argv)>1 else 1.);mix[-int(.5*SR):]*=np.linspace(1,0,int(.5*SR))[:,None]**1.2;mix/=max(1,np.abs(mix).max()/.97)
def save(fn,x):
    q=wave.open(fn,'wb');q.setnchannels(2);q.setsampwidth(2);q.setframerate(SR);q.writeframes((np.clip(x,-1,1)*32767).astype('<i2').tobytes());q.close()
save('/home/claude/vid/aud/mix.wav',mix);save('/home/claude/vid/aud/music.wav',m)
