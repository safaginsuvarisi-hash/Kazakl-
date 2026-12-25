import asyncio,edge_tts,json,os,shutil,glob
from edge_tts import communicate as C
p=C.__file__;s=open(p).read()
if '48kbitrate' in s:
    open(p,'w').write(s.replace('audio-24khz-48kbitrate-mono-mp3','audio-24khz-96kbitrate-mono-mp3'));import importlib;importlib.reload(C);edge_tts.Communicate=C.Communicate
A='tr-TR-AhmetNeural';B='en-US-BrianMultilingualNeural'
M=lambda n:n+'MultilingualNeural'
V={'ahmet':A,'emel':'tr-TR-EmelNeural','babek':'az-AZ-BabekNeural','andrew':M('en-US-Andrew'),'brian':B,'florian':M('de-DE-Florian'),'remy':M('fr-FR-Remy'),'giuseppe':M('it-IT-Giuseppe'),'william':M('en-AU-William'),'hyunsu':M('ko-KR-Hyunsu')}
L={}
for n,v in V.items():
    L['s1'+n]=("Eşit mi bölelim? Olur.",[(v,'-4Hz','-4%')]);L['s2'+n]=("Yeteeer!",[(v,'+40Hz','+0%')]);L['s3'+n]=("Kafa lan bu!",[(v,'+40Hz','+0%')]);L['s4'+n]=("Adam su içti lan! Su!",[(v,'+40Hz','+0%')])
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
