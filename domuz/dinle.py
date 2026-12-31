from faster_whisper import WhisperModel
m=WhisperModel('small',compute_type='int8')
open('domuz/ses/dinle.txt','w').write('\n'.join(f"{k} | {t} | "+' '.join(f'({x.avg_logprob:.2f}){x.text}' for x in m.transcribe(f'domuz/ses/{k}.mp3',language='tr')[0]) for k,t in (l.strip().split('|') for l in open('domuz/metin.txt') if '|' in l)))
