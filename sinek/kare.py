import re,json,subprocess
s=open('tim.js').read();T=json.loads(re.search(r'T=(\{.*?\})',s)[1]);D=json.loads(re.search(r'DUR=(\{.*?\})',s)[1]);K=json.loads(re.search(r'KL=(\{.*\});',s)[1]);w=lambda k,i:K[k][i][0];e=lambda k:T[k]+D[k]
L=[2,w('k01',1)+.1,w('k01',3)+.5,w('k02',1)+.2,w('k02',3)+.3,w('k03',2)+.25,w('k03',4)+.3,w('k03',7)+.3,w('k04',2)+.2,w('k04',4)+.4,T['k05']+.7,w('k05',3)+.3,w('k06',1),w('k06',4)+.2,w('k07',3),w('k08',3)+.2,w('k09',1),w('k09',4),w('k09',6)+.4,w('k10',2),w('k10',4)+.3,w('k11',1)+.15,w('k11',4),w('k12',1),w('k12',4)+.2,e('k12')+.6,w('k13',3)+.3,w('k14',1)+.2,w('k14',3)+.1,w('k14',6)+.2,w('k15',1),w('k15',6)+.3,w('k16',1)+.2,w('k16',5)+.4,w('k16',8)+.4,w('k17',4),w('k18',2),T['k19']+.2,T['k20']+.8,T['k20']+2.6]
subprocess.run('rm -rf /tmp/st',shell=True);r=subprocess.run(['python3','r.py','s','/tmp/st','.45',','.join(map(str,L))],capture_output=True,text=True);print(r.returncode,r.stdout[-300:],r.stderr[-300:])
from PIL import Image
S=Image.new('RGB',(10*232,4*412))
for i in range(len(L)): S.paste(Image.open(f'/tmp/st/{i:03d}.jpg').resize((230,409)),(i%10*232,i//10*412))
S.save('/tmp/sh.jpg',quality=88)
