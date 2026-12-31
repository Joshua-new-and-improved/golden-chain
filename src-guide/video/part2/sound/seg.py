import sys;a_=sys.argv[1:];sys.argv=['x']
exec(open('aes.py').read())
import numpy as np,json
E=json.load(open('/home/claude/vid/e2/tl.json'));ed=list(E['edge'].items())+[('z',E['end'])];n=48000
S={k:sf.read(f'stem_{k}.wav',dtype='float32')[0] for k in('voice','mus','fx','amb','chant')}
def q(x):sf.write('/tmp/s.wav',np.clip(x,-1,1),n);r=p.forward([{'path':'/tmp/s.wav'}])[0];return ' '.join('%.2f'%r[k] for k in('CE','CU','PQ'))
for (k,a),(_,b) in zip(ed[:-1],ed[1:]):
    if a_ and k not in a_:continue
    if b-a<3:b=a+3.2
    i,j=int(a*n),int(b*n);vm=S['voice']+S['mus']+S['chant'];print(f'{k:6s}','v+m',q(vm[i:j]),'| all',q((vm+S['fx']+S['amb'])[i:j]),flush=True)
if not a_:print('ALL',q(sf.read('mix3.wav')[0]))
