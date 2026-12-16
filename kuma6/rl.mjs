import { createRequire } from 'module'; const require = createRequire('/home/claude/.npm-global/lib/node_modules/');
const { chromium } = require('playwright'); import fs from 'fs';
const DIR = process.env.DIR || 'frames'; fs.mkdirSync(DIR, { recursive: true });
const b = await chromium.launch(); const pg = await b.newPage({viewport:{width:1920,height:1080}}); const errs = []; pg.on('pageerror', e => errs.push(String(e)));
await pg.goto('file://' + process.cwd() + '/still.html'); await pg.waitForFunction(() => window.R);
let list = process.env.LIST ? process.env.LIST.split(',').map(Number) : null;
if (!list) { const s = +(process.env.START || 0), e = +(process.env.END || 0); list = []; for (let f = s; f < e; f++) list.push(f); }
for (const f of list) { const d = await pg.evaluate(f => R(f, 0.92), f); fs.writeFileSync(`${DIR}/f${String(f).padStart(5, '0')}.jpg`, Buffer.from(d.split(',')[1], 'base64')); if (errs.length) { console.log('ERR', f, errs); break; } }
console.log('done', errs.length); await b.close();
