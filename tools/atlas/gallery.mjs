// CI only. Photograph the actual offline page, not a separate map renderer.
import { chromium } from 'playwright-core';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import assert from 'node:assert/strict';

const browser = await chromium.launch({ channel: 'chrome', args: ['--enable-unsafe-swiftshader'] });
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 580 } });
  page.on('pageerror', e => console.error(e));
  await page.goto(pathToFileURL(resolve('compare.html')).href);
  async function wait(seed) {
    await page.waitForFunction(seed => document.body.dataset.ready === String(seed) || document.querySelector('output').value.includes('Error'), seed, { timeout: 90000 });
    assert.equal(await page.getAttribute('body', 'data-ready'), String(seed), await page.locator('output').inputValue().catch(() => 'Failed to load'));
  }
  await wait(8);
  await page.selectOption('#spot', 'capital:1');
  await page.click('#in');
  await page.check('#same');
  const coordinates = id => page.locator(id).innerText().then(s => s.split('/').pop());
  assert.equal(await coordinates('#left'), await coordinates('#right'));
  await page.uncheck('#same');
  await page.click('#out');
  await page.locator('#divider').dragTo(page.locator('main'), { targetPosition: { x: 320, y: 100 } });
  assert.ok(await page.evaluate(() => split < 30));
  // Lay out both full views side by side, each with its own 640px viewport.
  await page.addStyleTag({ content: `main { width:640px; overflow:visible } #divider { display:none }
    #before { clip-path:none } #after { left:640px; right:auto; width:640px }` });
  async function shot(name, key, sky = 'noon') {
    await page.selectOption('#sky', sky);
    await page.selectOption('#spot', key);
    await page.screenshot({ path: `gallery/${name}.png` });
  }
  await shot('map', '');
  await shot('village', 'village:1');
  await shot('cave', 'cave-below:1');
  await shot('temple', 'monastery:1', 'dusk');
  for (const seed of [77233, 25227, 20140]) {
    await page.fill('#seed', String(seed));
    await page.click('button:text-is("Load")');
    await wait(seed);
    await shot(String(seed), 'village:1');
    await shot(`${seed}-map`, '');
  }
} finally { await browser.close(); }
