import sys,base64,subprocess
from playwright.sync_api import sync_playwright
mode=sys.argv[1]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome'); pg=b.new_page(); pg.on('pageerror',lambda e:print('ERR',e)); pg.goto('file:///home/claude/mont2/short.html'); pg.wait_for_function('window.SHORTR')
    W=int(sys.argv[2]); pg.evaluate(f'SHORTR.size({W})'); N=pg.evaluate('SHORTR.NS')
    g=lambda f:base64.b64decode(pg.evaluate("f=>{SHORTR.renderS(f);return oc.toDataURL('image/jpeg',.92)}",f).split(',')[1])
    if mode=='s':
        st=pg.evaluate('SHORTR.starts')+[N/30]; print([round(x,2) for x in st])
        fr=[int((st[i]*.35+st[i+1]*.65)*30) for i in range(len(st)-1)]
        for i,f in enumerate(fr): open(f'st/{i:02d}.jpg','wb').write(g(f))
    else:
        a,e=int(sys.argv[3]),min(N,int(sys.argv[4])); ff=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-crf',sys.argv[6],'-preset','veryfast','-pix_fmt','yuv420p',sys.argv[5]],stdin=subprocess.PIPE)
        for f in range(a,e): ff.stdin.write(g(f))
        ff.stdin.close(); print(ff.wait(),N)
