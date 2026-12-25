import json
from faster_whisper import WhisperModel
m=WhisperModel('medium',compute_type='int8');s,_=m.transcribe('asibocek/vox.mp3',language='tr',word_timestamps=True)
open('asibocek/dinle.txt','w').write('\n'.join(f'{x.start:.1f}-{x.end:.1f} {x.avg_logprob:.2f} {x.text}' for x in s))
