import { createRequire } from 'module'; const require = createRequire('/home/claude/.npm-global/lib/node_modules/');
const { chromium } = require('playwright'); import fs from 'fs';
const b = await chromium.launch(); const pg = await b.newPage(); const errs=[]; pg.on('pageerror',e=>errs.push(String(e)));
await pg.goto('file://' + process.cwd() + '/cover.html'); await pg.waitForFunction(() => window.go);
const d = await pg.evaluate(a => go(...a), JSON.parse(process.argv[2]));
fs.writeFileSync(process.argv[3], Buffer.from(d.split(',')[1], 'base64')); console.log(errs); await b.close();
