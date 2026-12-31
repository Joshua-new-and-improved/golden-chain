import torch,sys,numpy as np,librosa,json,torch.nn as nn,warnings;warnings.filterwarnings('ignore')
from transformers import Wav2Vec2Processor,Wav2Vec2FeatureExtractor,WhisperProcessor,WhisperForConditionalGeneration,Wav2Vec2ForCTC
from transformers.models.wav2vec2.modeling_wav2vec2 import Wav2Vec2Model,Wav2Vec2PreTrainedModel
import transformers;transformers.logging.set_verbosity_error();torch.set_num_threads(2)
class Head(nn.Module):
    def __init__(s,c):super().__init__();s.dense=nn.Linear(c.hidden_size,c.hidden_size);s.dropout=nn.Dropout(0);s.out_proj=nn.Linear(c.hidden_size,c.num_labels)
    def forward(s,x):return s.out_proj(torch.tanh(s.dense(x)))
class Emo(Wav2Vec2PreTrainedModel):
    _tied_weights_keys=[]
    all_tied_weights_keys={}
    def __init__(s,c):super().__init__(c);s.wav2vec2=Wav2Vec2Model(c);s.classifier=Head(c);s.init_weights()
    def forward(s,x):return s.classifier(s.wav2vec2(x)[0].mean(1))
_c={}
def L(k):
    if k not in _c:
        if k=='utmos':_c[k]=torch.jit.load('m/utmos/utmos.jit')
        if k=='emo':_c[k]=Emo.from_pretrained('m/emo').eval()
        if k=='wh':_c[k]=(WhisperProcessor.from_pretrained('m/whisper-large-v3-turbo'),WhisperForConditionalGeneration.from_pretrained('m/whisper-large-v3-turbo',dtype=torch.bfloat16).eval())
        if k=='pho':
            import json as J;v=J.load(open('m/pho/vocab.json'));_c[k]=({b:a for a,b in v.items()},Wav2Vec2ForCTC.from_pretrained('m/pho').eval())
    return _c[k]
def load(p):return librosa.load(p,sr=16000)[0]
@torch.inference_mode()
def utmos(x):
    try:
        from speechmos import dnsmos;r=dnsmos.run(np.clip(x,-1,1),16000);return r['ovrl_mos']
    except Exception as e:return -1
@torch.inference_mode()
def emo(x):x=(x-x.mean())/(x.std()+1e-7);return L('emo')(torch.tensor(x)[None].float())[0].numpy().round(3)   # arousal, dominance, valence
@torch.inference_mode()
def asr(x):
    p,m=L('wh');o=[]
    for i in range(0,len(x),16000*28):f=p(x[i:i+16000*28],sampling_rate=16000,return_tensors='pt').input_features.to(torch.bfloat16);o.append(p.batch_decode(m.generate(f,language='en',task='transcribe'),skip_special_tokens=True)[0])
    return ' '.join(o)
@torch.inference_mode()
def phones(x):
    v,m=L('pho');x=(x-x.mean())/(x.std()+1e-7);l=m(torch.tensor(x)[None].float()).logits[0];i=l.argmax(-1).tolist();o=[];pr=-1;T=[]
    for n,k in enumerate(i):
        if k!=pr and k not in(0,1,2,3):o.append(v[k]);T.append(n*.02)
        pr=k
    return o,T
def f0(x):
    f,v,_=librosa.pyin(x,fmin=55,fmax=400,sr=16000,frame_length=1024);f=f[~np.isnan(f)];s=12*np.log2(f/np.median(f));return round(float(np.median(f))),round(float(s.std()),2),round(float(np.percentile(s,95)-np.percentile(s,5)),1)
if __name__=='__main__':
    for p in sys.argv[1:]:x=load(p);print(p,'MOS %.2f'%utmos(x),'arousal/dom/val',emo(x),'f0 med/std/range',f0(x),'\n   ',asr(x),'\n   ',' '.join(phones(x)[0])[:900],flush=True)
