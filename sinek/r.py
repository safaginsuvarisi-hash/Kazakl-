import sys,base64,subprocess,os
from playwright.sync_api import sync_playwright
# r.py s KLASÖR ölçek t1,t2..   |  r.py v çıktı.mp4 ölçek f0 f1 crf
H=os.path.dirname(os.path.abspath(__file__))
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--disable-gpu','--allow-file-access-from-files']);pg=b.new_page(viewport={'width':400,'height':300});pg.on('pageerror',lambda e:print('ERR',e));pg.goto('file://'+H+'/film.html');pg.wait_for_function('window.HAZIR===true',timeout=60000);pg.evaluate(f'FILM.boyut({sys.argv[3]})')
    g=lambda f:base64.b64decode(pg.evaluate(f'(FILM.ciz({f}),FILM.jpg(.92))')[23:])
    if sys.argv[1]=='s':
        os.makedirs(sys.argv[2],exist_ok=True)
        for i,t in enumerate(sys.argv[4].split(',')): open(f'{sys.argv[2]}/{i:03d}.jpg','wb').write(g(float(t)*30))
    else:
        N=pg.evaluate('FILM.N');a,e=int(sys.argv[4]),min(N,int(sys.argv[5]));out=sys.argv[2];tmp=out[:-4]+'_tmp.mp4'
        ff=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-crf',sys.argv[6],'-preset','veryfast','-pix_fmt','yuv420p',tmp],stdin=subprocess.PIPE)
        for f in range(a,e): ff.stdin.write(g(f))
        ff.stdin.close();r=ff.wait();r or os.replace(tmp,out);print(r,N)
