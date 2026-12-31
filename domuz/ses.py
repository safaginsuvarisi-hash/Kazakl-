import shutil,os
os.makedirs('domuz/ses',exist_ok=True)
for i,l in enumerate([l for l in open('domuz/metin.txt') if '|' in l],1): shutil.copy(f'out_ses/l{i:02d}.mp3',f"domuz/ses/{l.split('|')[0]}.mp3")
