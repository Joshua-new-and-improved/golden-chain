# draw pictures: prompts are read first and the text models freed, then the drawing model runs
import torch,sys,time,gc,json,os,numpy as np
from diffusers import UNet2DConditionModel,AutoencoderKL,EulerDiscreteScheduler,EulerAncestralDiscreteScheduler,DPMSolverMultistepScheduler
from transformers import CLIPTextModel,CLIPTextModelWithProjection,CLIPTokenizer
from PIL import Image
torch.set_num_threads(2);BF=torch.bfloat16
QUAL=', masterpiece, high score, great score, absurdres';NEG='lowres, bad anatomy, bad hands, text, error, missing finger, extra digits, fewer digits, cropped, worst quality, low quality, low score, bad score, average score, signature, watermark, username, blurry, nsfw'
def encode(P):
    o=[]
    a=CLIPTokenizer.from_pretrained('m/anim4/tokenizer');b=CLIPTokenizer.from_pretrained('m/anim4/tokenizer_2');A=CLIPTextModel.from_pretrained('m/anim4/text_encoder',dtype=torch.float32);B=CLIPTextModelWithProjection.from_pretrained('m/anim4/text_encoder_2',dtype=torch.float32)
    with torch.no_grad():
        for p in P:
            x=[];pool=None
            ids=[t(p,truncation=False,add_special_tokens=False).input_ids for t in(a,b)];nch=max(1,-(-len(ids[0])//75))
            for t,m,I in((a,A,ids[0]),(b,B,ids[1])):
                h=[]
                for c in range(nch):
                    q=I[c*75:(c+1)*75];q=[t.bos_token_id]+q+[t.eos_token_id];pad=t.pad_token_id if t.pad_token_id is not None else t.eos_token_id;q=q+[pad]*(77-len(q));r=m(torch.tensor([q]),output_hidden_states=True);h.append(r.hidden_states[-2])
                    if m is B and c==0:pool=r.text_embeds
                x.append(torch.cat(h,1))
            o.append((torch.cat(x,-1).to(BF),pool.to(BF)))
    del A,B;gc.collect();return o
_u={}
def loadu(p):
    # one weight at a time into memory, so the file is never held twice
    from accelerate import init_empty_weights
    from safetensors import safe_open
    with init_empty_weights():u=UNet2DConditionModel.from_config(UNet2DConditionModel.load_config(p))
    f=p+'/diffusion_pytorch_model.safetensors';fd=os.open(f,os.O_RDONLY);M=dict(u.named_modules())
    with safe_open(f,'pt') as g:K=list(g.keys())
    for i in range(0,len(K),60):
        with safe_open(f,'pt') as g:
            for k in K[i:i+60]:
                w=g.get_tensor(k);w=w.to(BF,copy=True,memory_format=torch.channels_last) if w.ndim==4 else w.to(BF,copy=True);a,b=k.rsplit('.',1);M[a]._parameters[b]=torch.nn.Parameter(w,requires_grad=False)
        gc.collect();os.posix_fadvise(fd,0,0,os.POSIX_FADV_DONTNEED)
    os.close(fd);return u.eval()
def unet(p='m/unet8'):
    if p not in _u:_u.clear();gc.collect();_u[p]=loadu(p)
    return _u[p]
def sample(c,W,H,seed,steps=8,u='m/unet8',cfg=1.,neg=None,init=None,strength=1.,smp='dpm',cfgr=.0,log=True,mask=None):
    U=unet(u);s=EulerDiscreteScheduler.from_pretrained('m/anim4/scheduler',timestep_spacing='trailing') if cfg==1 else (DPMSolverMultistepScheduler.from_pretrained('m/anim4/scheduler',use_karras_sigmas=True,algorithm_type='dpmsolver++') if smp=='dpm' else EulerAncestralDiscreteScheduler.from_pretrained('m/anim4/scheduler') if smp=='ea' else EulerDiscreteScheduler.from_pretrained('m/anim4/scheduler',timestep_spacing='trailing'));s.set_timesteps(steps);T=s.timesteps;g=torch.Generator().manual_seed(seed);n=torch.randn((1,4,H//8,W//8),generator=g)
    if init is not None:
        k=int(round(steps*(1-strength)));T=T[k:];x=s.add_noise(init,n,T[:1]);s.set_begin_index(k)
    else:x=n*s.init_noise_sigma
    ids=torch.tensor([[H,W,0,0,H,W]],dtype=BF);t0=time.time()
    with torch.no_grad():
        for t in T:
            z=s.scale_model_input(x,t).to(BF).to(memory_format=torch.channels_last);e=U(z,t,encoder_hidden_states=c[0],added_cond_kwargs=dict(text_embeds=c[1],time_ids=ids)).sample.float()
            if cfg!=1:e0=U(z,t,encoder_hidden_states=neg[0],added_cond_kwargs=dict(text_embeds=neg[1],time_ids=ids)).sample.float();ec=e;e=e0+cfg*(e-e0);e=e*(1-cfgr)+cfgr*e*(ec.std()/e.std())
            x=s.step(e,t,x,generator=g).prev_sample
            if mask is not None:   # keep everything outside the mask as it was
                j=list(T).index(t);bk=s.add_noise(init,n,T[j+1:j+2]) if j+1<len(T) else init;x=mask*x+(1-mask)*bk
            if log:print('  step %.0f %.1fs'%(t,time.time()-t0),flush=True)
    return x
_v=[None]
def vae():
    if _v[0] is None:_v[0]=AutoencoderKL.from_pretrained('m/vae',torch_dtype=BF).eval();_v[0].enable_tiling();_v[0].tile_sample_min_size=512;_v[0].tile_latent_min_size=64;_v[0].tile_overlap_factor=.25
    return _v[0]
def trim():
    import ctypes;gc.collect();ctypes.CDLL('libc.so.6').malloc_trim(0)
def quick(x):
    # rough colours straight from the latent, small picture
    f=torch.tensor([[.3651,.4232,.4341],[-.2533,-.0042,.1068],[.1076,.1111,-.0362],[-.3165,-.2492,-.2188]]);y=(x[0].permute(1,2,0).float()@f+torch.tensor([.1084,-.0175,-.0011])).clamp(-1,1)*.5+.5;return Image.fromarray((y*255).byte().numpy()).resize((x.shape[3]*4,x.shape[2]*4),3)
def decode(x):
    trim()
    with torch.no_grad():y=vae().decode((x/vae().config.scaling_factor).to(BF)).sample.float()
    return Image.fromarray(((y[0].permute(1,2,0).clamp(-1,1)*.5+.5)*255).round().byte().numpy())
def encimg(im):
    y=torch.tensor(np.asarray(im.convert('RGB'))).float().permute(2,0,1)[None]/127.5-1
    with torch.no_grad():return vae().encode(y.to(BF)).latent_dist.mean.float()*vae().config.scaling_factor

def enc_sub(P):
    import subprocess
    json.dump(P,open('/tmp/p.json','w'));subprocess.run([sys.executable,'-c','import gen,json,torch;torch.save(gen.encode(json.load(open("/tmp/p.json"))),"/tmp/p.pt")'],check=True,capture_output=True);return torch.load('/tmp/p.pt')
def run(jobs,W=768,H=1344,**k):
    """jobs: list of (name,prompt,seed[,options]); pictures land in out/"""
    os.makedirs('out',exist_ok=True);P=sorted({j[1] for j in jobs});nl=sorted({(j[3] if len(j)>3 else {}).get('neg',NEG) for j in jobs});E=enc_sub([p+QUAL for p in P]+nl);C=dict(zip(P,E));N=dict(zip(nl,E[len(P):]))
    for j in jobs:
        n,p,sd=j[:3];o=dict(W=W,H=H,**k);o.update(j[3] if len(j)>3 else {});ng=N[o.pop('neg',NEG)];c=C[p];w,h=o.pop('W'),o.pop('H');im=o.pop('image',None);t=time.time()
        L=max(c[0].shape[1],ng[0].shape[1]);pad=lambda z:(torch.cat([z[0]]+[z[0][:,-77:]]*((L-z[0].shape[1])//77),1),z[1])
        if im is not None:o['init']=encimg(Image.open(im).convert('RGB').resize((w,h),3))
        x=sample(pad(c),w,h,sd,neg=pad(ng),log=False,**o);torch.save(x,f'out/{n}.pt');quick(x).save(f'out/q_{n}.png');print(n,round(time.time()-t),flush=True)
    _u.clear();trim()
    for j in jobs:decode(torch.load(f'out/{j[0]}.pt')).save(f'out/{j[0]}.png')
    print('decoded',flush=True)
