import os,sys,asyncio,json,subprocess
sys.path.insert(0,'asibocek/istek');i=int(sys.argv[1]);D='b4_cikti';os.makedirs(D,exist_ok=True)
import soundfile as sf
R=[]
from faster_whisper import WhisperModel
def dinle(L):
    W=WhisperModel('medium',compute_type='int8')
    for n,f in L:
        s=list(W.transcribe(f,language='tr')[0]);R.append(f"{n} {sf.info(f).duration:.2f}s "+' | '.join(f'{x.avg_logprob:.2f}{x.text}' for x in s))
if i<2:
    import torch
    l=torch.load;torch.load=lambda *a,**k:l(*a,**{**k,'map_location':'cpu'})
    from chatterbox.mtl_tts import ChatterboxMultilingualTTS
    m=ChatterboxMultilingualTTS.from_pretrained(device='cpu')
    J=[[('p1',"Lan yeter! Adam sana çay getirdi, çay!",1,9)],[('p2',"Hesabı öde de, auranı görelim.",0,7),('p3',"Senin auran kaç lan?",0,7)]][i];L=[]
    for n,t,b,c in J:
        for s in range(c):
            torch.manual_seed(31+s*11);w=m.generate(t,language_id='tr',audio_prompt_path='asibocek/racon/ref.wav',exaggeration=.9 if b else .58,cfg_weight=.35 if b else .48,temperature=.8 if b else .7);f=f'{D}/{n}_{s}.wav';sf.write(f,w.squeeze().cpu().numpy(),m.sr);L.append((f'{n}_{s}',f))
    dinle(L)
else:
    import edge_tts
    A='tr-TR-AhmetNeural';E='tr-TR-EmelNeural';N='en-US-AndrewMultilingualNeural';V='en-US-AvaMultilingualNeural';B='en-US-BrianMultilingualNeural'
    X={}
    for v,k in((N,'n'),(A,'a')):
        X['g1'+k]=(v,"Kanka, dayının aurası eksi bin!",'+4%','+15Hz');X['G1'+k]=(v,"Kanka, dayının aura eksi bin!",'+4%','+15Hz')
        X['g3'+k]=(v,"Dayı boş yapma, sal bizi!",'+4%','+15Hz');X['g4'+k]=(v,"Abi, iban atsan?",'-8%','+15Hz');X['G4'+k]=(v,"Abi... İban atsan olur mu?",'-4%','+15Hz')
    for v,k in((E,'e'),(V,'v')):
        for q,(c) in enumerate(('ful kırinç','full cringe','ful krinç')): X[f'g2{k}{q}']=(v,f"Aynen kanka, {c}!",'+0%','+15Hz')
        X['k1'+k]=(v,"Duktur yok mu, duktur!",'+0%','+25Hz');X['K1'+k]=(v,"Duktur! Duktur yok mu, duktur!",'+4%','+25Hz')
    for v,k in((A,'a'),(B,'b')):
        X['d1'+k]=(v,"Evladım, çayınız soğumasın.",'-16%','-10Hz')
        for q,(c) in enumerate(('Ful kırinç','Full cringe','Ful krinç')): X[f'd2{k}{q}']=(v,f"{c} oldun, kanka.",'-14%','-10Hz')
    async def g():
        for k,(v,t,r,p) in X.items():
            for z in range(5):
                try: await edge_tts.Communicate(t,v,rate=r,pitch=p).save(f'{D}/{k}.mp3');break
                except Exception as e: print(e);await asyncio.sleep(3)
    asyncio.run(g());dinle([(k,f'{D}/{k}.mp3') for k in X])
open(f'{D}/aura{i}.txt','w').write('\n'.join(R))
