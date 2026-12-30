import make,sc,sys
from make import *
import numpy as np,cv2
w,h=270,480;ims=[]
for T in np.arange(float(sys.argv[1]),float(sys.argv[2]),float(sys.argv[3])):
    j=max(k for k,s in enumerate(SH) if s[2]<=T);n,fn,a,b=SH[j]
    if fn is None:continue
    x,_=sc.shot(fn,T-a,b-a,w,h);f=finish(x);f=np.ascontiguousarray(f);cv2.putText(f,f'{T:.1f}',(6,470),0,.5,(255,255,255),1);ims.append(f)
c=12;r=[np.hstack(ims[i:i+c]+[np.zeros_like(ims[0])]*(c-len(ims[i:i+c]))) for i in range(0,len(ims),c)];cv2.imwrite(sys.argv[4],np.vstack(r)[...,::-1])
