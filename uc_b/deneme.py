import os,sys,time;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from sahne import *
os.makedirs('uc_b/cikti',exist_ok=True)
S=[('1_iskelet',('iskelet',),(1.55,-4.3,.95),(.20,0,.50),42,5),('2_kas',('iskelet','burun','kas'),(1.9,-3.7,.85),(.22,0,.48),42,5),('3_burun',('iskelet','burun'),(1.75,-1.10,.66),(.90,0,.56),52,4),('4_deri',('deri','toynak'),(2.2,-3.5,.80),(.22,0,.47),42,5),('5_yuz',('deri','toynak'),(1.95,-1.15,.68),(.80,0,.60),55,4)]
for ad,g,p,h,f,a in S:
    t=time.time();goster(*g);kamera(p,h,f,a);sc.render.filepath=os.path.abspath(f'uc_b/cikti/{ad}.jpg');bpy.ops.render.render(write_still=True);print('SURE',ad,round(time.time()-t,1),flush=True)
