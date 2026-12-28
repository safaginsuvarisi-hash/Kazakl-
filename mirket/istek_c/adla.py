import shutil,os
K=[l.split('|')[0] for l in open('mirket/istek/metin.txt') if '|' in l];os.makedirs('mirket/ses_c',exist_ok=True)
for i,k in enumerate(K,1): shutil.copy(f'out_ses/l{i:02d}.mp3',f'mirket/ses_c/{k}.mp3')
