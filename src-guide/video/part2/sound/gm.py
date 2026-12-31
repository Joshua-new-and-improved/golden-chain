# score written as notes, played by recorded orchestra samples (MuseScore General soundfont, MIT licence)
import mido,subprocess,os,numpy as np,soundfile as sf
SF='/usr/share/sounds/sf2/MuseScore_General_Full.sf2';SR=48000
def nn(s):
    a={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}[s[0]];k=1
    if s[1]=='b':a-=1;k=2
    elif s[1]=='#':a+=1;k=2
    return a+12*(int(s[k:])+1)
class Part:
    def __init__(s,prog,bank=0,pan=0.,name=''):s.prog=prog;s.bank=bank;s.pan=pan;s.ev=[];s.name=name
    def note(s,n,a,b,v=80):
        n=nn(n) if isinstance(n,str) else n;s.ev.append((a,1,('on',n,int(np.clip(v,1,127)))));s.ev.append((max(b,a+.02),0,('off',n,0)));return s
    def cc(s,t,c,v):s.ev.append((t,.5,('cc',c,int(np.clip(v,0,127)))));return s
    def swell(s,pts,c=11,step=.05):
        """expression curve through (time, 0..127)"""
        t=np.array([p[0] for p in pts]);v=np.array([p[1] for p in pts],float)
        for x in np.arange(t[0],t[-1],step):s.cc(float(x),c,np.interp(x,t,v))
        return s
    def bend(s,t,cents):s.ev.append((t,.4,('pb',int(np.clip(cents/200*8192,-8191,8191)),0)));return s
    def render(s,dur,fn=None):
        m=mido.MidiFile(ticks_per_beat=480);tr=mido.MidiTrack();m.tracks.append(tr);k=960;tr.append(mido.MetaMessage('set_tempo',tempo=500000));last=0
        tr.append(mido.Message('control_change',control=0,value=s.bank));tr.append(mido.Message('program_change',program=s.prog));tr.append(mido.Message('control_change',control=7,value=115));tr.append(mido.Message('control_change',control=91,value=0));tr.append(mido.Message('control_change',control=93,value=0))
        for t,_,e in sorted(s.ev,key=lambda e:(max(e[0],0),e[1])):
            x=int(round(max(t,0)*k));d=x-last;last=x
            if e[0]=='on':tr.append(mido.Message('note_on',note=e[1],velocity=e[2],time=d))
            elif e[0]=='off':tr.append(mido.Message('note_off',note=e[1],time=d))
            elif e[0]=='cc':tr.append(mido.Message('control_change',control=e[1],value=e[2],time=d))
            else:tr.append(mido.Message('pitchwheel',pitch=e[1],time=d))
        tr.append(mido.MetaMessage('end_of_track',time=int(max(dur*k-last,0)+3*k)));f=f'/tmp/p_{os.getpid()}_{id(s)}';m.save(f+'.mid')
        subprocess.run(['fluidsynth','-ni','-q','-R','0','-C','0','-g','0.6','-r',str(SR),'-O','float','-T','wav','-F',f+'.wav',SF,f+'.mid'],check=True,capture_output=True);x,_=sf.read(f+'.wav',dtype='float32',always_2d=True);os.remove(f+'.wav');os.remove(f+'.mid');n=int(dur*SR);x=np.vstack([x,np.zeros((max(0,n-len(x)),2),np.float32)])[:n]
        l,r=np.cos((s.pan+1)*np.pi/4)*1.414,np.sin((s.pan+1)*np.pi/4)*1.414;return x*[l,r]
if __name__=='__main__':
    # one long note of each candidate, to see that it sounds and how loud it is
    for name,p,n in(('strings',48,'D3'),('slow strings',49,'D3'),('contrabass',43,'D2'),('cello',42,'D3'),('viola',41,'A3'),('choir',52,'D4'),('ooh',53,'D4'),('harp',46,'D4'),('timpani',47,'D2'),('tub bell',14,'D4'),('horn',60,'D3'),('trombone',57,'D2'),('tremolo',44,'D3'),('pizz',45,'D3'),('eng horn',69,'D4'),('duduk-ish shanai',111,'D4'),('nylon',24,'D3'),('brass',61,'D3'),('piano',0,'D3'),('celesta',8,'D5')):
        x=Part(p).note(n,0,3,95).render(5);print(name,'rms %.3f peak %.3f tail %.4f'%(np.sqrt((x[24000:120000]**2).mean()),abs(x).max(),np.sqrt((x[-48000:]**2).mean())))
