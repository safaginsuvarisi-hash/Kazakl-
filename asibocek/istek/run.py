import os,sys,asyncio,subprocess
sys.path.insert(0,'asibocek/istek');i=int(sys.argv[1]);D='b4_cikti';os.makedirs(D,exist_ok=True);os.makedirs('v2',exist_ok=True)
subprocess.run([sys.executable,'-m','pip','install','-q','scipy'])
import soundfile as sf,edge_tts,torch,numpy as np
from sesk import *
from faster_whisper import WhisperModel
A='tr-TR-AhmetNeural';B='en-US-BrianMultilingualNeural';F=[];R=[]
async def g(X):
    for k,(v,t,r,p) in X.items():
        for z in range(5):
            try: await edge_tts.Communicate(t,v,rate=r,pitch=p).save(f'v2/{k}.mp3');break
            except Exception as e: print(e);await asyncio.sleep(3)
asyncio.run(g({'z':(A,"Oh be, keyfimiz yerinde vallahi! Gel bakalım buraya, ne yapıyorsun sen orada? Biz buranın ağasıyız, haberin olsun!",'+0%','+0Hz'),
 'f':(B,"Abi vallahi çok teşekkür ederim, Allah razı olsun. Benim bir şeyim yok abi, ben böyle de iyiyim, sen hiç merak etme.",'-4%','+0Hz')}))
for k,s in(('z',2.2),('f',2.8)):
    x=berrak(rb(load(k),s,1.04),.4);sf.write(f'v2/{k}0.wav',x/np.abs(x).max()*.9,sr);subprocess.run(f'ffmpeg -v error -y -i v2/{k}0.wav -ac 1 -ar 24000 v2/{k}.wav',shell=True,check=True)
l=torch.load;torch.load=lambda *a,**k:l(*a,**{**k,'map_location':'cpu'})
from chatterbox.mtl_tts import ChatterboxMultilingualTTS
m=ChatterboxMultilingualTTS.from_pretrained(device='cpu')
RC='asibocek/racon/ref.wav';Z='v2/z.wav';K='v2/f.wav'
J={0:[('a',"Lan yeter! Adam üşüyo, siz ısınıyosunuz!",RC,1,10)],
1:[('z',"Oh be, ısındık!",Z,0,8),('q',"Üşüyo musun sen?",Z,0,7)],
2:[('v',"Vallahi ben de ısındım, abi!",K,0,8),('c',"Çok üşüyorum abi.",K,0,6)],
3:[('s',"Abi, burası biraz sıcak oldu.",K,0,8)]}[i]
for n,t,ref,b,c in J:
    for s in range(c):
        torch.manual_seed(109+s*29);w=m.generate(t,language_id='tr',audio_prompt_path=ref,exaggeration=.9 if b else .65,cfg_weight=.35 if b else .47,temperature=.8 if b else .7);f=f'{D}/eg{n}_{s}.wav';sf.write(f,w.squeeze().cpu().numpy(),m.sr);F.append(f)
W=WhisperModel('medium',compute_type='int8')
for f in F:
    s=list(W.transcribe(f,language='tr')[0]);R.append(f"{f[9:]} {sf.info(f).duration:.2f}s "+' | '.join(f'{x.avg_logprob:.2f}{x.text}' for x in s))
open(f'{D}/garip{i}.txt','w').write('\n'.join(R)+'\n')
