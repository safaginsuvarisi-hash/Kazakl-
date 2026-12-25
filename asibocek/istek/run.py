# RACON sesi: chatterbox çok dilli model + racon/ref.wav; öfkeli ex .9 cfg .35 t .8, sakin ex .55 cfg .5 t .7
import asyncio,edge_tts,json,os,subprocess,sys,traceback
i=int(sys.argv[1]);D='racon_cikti';os.makedirs(D,exist_ok=True)
R="Bak kardeşim, ben sakin adamım, kimseye karışmam. Ama sen garibanın hakkını yersen, orada dururum. Yeter artık! Ayıptır, günahtır! Koskoca adamsın, hiç mi utanmıyorsun?"
L=[[('kafa',"Lan yeter! Kafa lan bu!",1),('kurk',"Zengini dövme, kürkünü al.",0)],[('bitme',"Bi bitmediniz lan!",1),('bol',"Eşit mi bölelim? Olur.",0)],[('olme',"Lan yeter! Ölmedi lan bu!",1),('boldum',"Bak, eşit böldüm.",0)],[('tokat',"Bi tokat yedi, bi!",1),('kork',"Hakikaten korkuyomuş.",0)],[('bitme2',"Bi bitmediniz lan ya!",1),('tokat2',"Adam bi tokat yedi lan, bi tokat!",1)]][i]
async def go():
    for q in range(5):
        try: await edge_tts.Communicate(R,'tr-TR-AhmetNeural',pitch='+10Hz',rate='+6%').save('/tmp/ref.mp3');break
        except Exception as e: print(e);await asyncio.sleep(3)
asyncio.run(go())
subprocess.run(['ffmpeg','-v','error','-y','-i','/tmp/ref.mp3','-af','rubberband=pitch=.84:formant=shifted:pitchq=quality,highpass=f=70','-ac','1','-ar','24000','/tmp/ref.wav'],check=True)
if i==0: subprocess.run(['cp','/tmp/ref.wav',f'{D}/ref.wav'])
o={}
try:
    import torch,soundfile as sf
    l=torch.load;torch.load=lambda *a,**k:l(*a,**{**k,'map_location':'cpu'})
    from chatterbox.mtl_tts import ChatterboxMultilingualTTS
    from faster_whisper import WhisperModel
    m=ChatterboxMultilingualTTS.from_pretrained(device='cpu')
    for n,t,b in L:
        for s in range(5):
            torch.manual_seed(23+s*7);w=m.generate(t,language_id='tr',audio_prompt_path='/tmp/ref.wav',exaggeration=.9 if b else .55,cfg_weight=.35 if b else .5,temperature=.8 if b else .7);sf.write(f'{D}/{n}_{s}.wav',w.squeeze().cpu().numpy(),m.sr);print(n,s,flush=True)
    W=WhisperModel('medium',compute_type='int8')
    for n,t,b in L:
        for s in range(5):
            q=list(W.transcribe(f'{D}/{n}_{s}.wav',language='tr')[0]);o[f'{n}_{s}']=[t,' '.join(x.text for x in q),round(sum(x.avg_logprob for x in q)/max(1,len(q)),2)]
except Exception: open(f'{D}/hata{i}.txt','w').write(traceback.format_exc()[-1800:])
json.dump(o,open(f'{D}/k{i}.json','w'),ensure_ascii=False)
