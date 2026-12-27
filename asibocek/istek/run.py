import os,sys,asyncio,subprocess
sys.path.insert(0,'asibocek/istek');i=int(sys.argv[1]);D='b4_cikti';os.makedirs(D,exist_ok=True);os.makedirs('v2',exist_ok=True)
subprocess.run([sys.executable,'-m','pip','install','-q','scipy'])
import soundfile as sf,edge_tts,torch,numpy as np
from sesk import *
from faster_whisper import WhisperModel
E='tr-TR-EmelNeural';F=[];R=[]
async def g(X):
    for k,(v,t,r,p) in X.items():
        for z in range(5):
            try: await edge_tts.Communicate(t,v,rate=r,pitch=p).save(f'v2/{k}.mp3');break
            except Exception as e: print(e);await asyncio.sleep(3)
asyncio.run(g({'t':(E,"İmdat, yetişin komşular! Adam yere düştü, kımıldamıyor! Birisi yardım etsin, ne olur! Çabuk olun, koşun buraya!",'+12%','+30Hz'),
 'm':(E,"Oh oh, ne güzel oturduk vallahi! Çaylar da pek güzeldi, ellerinize sağlık. Haftaya da bize bekleriz, mutlaka gelin!",'+2%','-20Hz')}))
subprocess.run('ffmpeg -v error -y -i v2/t.mp3 -ac 1 -ar 24000 v2/t.wav',shell=True,check=True)
x=berrak(rb(load('m'),-4.3,1.08),.4);sf.write('v2/m0.wav',x/np.abs(x).max()*.9,sr);subprocess.run('ffmpeg -v error -y -i v2/m0.wav -ac 1 -ar 24000 v2/m.wav',shell=True,check=True)
l=torch.load;torch.load=lambda *a,**k:l(*a,**{**k,'map_location':'cpu'})
from chatterbox.mtl_tts import ChatterboxMultilingualTTS
m=ChatterboxMultilingualTTS.from_pretrained(device='cpu')
RC='asibocek/racon/ref.wav'
J={0:[('a',"Lan yeter! Geçen sene kalktınız, hâlâ gidiyosunuz!",RC,1,9),('b',"Bi gitmediniz lan.",RC,0,7)],
1:[('h',"Hadi biz kalkalım artık!",'v2/m.wav',0,8),('n',"Neyse, biz sizi tutmayalım.",'v2/m.wav',0,7)],
2:[('u',"Telefonu unutmuşum. Çay mı o?",'v2/m.wav',0,8),('s',"Ay, asıl sana ne anlatacaktım!",'v2/t.wav',1,7)],
3:[('g',"İşte o da, onun görümcesiymiş!",'v2/t.wav',1,8),('w',"Ondan sonra bizimki demiş ki, ben gelmem demiş, öbürü de darılmış tabii, hiç konuşmuyorlar!",'v2/t.wav',1,3)]}[i]
for n,t,ref,b,c in J:
    for s in range(c):
        torch.manual_seed(83+s*19);w=m.generate(t,language_id='tr',audio_prompt_path=ref,exaggeration=.9 if b else .62,cfg_weight=.35 if b else .47,temperature=.8 if b else .7);f=f'{D}/e8{n}_{s}.wav';sf.write(f,w.squeeze().cpu().numpy(),m.sr);F.append(f)
W=WhisperModel('medium',compute_type='int8')
for f in F:
    s=list(W.transcribe(f,language='tr')[0]);R.append(f"{f[9:]} {sf.info(f).duration:.2f}s "+' | '.join(f'{x.avg_logprob:.2f}{x.text}' for x in s))
open(f'{D}/mis{i}.txt','w').write('\n'.join(R)+'\n')
