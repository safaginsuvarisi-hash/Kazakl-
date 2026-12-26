from racon import *
import sys
def hnr(x): # pürüzsüzlük (yüksek=temiz)
    o=[]
    for i in range(0,len(x)-2400,1200):
        s=x[i:i+2400]*np.hanning(2400)
        if np.sqrt(np.mean(s**2))<.06: continue
        a=np.fft.irfft(np.abs(np.fft.rfft(s,8192))**2);q=a[100:700].max()/a[0];o.append(q)
    return round(float(np.median(o)),3)
if len(sys.argv)>1:
    for p,n in(('d6t',9),('d6a',9),('d6b',9)): print(p,[(i,hnr(Rc(f'{p}_{i}')),round(len(Rc(f'{p}_{i}'))/sr,2)) for i in range(n)])
    sys.exit()
def ld(n):
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'v2/{n}.mp3','-ac','1','-ar',str(sr),'-f','f32le','-'],capture_output=True).stdout,np.float32).astype(float);k=np.where(np.abs(x)>np.abs(x).max()*.012)[0];x=x[max(0,k[0]-1500):k[-1]+2200].copy();x[-900:]*=np.linspace(1,0,900);return x/np.abs(x).max()
TY,RA,RB='d6t_5','d6a_5','d6b_4'
ty=Rc(TY,.1);k1,k2=bol2(Rc(RA),.27)
from scipy.io import wavfile
def wv(n): x=wavfile.read(f'v8/{n}.wav')[1].astype(float);return x/np.abs(x).max()
L={'k1':ty,'g1':wv('u3'),'b1':berrak(rb(bosluk(ld('sb0'),.14),-4.3,1.16),.4),'a1':k1,'a1b':k2,'v1':berrak(rb(bosluk(ld('sv3'),.2),2,1.0),.4),'a2':Rc(RB),'k2':ty.copy()}
d={k:len(v)/sr for k,v in L.items()};t={};c=.08
def g(k,e=0):
    global c;t[k]=c;c+=e
g('k1',d['k1']+.1);g('g1',d['g1']+.05);g('GEN',1.0);g('b1',d['b1']+.12);g('BARDAK',.95);g('a1',d['a1']);g('a1b',d['a1b']+.6);g('v1',d['v1']+.2);g('DON',1.0);g('PAAT',.95);g('a2',d['a2']+.15);g('KART',1.6);g('k2',d['k2']+.05)
m=Mix(round(c*30)/30)
for k in L: m.ses(k,L[k],t[k],{'k':.95,'g':.84,'b':.84,'v':.84,'a':1.0}[k[0]]*(1.2 if k in('a1','a1b') else 1))
for q in(.1,.42,.7): # deklanşör
    for e in(0,.05): u=m.u(.03);m.put(t['GEN']+q+e,m.flt(m.nz(.03),'band',[2000,6000])*np.exp(-u*160),.09)
m.ting(t['BARDAK']+.47,.12);m.tokat(t['PAAT']+.23,.5);m.ting(t['KART'],.09,2200)
mel=[64,None,67,None,71,None,67,None,69,None,72,None,71,None,None,None];m.muzik(t['g1']-.05,t['BARDAK']+.4,mel,[40,45,47,40],.18)
mel2=[69,None,72,None,76,74,72,None,71,None,72,74,72,None,69,None];m.muzik(t['a2'],t['k2']-.05,mel2,[45,41,48,43],.18)
m.yaz(t,d,js='tim10.js',o='mix10.wav');print({k:round(v,1) for k,v in t.items()},m.T)
