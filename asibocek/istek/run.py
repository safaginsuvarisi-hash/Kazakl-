import os
from faster_whisper import WhisperModel
m=WhisperModel('medium',compute_type='int8');os.makedirs('asibocek/cevap',exist_ok=True)
for n in('','2'):
    s,_=m.transcribe(f'asibocek/istek/vox{n}.mp3',language='tr');open(f'asibocek/cevap/dinle{n}.txt','w').write('\n'.join(f'{x.start:.1f}-{x.end:.1f} {x.avg_logprob:.2f} {x.text}' for x in s))
