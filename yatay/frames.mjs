import { createRequire } from 'module'; const require = createRequire('/home/claude/.npm-global/lib/node_modules/');
const { chromium } = require('playwright'); import fs from 'fs';
const DIR = process.env.DIR || 'fr'; fs.mkdirSync(DIR, { recursive: true });
const b = await chromium.launch(); const pg = await b.newPage(); const errs = []; pg.on('pageerror', e => errs.push(String(e)));
await pg.goto('file://' + process.cwd() + '/render.html'); await pg.waitForFunction(() => window.READY);
let list = process.env.TIMES ? process.env.TIMES.split(',').map(Number) : null;
if (!list) { const s=+(process.env.START||0), e=+(process.env.END||0); list=[]; for(let f=s;f<e;f++) list.push(f/30); }
let k=0; for (const t of list) { const d = await pg.evaluate(t => R(t), t); fs.writeFileSync(`${DIR}/${process.env.TIMES?('c'+String(k).padStart(3,'0')):('f'+String(Math.round(t*30)).padStart(5,'0'))}.jpg`, Buffer.from(d.split(',')[1], 'base64')); k++; if (errs.length) { console.log('ERR', errs); break; } }
console.log('done', list.length, errs); await b.close();
