import os
from faster_whisper import WhisperModel
os.makedirs('b4_cikti',exist_ok=True);m=WhisperModel('medium',compute_type='int8')
open('b4_cikti/dinle12.txt','w').write('\n'.join(f'{x.start:.1f}-{x.end:.1f} {x.avg_logprob:.2f} {x.text}' for x in m.transcribe('asibocek/istek/vox12.mp3',language='tr')[0]))
