# Bölüm 4: RACON (chatterbox + racon/ref.wav) ve diğer karakterler (edge-tts)
import asyncio,edge_tts,json,os,sys,traceback
i=int(sys.argv[1]);D='b4_cikti';os.makedirs(D,exist_ok=True)
L=[[('r1',"Lan yeter! Neresi adam lan bunun!",1,0)],[('r2',"Bak, ben de zenginden aldım, fakire verdim. Ben neyim?",0,0)],[('r3',"Bi bitmediniz lan.",0,0)],[('r1',"Lan yeter! Neresi adam lan bunun!",1,5)],[('r2',"Bak! Ben de zenginden aldım, fakire verdim. Ben neyim?",0,5)]][i]
A='tr-TR-AhmetNeural';E_='tr-TR-EmelNeural';B='en-US-BrianMultilingualNeural';o={};X=[]
if i==2: X=[('y1',"Fakirden alıp, kendi yerdi!",E_,'-20Hz','-6%'),('y2',"Adam gibi adamdı!",E_,'-20Hz','-6%'),('z1',"Estağfurullah, görevimiz.",A,'+0Hz','+4%'),('f1',"Abi... O simit benimdi.",B,'+0Hz','-5%')]+[(f'h{j}',"Hırsız!",v,p,'+0%') for j,(v,p) in enumerate([(A,'+20Hz'),(E_,'+0Hz'),(A,'-20Hz'),(E_,'-25Hz'),(B,'+10Hz')])]
async def go():
    for n,t,v,p,r in X:
        for q in range(5):
            try: await edge_tts.Communicate(t,v,pitch=p,rate=r).save(f'{D}/{n}.mp3');break
            except Exception as e: print(e);await asyncio.sleep(3)
asyncio.run(go())
try:
    import torch,soundfile as sf
    l=torch.load;torch.load=lambda *a,**k:l(*a,**{**k,'map_location':'cpu'})
    from chatterbox.mtl_tts import ChatterboxMultilingualTTS
    from faster_whisper import WhisperModel
    m=ChatterboxMultilingualTTS.from_pretrained(device='cpu');F=[]
    for n,t,b,s0 in L:
        for s in range(s0,s0+5):
            torch.manual_seed(31+s*7);w=m.generate(t,language_id='tr',audio_prompt_path='asibocek/racon/ref.wav',exaggeration=.9 if b else .6,cfg_weight=.35 if b else .45,temperature=.8 if b else .7);sf.write(f'{D}/{n}_{s}.wav',w.squeeze().cpu().numpy(),m.sr);F.append((f'{n}_{s}.wav',t))
    W=WhisperModel('medium',compute_type='int8')
    for f,t in F+[(x[0]+'.mp3',x[1]) for x in X]:
        q=list(W.transcribe(f'{D}/{f}',language='tr')[0]);o[f]=[t,' '.join(x.text for x in q),round(sum(x.avg_logprob for x in q)/max(1,len(q)),2)]
except Exception: open(f'{D}/hata{i}.txt','w').write(traceback.format_exc()[-1800:])
json.dump(o,open(f'{D}/k{i}.json','w'),ensure_ascii=False)
