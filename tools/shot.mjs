// node tools/shot.mjs <ruta-hash> <archivo> [ancho] [alto] [claro]
import puppeteer from 'puppeteer-core';
const [,, ruta = '/', out = 'shot.png', w = '390', h = '844', tema = ''] = process.argv;
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new' });
const p = await b.newPage();
await p.setViewport({ width: +w, height: +h, deviceScaleFactor: 1 });
const errs = [];
p.on('pageerror', (e) => errs.push(e.message));
p.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
if (tema) await p.evaluateOnNewDocument((t) => localStorage.setItem('pato-final:tema-visual', t), tema);
await p.goto((process.env.BASE || 'http://localhost:4791/') + '#' + ruta, { waitUntil: 'networkidle0' });
await new Promise((r) => setTimeout(r, 400));
await p.screenshot({ path: out, fullPage: false });
console.log(errs.length ? 'ERRORES: ' + errs.join(' | ') : 'sin errores');
await b.close();
