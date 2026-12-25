from sesk import *
def oku(n):
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'v6/{n}.mp3','-ac','1','-ar',str(sr),'-f','f32le','-'],capture_output=True).stdout,np.float32).astype(float);k=np.where(np.abs(x)>np.abs(x).max()*.025)[0];return x[max(0,k[0]-500):k[-1]+1500]/np.abs(x).max()
def bol(x): # iki cümleyi aradaki uzun sessizlikten ayır
    h=480;e=np.array([np.abs(x[i:i+h]).max() for i in range(0,len(x)-h,h)])<.03;b=(0,0);i=0
    while i<len(e):
        j=i
        while j<len(e) and e[j]==e[i]: j+=1
        if e[i] and j-i>b[1]-b[0]: b=(i,j)
        i=j
    a=x[:b[0]*h+1500].copy();c=x[max(0,b[1]*h-700):].copy();a[-1200:]*=np.linspace(1,0,1200);c[-900:]*=np.linspace(1,0,900);return a,c
def tok(x,g,p):
    x=ff(x,f'highpass=f=70,equalizer=f=160:t=q:w=1:g={g},equalizer=f=300:t=q:w=.9:g=-4,equalizer=f=800:t=q:w=1:g=2,equalizer=f=1700:t=q:w=.9:g={p},equalizer=f=3400:t=q:w=1:g={p+.5},treble=g=2:f=7000,acompressor=threshold=-21dB:ratio=3.5:attack=8:release=130:makeup=3,deesser=i=0.2,alimiter=limit=.95');return x/np.abs(x).max()
C=[('a2_0',-1,(.34,.42),0,5.5),('a2_30',-2.8,(.34,.42),-.5,6.5),('a2_30',-4,(.34,.42),-1,8),('b1_0',-.3,(.33,.37),0,7),('b1_30',-2.2,(.33,.37),-.5,8)]
DP={3:('a2_0',-3.2)}
L={};t={};d={};c=.1
for i,(n,p,(u,v),g,pr) in enumerate(C,1):
    a,b=bol(oku(n));a=uzat(a,u,v,2.1,.3);dn,dp=DP.get(i,(n,p));b=bol(oku(dn))[1];b=uzat(b,.30,.37,2.5) if n[0]=='a' else b;q={'b':tok(rb(a,p,1.04),g,pr),'d':tok(rb(b,dp,.94),g-1,pr+1.5)};print(i,{k:round(len(z)/sr,2) for k,z in q.items()})
    t[f'B{i}']=c;c+=.7
    for r in'xy':
        for k,e in(('b',.1),('d',.45 if r=='x' else .4)): m_=f'{k}{r}{i}';L[m_]=q[k];d[m_]=len(q[k])/sr;t[m_]=c;c+=d[m_]+e
    for k in'bd':
        w=wave.open(f'v6/s{i}_{k}.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr);w.writeframes((q[k]*30000).astype(np.int16).tobytes());w.close()
t['KART']=c;m=Mix(round((c+1.8)*30)/30)
for k in L: m.ses(k,L[k],t[k],1.25)
m.M[:5]=.02;m.yaz(t,d,oran=1e-6,js='tim6.js',o='mix6.wav');print(m.T)
