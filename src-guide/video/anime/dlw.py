from huggingface_hub import hf_hub_download as d
import time,sys
L=[('alibaba-pai/Wan2.1-Fun-V1.1-1.3B-InP','config.json'),('alibaba-pai/Wan2.1-Fun-V1.1-1.3B-InP','diffusion_pytorch_model.safetensors'),('Comfy-Org/Wan_2.1_ComfyUI_repackaged','split_files/clip_vision/clip_vision_h.safetensors'),('FastVideo/FastWan2.1-T2V-1.3B-Diffusers','vae/config.json'),('FastVideo/FastWan2.1-T2V-1.3B-Diffusers','vae/diffusion_pytorch_model.safetensors'),('google/umt5-xxl','spiece.model'),('google/umt5-xxl','tokenizer.json'),('google/umt5-xxl','tokenizer_config.json'),('google/umt5-xxl','special_tokens_map.json'),('Kijai/WanVideo_comfy','umt5-xxl-enc-fp8_e4m3fn.safetensors'),('Kijai/WanVideo_comfy','Wan2_1-T2V_FastWan_1_3B_bf16.safetensors'),('Kijai/WanVideo_comfy','Wan2_1-T2V-1_3B_bf16.safetensors'),('TurboDiffusion/TurboWan2.1-T2V-1.3B-480P','TurboWan2.1-T2V-1.3B-480P.pth')]
for r,f in L:
    for i in range(8):
        try:t=time.time();d(r,f,local_dir='w/'+r.split('/')[1]);print('ok',f,round(time.time()-t),flush=True);break
        except Exception as e:print('retry',f,str(e)[:160],flush=True);time.sleep(25)
print('DONE')
