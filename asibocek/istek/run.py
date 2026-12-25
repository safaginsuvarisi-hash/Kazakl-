from faster_whisper import WhisperModel
import os
os.makedirs('b4_cikti',exist_ok=True);m=WhisperModel('medium',compute_type='int8')
s,_=m.transcribe('asibocek/istek/vox8.mp3',language='tr');open('b4_cikti/dinle.txt','w').write('\n'.join(f'{x.start:.1f}-{x.end:.1f} {x.avg_logprob:.2f} {x.text}' for x in s))
