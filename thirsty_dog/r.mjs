import {createRequire} from 'module';import fs from 'fs';import {spawn,execSync} from 'child_process';
const rq=createRequire('/');let pw;for(const p of ['playwright',execSync('npm root -g').toString().trim()+'/playwright','/usr/lib/python3/dist-packages/playwright/driver/package',execSync('python3 -c "import playwright,os;print(os.path.dirname(playwright.__file__))"').toString().trim()+'/driver/package'])try{pw=rq(p);break}catch{}
const [mode,arg,W]=process.argv.slice(2);const tl=JSON.parse(fs.readFileSync('timings.json'));const w=+W||540,h=w*16/9;
const exe=fs.existsSync('/opt/pw-browsers/chromium')?undefined:undefined;
const b=await pw.chromium.launch({executablePath:fs.existsSync('/opt/pw-browsers/chromium')&&fs.statSync('/opt/pw-browsers/chromium').isFile()?'/opt/pw-browsers/chromium':exe});const p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('file://'+process.cwd()+'/r.html');
await p.evaluate(async([t,w,h])=>{await document.fonts.load('bold 40px "Comic Relief"');setup(t,w,h)},[tl,w,h]);
const get=f=>p.evaluate(f=>{frame(f);return cv.toDataURL('image/jpeg',.94)},f).then(d=>Buffer.from(d.split(',')[1],'base64'));
if(mode=='s'){fs.mkdirSync('st',{recursive:true});for(const t of arg.split(','))fs.writeFileSync(`st/${(+t).toFixed(2).padStart(6,'0')}.jpg`,await get(Math.round(t*30)))}
else{const [a,z]=arg.split('-').map(Number);const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-preset','medium','-crf',w>=1080?'16':'23','-pix_fmt','yuv420p',mode],{stdio:['pipe','inherit','inherit']});for(let f=a;f<z;f++){if(!ff.stdin.write(await get(f)))await new Promise(r=>ff.stdin.once('drain',r))}ff.stdin.end();await new Promise(r=>ff.on('close',r))}
await b.close();
