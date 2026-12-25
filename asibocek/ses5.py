from sesk import *
def oku(n):
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'v5/{n}.wav','-ac','1','-ar',str(sr),'-f','f32le','-'],capture_output=True).stdout,np.float32).astype(float);return x/np.abs(x).max()
def rson(x): # sondaki hışırtıyı kıs: yüksek frekans baskın olan son parça
    h=480;n=len(x)//h;hi=sosfiltfilt(butter(4,2600,'high',fs=sr,output='sos'),x);r=np.array([np.sqrt(np.mean(hi[i*h:i*h+h]**2))/(1e-4+np.sqrt(np.mean(x[i*h:i*h+h]**2))) for i in range(n)])
    s=n
    while s>n*.6 and r[s-1]>.45: s-=1
    g=np.ones(len(x));i=s*h
    if s<n: k=int(.05*sr);g[i:]=.12;g[max(0,i-k):i]=np.linspace(1,.12,i-max(0,i-k));x=(x*g)[:i+int(.09*sr)].copy();q=min(len(x),int(.05*sr));x[-q:]*=np.linspace(1,0,q)
    print('son hışırtı',round((n-s)*.01,2),'sn');return x
def gur(x,p,b=0):
    x=ff(x,f'highpass=f=75,equalizer=f=170:t=q:w=1.1:g={3-b},equalizer=f=420:t=q:w=1:g=-1.5,equalizer=f=1500:t=q:w=.9:g={3+p},equalizer=f=2800:t=q:w=1:g={3+p},acompressor=threshold=-22dB:ratio=4:attack=6:release=120:makeup=3,alimiter=limit=.95');return x/np.abs(x).max()
PR={1:(0,0),2:(1.5,0),3:(7,3),4:(0,0),5:(2.5,1)}
L={};t={};d={};c=.1
for i in range(1,6):
    t[f'B{i}']=c;c+=.7;p=PR[i]
    q={'b':gur(rson(oku(f'y{i}')),*p),'c':gur(bosluk(oku(f'k{i}'),.12),p[0]+1,p[1]),'d':gur(bosluk(oku(f'd{i}'),.2),p[0]+1,p[1])}
    for k,e in zip('bcd',(.06,.14,.5)): n=f'{k}{i}';L[n]=q[k];d[n]=len(q[k])/sr;t[n]=c;c+=d[n]+e
t['KART']=c;m=Mix(round((c+1.8)*30)/30)
for k in L: m.ses(k,L[k],t[k],1.3 if k[0]=='b' else 1.15)
m.M[:5]=.02;m.yaz(t,d,oran=1e-6,js='tim5.js',o='mix5.wav');print(m.T)
for i in range(1,6):
    w=wave.open(f'v5/y{i}_son.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr);w.writeframes((L[f'b{i}']*30000).astype(np.int16).tobytes());w.close()
