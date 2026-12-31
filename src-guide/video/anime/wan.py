# picture-to-animation model (Wan 2.1 Fun 1.3B), written small so that it runs here in little memory
import torch,math,json,os,sys,time,gc,numpy as np
from torch import nn
from torch.nn import functional as F
from safetensors import safe_open
from PIL import Image
torch.set_num_threads(2);BF=torch.bfloat16
FUN='w/Wan2.1-Fun-V1.1-1.3B-InP/diffusion_pytorch_model.safetensors';BASE='w/WanVideo_comfy/Wan2_1-T2V-1_3B_bf16.safetensors';FAST='w/WanVideo_comfy/Wan2_1-T2V_FastWan_1_3B_bf16.safetensors';TURBO='w/TurboWan2.1-T2V-1.3B-480P/TurboWan2.1-T2V-1.3B-480P.pth'
def trim():import ctypes;gc.collect();ctypes.CDLL('libc.so.6').malloc_trim(0)
class Wan:
    """weights as a dict; speed=the few-step version whose change is added"""
    def __init__(s,speed='turbo',k=1.):
        f=safe_open(FUN,'pt');b=safe_open(BASE,'pt');kb=set(b.keys())
        if speed=='turbo':T=torch.load(TURBO,map_location='cpu',weights_only=True,mmap=True);get=lambda q:T[q]
        elif speed=='fast':a=safe_open(FAST,'pt');get=a.get_tensor
        s.W={}
        for q in f.keys():
            w=f.get_tensor(q).float()
            if speed and q in kb and q!='patch_embedding.weight':w0=b.get_tensor(q).float();w=w+k*(get(q).float().reshape(w0.shape)-w0).reshape(w.shape)
            elif speed and q=='patch_embedding.weight':w0=b.get_tensor(q).float();w[:,:16]+=k*(get(q).float().reshape(w0.shape)-w0)
            s.W[q]=w.to(BF) if w.ndim>1 and 'modulation' not in q else w
        s.L=1+max(int(q.split('.')[1]) for q in s.W if q.startswith('blocks.'));s.H=12;s.d=1536
        trim()
    def lin(s,n,x):return F.linear(x,s.W[n+'.weight'],s.W[n+'.bias'].to(BF))
    def rms(s,n,x):return (x*torch.rsqrt(x.float().pow(2).mean(-1,keepdim=True)+1e-6).to(BF))*s.W[n+'.weight'].to(BF)
    def ln(s,x,n=None):return F.layer_norm(x.float(),(x.shape[-1],),s.W[n+'.weight'] if n else None,s.W[n+'.bias'] if n else None,1e-6)
    def prep(s,text,img):
        c=torch.zeros(1,512,4096,dtype=BF);c[0,:text.shape[0]]=text[:512];c=s.lin('text_embedding.2',F.gelu(s.lin('text_embedding.0',c),approximate='tanh'))
        v=F.layer_norm(img.float(),(1280,),s.W['img_emb.proj.0.weight'],s.W['img_emb.proj.0.bias']).to(BF);v=s.lin('img_emb.proj.3',F.gelu(s.lin('img_emb.proj.1',v)));v=F.layer_norm(v.float(),(1536,),s.W['img_emb.proj.4.weight'],s.W['img_emb.proj.4.bias']).to(BF)
        # keys and values of the words and the picture never change: work them out once
        s.kv=[]
        sp=lambda x:x.view(1,-1,s.H,s.d//s.H).transpose(1,2)
        for i in range(s.L):p=f'blocks.{i}.cross_attn.';s.kv.append((sp(s.rms(p+'norm_k',s.lin(p+'k',c))),sp(s.lin(p+'v',c)),sp(s.rms(p+'norm_k_img',s.lin(p+'k_img',v))),sp(s.lin(p+'v_img',v))))
    def rope(s,f,h,w):
        d=s.d//s.H;r=[d-4*(d//6),2*(d//6),2*(d//6)];g=lambda n,q:torch.outer(torch.arange(n).float(),1/10000**(torch.arange(0,q,2).float()/q));a,b,c=g(f,r[0]),g(h,r[1]),g(w,r[2]);a=torch.cat([a[:,None,None].expand(f,h,w,-1),b[None,:,None].expand(f,h,w,-1),c[None,None].expand(f,h,w,-1)],-1).reshape(f*h*w,-1);s.cs=(a.cos()[None,None],a.sin()[None,None])
    def rot(s,x):x=x.float();a,b=x[...,::2],x[...,1::2];c,q=s.cs;return torch.stack([a*c-b*q,a*q+b*c],-1).flatten(-2).to(BF)
    @torch.no_grad()
    def __call__(s,x,t):
        """x: (36,f,h,w) ; t: 0..1000 -> (16,f,h,w) direction"""
        _,f,h,w=x.shape;x=F.conv3d(x[None].to(BF),s.W['patch_embedding.weight'],s.W['patch_embedding.bias'].to(BF),stride=(1,2,2));f,h,w=x.shape[2:];x=x.flatten(2).transpose(1,2)
        if getattr(s,'_g',None)!=(f,h,w):s.rope(f,h,w);s._g=(f,h,w)
        p=float(t)*torch.pow(torch.tensor(10000.,dtype=torch.float64),-torch.arange(128).double()/128);e=torch.cat([p.cos(),p.sin()])[None].float();W=s.W;l=lambda n,z:F.linear(z,W[n+'.weight'].float(),W[n+'.bias'].float());e=l('time_embedding.2',F.silu(l('time_embedding.0',e)));e0=l('time_projection.1',F.silu(e)).view(1,6,-1)
        sp=lambda z:z.view(1,-1,s.H,s.d//s.H).transpose(1,2);jo=lambda z:z.transpose(1,2).reshape(1,-1,s.d);at=F.scaled_dot_product_attention
        for i in range(s.L):
            b=f'blocks.{i}.';m=(W[b+'modulation'].float()+e0).chunk(6,1);y=(s.ln(x)*(1+m[1])+m[0]).to(BF);q=s.rot(sp(s.rms(b+'self_attn.norm_q',s.lin(b+'self_attn.q',y))));k=s.rot(sp(s.rms(b+'self_attn.norm_k',s.lin(b+'self_attn.k',y))));v=sp(s.lin(b+'self_attn.v',y));y=s.lin(b+'self_attn.o',jo(at(q,k,v)));x=(x.float()+y.float()*m[2]).to(BF);del q,k,v
            q=sp(s.rms(b+'cross_attn.norm_q',s.lin(b+'cross_attn.q',s.ln(x,b+'norm3').to(BF))));K=s.kv[i];x=x+s.lin(b+'cross_attn.o',jo(at(q,K[0],K[1])+at(q,K[2],K[3])));y=(s.ln(x)*(1+m[4])+m[3]).to(BF);y=s.lin(b+'ffn.2',F.gelu(s.lin(b+'ffn.0',y),approximate='tanh'));x=(x.float()+y.float()*m[5]).to(BF)
        m=(W['head.modulation'].float()+e[:,None]).chunk(2,1);x=F.linear((s.ln(x)*(1+m[1])+m[0]),W['head.head.weight'].float(),W['head.head.bias'].float());return x[0].view(f,h,w,1,2,2,16).permute(6,0,3,1,4,2,5).reshape(16,f,h*2,w*2)
# ---------------------------------------------------------------- words
@torch.no_grad()
def words(P,n=256):
    """text encoder (umt5-xxl), one layer at a time from disk"""
    from transformers import AutoTokenizer
    tk=AutoTokenizer.from_pretrained('w/umt5-xxl');I=[tk(p,truncation=True,max_length=n).input_ids for p in P];f=safe_open('w/WanVideo_comfy/umt5-xxl-enc-fp8_e4m3fn.safetensors','pt');g=lambda k:f.get_tensor(k).to(BF);em=f.get_slice('token_embedding.weight');X=[torch.stack([em[i:i+1][0] for i in q])[None].to(BF) for q in I]
    nr=lambda x,w:(x.float()*torch.rsqrt(x.float().pow(2).mean(-1,keepdim=True)+1e-6)*w.float()).to(BF);L=1+max(int(k.split('.')[1]) for k in f.keys() if k.startswith('blocks.'))
    def bias(l,E):
        r=torch.arange(l)[None]-torch.arange(l)[:,None];b=(r>0).long()*16;r=r.abs();b=b+torch.where(r<8,r,torch.minimum(8+(torch.log(r.float().clamp(min=1)/8)/math.log(128/8)*8).long(),torch.tensor(15)));return E[b].permute(2,0,1)[None]
    for i in range(L):
        W={k:g(f'blocks.{i}.'+k) for k in('norm1.weight','attn.q.weight','attn.k.weight','attn.v.weight','attn.o.weight','norm2.weight','ffn.gate.0.weight','ffn.fc1.weight','ffn.fc2.weight','pos_embedding.embedding.weight')}
        for j,x in enumerate(X):
            y=nr(x,W['norm1.weight']);l=y.shape[1];s=lambda n:F.linear(y,W[f'attn.{n}.weight']).view(1,l,64,64).transpose(1,2);y=F.scaled_dot_product_attention(s('q'),s('k'),s('v'),attn_mask=bias(l,W['pos_embedding.embedding.weight']).to(BF));x=x+F.linear(y.transpose(1,2).reshape(1,l,4096),W['attn.o.weight']);y=nr(x,W['norm2.weight']);X[j]=x+F.linear(F.gelu(F.linear(y,W['ffn.gate.0.weight']),approximate='tanh')*F.linear(y,W['ffn.fc1.weight']),W['ffn.fc2.weight'])
        del W
    w=g('norm.weight');return [nr(x,w)[0] for x in X]
@torch.no_grad()
def look(im):
    from transformers import CLIPVisionConfig,CLIPVisionModel
    c=CLIPVisionConfig(hidden_size=1280,intermediate_size=5120,num_hidden_layers=32,num_attention_heads=16,patch_size=14,image_size=224,hidden_act='gelu',projection_dim=1024)
    if not hasattr(look,'m'):
        with torch.device('meta'):look.m=CLIPVisionModel(c)
        f=safe_open('w/Wan_2.1_ComfyUI_repackaged/split_files/clip_vision/clip_vision_h.safetensors','pt');want=look.m.state_dict();sd={}
        for k in want:
            q=k if k in f.keys() else 'vision_model.'+k
            if q in f.keys():sd[k]=f.get_tensor(q).to(BF)
            else:print('missing',k)
        look.m.load_state_dict(sd,assign=True,strict=False);em=look.m.vision_model.embeddings if hasattr(look.m,'vision_model') else look.m.embeddings;em.register_buffer('position_ids',torch.arange(257)[None],persistent=False);look.m.eval()
    x=torch.tensor(np.asarray(im.convert('RGB'))).float().permute(2,0,1)[None]/255;x=F.interpolate(x,size=(224,224),mode='bicubic',align_corners=False,antialias=True).clamp(0,1);x=(x-torch.tensor([.48145466,.4578275,.40821073])[None,:,None,None])/torch.tensor([.26862954,.26130258,.27577711])[None,:,None,None]
    return look.m(pixel_values=x.to(BF),output_hidden_states=True).hidden_states[-2].float()
# ---------------------------------------------------------------- pictures <-> latents
_v=[None]
def vae():
    if _v[0] is None:
        from diffusers import AutoencoderKLWan
        import diffusers.models.autoencoders.autoencoder_kl_wan as K
        CL=torch.channels_last_3d
        def cf(self,x,cache_x=None):
            p=list(self._padding)
            if cache_x is not None and p[4]>0:x=torch.cat([cache_x.to(x.device),x],2);p[4]-=cache_x.shape[2]
            if p[4]>0:x=F.pad(x,(0,0,0,0,p[4],0))
            return F.conv3d(x.to(memory_format=CL),self.weight,self.bias,self.stride,(0,p[2],p[0]))
        def nf(self,x):
            n=x.float().pow(2).sum(1,keepdim=True).clamp_min(1e-24).rsqrt().to(x.dtype);return x*n*(self.scale*self.gamma).to(x.dtype)+(self.bias.to(x.dtype) if torch.is_tensor(self.bias) else self.bias)
        K.WanCausalConv3d.forward=cf;K.WanRMS_norm.forward=nf
        _v[0]=AutoencoderKLWan.from_pretrained('w/FastWan2.1-T2V-1.3B-Diffusers/vae',torch_dtype=BF).eval()
        for m in _v[0].modules():
            if isinstance(m,nn.Conv3d):m.weight.data=m.weight.data.to(memory_format=CL)
            elif isinstance(m,nn.Conv2d):m.weight.data=m.weight.data.to(memory_format=torch.channels_last)
    return _v[0]
def ms():c=vae().config;return torch.tensor(c.latents_mean)[:,None,None,None],torch.tensor(c.latents_std)[:,None,None,None]
def ten(im,W,H):return torch.tensor(np.asarray(im.convert('RGB').resize((W,H),3))).float().permute(2,0,1)/127.5-1
@torch.no_grad()
def encode(first,last,n,W,H):
    """condition for n frames: known first (and last) picture, grey between"""
    v=torch.zeros(3,n,H,W);v[:,0]=ten(first,W,H)
    if last is not None:v[:,-1]=ten(last,W,H)
    z=vae().encode(v[None].to(BF)).latent_dist.mode()[0].float();m,s=ms();z=(z-m)/s;k=torch.zeros(4,z.shape[1],H//8,W//8);k[:,0]=1
    if last is not None:k[3,-1]=1
    return torch.cat([k,z])
@torch.no_grad()
def decode(z):m,s=ms();y=vae().decode((z*s+m)[None].to(BF)).sample[0].float();return ((y.clamp(-1,1)*.5+.5)*255).round().byte().permute(1,2,3,0).numpy()
SCH=dict(turbo=[.9877,.934,.853,.609],fast=[1.,.757,.522],turbo5=[.9877,.95,.90,.80,.55],turbo3=[.9877,.90,.65])
@torch.no_grad()
def make(M,cond,seed,sch='turbo',log=True):
    g=torch.Generator().manual_seed(seed);shp=(16,)+cond.shape[1:];S=SCH[sch] if isinstance(sch,str) else sch;x=torch.randn(shp,generator=g);t0=time.time()
    for i,s in enumerate(S):
        v=M(torch.cat([x,cond]),s*1000);x0=x-s*v
        if i+1<len(S):n=S[i+1];x=(1-n)*x0+n*torch.randn(shp,generator=g)
        if log:print('   step',i+1,round(time.time()-t0),flush=True)
    return x0
# small fast decoder, for looking at drafts
_t=[None]
@torch.no_grad()
def tae(z):
    if _t[0] is None:
        from safetensors.torch import load_file
        _t[0]={k[8:]:w.to(BF).to(memory_format=torch.channels_last) if w.ndim==4 else w.to(BF) for k,w in load_file('w/tae/taew2_1.safetensors').items() if k.startswith('decoder.')}
    W=_t[0];Z=z.permute(1,0,2,3).to(BF).contiguous(memory_format=torch.channels_last);cv=lambda n,x,p=1:F.conv2d(x,W[n+'.weight'],W.get(n+'.bias'),padding=p);past={};O=[]
    def mem(n,x):p=torch.cat([past.get(n,torch.zeros_like(x[:1])),x[:-1]]);past[n]=x[-1:].clone();y=torch.cat([x,p],1);y=cv(n+'.conv.4',F.relu(cv(n+'.conv.2',F.relu(cv(n+'.conv.0',y)))));s=cv(n+'.skip',x,0) if n+'.skip.weight' in W else x;return F.relu(y+s)
    def grow(n,x):y=cv(n+'.conv',x,0);k=y.shape[1]//x.shape[1];return y.reshape(-1,x.shape[1],*x.shape[2:]) if k>1 else y
    up=lambda x:F.interpolate(x,scale_factor=2,mode='nearest')
    for j in range(len(Z)):   # one latent at a time, remembering the last picture of each layer
        x=F.relu(cv('1',torch.tanh(Z[j:j+1]/3)*3))
        for a,b,g,c in((3,6,7,8),(9,12,13,14),(15,18,19,20)):
            for i in range(a,b):x=mem(str(i),x)
            x=cv(str(c),grow(str(g),up(x)))
        O.append((cv('22',F.relu(x)).float().clamp(0,1)*255).round().byte())
    return torch.cat(O)[3:].permute(0,2,3,1).numpy()
@torch.no_grad()
def encode2(first,last,n,W,H):
    """as encode, but the grey middle is worked out only once"""
    L=1+(n-1)//4
    if last is not None or n<=13:return encode(first,last,n,W,H)
    q=encode(first,None,13,W,H);k=torch.zeros(4,L,H//8,W//8);k[:,0]=1;return torch.cat([k,torch.cat([q[4:],q[4:,-1:].expand(-1,L-4,-1,-1)],1)])
