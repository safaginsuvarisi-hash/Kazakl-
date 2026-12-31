import re,json,subprocess,os
s=open('tim.js').read();T=json.loads(re.search(r'T=(\{.*?\})',s)[1]);D=json.loads(re.search(r'DUR=(\{.*?\})',s)[1]);e=lambda k:T[k]+D[k];a=lambda k,q:T[k]+D[k]*q
L=[0,a('u1',.85),a('c1',.6),a('u2',.85),a('c2',.2),a('c2',.8),a('u3',.5),e('u3')+.05,e('u3')+.3,a('c3',.6),a('u4',.5),a('u4',.85),e('u4')+.5,e('u4')+1.3,a('c4',.2),a('c4',.7),a('u5',.8),e('u5')+.7,a('u6',.25),a('u6',.85),a('c6',.6),e('u7')+.3,a('c7',.7),a('u8',.5),a('u9',.7),e('u9')+1.2,e('u9')+2.3,e('u9')+4.2]
subprocess.run('rm -rf /tmp/st',shell=True);subprocess.run(['python3','r.py','s','/tmp/st','.4',','.join(map(str,L))])
from PIL import Image
S=Image.new('RGB',(7*290,4*515))
for i in range(28): S.paste(Image.open(f'/tmp/st/{i:03d}.jpg').resize((288,512)),(i%7*290,i//7*515))
S.save('/tmp/sh.jpg',quality=88)
