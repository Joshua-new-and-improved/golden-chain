import sherpa_onnx,sys,numpy as np,wave
D='kokoro-multi-lang-v1_0/'
import os
if not os.path.isdir(D):D='./'
def mk():
    c=sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(kokoro=sherpa_onnx.OfflineTtsKokoroModelConfig(model=D+'model.onnx',voices=D+'voices.bin',tokens=D+'tokens.txt',data_dir=D+'espeak-ng-data',dict_dir=D+'dict',lexicon=D+'lexicon-us-en.txt,'+D+'lexicon-zh.txt'),num_threads=2))
    return sherpa_onnx.OfflineTts(c)
def save(fn,x,sr):
    w=wave.open(fn,'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr);w.writeframes((np.clip(x,-1,1)*32767).astype('<i2').tobytes());w.close()
if __name__=='__main__':
    t=mk();print(t.num_speakers)
    for n,s in [('am_adam',11),('am_echo',12),('am_eric',13),('am_fenrir',14),('am_michael',16),('am_onyx',17),('bm_daniel',24),('bm_fable',25),('bm_george',26),('bm_lewis',27)]:
        a=t.generate('His own brothers locked him in a tower. Thomas wanted to be a poor friar. His family had other plans.',sid=s,speed=0.95)
        x=np.array(a.samples);save(f'v_{n}.wav',x,a.sample_rate);print(n,s,len(x)/a.sample_rate,a.sample_rate)
