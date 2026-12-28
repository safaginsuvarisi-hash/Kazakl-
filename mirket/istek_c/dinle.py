from faster_whisper import WhisperModel
m=WhisperModel('small',compute_type='int8')
open('mirket/ses_c/dinle.txt','w').write('\n'.join(f"{k} | {t} | "+' '.join(f'({x.avg_logprob:.2f}){x.text}' for x in m.transcribe(f'mirket/ses_c/{k}.mp3',language='tr')[0]) for k,t in (l.strip().split('|') for l in open('mirket/istek/metin.txt') if '|' in l)))
