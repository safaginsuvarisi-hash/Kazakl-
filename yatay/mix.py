import numpy as np, subprocess, wave
from scipy.signal import lfilter
sr=48000
def dec(p,ch):
    raw=subprocess.run(['ffmpeg','-v','error','-i',p,'-ac',str(ch),'-ar',str(sr),'-f','f32le','-'],capture_output=True,check=True).stdout
    return np.frombuffer(raw,np.float32).astype(np.float64).reshape(-1,ch)
V=dec('voice.mp3',1)[:,0]; M=dec('music_c.wav',2); X=dec('sfx.wav',2)
N=max(len(V),len(M)); N=int(329.653*sr)
pad=lambda a:np.pad(a,[(0,max(0,N-len(a)))]+[(0,0)]*(a.ndim-1))[:N]
V,M,X=pad(V),pad(M),pad(X)
rms=lambda x:np.sqrt(np.mean(x**2))
act=np.abs(V)>0.02*np.abs(V).max()
# voice envelope (sidechain)
e=np.abs(V); a=np.exp(-1/(0.03*sr)); r=np.exp(-1/(0.45*sr))
env=np.zeros(N); cur=0
for i in range(0,N,48):
    v=e[i:i+48].max(); c=a if v>cur else r**48; cur=c*cur+(1-c)*v if v>cur else cur*r**48; env[i:i+48]=cur
env=np.clip(env/(np.percentile(e[act],90)+1e-9),0,1)**0.6
vr=rms(V[act]); mr=rms(M.mean(1)); xr=rms(X.mean(1))
base=vr/mr*10**(-4.5/20)              # konuşma yokken müzik sese yakın (-4.5 dB)
g=base*10**(-7.5*env/20)              # konuşurken toplam -12 dB
mix=V[:,None]*1.0+M*g[:,None]
xg=vr/xr*10**(-14/20); Xs=X*xg
pk=np.abs(V).max(); lim=0.7*pk
Xs=np.clip(Xs,-lim,lim)
mix+=Xs
mix/=np.abs(mix).max()/0.95
with wave.open('mix_raw.wav','wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr); w.writeframes((mix*32767).astype(np.int16).tobytes())
print('ok')
