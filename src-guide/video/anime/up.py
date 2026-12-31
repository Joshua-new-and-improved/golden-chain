# sharpen finished drawings of the scenes to phone size: python up.py name ...
from prep import *;import time
K=1.04
for n in sys.argv[1:]:
    n,_,m=n.partition(':');m=int(m or 999)
    y=np.load(f'clips/lo_{n}.npy',mmap_mode='r')[:m];t=time.time();W,H=int(1080*K/2)*2,int(1920*K/2)*2;o=np.lib.format.open_memmap(f'clips/tmp_{n}.npy','w+',np.uint8,(len(y),H,W,3))
    for i in range(len(y)):o[i]=cv2.resize(up4(np.asarray(y[i]).copy(),t=256,p=10),(W,H),interpolation=cv2.INTER_AREA)
    o.flush();del o;os.rename(f'clips/tmp_{n}.npy',f'clips/{n}.npy');print(n,len(y),round(time.time()-t),flush=True)
