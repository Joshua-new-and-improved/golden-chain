import sys,torch,librosa,numpy as np,glob,os,json,warnings;warnings.filterwarnings('ignore')
from transformers import AutoFeatureExtractor,ASTForAudioClassification
import transformers;transformers.logging.set_verbosity_error();torch.set_num_threads(1)
f=AutoFeatureExtractor.from_pretrained('../tts2/m/ast');m=ASTForAudioClassification.from_pretrained('../tts2/m/ast').eval()
for p in sys.argv[1:] or sorted(glob.glob('raw/*.mp3')):
    try:x,_=librosa.load(p,sr=16000,duration=40)
    except Exception as e:print(p,'ERR');continue
    r=np.sqrt((x**2).mean());o=[]
    for s in range(0,max(1,min(len(x),16000*30)),16000*10):
        with torch.inference_mode():l=torch.sigmoid(m(**f(x[s:s+160000],sampling_rate=16000,return_tensors='pt')).logits[0])
        t=l.topk(4);o.append(' '.join(f'{m.config.id2label[int(i)].split(",")[0]}:{v:.2f}' for v,i in zip(t.values,t.indices)))
    print(os.path.basename(p)[:-4],round(len(x)/16000,1),'rms%.3f pk%.2f'%(r,abs(x).max()),' || '.join(o),flush=True)
