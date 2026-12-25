from sesk import *
def oku(n):
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'v7/{n}.wav','-ac','1','-ar',str(sr),'-f','f32le','-'],capture_output=True).stdout,np.float32).astype(float);k=np.where(np.abs(x)>np.abs(x).max()*.03)[0];x=x[max(0,k[0]-600):k[-1]+2400].copy();x[-1500:]*=np.linspace(1,0,1500);return x/np.abs(x).max()
def hafif(x): x=ff(x,'highpass=f=70,equalizer=f=280:t=q:w=1:g=-2,equalizer=f=2400:t=q:w=.8:g=4,treble=g=2.5:f=6000,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=140:makeup=2,alimiter=limit=.95');return x/np.abs(x).max()
C=['c0_d1','c1_n2','c2_n2','c3_d1','c4_d2'];O=[.43,.50,.33,.30,.36] # ikinci cümlenin yaklaşık yeri
L={};t={};d={};c=.1
for i,(n,o) in enumerate(zip(C,O),1):
    x=hafif(bosluk(oku(n),.28));N=len(x);h=480;e=np.array([np.sqrt(np.mean(x[a:a+h]**2)) for a in range(0,N-h,h)]);a,b=int(len(e)*(o-.13)),int(len(e)*(o+.13));e2=np.convolve(e,np.ones(5)/5,'same');s=(a+int(np.argmin(e2[a:b])))*.01
    print(i,n,round(N/sr,2),'bölme',round(s,2));t[f'B{i}']=c;c+=.7
    for r in'xy': m_=f'b{r}{i}';L[m_]=x;d[m_]=N/sr;t[m_]=c;t[f'S{r}{i}']=c+s;c+=N/sr+.45
t['KART']=c;m=Mix(round((c+1.8)*30)/30)
for k in L: m.ses(k,L[k],t[k],1.2)
m.M[:5]=.02;m.yaz(t,d,oran=1e-6,js='tim7.js',o='mix7.wav');print(m.T)
