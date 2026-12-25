import os,sys,asyncio
sys.path.insert(0,'asibocek/istek');i=int(sys.argv[1]);D='b4_cikti';os.makedirs(D,exist_ok=True);os.makedirs('v2',exist_ok=True)
if i==0:
    import subprocess;subprocess.run([sys.executable,'-m','pip','install','-q','scipy'])
    import edge_tts,numpy as np,soundfile as sf
    from sesk import *
    A='tr-TR-AhmetNeural'
    X={f'e{n}':(x,r) for n,(x,r) in enumerate([("Dayı boş yapma, sal bizi ya!",'+0%'),("Dayı boş yapma! Sal bizi!",'-6%'),("Dayı, boş yapma. Sal, bizi!",'-4%'),("Boş yapma dayı, sal bizi!",'+0%'),("Abi, ayben atsan?",'-6%'),("Abi! İban, atsan?",'-8%'),("Abi, iban atsam?",'-8%')])}
    async def g():
        for k,(t,r) in X.items(): await edge_tts.Communicate(t,A,rate=r,pitch='+15Hz').save(f'v2/{k}.mp3')
    asyncio.run(g());F=[]
    for k in X: x=berrak(rb(bosluk(load(k),.12),4.2,1.1),.4);sf.write(f'{D}/{k}.wav',x/np.abs(x).max()*.9,sr);F.append(f'{D}/{k}.wav')
    from faster_whisper import WhisperModel
    m=WhisperModel('medium',compute_type='int8');R=[]
    for f in F+['asibocek/istek/vox9.mp3']:
        R+=[f'{f} {x.start:.1f}-{x.end:.1f} {x.avg_logprob:.2f} {x.text}' for x in m.transcribe(f,language='tr')[0]]
    open(f'{D}/dinle9.txt','w').write('\n'.join(R))
