# quality estimate of finished audio (Audiobox Aesthetics): enjoyment, usefulness, complexity, production quality
import sys,json,torch,warnings;warnings.filterwarnings('ignore');torch.set_num_threads(1)
import torchaudio,soundfile as sf
torchaudio.load=lambda f,*a,**k:(lambda x,sr:(torch.tensor(x.T),sr))(*sf.read(f,dtype='float32',always_2d=True))
from audiobox_aesthetics.infer import initialize_predictor
p=initialize_predictor('/home/claude/vid/tts2/m/aes/checkpoint.pt')
for f in sys.argv[1:]:r=p.forward([{'path':f}])[0];print(f,{k:round(v,2) for k,v in r.items()},flush=True)
