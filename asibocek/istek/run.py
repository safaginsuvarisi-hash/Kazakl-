import os,sys,asyncio,subprocess
sys.path.insert(0,'asibocek/istek');i=int(sys.argv[1]);D='b4_cikti';os.makedirs(D,exist_ok=True);os.makedirs('v2',exist_ok=True)
subprocess.run([sys.executable,'-m','pip','install','-q','scipy'])
import soundfile as sf,edge_tts
from faster_whisper import WhisperModel
A='tr-TR-AhmetNeural';E='tr-TR-EmelNeural';B='en-US-BrianMultilingualNeural';F=[];R=[]
async def g(X):
    for k,(v,t,r,p) in X.items():
        for z in range(5):
            try: await edge_tts.Communicate(t,v,rate=r,pitch=p).save(f'v2/{k}.mp3');break
            except Exception as e: print(e);await asyncio.sleep(3)
if i in(0,1,3):
    import torch
    l=torch.load;torch.load=lambda *a,**k:l(*a,**{**k,'map_location':'cpu'})
    from chatterbox.mtl_tts import ChatterboxMultilingualTTS
    m=ChatterboxMultilingualTTS.from_pretrained(device='cpu')
    ref='asibocek/racon/ref.wav'
    if i==3:
        asyncio.run(g({'ref':(E,"İmdat, yetişin komşular! Adam yere düştü, kımıldamıyor! Birisi yardım etsin, ne olur! Çabuk olun, koşun buraya!",'+12%','+30Hz')}))
        subprocess.run('ffmpeg -v error -y -i v2/ref.mp3 -ac 1 -ar 24000 v2/ref.wav',shell=True,check=True);ref='v2/ref.wav'
    n,t,b,c={0:('d6a',"Lan yeter! Adam ölüyo, siz çekiyosunuz!",1,9),1:('d6b',"Hah! Şimdi çağırın dukturu.",0,9),3:('d6t',"Duktur yok mu, duktur!",1,9)}[i]
    for s in range(c):
        torch.manual_seed(47+s*13);w=m.generate(t,language_id='tr',audio_prompt_path=ref,exaggeration=.95 if i==3 else .9 if b else .6,cfg_weight=.35 if b else .47,temperature=.8 if b else .7);f=f'{D}/{n}_{s}.wav';sf.write(f,w.squeeze().cpu().numpy(),m.sr);F.append(f)
else:
    X={'sg0':(A,"Kanka çekil, kadraja giriyosun!",'-2%','+15Hz'),'sg1':(A,"Kanka çekil! Kadraja giriyorsun!",'-4%','+15Hz'),
     'sb0':(E,"Ben duktur değilim ama, videosunu izledim.",'-6%','-20Hz'),'sb1':(E,"Ben duktur değilim. Ama videosunu izledim.",'-6%','-20Hz'),'sb2':(A,"Ben duktur değilim ama, videosunu izledim.",'-6%','-10Hz'),
     'sv0':(A,"Abi... Kaç izlendi?",'-10%','+0Hz'),'sv1':(A,"Abi, kaç izlendi?",'-8%','+0Hz'),'sv2':(B,"Abi... Kaç izlendi?",'-6%','+0Hz'),'sv3':(B,"Abi, kaç izlendi?",'-4%','+0Hz'),
     'st0':(E,"Duktur yok mu, duktur!",'+4%','+40Hz'),'st1':(E,"Duktuur! Duktur yok mu, duktuur!",'+6%','+40Hz')}
    asyncio.run(g(X))
    for k in X: subprocess.run(['cp',f'v2/{k}.mp3',D]);F.append(f'{D}/{k}.mp3')
W=WhisperModel('medium',compute_type='int8')
for f in F:
    s=list(W.transcribe(f,language='tr')[0]);R.append(f"{f[9:]} {sf.info(f).duration:.2f}s "+' | '.join(f'{x.avg_logprob:.2f}{x.text}' for x in s))
open(f'{D}/duk{i}.txt','w').write('\n'.join(R)+'\n')
