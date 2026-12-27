import os,sys,asyncio,subprocess
sys.path.insert(0,'asibocek/istek');i=int(sys.argv[1]);D='b4_cikti';os.makedirs(D,exist_ok=True);os.makedirs('v2',exist_ok=True)
import soundfile as sf,edge_tts,torch
from faster_whisper import WhisperModel
A='tr-TR-AhmetNeural';E='tr-TR-EmelNeural';F=[];R=[]
async def g(X):
    for k,(v,t,r,p) in X.items():
        for z in range(5):
            try: await edge_tts.Communicate(t,v,rate=r,pitch=p).save(f'v2/{k}.mp3');break
            except Exception as e: print(e);await asyncio.sleep(3)
asyncio.run(g({'t':(E,"İmdat, yetişin komşular! Adam yere düştü, kımıldamıyor! Birisi yardım etsin, ne olur! Çabuk olun, koşun buraya!",'+12%','+30Hz'),
 'a':(A,"Durun, yapmayın! Ne olur dokunmayın arabama! Daha yeni aldım ben onu, gözüm gibi bakıyorum! Aman dikkat edin!",'+10%','+38Hz')}))
for k in 'ta': subprocess.run(f'ffmpeg -v error -y -i v2/{k}.mp3 -ac 1 -ar 24000 v2/{k}.wav',shell=True,check=True)
l=torch.load;torch.load=lambda *a,**k:l(*a,**{**k,'map_location':'cpu'})
from chatterbox.mtl_tts import ChatterboxMultilingualTTS
m=ChatterboxMultilingualTTS.from_pretrained(device='cpu')
RC='asibocek/racon/ref.wav'
J={0:[('a',"Lan yeter! Araba gitmiş, cam mı kaldı!",RC,1,8),('b',"Tamam. Kırmıyoruz.",RC,0,6)],
1:[('c',"Camı kırmayın! Camı kırmayın!",'v2/a.wav',1,7),('f',"Olsun! Filmi yeni çektirdim!",'v2/a.wav',1,7)],
2:[('k',"Abi, daha taksidi bitmedi.",'v2/a.wav',0,7),('z',"Çizilmemiş be!",'v2/a.wav',0,7)],
3:[('t',"Dayan evladım, çıkarıyoruz!",'v2/t.wav',1,7),('u',"Evladım, araba ters dönmüş!",'v2/t.wav',1,7)]}[i]
for n,t,ref,b,c in J:
    for s in range(c):
        torch.manual_seed(61+s*17);w=m.generate(t,language_id='tr',audio_prompt_path=ref,exaggeration=.9 if b else .6,cfg_weight=.35 if b else .47,temperature=.8 if b else .7);f=f'{D}/e7{n}_{s}.wav';sf.write(f,w.squeeze().cpu().numpy(),m.sr);F.append(f)
if i==3:
    asyncio.run(g({'e7y0':(E,"Camı kırıp, alalım!",'-4%','-20Hz'),'e7y1':(E,"Camı kıralım, öyle alalım!",'-4%','-20Hz')}))
    for k in('e7y0','e7y1'): subprocess.run(['cp',f'v2/{k}.mp3',D]);F.append(f'{D}/{k}.mp3')
W=WhisperModel('medium',compute_type='int8')
for f in F:
    s=list(W.transcribe(f,language='tr')[0]);R.append(f"{f[9:]} {sf.info(f).duration:.2f}s "+' | '.join(f'{x.avg_logprob:.2f}{x.text}' for x in s))
open(f'{D}/cam{i}.txt','w').write('\n'.join(R)+'\n')
