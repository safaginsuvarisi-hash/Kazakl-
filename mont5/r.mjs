import { createRequire } from 'module'; const require = createRequire('/home/claude/.npm-global/lib/node_modules/');
const { chromium } = require('playwright'); import fs from 'fs';
const b = await chromium.launch(); const pg = await b.newPage(); pg.on('pageerror', e => console.log('ERR', String(e)));
await pg.goto('file://' + process.cwd() + '/short.html'); await pg.waitForFunction(() => window.SHORTR);
await pg.evaluate(w => SHORTR.size(w), +(process.env.W || 1080)); const N = await pg.evaluate(() => SHORTR.NS); fs.mkdirSync(process.env.DIR, { recursive: true });
const list = process.env.LIST ? process.env.LIST.split(',').map(Number) : [...Array(Math.min(N, +(process.env.END || N)) - +(process.env.START || 0)).keys()].map(i => i + +(process.env.START || 0));
for (const f of list) { const d = await pg.evaluate(f => { SHORTR.renderS(f); return document.getElementById('o').toDataURL('image/jpeg', 0.92); }, f); fs.writeFileSync(`${process.env.DIR}/f${String(f).padStart(5, '0')}.jpg`, Buffer.from(d.split(',')[1], 'base64')); }
console.log('done', N); await b.close();
