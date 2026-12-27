from racon import *
k1,k2=bol2(Rc('e7a_0'),.3)
L={'t1':Rc('e7t_6',.12),'y1':berrak(rb(bosluk(load('e7y1'),.12),-4.3,1.16),.4),'c1':Rc('e7c_4',.12),'t2':Rc('e7u_6',.12),'f1':Rc('e7f_2',.18),'a1':k1,'a1b':k2,'v1':Rc('e7k_6',.2),'a2':Rc('e7b_5',.22),'z1':Rc('e7z_0',.12),'a3':Rc('r3_3',.16)}
d={k:len(v)/sr for k,v in L.items()};print({k:round(v,2) for k,v in d.items()});t={};c=.1
def g(k,e=0):
    global c;t[k]=c;c+=e
for k,e in(('t1',.08),('y1',.08),('c1',.12),('t2',.1),('f1',.15)): g(k,d[k]+e)
g('BARDAK',.95);g('a1',d['a1']);g('a1b',d['a1b']+.18);g('v1',d['v1']+.45);g('a2',d['a2']+.12);g('SOK',1.15);g('z1',d['z1']+.25);g('CAY',1.75);g('a3',d['a3']+.15);g('KART',1.7)
m=Mix(round(c*30)/30)
G={'t':.92,'y':.84,'c':1.0,'f':.92,'v':.88,'z':.9,'a':1.0}
for k in L: m.ses(k,L[k],t[k],G[k[0]]*(1.2 if k in('a1','a1b') else 1))
m.ting(t['BARDAK']+.47,.12)
u=m.u(.6);b=t['SOK']+.3 # kapının sökülmesi
m.put(b,np.sin(2*np.pi*(60+90*np.exp(-u*30))*u)*np.exp(-u*9)+.5*m.flt(m.nz(.6),'band',[500,3500])*np.exp(-u*16)+.25*sum(np.sin(2*np.pi*f*u)*np.exp(-u*12) for f in(410,673,1090)),.5)
m.ting(t['CAY']+.38,.13);q=t['CAY']+.42 # çıt
for e in(0,.16,.27,.4,.48): w=m.u(.02);m.put(q+e,m.flt(m.nz(.02),'high',3000)*np.exp(-w*300),.13)
s=t['CAY']+1.0;w=m.u(.5);m.put(s,m.flt(m.nz(.5),'high',3200)*np.exp(-w*11),.26) # şangır
r=np.random.default_rng(5)
for i in range(12): m.ting(s+r.uniform(0,.4),.05+.05*r.random(),r.uniform(2800,5600))
mel=[64,None,67,None,71,None,67,None,69,None,72,None,71,None,None,None];m.muzik(0,t['BARDAK']+.4,mel,[40,45,47,40],.17)
mel2=[69,None,72,None,76,74,72,None,71,None,72,74,72,None,69,None];m.muzik(t['a3'],m.T,mel2,[45,41,48,43],.18)
m.yaz(t,d,js='tim11.js',o='mix11.wav');print({k:round(v,1) for k,v in t.items()},m.T)
