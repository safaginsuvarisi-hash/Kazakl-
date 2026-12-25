import os,sys,subprocess,asyncio
sys.path.insert(0,'asibocek/istek');os.makedirs('b4_cikti',exist_ok=True);os.makedirs('v2',exist_ok=True)
subprocess.run([sys.executable,'-m','pip','install','-q','scipy'])
import edge_tts,numpy as np,soundfile as sf
from sesk import *
E='tr-TR-EmelNeural';A='tr-TR-AhmetNeural'
J={}
for i,(tx,r,p) in enumerate([('Fakirden alıp, kendi yerdi.','-14%','+0Hz'),('Fakirden alıp, kendi yerdi.','-14%','-20Hz'),('Fakirden aldı, kendi yedi.','-10%','+0Hz'),('Fakirden alır, kendi yerdi.','-12%','-10Hz'),('Fakirden! Alıp kendi yerdi.','-12%','+0Hz'),('O, fakirden alıp kendi yerdi.','-12%','+0Hz')]): J[f'q{i}']=(E,tx,r,p)
for i,(v,tx,p) in enumerate([(A,'Hırsız!','-20Hz'),(E,'Hırsız!','+0Hz'),(A,'Hırsız! Hırsız!','+0Hz'),(E,'Hırsız var!','+0Hz'),(A,'Hırsız var!','-10Hz'),(A,'Hırsızsın!','+0Hz'),(E,'Hırsızsın!','+0Hz')]): J[f'w{i}']=(v,tx,'-6%',p)
async def g():
    for k,(v,t,r,p) in J.items(): await edge_tts.Communicate(t,v,rate=r,pitch=p).save(f'v2/{k}.mp3')
asyncio.run(g())
O={}
for i in range(6):
    for s in(-4.3,-2.5): O[f'q{i}_{abs(s)}']=berrak(rb(bosluk(load(f'q{i}'),.14),s,1.06),.4)
def kat(L):
    H=np.zeros(int(2.5*sr))
    for n,p,o,g_ in L:
        y=rb(load(n),p,1);i=int(o*sr);y=y[:len(H)-i];H[i:i+len(y)]+=y*g_
    q=np.where(np.abs(H)>np.abs(H).max()*.03)[0];return berrak(H[:q[-1]+1500],.6)
O['c0']=kat([('w0',0,0,1),('w1',0,.015,.45)]);O['c1']=kat([('w0',0,0,1),('w0',-3,.012,.4),('w1',0,.02,.4)])
O['c2']=kat([('w4',0,0,1),('w3',0,.02,.5)]);O['c3']=kat([('w4',0,0,1),('w4',-3,.015,.4),('w3',0,.02,.5)])
O['c4']=kat([('w5',0,0,1),('w6',0,.02,.5)]);O['c5']=kat([('w2',0,0,1)]);O['c6']=kat([('w1',0,0,1),('w0',0,.02,.5)])
from faster_whisper import WhisperModel
m=WhisperModel('medium',compute_type='int8');R=[]
for k,x in O.items():
    x=x/np.abs(x).max()*.9;f=f'b4_cikti/{k}.wav';sf.write(f,np.concatenate([np.zeros(9600),x,np.zeros(14400)]),sr)
    s=list(m.transcribe(f,language='tr')[0]);R.append(f'{k} {len(x)/sr:.2f}s '+' | '.join(f'{y.avg_logprob:.2f}{y.text}' for y in s))
    sf.write(f,x,sr)
open('b4_cikti/dinle2.txt','w').write('\n'.join(R))
