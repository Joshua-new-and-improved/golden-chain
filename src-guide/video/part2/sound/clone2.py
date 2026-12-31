import torch,time,soundfile as sf,json,numpy as np
from qwen_tts import Qwen3TTSModel
torch.set_num_threads(2)
m=Qwen3TTSModel.from_pretrained('m/Qwen3-TTS-12Hz-1.7B-Base',device_map='cpu',dtype=torch.bfloat16,attn_implementation='sdpa')
x,sr=sf.read('f_b1.wav',dtype='float32');J={r['k']:r for r in json.load(open('f_b1.json'))}
def ref(a,b):return (x[int((J[a]['t0']-.1)*sr):int((J[b]['t1']+.25)*sr)],sr)
R1=m.create_voice_clone_prompt(ref_audio=ref('ban1','meet'),ref_text="It was the year three hundred and four. The Emperor had banned the Bible, and banned Sunday Mass. In a small town in Africa... they met anyway.")
R2=m.create_voice_clone_prompt(ref_audio=ref('judge','ans'),ref_text='The judge asked the reader: "Why did you let them in?" He said: "Without Sunday... we cannot live."')
JOB=[('ban1',"It was the year three hundred and four.",R1),('meet',"In a small town in Africa... they met anyway!",R2),('read',"One man read from the Scriptures.",R2),('bread',"A priest broke the bread.",R2),('judge','The judge asked the reader: "Why did you let them in?"',R2),('ans','He said: "Without Sunday... we cannot live."',R2),('q2','"Do you have any Scriptures?"',R2),('heart','"I have them... in my heart."',R2),('world',"Seventeen hundred years later, that same Mass is still offered, all over the world!",R2),('you2',"You can open them, right now!",R2),('app1',"Open Golden Chain! Tap Mass.",R2),('app2',"Every day's readings, and what the saints saw in them.",R2),('end',"It's free! The link is in our bio.",R2)]
for s in range(1,5):
    for k,t,r in JOB:
        torch.manual_seed(s*7);a=time.time();w,q=m.generate_voice_clone(text=t,language='English',voice_clone_prompt=r,max_new_tokens=160);sf.write(f'c_{k}_{s}.wav',w[0],q);print(k,s,round(len(w[0])/q,2),'s in',round(time.time()-a),flush=True)
print('ALL')
