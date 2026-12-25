from sesk import *
def Rc(n,mx=.24):
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'v8/{n}.wav','-ac','1','-ar',str(sr),'-f','f32le','-'],capture_output=True).stdout,np.float32).astype(float);k=np.where(np.abs(x)>np.abs(x).max()*.03)[0];x=x[max(0,k[0]-600):k[-1]+2400].copy();x[-1500:]*=np.linspace(1,0,1500);x=bosluk(x/np.abs(x).max(),mx)
    x=ff(x,'highpass=f=70,equalizer=f=280:t=q:w=1:g=-2,equalizer=f=2400:t=q:w=.8:g=4,treble=g=2.5:f=6000,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=140:makeup=2,alimiter=limit=.95');return x/np.abs(x).max()
def bol2(x,o):
    h=480;e=np.convolve([np.sqrt(np.mean(x[a:a+h]**2)) for a in range(0,len(x)-h,h)],np.ones(5)/5,'same');a,b=int(len(e)*(o-.15)),int(len(e)*(o+.15));s=(a+int(np.argmin(e[a:b])))*h;return x[:s].copy(),x[s:].copy()
