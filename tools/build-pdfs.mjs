// Genera public/pdf/Patologia_ERA{1,2,3}.pdf desde /#/imprimir/:era (requiere el servidor de desarrollo en :4791).
import puppeteer from 'puppeteer-core';
const base = process.argv[2] || 'http://localhost:4791/';
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new' });
for (const n of [1, 2, 3]) {
  const p = await b.newPage();
  await p.goto(`${base}#/imprimir/${n}`, { waitUntil: 'networkidle0', timeout: 120000 });
  await p.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all([...document.images].map((i) => (i.complete ? 0 : new Promise((r) => { i.onload = i.onerror = r; }))));
  });
  await p.pdf({ path: `public/pdf/Patologia_ERA${n}.pdf`, preferCSSPageSize: true, printBackground: true, displayHeaderFooter: true, headerTemplate: '<span></span>', footerTemplate: `<div style="font:8px sans-serif;color:#7482a3;width:100%;text-align:center">Patología — ERA ${n} · <span class="pageNumber"></span> / <span class="totalPages"></span></div>`, margin: { top: '11mm', bottom: '13mm', left: '11mm', right: '11mm' } });
  console.log('ERA', n, 'ok');
  await p.close();
}
await b.close();
