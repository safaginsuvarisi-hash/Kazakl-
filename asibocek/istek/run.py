import asyncio,edge_tts,json,os
from faster_whisper import WhisperModel
D='asibocek/su';os.makedirs(D,exist_ok=True);A='tr-TR-AhmetNeural'
X={'1':'Adam suu içti!','2':'Adam su, içti!','3':'Adam su... içti!','4':'Adam, su içti!','5':'Adam SU içti!','6':'Adam suyu içti!','7':'Adam su içti! Su!','8':'Adam suğ içti!'}
J=[(f'{x}_{p}_{r}',X[x],p,r) for x in X for p in(0,30) for r in(-6,-22)]
async def go():
    for n,t,p,r in J:
        for q in range(5):
            try: await edge_tts.Communicate(t,A,pitch=f'+{p}Hz',rate=f'{r}%').save(f'{D}/{n}.mp3');break
            except Exception as e: print(e);await asyncio.sleep(3)
asyncio.run(go())
o={};M={k:WhisperModel(k,compute_type='int8') for k in('small','medium')}
for n,*_ in J:
    o[n]=[]
    for k,m in M.items():
        s=list(m.transcribe(f'{D}/{n}.mp3',language='tr',word_timestamps=True)[0]);o[n].append([' '.join(x.text for x in s),round(sum(x.avg_logprob for x in s)/max(1,len(s)),2),[[w.word,round(w.start,2),round(w.end,2)] for x in s for w in x.words]])
json.dump(o,open(D+'/kontrol.json','w'),ensure_ascii=False)
