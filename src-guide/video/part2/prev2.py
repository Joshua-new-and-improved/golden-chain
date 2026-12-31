import sys
from make2 import *
import make2
a,b,st=map(float,sys.argv[1:4]);ims=[]
w,h=270,480
for T in np.arange(a,b,st):
    j=max(k for k,s in enumerate(SH) if s[2]<=T);n,fn,x0,x1=SH[j]
    x=shot(fn,T-x0,x1-x0,w,h)[0] if fn else cv2.resize(raw(j,T),(w,h),interpolation=cv2.INTER_AREA)
    f=np.ascontiguousarray(finish(x));cv2.putText(f,f'{T:.1f}',(6,470),0,.5,(255,255,255),1);ims.append(f)
c=12;r=[np.hstack(ims[i:i+c]+[np.zeros_like(ims[0])]*(c-len(ims[i:i+c]))) for i in range(0,len(ims),c)];cv2.imwrite(sys.argv[4],np.vstack(r)[...,::-1])
