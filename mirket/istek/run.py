import asyncio,glob,os,re,subprocess,edge_tts
os.makedirs('mirket/ses',exist_ok=True)
f=os.path.join(os.path.dirname(edge_tts.__file__),'communicate.py');t=open(f).read();open(f,'w').write(t.replace('audio-24khz-48kbitrate-mono-mp3','audio-24khz-96kbitrate-mono-mp3'))
L=[l.strip().split('|') for l in open('mirket/istek/metin.txt') if '|' in l]
code='''import asyncio,sys,edge_tts
L=[l.strip().split('|') for l in open('mirket/istek/metin.txt') if '|' in l]
async def g():
    for k,t in L:
        for z in range(6):
            try: await edge_tts.Communicate(t,'tr-TR-EmelNeural',rate='-10%',pitch='-7Hz').save(f'mirket/ses/{k}.mp3');break
            except Exception as e: print(k,e);await asyncio.sleep(3)
asyncio.run(g())'''
subprocess.run(['python','-c',code],check=True)
from faster_whisper import WhisperModel
m=WhisperModel('small',compute_type='int8')
open('mirket/ses/dinle.txt','w').write('\n'.join(f"{k} | {t} | "+' '.join(f'({x.avg_logprob:.2f}){x.text}' for x in m.transcribe(f'mirket/ses/{k}.mp3',language='tr')[0]) for k,t in L))
