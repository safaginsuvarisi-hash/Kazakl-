import asyncio,edge_tts,json,os,sys
i=int(sys.argv[1]);D='b4_cikti';os.makedirs(D,exist_ok=True)
if i==0:
    B='en-US-BrianMultilingualNeural';A='tr-TR-AhmetNeural'
    X=[(f'f{n}_{a}',t,v,p,r) for n,t in enumerate(["Abi, o simit benimdi.","Abi... O simit, benimdi!","Abi, o benim simidim.","Abi... O simit benim."],1) for a,v,p,r in(('b',B,'+0Hz','-5%'),('a',A,'+30Hz','-8%'))]
    async def go():
        for n,t,v,p,r in X:
            for q in range(5):
                try: await edge_tts.Communicate(t,v,pitch=p,rate=r).save(f'{D}/{n}.mp3');break
                except Exception as e: print(e);await asyncio.sleep(3)
    asyncio.run(go())
    from faster_whisper import WhisperModel
    W=WhisperModel('medium',compute_type='int8');o={}
    for n,t,*_ in X: q=list(W.transcribe(f'{D}/{n}.mp3',language='tr')[0]);o[n]=[t,' '.join(x.text for x in q),round(sum(x.avg_logprob for x in q)/max(1,len(q)),2)]
    json.dump(o,open(f'{D}/simit.json','w'),ensure_ascii=False)
