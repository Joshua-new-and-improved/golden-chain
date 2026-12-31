import soundfile as sf,numpy as np,json
E=json.load(open('/home/claude/vid/e2/tl.json'))['edge'];S={k:sf.read(f'stem_{k}.wav',dtype='float32')[0] for k in('voice','mus','fx','amb','chant')};n=48000
db=lambda x:round(20*np.log10(np.sqrt((x**2).mean())+1e-6))
print('t   '+' '.join(f'{k:>6s}' for k in S))
for t in range(0,int(len(S['voice'])/n)):
    s=[k for k,v in E.items() if v<=t+.5][-1];print(f'{t:3d} '+' '.join(f'{db(x[t*n:(t+1)*n]):6d}' for x in S.values()),s,end='   |  ' if t%2==0 else '\n')
