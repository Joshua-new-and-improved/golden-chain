from gen import *;import gen
from PIL import ImageDraw,ImageFilter
im=Image.open('out/lf_3.png').convert('RGB');W,H=im.size
m=Image.new('L',(W,H),0);d=ImageDraw.Draw(m);d.polygon([(int(x*W),int(y*H)) for x,y in[(.375,.505),(.43,.515),(.56,.515),(.612,.505),(.625,.60),(.625,.70),(.57,.715),(.52,.70),(.46,.70),(.40,.715),(.375,.70),(.365,.60)]],fill=255);m=m.filter(ImageFilter.GaussianBlur(7))
L=torch.nn.functional.interpolate(torch.tensor(np.asarray(m)).float()[None,None]/255,size=(H//8,W//8),mode='area')
p='1boy, solo, male focus, old man, priest, long white beard, white hair, closed eyes, plain white robe, simple white tunic, white cloth folds, red cloak, holding bread, warm light from below, upper body, stone room, candlelight, dark background, anime screencap'
E=enc_sub([p+QUAL,NEG+', window, wood, cross, necklace, pendant, jewelry, armor, buttons, black clothes, sky']);z=encimg(im);gen._v[0]=None;trim()
for sd in(1,2,3):x=sample(E[0],W,H,sd,u='m/unet8',cfg=2.4,steps=9,smp='et',neg=E[1],init=z,strength=1.,mask=L,log=False);torch.save(x,f'out/lg_{sd}.pt');print(sd,flush=True)
gen._u.clear();trim()
A=np.asarray(m,np.float32)[...,None]/255;I=np.asarray(im,np.float32)
for sd in(1,2,3):o=np.asarray(decode(torch.load(f'out/lg_{sd}.pt')),np.float32);a=np.clip(A*1.6,0,1);Image.fromarray((o*a+I*(1-a)).astype(np.uint8)).save(f'out/lg_{sd}.png')
print('decoded')
