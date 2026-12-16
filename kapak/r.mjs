import { createRequire } from 'module'; const require = createRequire('/home/claude/.npm-global/lib/node_modules/');
const { chromium } = require('playwright'); import fs from 'fs';
const b = await chromium.launch(); const pg = await b.newPage(); const e=[]; pg.on('pageerror',x=>e.push(String(x)));
await pg.goto('file://'+process.cwd()+'/'+process.argv[2]); await pg.waitForFunction(()=>window.go);
const d=await pg.evaluate(a=>{go(...a);return window.out;},JSON.parse(process.argv[3])); console.log(e); fs.writeFileSync(process.argv[4],Buffer.from(d.split(',')[1],'base64')); await b.close();
