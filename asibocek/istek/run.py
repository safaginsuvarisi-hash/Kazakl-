import asyncio,edge_tts,json,os,shutil,glob
from edge_tts import communicate as C
p=C.__file__;s=open(p).read()
if '48kbitrate' in s:
    open(p,'w').write(s.replace('audio-24khz-48kbitrate-mono-mp3','audio-24khz-96kbitrate-mono-mp3'));import importlib;importlib.reload(C);edge_tts.Communicate=C.Communicate
A='tr-TR-AhmetNeural';B='en-US-BrianMultilingualNeural'
Z=[(A,'+0Hz','+6%'),(A,'+20Hz','+4%')];F=[(B,'+0Hz','-5%'),(B,'+25Hz','-4%')];S=[(A,'+25Hz','+0%'),(A,'+45Hz','+0%'),(A,'+45Hz','-10%')];N=[(A,'-6Hz','-4%'),(A,'+0Hz','-8%')]
E='tr-TR-EmelNeural';W='en-AU-WilliamMultilingualNeural'
Y=[(E,'+0Hz','+0%'),(E,'-20Hz','-6%'),(W,'+0Hz','-4%')]
L={'cy1':("Aslan abim! Gölgesinden bile korkardı!",Y),'cy2':("Karıncayı bile incitmezdi!",Y),'cy3':("Kimsenin lokmasında gözü yoktu!",Y),'ca1':("Ölmedi lan bu!",S),'ca2':("Bi tokat yedi! Bi!",S),'ca2b':("Bir tokat yedi! Bir!",S),'cz1':("Abi... Ben buradayım.",Z),'cz2':("Aaaah!",Z),'ca3':("Hakikaten korkuyomuş.",N)}
shutil.rmtree('asibocek/cevap',ignore_errors=True);os.makedirs('asibocek/cevap')
async def go():
    for k,(t,V) in L.items():
        for i,(v,pi,r) in enumerate(V):
            for q in range(5):
                try: await edge_tts.Communicate(t,v,pitch=pi,rate=r).save(f'asibocek/cevap/{k}_{i}.mp3');break
                except Exception as e: print(k,e);await asyncio.sleep(3)
asyncio.run(go())
from faster_whisper import WhisperModel
m=WhisperModel('medium',compute_type='int8');o={}
for f in sorted(glob.glob('asibocek/cevap/*.mp3')):
    s,_=m.transcribe(f,language='tr',word_timestamps=True);s=list(s);o[os.path.basename(f)[:-4]]=[' '.join(x.text for x in s),round(sum(x.avg_logprob for x in s)/max(1,len(s)),2),[[w.word,round(w.start,2),round(w.end,2)] for x in s for w in x.words]]
json.dump(o,open('asibocek/cevap/kontrol.json','w'),ensure_ascii=False)
