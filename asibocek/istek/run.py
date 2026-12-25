import asyncio,edge_tts,json,os,shutil,glob
from edge_tts import communicate as C
p=C.__file__;s=open(p).read()
if '48kbitrate' in s:
    open(p,'w').write(s.replace('audio-24khz-48kbitrate-mono-mp3','audio-24khz-96kbitrate-mono-mp3'));import importlib;importlib.reload(C);edge_tts.Communicate=C.Communicate
A='tr-TR-AhmetNeural';B='en-US-BrianMultilingualNeural'
Z=[(A,'+0Hz','+6%'),(A,'+20Hz','+4%')];F=[(B,'+0Hz','-5%'),(B,'+25Hz','-4%')];S=[(A,'+25Hz','+0%'),(A,'+45Hz','+0%'),(A,'+45Hz','-10%')];N=[(A,'-6Hz','-4%'),(A,'+0Hz','-8%')]
L={'z1':("Fakiri dövme, montunu yırt!",Z),'f1':("Abi... Onun daha on bir taksiti vardı.",F),'z2':("Öbür kolu da peşin alayım!",Z),'z3':("Abi, üşüyorum.",Z),'f2':("Taksitle vereyim mi?",F),
'a1':("Yeteeer!",S),'a1b':("Yeter! Yeter artık!",S),'a2':("Kafa lan bu!",S),'a3':("Bi bitmediniz lan!",S),'a4':("Zengini dövme, kürkünü al.",N),
'bz1':("Garibanı dövme, hesabı eşit böl!",Z),'bf1':("Abi... Ben sadece su içtim.",F),'bz2':("Su da sudur kardeşim! Bölüşürüz!",Z),'ba3':("Adam su içti lan! Su!",S),'ba4':("Eşit mi bölelim? Olur.",N),'ba5':("Bak, eşit böldüm.",N),'bz3':("Hesap... Bende.",Z),'bf2':("O zaman, bi su daha alayım.",F)}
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
