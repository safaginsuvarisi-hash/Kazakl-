import numpy as np,subprocess,os,difflib,re,soundfile as sf
from scipy.signal import butter,sosfiltfilt,correlate
from faster_whisper import WhisperModel
SR=24000;os.makedirs('mirket/ses_n',exist_ok=True)
L=[l.strip().split('|') for l in open('mirket/istek/metin.txt') if '|' in l]
dec=lambda p:np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).astype(float)
f=lambda x,k,q:sosfiltfilt(butter(4,q,k,fs=SR,output='sos'),x)
W=WhisperModel('medium',compute_type='int8');n=lambda s:re.sub(r'[^a-zçğıöşü0-9 ]','',s.lower().replace('i̇','i'))
def puan(p,t):
    s=' '.join(x.text for x in W.transcribe(p,language='tr')[0]);return difflib.SequenceMatcher(None,n(t),n(s).strip()).ratio(),s
R=[]
for k,t in L:
    b=f'/tmp/{k}.mp3'
    for z in range(5):
        if subprocess.run(['edge-tts','--voice','tr-TR-AhmetNeural','--pitch=-2Hz','--rate=-10%','--text',t,'--write-media',b]).returncode==0: break
    B=dec(b);C=dec(f'mirket/ses_c/{k}.mp3');m=min(len(B),len(C));eb=f(np.abs(B[:m]),'low',40);ec=f(np.abs(C[:m]),'low',40);q=correlate(ec-ec.mean(),eb-eb.mean(),'full',method='fft');lag=int(q[m-1-4800:m-1+4800].argmax()-4800)
    B=np.roll(np.pad(B,(0,9600)),lag)[:len(C)];B=np.pad(B,(0,len(C)-len(B)));g=np.sqrt((C**2).mean()/(B**2).mean());B*=g
    N=f(C,'low',2600)+.35*f(C,'high',2600)+.8*f(B,'high',2600)
    N=N/np.abs(N).max()*.9;sf.write(f'mirket/ses_n/{k}.wav',N,SR);a=puan(f'mirket/ses_c/{k}.mp3',t);c=puan(f'mirket/ses_n/{k}.wav',t)
    R.append(f'{k} lag{lag} klon {a[0]:.2f} net {c[0]:.2f} |{a[1]} |{c[1]}')
open('mirket/ses_n/dinle.txt','w').write('\n'.join(R))
