import torch,sys,time,json,numpy as np,soundfile as sf
from qwen_tts import Qwen3TTSModel
torch.set_num_threads(2)
m=Qwen3TTSModel.from_pretrained('m/Qwen3-TTS-12Hz-1.7B-VoiceDesign',device_map='cpu',dtype=torch.bfloat16,attn_implementation='sdpa')
P1="Forty-nine people were killed... for going to Mass. It was the year three hundred and four. The Emperor had banned the Bible, and banned Sunday Mass. In a small town in Africa, they met anyway."
V=dict(
 a="A deep, warm, slightly weathered male voice in his fifties, a master storyteller narrating a cinematic documentary. Intimate and close to the microphone, with quiet intensity. He leans into the important words, lets the tension build, and sounds truly moved by the story. Natural breaths, varied rhythm, never flat, never like an announcer. Clear neutral English accent.",
 b="A warm, resonant British male narrator in his forties, close-miked, like the opening of an epic historical film. Hushed and gripping at first, then rising with conviction. Expressive, human, with real emotion and wide pitch movement, natural pauses and breaths.",
 c="A young father telling a true story that still shakes him: a low, soft, gravelly male voice, American accent, close to the microphone, conversational and heartfelt, urgent and tender by turns, with natural breathing and dynamic pacing.")
if __name__=='__main__':
    for k in sys.argv[1]:
        torch.manual_seed(1);t=time.time();w,sr=m.generate_voice_design(text=P1,language='English',instruct=V[k],max_new_tokens=600);x=w[0];sf.write(f'd_{k}.wav',x,sr);print(k,round(len(x)/sr,2),'s audio in',round(time.time()-t),'s',flush=True)
