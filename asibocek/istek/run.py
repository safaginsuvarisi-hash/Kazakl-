from faster_whisper import WhisperModel
m=WhisperModel('medium',compute_type='int8')
with open('asibocek/yeter/dinle.txt','w') as o:
    for i in range(1,6): o.write(f'{i} '+' '.join(x.text+' %.2f'%x.avg_logprob for x in m.transcribe(f'asibocek/yeter/y{i}_son.wav',language='tr')[0])+'\n')
