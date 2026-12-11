// Toma capturas limpias (sin dedo ni toasts) del landing de ejemplo, en formato teléfono.
const { chromium } = require('playwright');
const path = require('path');
const URL = 'file://' + path.resolve(__dirname, '../../ejemplos/hamburguesas/index.html');
const OUT = path.resolve(__dirname, 'img');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
  await p.goto(URL); await p.waitForLoadState('networkidle');
  await p.evaluate(() => localStorage.clear()); await p.reload(); await p.waitForLoadState('networkidle');
  await p.addStyleTag({ content: 'html{scroll-behavior:auto!important} .toast{display:none!important}' });
  await p.waitForTimeout(800);
  const shot = async (n) => { await p.waitForTimeout(1300); await p.screenshot({ path: `${OUT}/${n}.jpg`, quality: 92 }); };
  // 1) rueda: avanzar hasta La Criolla
  await p.evaluate(() => { document.getElementById('menu').scrollIntoView(); window.scrollBy(0, -10); });
  for (let i = 0; i < 4; i++) { await p.click('#wNext'); await p.waitForTimeout(500); }
  await shot('rueda');
  // 2) vista en grande
  await p.evaluate(() => document.getElementById('wZoom').click());
  await shot('grande');
  await p.evaluate(() => document.getElementById('zAdd').click()); await p.waitForTimeout(400);
  await p.evaluate(() => document.getElementById('zClose').click());
  // 3) armar la tuya
  await p.evaluate(() => { document.getElementById('stage').scrollIntoView({ block: 'start' }); window.scrollBy(0, -70); });
  const btns = await p.$$('#ings button');
  for (const i of [0, 1, 2, 3, 6]) { if (btns[i]) { await btns[i].click(); await p.waitForTimeout(350); } }
  await shot('arma');
  await p.evaluate(() => document.getElementById('bAdd').click()); await p.waitForTimeout(400);
  // 4) carrito
  await p.evaluate(() => window.scrollTo(0, 0));
  await p.click('#cartBtn');
  await p.fill('#fName', 'Ana'); await p.fill('#fAddr', 'Obarrio, Calle 50');
  await p.evaluate(() => document.activeElement.blur());
  await shot('carrito');
  await b.close();
})();
