from gen import *;from pr2 import D;import sys
PV=dict(u='m/unet8',cfg=2.0,steps=8,smp='et')
run([(f'{n}_{s}',D[n],s,PV) for a in sys.argv[1:] for n,s in[(a.split(':')[0],int(a.split(':')[1]))]])
