from faster_whisper import WhisperModel
import json
m=WhisperModel('small',compute_type='int8');O=[];K={}
for k,t in (l.strip().split('|') for l in open('sinek/metin.txt') if '|' in l):
    s=list(m.transcribe(f'sinek/ses/{k}.mp3',language='tr',word_timestamps=True,initial_prompt=t)[0]);O.append(f"{k} | {t} | "+' '.join(f'({x.avg_logprob:.2f}){x.text}' for x in s));K[k]=[[round(w.start,2),round(w.end,2),w.word.strip()] for x in s for w in x.words]
open('sinek/ses/dinle.txt','w').write('\n'.join(O));json.dump(K,open('sinek/ses/kelime.json','w'),ensure_ascii=False)
