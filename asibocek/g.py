from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for n,o,w,h in (('profil','asibocek-profil.png',1080,1080),('banner','asibocek-kanal-kapagi.png',2560,1440),('kapak','asibocek-video-kapagi.png',1080,1920)):
        pg=b.new_page(viewport={'width':w,'height':h});pg.on('pageerror',lambda e:print('ERR',e));pg.goto('file:///home/claude/asi/gorsel.html#'+n);pg.wait_for_timeout(400);pg.screenshot(path=o)
