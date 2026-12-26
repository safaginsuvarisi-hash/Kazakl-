import os,sys,asyncio,subprocess
sys.path.insert(0,'asibocek/istek');D='b4_cikti';os.makedirs(D,exist_ok=True);os.makedirs('v2',exist_ok=True)
subprocess.run([sys.executable,'-m','pip','install','-q','scipy'])
import edge_tts,soundfile as sf
from sesk import *
X={f'u{n}':x for n,x in enumerate(["Kanka çekil, görüntüye giriyosun!","Kanka çekil, kadrajıma girdin!","Kanka çekil, videoya giriyosun!","Kanka! Çekil, kadrajı bozuyosun!"])}
async def g():
    for k,t in X.items(): await edge_tts.Communicate(t,'tr-TR-AhmetNeural',rate='-2%',pitch='+15Hz').save(f'v2/{k}.mp3')
asyncio.run(g());F=[]
for k in X:
    x=berrak(rb(bosluk(load(k),.1),4.2,1.18),.4);sf.write(f'{D}/{k}.wav',x/np.abs(x).max()*.9,sr);F.append(f'{D}/{k}.wav')
from faster_whisper import WhisperModel
m=WhisperModel('medium',compute_type='int8')
open(f'{D}/dinle10.txt','w').write('\n'.join(f'{f} {x.start:.1f}-{x.end:.1f} {x.avg_logprob:.2f} {x.text}' for f in F+['asibocek/istek/vox10.mp3'] for x in m.transcribe(f,language='tr')[0]))
