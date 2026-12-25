import asyncio,edge_tts,json,os,subprocess,numpy as np,pyworld as pw,soundfile as sf
from scipy.signal import butter,sosfiltfilt
D='asibocek/yeter';os.makedirs(D,exist_ok=True);SR=24000
A='tr-TR-AhmetNeural';B='az-AZ-BabekNeural'
J=[(f'{n}_{t}',v,txt,r) for n,v in(('a',A),('b',B)) for t,txt,r in(('yeter','Yeter!','-45%'),('kafa','Kafa lan bu!','-4%'),('adam','Adam su içti lan! Su!','-4%'))]
async def go():
    for n,v,x,r in J:
        for q in range(5):
            try: await edge_tts.Communicate(x,v,pitch='+15Hz',rate=r).save(f'/tmp/{n}.mp3');break
            except Exception as e: print(e);await asyncio.sleep(3)
asyncio.run(go())
def oku(n):
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'/tmp/{n}.mp3','-ac','1','-ar',str(SR),'-f','f64le','-'],capture_output=True).stdout).copy();k=np.where(abs(x)>abs(x).max()*.02)[0];return x[max(0,k[0]-400):k[-1]+900]
def world(x):
    f,t=pw.harvest(x,SR,f0_floor=60,f0_ceil=420,frame_period=5.);f=pw.stonemask(x,f,t,SR);return f,pw.cheaptrick(x,f,t,SR,fft_size=2048),pw.d4c(x,f,t,SR,fft_size=2048)
fr=np.arange(1025)*SR/2048
def renk(sp,al,gog=4,bag=4):
    o=np.empty_like(sp);src=np.clip(np.arange(1025)/al,0,1024)
    for i in range(len(sp)): o[i]=np.exp(np.interp(src,np.arange(1025),np.log(sp[i]+1e-16)))
    g=gog*np.exp(-((np.log2((fr+1)/210))/.9)**2)+bag*np.exp(-((np.log2((fr+1)/2300))/.8)**2);return o*10**(g/10)
rng=np.random.default_rng(4)
def bitir(y):
    y=sosfiltfilt(butter(2,70,'high',fs=SR,output='sos'),y);return y/abs(y).max()
def yeter(n,al,tepe,sure,kont):
    x=oku(n);f,sp,ap=world(x);N=len(f);e=np.array([np.sqrt(np.mean(x[max(0,i*120-120):i*120+120]**2)) if i*120<len(x) else 0 for i in range(N)]);a,b=int(N*.2),int(N*.6);g=a+int(np.argmin(e[a:b]));mx=e[g:].max();p=np.where(e[g:]>.8*mx)[0]+g;v0,v1=p[0]+2,p[-1]-2
    if v1-v0<8: v1=v0+8
    print(n,N,g,v0,v1)
    M=int(sure/.005);u=np.linspace(0,1,M);yol=v0+(v1-v0)*(.12+.7*u);ix=np.concatenate([np.arange(0,v0),yol,np.arange(v1,N)]).clip(0,N-1)
    lo=np.floor(ix).astype(int);hi=np.minimum(lo+1,N-1);w=(ix-lo)[:,None];S=np.exp((1-w)*np.log(sp[lo]+1e-16)+w*np.log(sp[hi]+1e-16));P=(1-w)*ap[lo]+w*ap[hi]
    P[v0:v0+M]=np.minimum(P[v0:v0+M],np.linspace(.05,.5,1025)[None]**1.2)
    c=tepe*(np.interp(u,[0,.18,.7,1],[.88,1,1.0,.9]) if kont=='duz' else np.interp(u,[0,.25,.75,1],[.6,.72,1,.95]))
    jit=np.convolve(rng.standard_normal(M+40),np.ones(20)/20,'same')[20:20+M]*.018;c=c*(1+jit+.008*np.sin(2*np.pi*5.2*np.arange(M)*.005)*u)
    F=np.zeros(len(ix));F[:v0]=np.where(f[:v0]>0,c[0]*np.linspace(.86,.98,v0),0);F[v0:v0+M]=c;t=len(ix)-v0-M;F[v0+M:]=np.where(f[v1:]>0,c[-1]*np.linspace(1,.72,t),0)
    env=np.ones(len(ix));env[v0:v0+M]=np.interp(u,[0,.2,.8,1],[.85,1,1,.92]) if kont=='duz' else np.interp(u,[0,.4,.85,1],[.55,.75,1.1,1])
    return bitir(pw.synthesize(F,renk(S*env[:,None]**2,al),P,SR,5.))
def soz(n,al,tepe):
    x=oku(n);f,sp,ap=world(x);m=np.median(f[f>0]);return bitir(pw.synthesize(np.where(f>0,tepe*(np.maximum(f,1)/m)**1.15,0),renk(sp,al,3,4),ap,SR,5.))
def kat(a,b,g): n=max(len(a),len(b));y=np.zeros(n);y[:len(a)]+=a;y[:len(b)]+=g*b;return y/abs(y).max()
O={1:[('a',.91,168,1.05,'duz')],2:[('a',.83,138,1.15,'duz')],3:[('b',.95,172,1.1,'duz')],4:[('a',.87,186,1.35,'yuk')],5:[('a',.88,160,1.15,'duz'),('b',.86,160,1.15,'duz')]}
for k,V in O.items():
    y=[yeter(v+'_yeter',al,t,s,c) for v,al,t,s,c in V];v,al,t,s,c=V[0]
    sf.write(f'{D}/y{k}.wav',(y[0] if len(y)==1 else kat(y[0],y[1],.55))*.9,SR);sf.write(f'{D}/k{k}.wav',soz(v+'_kafa',al,t*.93)*.9,SR);sf.write(f'{D}/d{k}.wav',soz(v+'_adam',al,t*.93)*.9,SR)
from faster_whisper import WhisperModel
m=WhisperModel('medium',compute_type='int8');o={}
for f in sorted(os.listdir(D)):
    if f.endswith('.wav'): s=list(m.transcribe(f'{D}/{f}',language='tr')[0]);o[f]=[' '.join(x.text for x in s),round(sum(x.avg_logprob for x in s)/max(1,len(s)),2)]
json.dump(o,open(D+'/kontrol.json','w'),ensure_ascii=False)
# günlük
