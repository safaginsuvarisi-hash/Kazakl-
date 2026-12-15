import { createRequire } from 'module'; const require = createRequire('/home/claude/.npm-global/lib/node_modules/');
const { chromium } = require('playwright'); import fs from 'fs';
const DIR = process.env.DIR || 'frames'; fs.mkdirSync(DIR, { recursive: true });
const b = await chromium.launch(); const pg = await b.newPage(); const errs = []; pg.on('pageerror', e => errs.push(String(e)));
await pg.goto('file://' + process.cwd() + '/short.html'); await pg.waitForFunction(() => window.SHORTR);
const NS = await pg.evaluate(() => SHORTR.NS);
let list = process.env.LIST ? process.env.LIST.split(',').map(Number) : null;
if (!list) { const s = +(process.env.START || 0), e = +(process.env.END || NS); list = []; for (let f = s; f < e; f++) list.push(f); }
for (const f of list) { const d = await pg.evaluate(f => { SHORTR.renderS(f); return document.getElementById('o').toDataURL('image/jpeg', 0.9); }, f); fs.writeFileSync(`${DIR}/f${String(f).padStart(5, '0')}.jpg`, Buffer.from(d.split(',')[1], 'base64')); if (errs.length) { console.log('ERR', errs); break; } }
console.log('done', NS, errs); await b.close();
