import asyncio,edge_tts,json,os,shutil
A='tr-TR-AhmetNeural';M=lambda n:n+'MultilingualNeural'
D=M('en-US-Andrew');B=M('en-US-Brian');F=M('de-DE-Florian');R=M('fr-FR-Remy');G=M('it-IT-Giuseppe');W=M('en-AU-William')
L={'z1':"Fakiri dövme, montunu yırt!",'f1':"Abi... Onun daha on bir taksiti vardı.",'z2':"Öbür kolu da peşin alayım!",'z3':"Abi, üşüyorum.",'f2':"Taksitle vereyim mi?",
 'a1':"Yeter!",'a1b':"Yeteeer!",'a2':"Kafa lan bu!",'a3':"Bi bitmediniz lan!",'a4':"Zengini dövme, kürkünü al."}
J=[]
for k in L:
    V={'z':[(A,'+0Hz','+8%'),(D,'+0Hz','+5%'),(F,'+0Hz','+5%'),(R,'+0Hz','+5%')],'f':[(A,'+0Hz','-6%'),(B,'+0Hz','-5%'),(G,'+0Hz','-5%'),(W,'+0Hz','-5%')],'a':[(A,'-8Hz','+0%'),(A,'+15Hz','+5%')]}[k[0]]
    for i,v in enumerate(V): J.append((f'{k}_{i}',L[k],v))
shutil.rmtree('asibocek/ham',ignore_errors=True);os.makedirs('asibocek/ham')
async def go():
    for n,t,(v,p,r) in J:
        for q in range(5):
            try: await edge_tts.Communicate(t,v,pitch=p,rate=r,volume='+0%').save(f'asibocek/ham/{n}.mp3');break
            except Exception as e: print(n,e);await asyncio.sleep(3)
asyncio.run(go())
from faster_whisper import WhisperModel
m=WhisperModel('small',compute_type='int8');o={}
for n,t,v in J:
    p=f'asibocek/ham/{n}.mp3'
    if not os.path.exists(p): continue
    s,_=m.transcribe(p,language='tr',word_timestamps=True);s=list(s)
    o[n]={'ses':v[0],'metin':t,'duyulan':' '.join(x.text for x in s),'lp':[round(x.avg_logprob,2) for x in s],'w':[[w.word,round(w.start,2),round(w.end,2)] for x in s for w in x.words]}
json.dump(o,open('asibocek/ham/kontrol.json','w'),ensure_ascii=False,indent=0)
