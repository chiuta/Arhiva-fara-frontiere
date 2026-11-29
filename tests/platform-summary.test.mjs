// Teste v2.4.0: rezumat „ce vede platforma / ce rămâne local” cu marcaj fragil + dată, în 8 limbi, fără cereri de rețea.
import {createRequire} from 'node:module';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const require = createRequire(process.env.PW_ROOT || import.meta.url);
const {chromium} = require('playwright');
const here = path.dirname(fileURLToPath(import.meta.url));
const FILE = 'file://' + path.resolve(here, '..', 'index.html');
let ok = 0, bad = 0;
const t = (n, c, x) => { if (c) { ok++; console.log('  ok  ' + n); } else { bad++; console.log('  FAIL ' + n + (x ? ' :: ' + JSON.stringify(x) : '')); } };
const b = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || undefined, args: ['--no-sandbox']});
const ctx = await b.newContext({locale: 'ro-RO'});
let net = 0; await ctx.route(/^https?:/, (r) => { net++; r.abort(); });
const p = await ctx.newPage(); const errs = [];
p.on('pageerror', (e) => errs.push(e.message));
p.on('console', (m) => { if (/Content Security|Refused/i.test(m.text())) errs.push(m.text().slice(0, 120)); });
await p.goto(FILE); await p.waitForTimeout(800);
const titles = new Set();
for (const l of ['ro', 'en', 'fr', 'it', 'es', 'pt', 'de', 'hu']) {
  await p.selectOption('#uiLangSelect', l); await p.waitForTimeout(100);
  const o = await p.evaluate(() => [document.getElementById('platH2El').textContent, document.getElementById('platTagEl').textContent, ...[...document.querySelectorAll('#platform p')].map((x) => x.textContent)]);
  titles.add(o[0]);
  t(l + ': vizibil, complet, cu data 2026-11-29, menționează archive.org', await p.isVisible('#platform') && o.length === 5 && o.slice(2).every((x) => x.length > 20) && o[1].includes('2026-11-29') && o[4].includes('2026-11-29') && !o[4].includes('{d}') && o[2].includes('archive.org'), o);
}
t('8 titluri diferite', titles.size === 8);
t('nicio cerere de rețea', net === 0, net);
t('fără pageerror/CSP', errs.length === 0, errs);
await b.close();
console.log('\n' + ok + ' ok, ' + bad + ' eșuate');
process.exit(bad ? 1 : 0);
