import sys,base64,subprocess
from playwright.sync_api import sync_playwright
mode,k=sys.argv[1],float(sys.argv[2])
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');pg=b.new_page(viewport={'width':400,'height':300});pg.on('pageerror',lambda e:print('ERR',e));pg.goto('file:///home/claude/mir/film.html');pg.wait_for_timeout(500);pg.evaluate(f'FILM.boyut({k})')
    g=lambda f:base64.b64decode(pg.evaluate(f'(FILM.ciz({f}),FILM.jpg(.93))')[23:])
    if mode=='s':
        s=pg.evaluate('FILM.st');n=0
        for i in range(len(s)-1):
            for q in (.35,.85):
                try: open(f'st/{n:03d}.jpg','wb').write(g(int((s[i]+(s[i+1]-s[i])*q)*30)))
                except Exception as e: print('HATA',i,str(e)[:300])
                n+=1
    else:
        N=pg.evaluate('FILM.N');a,e=int(sys.argv[3]),min(N,int(sys.argv[4]));ff=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-crf',sys.argv[6],'-preset','veryfast','-pix_fmt','yuv420p',sys.argv[5]],stdin=subprocess.PIPE)
        for f in range(a,e): ff.stdin.write(g(f))
        ff.stdin.close();print(ff.wait(),N)
