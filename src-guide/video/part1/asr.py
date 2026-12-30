import sherpa_onnx,sys,numpy as np,subprocess
M='/home/claude/vid/tts/sherpa-onnx-zipformer-small-en-2023-06-26/'
r=sherpa_onnx.OfflineRecognizer.from_transducer(encoder=M+'encoder-epoch-99-avg-1.onnx',decoder=M+'decoder-epoch-99-avg-1.onnx',joiner=M+'joiner-epoch-99-avg-1.onnx',tokens=M+'tokens.txt',num_threads=1)
x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',sys.argv[1],'-f','f32le','-ac','1','-ar','16000','-'],capture_output=True).stdout,np.float32)
for a,b in((0,8.2),(8.2,14.6),(14.6,22),(22,28.6),(28.6,33.5),(33.5,40.5),(40.5,47.1),(47.1,58.6)):
    s=r.create_stream();s.accept_waveform(16000,x[int(a*16000):int(b*16000)]);r.decode_stream(s);print(a,s.result.text)
