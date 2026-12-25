import asyncio,edge_tts,json,os,subprocess,sys,traceback
i=int(sys.argv[1]);D='sokak_cikti';os.makedirs(D,exist_ok=True)
T=["Yeter lan yeter! Adam bi su içti be!","Ya yeter be kardeşim! Adam su içti, su!","Oğlum yeter lan! Herif bi bardak su içmiş ya!","Lan yeter! Bi bardak su içti adam!","Yeter ulan! Adamın içtiği bi su be!"][i]
A='tr-TR-AhmetNeural'
R="Bak kardeşim, ben sakin adamım, kimseye karışmam. Ama sen garibanın hakkını yersen, orada dururum. Yeter artık! Ayıptır, günahtır! Koskoca adamsın, hiç mi utanmıyorsun?"
async def go():
    for n,t,p,r in(('ref',R,'+10Hz','+6%'),(f'e{i}',T,'+12Hz','+8%')):
        for q in range(5):
            try: await edge_tts.Communicate(t,A,pitch=p,rate=r).save(f'/tmp/{n}.mp3');break
            except Exception as e: print(e);await asyncio.sleep(3)
asyncio.run(go())
for n,s in(('d',.84),('n',.95)): subprocess.run(['ffmpeg','-v','error','-y','-i','/tmp/ref.mp3','-af',f'rubberband=pitch={s}:formant=shifted:pitchq=quality,highpass=f=70','-ac','1','-ar','24000',f'/tmp/ref_{n}.wav'],check=True)
subprocess.run(['ffmpeg','-v','error','-y','-i',f'/tmp/e{i}.mp3','-ac','1','-ar','24000',f'{D}/e{i}.wav'],check=True)
try:
    import torch,soundfile as sf
    L=torch.load;torch.load=lambda *a,**k:L(*a,**{**k,'map_location':'cpu'})
    from chatterbox.mtl_tts import ChatterboxMultilingualTTS
    m=ChatterboxMultilingualTTS.from_pretrained(device='cpu')
    for n in'dn':
        for j,(ex,cf,te,se) in enumerate([(.6,.5,.7,1),(.9,.35,.8,2),(1.2,.3,.8,3)]):
            torch.manual_seed(se*10+i);w=m.generate(T,language_id='tr',audio_prompt_path=f'/tmp/ref_{n}.wav',exaggeration=ex,cfg_weight=cf,temperature=te);sf.write(f'{D}/c{i}_{n}{j}.wav',w.squeeze().cpu().numpy(),m.sr);print('ok',n,j,flush=True)
except Exception: open(f'{D}/hata{i}.txt','w').write(traceback.format_exc()[-1800:])
from faster_whisper import WhisperModel
W=WhisperModel('medium',compute_type='int8');o={}
for f in sorted(os.listdir(D)):
    if f.endswith('.wav'): s=list(W.transcribe(f'{D}/{f}',language='tr')[0]);o[f]=[T,' '.join(x.text for x in s),round(sum(x.avg_logprob for x in s)/max(1,len(s)),2)]
json.dump(o,open(f'{D}/k{i}.json','w'),ensure_ascii=False)
