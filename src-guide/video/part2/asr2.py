import sherpa_onnx,sys,numpy as np,subprocess
M='/home/claude/vid/tts/sherpa-onnx-zipformer-small-en-2023-06-26/'
r=sherpa_onnx.OfflineRecognizer.from_transducer(encoder=M+'encoder-epoch-99-avg-1.onnx',decoder=M+'decoder-epoch-99-avg-1.onnx',joiner=M+'joiner-epoch-99-avg-1.onnx',tokens=M+'tokens.txt',num_threads=1)
x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',sys.argv[1],'-f','f32le','-ac','1','-ar','16000','-'],capture_output=True).stdout,np.float32)
for a,b in((0,4),(4,10.6),(10.6,14.4),(14.4,19),(19,21.6),(21.6,25.6),(25.6,29.2),(29.2,34.3),(34.3,40.6),(40.6,45.9),(45.9,52.8),(52.8,58.4)):
    s=r.create_stream();s.accept_waveform(16000,x[int(a*16000):int(b*16000)]);r.decode_stream(s);print(a,s.result.text)
