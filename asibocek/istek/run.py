import asyncio,edge_tts,json,os
from faster_whisper import WhisperModel
D='asibocek/yeter2';os.makedirs(D,exist_ok=True)
V={'a':'tr-TR-AhmetNeural','b':'az-AZ-BabekNeural'};X={'1':'Yeter lan! Adam su içti!','2':'Yeteer lan! Adam su içti!','3':'Yeter lan, adam su içti!'}
J=[(f'{v}{x}_{p}',V[v],X[x],p) for v in V for x in X for p in(0,30)]
async def go():
    for n,v,t,p in J:
        for q in range(5):
            try: await edge_tts.Communicate(t,v,pitch=f'+{p}Hz',rate='-6%').save(f'{D}/{n}.mp3');break
            except Exception as e: print(e);await asyncio.sleep(3)
asyncio.run(go())
m=WhisperModel('medium',compute_type='int8');o={}
for n,*_ in J:
    s=list(m.transcribe(f'{D}/{n}.mp3',language='tr',word_timestamps=True)[0]);o[n]=[' '.join(x.text for x in s),round(sum(x.avg_logprob for x in s)/max(1,len(s)),2),[[w.word,round(w.start,2),round(w.end,2)] for x in s for w in x.words]]
json.dump(o,open(D+'/kontrol.json','w'),ensure_ascii=False)
