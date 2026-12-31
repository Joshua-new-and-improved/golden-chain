# repaint part of a picture: the loaf and the chest of the priest
from gen import *;import gen
from PIL import ImageDraw,ImageFilter
im=Image.open('out/loaf_2.png').convert('RGB');W,H=im.size
def pol(P):m=Image.new('L',(W,H),0);d=ImageDraw.Draw(m);[d.polygon([(x*W,y*H) for x,y in p],fill=255) for p in P];return m
m=pol([[(.36,.50),(.62,.50),(.66,.62),(.70,.66),(.70,.76),(.67,.80),(.62,.85),(.50,.875),(.38,.85),(.32,.80),(.29,.76),(.29,.66),(.34,.62)],[(.47,.33),(.54,.33),(.54,.37),(.47,.37)]]).filter(ImageFilter.GaussianBlur(7));m.save('/tmp/m.png')
L=torch.nn.functional.interpolate(torch.tensor(np.asarray(m)).float()[None,None]/255,size=(H//8,W//8),mode='area')
p='1boy, solo, male focus, old man, priest, long white beard, white hair, closed eyes, plain white robe, red cloak, holding a large round flat loaf of brown bread upright in both hands, bread with a cross cut into the crust, golden crust, front view of round bread, upper body, stone room, candlelight, warm light, dark background, rim light, light particles, depth of field, cinematic, anime screencap'
E=enc_sub([p+QUAL,NEG+', candle, flame, cup, bowl, necklace, cross pendant, jewelry']);z=encimg(im);gen._v[0]=None;trim()
for sd in(1,2,3,4):
    x=sample(E[0],W,H,sd,u='m/unet8',cfg=2.4,steps=9,smp='et',neg=E[1],init=z,strength=1.,mask=L,log=False);torch.save(x,f'out/lf_{sd}.pt');print(sd,flush=True)
gen._u.clear();trim()
for sd in(1,2,3,4):decode(torch.load(f'out/lf_{sd}.pt')).save(f'out/lf_{sd}.png')
print('decoded')
