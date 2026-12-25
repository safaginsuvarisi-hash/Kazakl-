from racon import *
k1,k2=bol2(Rc('kafa_2'),.45)
L={'z1':Zs('z1_0'),'z2':Zs('z2_0'),'z3':Zs('z3_0',.95),'f1':Fs('f1_0'),'f2':Fs('f2_0',1),'a1':k1,'a2':k2,'a3':Rc('bitme_3'),'a4':Rc('kurk_1')}
d={k:len(v)/sr for k,v in L.items()};t={};c=.12
def g(k,e=0): 
    global c;t[k]=c;c+=e
g('z1',d['z1']+.02);g('CIRT1',.6);g('f1',d['f1']+.1);g('YUDUM',1.15);g('z2',d['z2']);g('CIRT2',.6);g('BARDAK',1.4);g('a1',d['a1']);g('a2',d['a2']+.1);g('PAT',.95);g('a3',d['a3']+.12);g('KURK',.95);g('z3',d['z3']+.15);g('f2',d['f2']+.5);g('a4',d['a4']+.15);g('KART',2.0)
m=Mix(round(c*30)/30)
for k in L: m.ses(k,L[k],t[k],{'z':.8,'f':.8,'a':1.0}[k[0]]*(1.25 if k in('a1','a2','a3') else 1))
m.yirt(t['CIRT1']);m.yirt(t['CIRT2']);m.ting(t['BARDAK']+.6,.12);m.tokat(t['PAT']);m.pof(t['KURK']+.4)
mel=[62,None,63,66,67,66,63,62,66,67,69,67,66,63,62,None];m.muzik(0,t['BARDAK']+.5,mel,[38,43]);m.muzik(t['KURK'],m.T,mel,[38,43]);m.yaz(t,d,js='tim.js',o='mix.wav');print('1',{k:round(v,1) for k,v in t.items()})
