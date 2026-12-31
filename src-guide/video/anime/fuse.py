# merge a speed-up LoRA into the drawing model, tensor by tensor (little memory)
import torch,json,struct,sys,os,shutil
from safetensors import safe_open
from safetensors.torch import load_file
lo,out=sys.argv[1],sys.argv[2];sd=load_file(lo) if lo!='none' else {};src='m/anim4/unet/diffusion_pytorch_model.safetensors';os.makedirs(out,exist_ok=True);shutil.copy('m/anim4/unet/config.json',out)
f=safe_open(src,'pt');keys=list(f.keys());nm={k[:-7].replace('.','_'):k for k in keys if k.endswith('.weight')};base={}
for k in sd:
    if k.endswith('.lora_down.weight'):
        b=k[:-17];t=nm.get(b.replace('lora_unet_',''))
        if t is None:print('miss',b);continue
        base[t]=b
print('to merge',len(base));h={};off=0
for k in keys:
    s=f.get_slice(k).get_shape();n=2
    for q in s:n*=q
    h[k]=dict(dtype='BF16',shape=s,data_offsets=[off,off+n]);off+=n
j=json.dumps(h).encode();j+=b' '*(-len(j)%8)
with open(out+'/diffusion_pytorch_model.safetensors','wb') as g:
    g.write(struct.pack('<Q',len(j)));g.write(j)
    for k in keys:
        w=f.get_tensor(k)
        if k in base:
            b=base[k];d=sd[b+'.lora_down.weight'].float();u=sd[b+'.lora_up.weight'].float();r=d.shape[0];a=float(sd[b+'.alpha'])/r if b+'.alpha' in sd else 1.
            w=w.float()+a*(u.flatten(1)@d.flatten(1)).reshape(w.shape)
        g.write(w.to(torch.bfloat16).contiguous().view(torch.uint8).numpy().tobytes())
print('ok',off)
