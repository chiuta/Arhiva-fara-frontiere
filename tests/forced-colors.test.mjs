// 2026-12: în modul cu culori forțate, butoanele selectate rămân distincte (Highlight), nu dispar în culoarea Canvas.
// Rulare: node tests/forced-colors.test.mjs
import path from 'node:path'; import {fileURLToPath} from 'node:url'; import {createRequire} from 'node:module';
const require = createRequire(process.env.PW_ROOT || import.meta.url); const {chromium} = require('playwright');
const FILE = 'file://' + path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html');
let ok = 0, bad = 0; const check = (n, c, x) => { if (c) { ok++; console.log('  ok   ' + n); } else { bad++; console.log('  FAIL ' + n, x ?? ''); } };
const b = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || undefined, args: ['--no-sandbox']});
const ctx = await b.newContext({forcedColors: 'active', viewport: {width: 1100, height: 900}});
await ctx.route(/^https?:/, r => r.abort());
const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
await p.goto(FILE); await p.waitForTimeout(800);
const r = await p.evaluate(() => {
  const act = document.querySelector('.mode-btn.active'), idle = document.querySelector('.mode-btn:not(.active)');
  if (!act || !idle) return null;
  return {a: getComputedStyle(act).backgroundColor, i: getComputedStyle(idle).backgroundColor, fc: matchMedia('(forced-colors: active)').matches};
});
check('emulare culori forțate activă', r && r.fc, r);
check('butonul activ diferă de cel inactiv', r && r.a !== r.i, r);
check('fără erori de pagină', errs.length === 0, errs);
await b.close(); console.log(`${ok} reușite, ${bad} eșuate`); process.exit(bad ? 1 : 0);
