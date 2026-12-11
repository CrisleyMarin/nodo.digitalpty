// Exporta post-1.html y post-2.html a PNG de 1080×1350 (formato 4:5 de Instagram).
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
  for (const n of ['post-1', 'post-2']) {
    await p.goto('file://' + path.resolve(__dirname, n + '.html'));
    await p.waitForLoadState('networkidle'); await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: path.resolve(__dirname, n + '.png') });
  }
  await b.close();
})();
