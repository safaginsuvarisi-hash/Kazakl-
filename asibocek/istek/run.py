import os,sys,asyncio,subprocess
sys.path.insert(0,'asibocek/istek');i=int(sys.argv[1]);D='b4_cikti';os.makedirs(D,exist_ok=True);os.makedirs('v2',exist_ok=True)
subprocess.run([sys.executable,'-m','pip','install','-q','scipy'])
import soundfile as sf,edge_tts,torch,numpy as np
from sesk import *
from faster_whisper import WhisperModel
E='tr-TR-EmelNeural';A='tr-TR-AhmetNeural';F=[];R=[]
async def g(X):
    for k,(v,t,r,p) in X.items():
        for z in range(5):
            try: await edge_tts.Communicate(t,v,rate=r,pitch=p).save(f'v2/{k}.mp3');break
            except Exception as e: print(e);await asyncio.sleep(3)
asyncio.run(g({'t':(E,"İmdat, yetişin komşular! Adam yere düştü, kımıldamıyor! Birisi yardım etsin, ne olur! Çabuk olun, koşun buraya!",'+12%','+30Hz'),
 'm':(E,"Oh oh, ne güzel oturduk vallahi! Çaylar da pek güzeldi, ellerinize sağlık. Haftaya da bize bekleriz, mutlaka gelin!",'+2%','-20Hz'),
 'g':(A,"Abi selam ya, bir saniye bakar mısın? Kanka çok acelem var, valla hemen gidiyorum. Kırma beni be abi, ne olur!",'+4%','+15Hz')}))
subprocess.run('ffmpeg -v error -y -i v2/t.mp3 -ac 1 -ar 24000 v2/t.wav',shell=True,check=True)
for k,s,q in(('m',-4.3,1.08),('g',4.2,1.12)):
    x=berrak(rb(load(k),s,q),.4);sf.write(f'v2/{k}0.wav',x/np.abs(x).max()*.9,sr);subprocess.run(f'ffmpeg -v error -y -i v2/{k}0.wav -ac 1 -ar 24000 v2/{k}.wav',shell=True,check=True)
l=torch.load;torch.load=lambda *a,**k:l(*a,**{**k,'map_location':'cpu'})
from chatterbox.mtl_tts import ChatterboxMultilingualTTS
m=ChatterboxMultilingualTTS.from_pretrained(device='cpu')
RC='asibocek/racon/ref.wav'
J={0:[('a',"Lan yeter! Herkes sıraya! Koyun, sen de!",RC,1,9),('b',"Bi şey sorup çıkıcam.",RC,0,7)],
1:[('g',"Abi, bi şey sorup çıkıcam!",'v2/g.wav',0,8),('x',"Lan yeter!",'v2/g.wav',1,4)],
2:[('t',"Evladım, benim ocakta yemek var!",'v2/t.wav',1,8),('y',"Lan yeter!",'v2/t.wav',1,4)],
3:[('m',"Biz beraberiz!",'v2/m.wav',0,8),('z',"Lan yeter!",'v2/m.wav',1,4)]}[i]
for n,t,ref,b,c in J:
    for s in range(c):
        torch.manual_seed(97+s*23);w=m.generate(t,language_id='tr',audio_prompt_path=ref,exaggeration=.9 if b else .62,cfg_weight=.35 if b else .47,temperature=.8 if b else .7);f=f'{D}/e9{n}_{s}.wav';sf.write(f,w.squeeze().cpu().numpy(),m.sr);F.append(f)
if i==3:
    X={'e9u0':(A,"Buyrun?",'-12%','-10Hz'),'e9u1':(A,"Evet, buyrun?",'-10%','-10Hz'),'e9u2':(A,"Buyurun.",'-12%','-10Hz')};asyncio.run(g(X))
    for k in X: subprocess.run(['cp',f'v2/{k}.mp3',D]);F.append(f'{D}/{k}.mp3')
W=WhisperModel('medium',compute_type='int8')
for f in F:
    s=list(W.transcribe(f,language='tr')[0]);R.append(f"{f[9:]} {sf.info(f).duration:.2f}s "+' | '.join(f'{x.avg_logprob:.2f}{x.text}' for x in s))
open(f'{D}/sira{i}.txt','w').write('\n'.join(R)+'\n')
