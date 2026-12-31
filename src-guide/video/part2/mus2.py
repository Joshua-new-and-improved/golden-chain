import numpy as np,json,wave
from scipy.signal import fftconvolve,butter,sosfilt,resample_poly
SR=48000;D=58.45;N=int(D*SR);g=np.random.default_rng(1);t=np.arange(N)/SR
W={o['k']:o for o in json.load(open('/home/claude/vid/tts/kokoro-multi-lang-v1_0/words2.json'))}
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

CH=[(0,2.0,'D2 A2 D3 F3 A3'),(2.0,4.1,'Bb1 F2 D3 F3 Bb3'),(4.05,7.2,'D2 A2 D3 F3 Ab3'),(7.2,10.6,'Bb1 F2 Db3 F3 Bb3'),(10.55,12.6,'D2 A2 F3 A3 D4'),(12.6,14.6,'G1 D2 G2 Bb3 D4'),(14.5,16.95,'F2 C3 F3 A3 C4'),(16.92,19.25,'Bb1 F2 D3 F3 Bb3 D4'),(19.2,21.95,'D2 A2 D3 Eb3 A3'),(21.95,25.8,'D2 A2 D3 F3'),(25.75,27.6,'Bb1 F2 D3 F3'),(27.6,29.4,'G1 D2 Bb2 D3 G3'),(29.35,32.0,'A1 E2 A2 D3 E3'),(32.0,33.3,'A1 E2 A2 C#3 E3 A3'),(33.3,34.75,'D2 A2 D3 F#3 A3 D4'),(34.65,36.7,'G1 D2 G2 B3 D4'),(36.7,38.7,'D2 A2 F#3 A3 D4'),(38.7,40.85,'A1 E2 A3 C#4 E4'),(40.75,43.3,'Bb1 F2 D3 F3 Bb3'),(43.3,46.0,'C2 G2 E3 G3 C4'),(45.95,48.3,'F2 C3 A3 C4'),(48.3,50.8,'C2 G2 G3 E4'),(50.8,53.35,'Bb1 F2 D3 Bb3 D4'),(53.3,58.8,'F2 C3 F3 A3 C4 F4')]
LV={0:.8,19.2:.95,21.95:.6,25.75:.5,27.6:.55,29.35:.5,40.75:.7}
for a,b,c in CH:
    ns=[nn(x) for x in c.split()];v=LV.get(a,.85)
    for i,n in enumerate(ns):pad(n,a,min(b+.1,D),(.075 if i==0 else .055 if i==1 else .034)*v,[0,-.2,.35,-.45,.5,0][i%6],.5 if a in(19.2,33.3) else 1.0)
def chr_(a,b,s,v,vow='a'):
    for i,x in enumerate(s.split()):choir(nn(x),a,b,v,[-.35,.35,-.6,.6][i%4],vow=vow)
chr_(.3,2.0,'D3 A3',.045,'o');chr_(2.0,3.95,'Bb2 F3 D3',.056,'o');chr_(4.2,7.1,'D3 Ab3',.034,'o');chr_(7.2,10.4,'Db3 F3',.036,'o')
chr_(14.6,16.8,'F3 A3 C4',.036);chr_(17.3,19.1,'F3 Bb3 D4',.052)
for a,b,x in((22.2,23.6,'D3'),(23.6,25.5,'F3'),(26.0,27.5,'D3'),(27.6,29.1,'Bb2')):choir(nn(x)+12,a,b,.034,0,.35,.7)
chr_(31.0,32.0,'A2 E3',.030,'o');chr_(32.0,33.2,'A2 E3 C#4',.050);chr_(33.3,34.6,'D3 A3 D4 F#4',.082);chr_(34.75,36.6,'G3 D4 B3',.060);chr_(36.7,38.6,'A3 D4 F#4',.072);chr_(38.7,40.6,'A3 E4 C#4',.078)
chr_(41.2,43.2,'D3 F3',.028,'o');chr_(46.2,48.2,'A3 F3',.024);chr_(51.0,53.2,'Bb3 F3',.032);chr_(53.35,56.8,'C4 F3 A3',.048)
def arp(a,b,notes,step=.24,v=.040):
    ns=[nn(x) for x in notes.split()];i=0;s=a
    while s<b:pluck(ns[i%len(ns)],s+g.uniform(-.008,.008),v*(.8+.35*(i%4==0)),-.3+.6*((i*3)%5)/4);s+=step;i+=1
arp(10.7,12.6,'D3 F3 A3 D4 A3 F3',.28,.030);arp(12.6,14.4,'G3 Bb3 D4 G4 D4 Bb3',.28,.030);arp(14.6,16.9,'F3 A3 C4 F4 C4 A3',.25,.030)
arp(34.9,36.7,'G3 B3 D4 G4 D4 B3',.20,.030);arp(36.7,38.7,'F#3 A3 D4 F#4 D4 A3',.20,.030);arp(38.7,40.5,'E3 A3 C#4 E4 C#4 A3',.20,.030);arp(41,43.3,'D3 F3 Bb3 D4 Bb3 F3',.27,.026);arp(43.3,45.8,'E3 G3 C4 E4 C4 G3',.25,.030)
arp(46.0,48.3,'F3 A3 C4 F4 A4 F4 C4 A3',.23);arp(48.3,50.8,'E3 G3 C4 E4 G4 E4 C4 G3',.23);arp(50.8,53.2,'D3 F3 Bb3 D4 F4 D4 Bb3 F3',.23);arp(53.35,56.9,'F3 A3 C4 F4 A4 C5 A4 F4 C4 A3',.23,.036)
def drum(a,v=.4,f1=48):boom(a,v,96,f1,.9);n_=int(.10*SR);add(sosfilt(butter(2,[160,1400],'band',fs=SR,output='sos'),g.normal(0,1,n_))*np.exp(-np.arange(n_)/(SR*.02)),a,0,v*.35,.35)
# hook: the bread breaks, the camera flies up, soldiers march in
boom(.02,.45);bell(nn('D4'),.04,.050);bell(nn('A4'),.08,.03,.2);crackle(.10,.7,.05,45);whoosh(.45,2.6,.15,200,2400,(-.2,.4),.6)
for i in range(8):drum(1.95+i*.265,.16+.018*i,44)
boom(4.05,.50);whoosh(3.6,.8,.12,250,2600,(.3,-.3),.6)
# fire
crackle(4.1,10.5,.085,34,.1);crackle(4.1,10.5,.05,16,-.4);noise(4.0,10.7,70,420,.030,.35,.7,0,.5)
for k in(.55,1.35,3.05,4.0):boom(4.05+k+.60,.26,90,48,.8);crackle(4.05+k+.60,4.05+k+1.4,.11,60,.3 if k in(1.35,4.0) else -.3);whoosh(4.05+k-.05,.62,.05,400,2200,(-.4,.1),.7)
for i in range(18):bell(nn(['D5','F5','Ab5','D6','F6'][i%5]),4.5+i*.33+g.uniform(0,.1),.0055,g.uniform(-.7,.7),1.8,.6)
# night town: crickets, wind, steps
noise(10.4,14.6,180,700,.013,.4,.3,.1,.6)
for i in range(26):
    n_=int(.035*SR);tt=np.arange(n_)/SR
    for j in range(3):add(np.sin(2*np.pi*(4150+40*(i%3))*tt)*np.hanning(n_),10.8+i*.145+j*.040,(-.6 if i%2 else .55),.0045,.3)
for i in range(9):add(sosfilt(butter(2,[120,900],'band',fs=SR,output='sos'),g.normal(0,1,int(.09*SR)))*np.exp(-np.arange(int(.09*SR))/(SR*.016)),11.0+i*.38,.15*(-1)**i,.055,.4)
bell(nn('D4'),10.58,.035,0,4)
# reading and bread
crackle(14.5,19.2,.022,9,-.4)
for i in range(9):pluck(nn(['C5','F5','A5','C6'][i%4]),14.7+i*.24,.010,g.uniform(-.6,.6),1.4)
crackle(17.50,17.95,.12,95,0);bell(nn('D5'),17.55,.042,-.1,5);bell(nn('F5'),17.58,.028,.2,4);bell(nn('Bb4'),17.55,.030,0,5);whoosh(17.0,.9,.04,600,4000,(0,0),.65)
# the door
def knock(a,v=.5):
    boom(a,v,140,52,.7);n_=int(.16*SR);add(sosfilt(butter(2,[180,1900],'band',fs=SR,output='sos'),g.normal(0,1,n_))*np.exp(-np.arange(n_)/(SR*.020)),a,0,v*.55,.5)
knock(19.30,.42);knock(19.57,.50);knock(19.80,.80);boom(19.82,.80,110,33,2.4);crackle(19.80,20.3,.22,120,0);whoosh(19.72,1.3,.20,160,2600,(-.3,.3),.25);crackle(19.9,21.95,.05,26,.2)
for i in range(7):drum(20.15+i*.27,.26,46)
for i in range(10):clink(20.05+i*.19+g.uniform(-.03,.03),.012,g.uniform(-.6,.6),g.uniform(.7,.95))
# the court, the answer
boom(21.95,.40,80,34,2.6);bell(nn('D3'),21.97,.045,0,6);crackle(22,25.7,.016,8,.4)
for i in range(4):clink(22.5+i*.7+g.uniform(0,.2),.011,-.4,g.uniform(.6,.8))
boom(25.77,.30,70,34,2.6);boom(27.62,.22,66,33,2.4);noise(25.8,29.4,100,360,.012,.5,.25,0,1.)
# the words gather in his heart
for i in range(44):pluck(nn(['A4','D5','E5','A5','B5','E6'][i%6]),29.5+3.6*(i/44)**.75+g.uniform(0,.05),.006+.007*(i/44),g.uniform(-.8,.8),1.3)
whoosh(29.5,3.0,.05,300,2600,(-.7,.7),.7);whoosh(32.0,1.35,.17,300,6000,(.4,0),.92)
boom(33.12,.62,90,36,2.6);[bell(nn(x),33.12+i*.012,.060-.012*i,(-.2,.25,0,.1)[i],6) for i,x in enumerate(('D4','A4','D5','F#5'))]
for k in(33.98,34.16):boom(k,.24,70,40,.5)
# the whole world
whoosh(34.4,2.6,.13,200,2600,(-.5,.5),.7);boom(34.68,.30)
for i in range(60):u=i/59;bell(nn(['G5','A5','B5','D6','E6','F#6','A6'][i%7]),35.4+3.4*u**.8+g.uniform(0,.05),.005+.004*u,g.uniform(-.85,.85),1.6,.6)
boom(36.72,.34,80,36,2.4);boom(38.72,.36,80,34,2.4)
# the book, then the phone
crackle(40.8,45.9,.016,8,-.4);whoosh(43.3,2.6,.11,220,3200,(-.3,.2),.92);bell(nn('Bb4'),40.8,.025,0,4)
T0=45.95;TAP1=W['app1']['w'][3][1]+.22;TAP2=W['app2']['w'][1][1]+.62
boom(45.97,.34);bell(nn('C5'),45.97,.045,0,5);bell(nn('F5'),45.98,.03,.2,4)
def click(a,v=.2):n_=int(.05*SR);tt=np.arange(n_)/SR;add((np.sin(2*np.pi*1500*tt)*.6+np.sin(2*np.pi*900*tt))*np.exp(-tt*130),a,0,v,.15)
click(TAP1,.17);whoosh(TAP1+.10,.5,.06,600,3000,(0,0),.5);whoosh(TAP1+.55,.5,.035,900,3800,(0,0),.5);whoosh(TAP1+1.1,.7,.045,900,4200,(0,0),.5);click(TAP2,.17);whoosh(TAP2+.05,.5,.05,600,3000,(0,0),.5);bell(nn('C6'),TAP2+1.25,.022,.1,2.5);bell(nn('F6'),TAP2+1.40,.016,-.1,2.5)
boom(53.32,.36);bell(nn('F4'),53.32,.07,0,6);bell(nn('C5'),53.34,.04,.3,5);bell(nn('A5'),53.8,.018,-.3,4)
# ---- room
n_=int(3.6*SR);tt=np.arange(n_)/SR;ir=np.stack([g.normal(0,1,n_)*np.exp(-tt*2.0)*np.minimum(tt/.012,1) for _ in(0,1)],1);ir=np.stack([sosfilt(butter(1,[180,5200],'band',fs=SR,output='sos'),ir[:,i]) for i in(0,1)],1);ir/=np.sqrt((ir**2).sum(0))
rev=np.stack([fftconvolve(wet[:,i],ir[:,i])[:len(dry)] for i in(0,1)],1);mus=(dry+rev*.9)[:N]
mus=np.stack([sosfilt(butter(2,28,'high',fs=SR,output='sos'),mus[:,i]) for i in(0,1)],1)
# ---- voice: gentle low cut, warmth, light compression, a little of the same room
w=wave.open('/home/claude/vid/tts/kokoro-multi-lang-v1_0/vo2.wav');v=np.frombuffer(w.readframes(-1),'<i2').astype(np.float64)/32768;v=resample_poly(v,2,1);v=np.pad(v,(0,max(0,N-len(v))))[:N]
v=sosfilt(butter(2,75,'high',fs=SR,output='sos'),v);v=v+.22*sosfilt(butter(1,[110,260],'band',fs=SR,output='sos'),v)+.18*sosfilt(butter(1,[2800,6500],'band',fs=SR,output='sos'),v)
e=np.sqrt(np.maximum(sosfilt(butter(1,12,'low',fs=SR,output='sos'),v*v),1e-9));th=.09;gn=np.where(e>th,(e/th)**-.38,1.);v=v*gn;v*=.16/np.sqrt((v[np.abs(v)>.01]**2).mean())
rv=np.stack([fftconvolve(v,ir[:,i])[:N] for i in(0,1)],1);V=v[:,None]*np.ones(2)+rv*.055
d=np.sqrt(np.maximum(sosfilt(butter(1,2.2,'low',fs=SR,output='sos'),v*v),0));duck=1-.38*np.clip(d/.07,0,1)
m=mus*duck[:,None];print('rms music',np.sqrt((m**2).mean()),'voice',np.sqrt((v[np.abs(v)>.01]**2).mean()),'peak',np.abs(m).max())
mix=V+m*float(__import__('sys').argv[1] if len(__import__('sys').argv)>1 else 1.);mix[-int(.5*SR):]*=np.linspace(1,0,int(.5*SR))[:,None]**1.2;mix/=max(1,np.abs(mix).max()/.97)
def save(fn,x):
    q=wave.open(fn,'wb');q.setnchannels(2);q.setsampwidth(2);q.setframerate(SR);q.writeframes((np.clip(x,-1,1)*32767).astype('<i2').tobytes());q.close()
save('/home/claude/vid/aud/mix2.wav',mix);save('/home/claude/vid/aud/music2.wav',m)
