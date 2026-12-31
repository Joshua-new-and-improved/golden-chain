import sys,torch,time,soundfile as sf,json
from vd import m
TXT="""Forty-nine people were killed... for going to Mass.

It was the year three hundred and four. The Emperor had banned the Bible, and banned Sunday Mass.

In a small town in Africa... they met anyway. One man read from the Scriptures. A priest broke the bread.

Then the soldiers came.

The judge asked the reader: "Why did you let them in?"

He said: "Without Sunday... we cannot live."

"Do you have any Scriptures?"

"I have them... in my heart."

Seventeen hundred years later, that same Mass is still offered, all over the world.

They risked their lives to hear these words. You can open them right now.

Open Golden Chain. Tap Mass. Every day's readings, and what the saints saw in them.

It's free. The link is in our bio."""
S=dict(
 h="A deep, low-pitched, rich baritone British male narrator in his forties, close-miked, like the opening of an epic historical film. Hushed and gripping, with forward drive and quiet urgency, leaning hard into the key words; stern as the judge, calm and unshakeable as the martyr, then warm and personal when he turns to the listener. Expressive, human, with real emotion, wide pitch movement, and natural breaths. His voice stays low and full, never shouting, never like an announcer.",
 g="A warm, resonant British male storyteller in his forties, close to the microphone, telling a gripping true story in a short film that must hold you from the first word. Urgent and vivid, with drive and forward pace, wide expressive melody and strong emphasis on the key words. He is stern as the judge, calm and unshakeable as the martyr, awed at the size of the Church, and warm and personal when he turns to the listener. Real emotion, natural breaths, crisp clear diction, never monotone.",
 b="A warm, resonant British male narrator in his forties, close-miked, like the opening of an epic historical film. Hushed and gripping at first, then rising with conviction. Expressive, human, with real emotion and wide pitch movement, natural pauses and breaths.",
 e="A gifted male storyteller in his late thirties with a rich, warm, slightly husky baritone voice, neutral English accent, speaking close to the microphone for a gripping short film. He is deeply moved: tense and hushed at the danger, stern as the judge, quiet and unshakeable as the martyr, then full of wonder and warmth when he speaks to the viewer. Very expressive, lively melody, natural breaths and pauses, never monotone, never like an announcer.",
 f="A seasoned actor in his fifties with a deep, warm, textured voice, telling a true story by firelight. Cinematic, intimate, dramatic; he slows down on the key words, drops to almost a whisper, then swells with emotion. Vivid intonation, real breaths, heartfelt and human.")
if __name__=='__main__':
    for a in sys.argv[1:]:
        k,sd=a[0],int(a[1:]);torch.manual_seed(sd);t=time.time();w,sr=m.generate_voice_design(text=TXT,language='English',instruct=S[k],max_new_tokens=1400);sf.write(f'f_{a}.wav',w[0],sr);print(a,round(len(w[0])/sr,1),'s in',round(time.time()-t),flush=True)
