# sharpen a picture to phone size, find its depth and cut the figure out
import torch,numpy as np,cv2,os,sys
from torch import nn
from torch.nn import functional as F
torch.set_num_threads(2)
class RDB(nn.Module):
    def __init__(s,n=64,g=32):
        super().__init__()
        for i in range(5):setattr(s,f'conv{i+1}',nn.Conv2d(n+i*g,g if i<4 else n,3,1,1))
    def forward(s,x):
        L=[x]
        for i in range(4):L.append(F.leaky_relu(getattr(s,f'conv{i+1}')(torch.cat(L,1)),.2))
        return s.conv5(torch.cat(L,1))*.2+x
class RRDB(nn.Module):
    def __init__(s):super().__init__();s.rdb1,s.rdb2,s.rdb3=RDB(),RDB(),RDB()
    def forward(s,x):return s.rdb3(s.rdb2(s.rdb1(x)))*.2+x
class Net(nn.Module):
    def __init__(s,nb=6):
        super().__init__();c=lambda a,b:nn.Conv2d(a,b,3,1,1);s.conv_first=c(3,64);s.body=nn.Sequential(*[RRDB() for _ in range(nb)]);s.conv_body=c(64,64);s.conv_up1=c(64,64);s.conv_up2=c(64,64);s.conv_hr=c(64,64);s.conv_last=c(64,3)
    def forward(s,x):
        f=s.conv_first(x);f=f+s.conv_body(s.body(f));l=lambda z:F.leaky_relu(z,.2);f=l(s.conv_up1(F.interpolate(f,scale_factor=2,mode='nearest')));f=l(s.conv_up2(F.interpolate(f,scale_factor=2,mode='nearest')));return s.conv_last(l(s.conv_hr(f)))
_n=[None]
def up4(im,t=192,p=12):
    if _n[0] is None:n=Net();d=torch.load('m/esr/RealESRGAN_x4plus_anime_6B.pth',weights_only=True,map_location='cpu');n.load_state_dict(d.get('params_ema',d));_n[0]=n.eval().to(torch.bfloat16).to(memory_format=torch.channels_last)
    x=torch.tensor(im).float().permute(2,0,1)[None]/255;H,W=x.shape[2:];o=np.zeros((H*4,W*4,3),np.uint8)
    with torch.no_grad():
        for y in range(0,H,t):
            for z in range(0,W,t):
                y0,z0=max(y-p,0),max(z-p,0);y1,z1=min(y+t+p,H),min(z+t+p,W);r=_n[0](x[:,:,y0:y1,z0:z1].to(torch.bfloat16)).float()[0].clamp(0,1).permute(1,2,0).numpy();h,w=min(t,H-y),min(t,W-z);a,b=(y-y0)*4,(z-z0)*4;o[y*4:(y+h)*4,z*4:(z+w)*4]=(r[a:a+h*4,b:b+w*4]*255+.5).astype(np.uint8)
    return o
def frame(im,W=1080,H=1920,mx=.5,k=1.):
    """crop to 9:16 and scale; k>1 keeps a margin for camera moves"""
    h,w=im.shape[:2];cw=round(h*W/H);x=int((w-cw)*mx);im=im[:,x:x+cw];return cv2.resize(im,(round(W*k),round(H*k)),interpolation=cv2.INTER_AREA)
def depth(im):
    from transformers import AutoModelForDepthEstimation
    m=AutoModelForDepthEstimation.from_pretrained('m/dep').eval();h=1036;w=round(im.shape[1]*h/im.shape[0]/14)*14;x=cv2.resize(im,(w,h),interpolation=cv2.INTER_AREA).astype(np.float32)/255;x=(x-[.485,.456,.406])/[.229,.224,.225]
    with torch.no_grad():d=m(pixel_values=torch.tensor(x).float().permute(2,0,1)[None]).predicted_depth[0].numpy()
    d=(d-d.min())/(np.ptp(d)+1e-6);d=cv2.resize(d,im.shape[1::-1],interpolation=cv2.INTER_LINEAR);return cv2.ximgproc.guidedFilter(im.astype(np.float32)/255,d,12,1e-4) if hasattr(cv2,'ximgproc') else d
if __name__=='__main__':
    os.makedirs('pic',exist_ok=True)
    for n in sys.argv[1:]:
        im=cv2.imread(f'out/{n}.png')[...,::-1].copy();import time;t=time.time();b=up4(im);print('up',round(time.time()-t),flush=True);f=frame(b,k=1.12);cv2.imwrite(f'pic/{n}.png',f[...,::-1]);d=depth(f);np.save(f'pic/{n}_d.npy',d.astype(np.float16));cv2.imwrite(f'pic/{n}_d.png',(d*255).astype(np.uint8));print(n,round(time.time()-t),flush=True)
