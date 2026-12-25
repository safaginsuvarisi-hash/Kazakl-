from faster_whisper import WhisperModel
m=WhisperModel('medium',compute_type='int8')
with open('asibocek/yeter2/dinle.txt','w') as o:
    for i in range(1,6):
        for k in'bd': o.write(f'{i}{k} '+' '.join(x.text+' %.2f'%x.avg_logprob for x in m.transcribe(f'asibocek/yeter2/s{i}_{k}.wav',language='tr')[0])+'\n')
# tekrar
# tekrar 2
# tekrar 3
