from faster_whisper import WhisperModel
m=WhisperModel('medium',compute_type='int8')
s,_=m.transcribe('asibocek/istek/vox4.mp3',language='tr');open('asibocek/cevap/dinle4.txt','w').write('\n'.join(f'{x.start:.1f}-{x.end:.1f} {x.avg_logprob:.2f} {x.text}' for x in s))
