import re,json,subprocess,sys
s=open('tim.js').read();T=json.loads(re.search(r'T=(\{.*?\})',s)[1]);D=json.loads(re.search(r'DUR=(\{.*?\})',s)[1]);K=json.loads(re.search(r'KL=(\{.*\});',s)[1]);w=lambda k,i:K[k][i][0];e=lambda k:T[k]+D[k]
L=[1.8,T['k01']+.8,w('k01',7)+.2,w('k02',3)+.4,w('k03',3)+.1,e('k03')-.05,T['k04']+.6,w('k04',4)+.4,w('k05',1)+.45,T['k06']+.3,w('k06',3)+.3,w('k07',2)+.1,w('k07',8)+.3,w('k08',2)+.5,w('k08',5)+.2,e('k08')+.6,e('k08')+1.35,T['k09']+.4,w('k09',2)+.45,w('k09',4)+.4,T['k10']+.2,w('k10',1)+.2,w('k10',3)+.4,w('k11',5)+.1,T['k12']+1.2,w('k12',5)+.3,w('k13',4)+.3,w('k14',4),T['k15']+.3,T['k16']+1.5]
subprocess.run('rm -rf /tmp/st',shell=True);print(subprocess.run(['python3','r.py','s','/tmp/st','.45',','.join(map(str,L))],capture_output=True,text=True))
from PIL import Image
S=Image.new('RGB',(8*262,4*465))
for i in range(len(L)): S.paste(Image.open(f'/tmp/st/{i:03d}.jpg').resize((260,462)),(i%8*262,i//8*465))
S.save('/tmp/sh.jpg',quality=88)
