import shutil,subprocess,os;os.makedirs("domuz/ses",exist_ok=True)
L=[l.strip().split('|') for l in open('domuz/metin.txt') if '|' in l]
for i,(k,_) in enumerate([x for x in L if x[0][0]=='u'],1): shutil.copy(f'out_ses/l{i:02d}.mp3',f'domuz/ses/{k}.mp3')
for k,t in L:
    if k[0]=='c':
        for n in range(5):
            if subprocess.run(['edge-tts','--voice','tr-TR-AhmetNeural','--pitch=+32Hz','--rate=+14%','--text',t,'--write-media',f'domuz/ses/{k}.mp3']).returncode==0: break
