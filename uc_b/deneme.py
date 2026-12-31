import os,sys,time;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from sahne import *
os.makedirs('uc_b/cikti',exist_ok=True)
S=[('1_iskelet',('iskelet',),(1.35,-3.9,.80),(.20,0,.36),58,5),('2_kas',('iskelet','burun','kas'),(2.1,-3.3,.75),(.24,0,.37),58,5),('3_burun',('iskelet','burun'),(1.95,-1.35,.62),(.86,0,.53),58,4),('4_deri',('deri','toynak'),(2.3,-3.2,.72),(.24,0,.37),56,5),('5_yuz',('deri','toynak'),(2.15,-1.10,.62),(.82,0,.57),60,4)]
for ad,g,p,h,f,a in S:
    t=time.time();goster(*g);kamera(p,h,f,a);sc.render.filepath=os.path.abspath(f'uc_b/cikti/{ad}.jpg');bpy.ops.render.render(write_still=True);print('SURE',ad,round(time.time()-t,1),flush=True)
