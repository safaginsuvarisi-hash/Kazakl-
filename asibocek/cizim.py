from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');pg=b.new_page(viewport={'width':1080,'height':1920});pg.on('pageerror',lambda e:print('ERR',e))
    pg.goto('file:///home/claude/asi/film12.html');pg.wait_for_timeout(500);pg.evaluate(open('cizim.js').read());pg.wait_for_timeout(500);pg.screenshot(path='montu-yirtilan-garip.png')
