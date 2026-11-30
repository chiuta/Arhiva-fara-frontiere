// 2.4.0 — colecții curate (doar cele a căror descriere pe archive.org declară domeniul public), cu data ultimei verificări, 8 limbi.
// Rețeaua e simulată; nicio cerere la încărcarea paginii. Rulare: node tests/curated.test.mjs
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';
const require = createRequire(process.env.PW_ROOT || import.meta.url);
const {chromium} = require('playwright');
const FILE = 'file://' + path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html');
let ok = 0, bad = 0;
const check = (n, c, x) => { if (c) { ok++; console.log('  ok   ' + n); } else { bad++; console.log('  FAIL ' + n + (x !== undefined ? '  → ' + JSON.stringify(x) : '')); } };
const b = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || undefined, args: ['--no-sandbox']});
const ctx = await b.newContext({viewport: {width: 1100, height: 900}, locale: 'ro-RO'});
const net = [];
await ctx.route(/^https?:/, (r) => { const u = r.request().url(); net.push(u);
  if (/advancedsearch\.php/.test(u)) return r.fulfill({status: 200, contentType: 'application/json', headers: {'access-control-allow-origin': '*'}, body: JSON.stringify({response: {numFound: 1, docs: [{identifier: 'x1', title: 'Sintetic', mediatype: 'texts'}]}})});
  r.abort(); });
const p = await ctx.newPage(); const errs = []; p.on('pageerror', (e) => errs.push(e.message));
await p.goto(FILE); await p.waitForTimeout(500);
check('nicio cerere la încărcare', net.length === 0, net);
check('exact 2 colecții curate: librivoxaudio, gutenberg', JSON.stringify(await p.$$eval('#curatedRow .example-chip', (e) => e.map((x) => x.dataset.id))) === '["librivoxaudio","gutenberg"]');
const seen = new Set();
for (const l of ['ro', 'en', 'fr', 'it', 'es', 'pt', 'de', 'hu']) {
  await p.selectOption('#uiLangSelect', l); await p.waitForTimeout(100);
  const o = await p.evaluate(() => [document.querySelector('#curatedRow .label').textContent, document.getElementById('curatedNote').textContent]);
  seen.add(o[0]);
  check(l + ': etichetă + notă cu data 2026-11-29', o[0].length > 8 && o[1].includes('2026-11-29') && !o[1].includes('{d}'), o);
}
check('8 etichete distincte', seen.size === 8);
await p.selectOption('#uiLangSelect', 'en');
await p.click('#curatedRow .example-chip[data-id=gutenberg]'); await p.waitForTimeout(600);
check('clic: caută colecția gutenberg (o cerere către archive.org)', net.length >= 1 && net.every((u) => /^https:\/\/archive\.org\//.test(u)) && net.some((u) => /gutenberg/.test(decodeURIComponent(u))), net);
check('fără pageerror', errs.length === 0, errs);
await b.close();
console.log(`\nArhiva curated: ${ok} ok, ${bad} eșuate`);
process.exit(bad ? 1 : 0);
