// Captura cada figura con anotaciones de los temas indicados: node tools/shot-marcas.mjs <carpeta> <tema...>
import puppeteer from 'puppeteer-core';
const [, , out, ...temas] = process.argv;
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new' });
const p = await b.newPage();
await p.setViewport({ width: 1100, height: 900 });
let n = 0;
for (const t of temas) {
  await p.goto(`http://localhost:4791/#/tema/${t}?paso=3`, { waitUntil: 'networkidle0' });
  await new Promise((r) => setTimeout(r, 500));
  for (const el of await p.$$('.fig:has(svg.marcas)')) {
    await el.screenshot({ path: `${out}/m${String(n++).padStart(2, '0')}.png` });
  }
}
console.log(n, 'figuras');
await b.close();
