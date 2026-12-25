import sys,subprocess
from playwright.sync_api import sync_playwright
import os
F=os.environ.get('F','');mode,k=sys.argv[1],float(sys.argv[2])
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    if mode=='bg':
        pg=b.new_page(viewport={'width':1080,'height':1920},device_scale_factor=2);pg.goto('file:///home/claude/asi/bg'+(F if F!='8' else '4')+'.html');pg.wait_for_timeout(300);pg.screenshot(path='bg'+(F if F!='8' else '4')+'.png');sys.exit()
    pg=b.new_page(viewport={'width':int(1080*k),'height':int(1920*k)});pg.on('pageerror',lambda e:print('ERR',e));pg.goto('file:///home/claude/asi/film'+F+'.html');pg.wait_for_timeout(400)
    pg.evaluate(f"document.getElementById('w').style.transform='scale({k})'");N=pg.evaluate('FILM.N')
    g=lambda f:(pg.evaluate(f'(FILM.ciz({f}),document.getElementById("bg").decode().catch(()=>0))'),pg.screenshot(type='jpeg',quality=92))[1]
    if mode=='s':
        s=pg.evaluate('FILM.st');n=0
        for i in range(len(s)-1):
            for q in (.3,.82): open(f'st/{n:02d}.jpg','wb').write(g(int((s[i]+(s[i+1]-s[i])*q)*30)));n+=1
    else:
        a,e=int(sys.argv[3]),min(N,int(sys.argv[4]));ff=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-crf',sys.argv[6],'-preset','veryfast','-pix_fmt','yuv420p',sys.argv[5]],stdin=subprocess.PIPE)
        for f in range(a,e): ff.stdin.write(g(f))
        ff.stdin.close();print(ff.wait(),N)
