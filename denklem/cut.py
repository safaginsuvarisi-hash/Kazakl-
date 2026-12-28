import json,subprocess,wave,os,re,numpy as np,importlib
SR=48000; src=open('merge.py').read().split('# script.txt:')[0]; exec(src)
os.environ['SOFT']='1'
lines=[l.strip() for l in open('script.txt') if l.strip()]
paras=[b.strip().split('\n') for b in open('script.txt').read().strip().split('\n\n')]
pend=[k==len(p)-1 for p in paras for k in range(len(p))]
t=.35; out=[np.zeros(int(t*SR))]; segs=[]
for i,l in enumerate(lines):
    x=trim(decode(f'../kazakl-/out_ses/l{i+1:02d}.mp3')); h=480
    e=np.array([np.abs(x[j:j+h]).max() for j in range(0,len(x),h)])>np.abs(x).max()*.03
    iv=[];j=0
    while j<len(e):
        if not e[j]:
            k=j
            while k<len(e) and not e[k]:k+=1
            if (k-j)>=45: iv.append((j*h,k*h))
            j=k
        else:j+=1
    p=0; ch=[]
    for a,b in iv: ch.append(x[p:a+int(.08*SR)]); p=b-int(.04*SR)
    ch.append(x[p:]); n=len(re.findall(r'[.?](?=\s|$)',l)); print(i+1,len(ch),n)
    ss=[]
    for k,c in enumerate(ch):
        if k: out.append(np.zeros(int(.48*SR))); t+=int(.48*SR)/SR
        ss.append([round(t,3),round(t+len(c)/SR,3)]); out.append(c); t+=len(c)/SR
    segs.append(ss); g=3.6 if i==len(lines)-1 else (.85 if pend[i] else .45); out.append(np.zeros(int(g*SR))); t+=int(g*SR)/SR
ham=np.concatenate(out); w=wave.open('ham.wav','wb'); w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(ham,-1,1)*32767).astype('<i2').tobytes());w.close()
AF=re.findall(r"if os.environ.get\('SOFT'\):.*?AF = \((.*?)\)\nsub",open('merge.py').read(),re.S)[0]; AF=''.join(re.findall(r"'([^']*)'",AF))
subprocess.run(['ffmpeg','-y','-v','error','-i','ham.wav','-af',AF,'-ar','48000','voice.wav'],check=True)
json.dump({'T':round(len(ham)/SR,3),'S':segs},open('tim.json','w')); open('tim.js','w').write('const TM='+open('tim.json').read())
print(open('tim.json').read())
