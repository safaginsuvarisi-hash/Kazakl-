import sys,base64,subprocess,time
from playwright.sync_api import sync_playwright
from PIL import Image;import io
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');pg=b.new_page();pg.on('pageerror',lambda e:print('ERR',e));pg.goto('file:///home/claude/v/p.html');T=pg.evaluate('go()')
    G=lambda x:base64.b64decode(pg.evaluate('x=>fr(x)',x).split(',')[1])
    if sys.argv[1]=='s':
        ts=[float(x) for x in sys.argv[3:]];ims=[Image.open(io.BytesIO(G(x))).resize((400,711)) for x in ts];n=5;r=(len(ims)+n-1)//n;o=Image.new('RGB',(n*405,r*716))
        for i,m in enumerate(ims):o.paste(m,(i%n*405,i//n*716))
        o.save(sys.argv[2])
    else:
        w=int(sys.argv[1]);out=sys.argv[2];a,e=int(sys.argv[3]),min(int(T*30),int(sys.argv[4]));pg.evaluate(f'size({w})')
        ff=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-vf','scale=in_range=pc:out_range=tv,format=yuv420p','-c:v','libx264','-crf','19','-preset','veryfast',out],stdin=subprocess.PIPE)
        for i in range(a,e):ff.stdin.write(G(i/30))
        ff.stdin.close();print(ff.wait(),e-a)
