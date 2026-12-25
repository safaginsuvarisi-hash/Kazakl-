from sesk import *
L={'z1':Zs('bz1_0'),'f1':Fs('bf1_0'),'z2':Zs('bz2_1',1.1),'a1':berrak(rb(uzat(load('a1_1'),.292,.352,12.5,.8),1.2,1,'preserved'),2.4),'a2':Ab('a2_1'),'a3':Ab('ba3_1',1.0,1.2,.22),'a4':As('ba4_0',1.02),'a5':As('ba5_0'),'z3':Zs('bz3_1',.98),'f2':Fs('bf2_0')}
d={k:len(v)/sr for k,v in L.items()};t={};c=.12
def g(k,e=0):
    global c;t[k]=c;c+=e
g('z1',d['z1']+.12);g('f1',d['f1']+.1);g('FIS',1.0);g('z2',d['z2']+.12);g('PARA',1.25);g('BARDAK',1.3);g('a1',d['a1']+.04);g('a2',d['a2']+.08);g('a3',d['a3']+.2);g('a4',d['a4']+.2);g('PAT',.5);g('PAT2',.95);g('a5',d['a5']+.2);g('z3',d['z3']+.25);g('f2',d['f2']+.35);g('KART',2.1)
m=Mix(round(c*30)/30)
for k in L: m.ses(k,L[k],t[k],{'z':.8,'f':.8,'a':1.0}[k[0]]*(1.25 if k in('a1','a2','a3') else 1))
u=m.u(.5);m.put(t['FIS']+.1,m.flt(m.nz(.5),'band',[2500,7000])*(.5+.5*np.sign(np.sin(2*np.pi*26*u)))*np.sin(np.pi*u/.5),.07)
m.ting(t['PARA']+.32,.13,3400);m.ting(t['PARA']+.75,.05,1500);m.ting(t['BARDAK']+.55,.12);m.tokat(t['PAT']);m.tokat(t['PAT2'])
mel=[69,None,72,None,76,74,72,None,71,None,72,74,72,None,69,None];m.muzik(0,t['BARDAK']+.45,mel,[45,41,48,43],.2);m.muzik(t['z3']-.1,m.T,mel,[45,41,48,43],.2);m.yaz(t,d,js='tim2.js',o='mix2.wav');print('2',{k:round(v,1) for k,v in t.items()},m.T)
