import torch,time,soundfile as sf,json,numpy as np
from qwen_tts import Qwen3TTSModel
torch.set_num_threads(2)
m=Qwen3TTSModel.from_pretrained('m/Qwen3-TTS-12Hz-1.7B-Base',device_map='cpu',dtype=torch.bfloat16,attn_implementation='sdpa')
x,sr=sf.read('f_b1.wav',dtype='float32');J={r['k']:r for r in json.load(open('f_b1.json'))}
def ref(a,b):return (x[int((J[a]['t0']-.1)*sr):int((J[b]['t1']+.25)*sr)],sr)
R1=m.create_voice_clone_prompt(ref_audio=ref('ban1','meet'),ref_text="It was the year three hundred and four. The Emperor had banned the Bible, and banned Sunday Mass. In a small town in Africa... they met anyway.")
R2=m.create_voice_clone_prompt(ref_audio=ref('judge','ans'),ref_text='The judge asked the reader: "Why did you let them in?" He said: "Without Sunday... we cannot live."')
JOB=[('hook',"Forty-nine people were killed... for going to Mass!",R2),('you1',"They risked their lives, to hear these words.",R2),('ban2',"The Emperor had banned the Bible, and banned Sunday Mass!",R2),('raid',"Then the soldiers came!",R2)]
for s in range(1,5):
    for k,t,r in JOB:
        torch.manual_seed(s);a=time.time();w,q=m.generate_voice_clone(text=t,language='English',voice_clone_prompt=r,max_new_tokens=160);sf.write(f'c_{k}_{s}.wav',w[0],q);print(k,s,round(len(w[0])/q,2),'s in',round(time.time()-a),flush=True)
print('ALL')
