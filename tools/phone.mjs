// CI only: the time to make a world and the memory it keeps, in a Chrome of a
// phone's size and an eighth of the speed. `node tools/phone.mjs ../main . 8 77`
import { chromium } from 'playwright-core';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const args = process.argv.slice(2), seeds = args.filter(Number).map(Number), folders = args.filter(a => !Number(a));
const browser = await chromium.launch({ channel: 'chrome', args: ['--enable-unsafe-swiftshader'] });
for (const round of [1, 2]) for (const folder of folders) {
  const page = await browser.newPage({ viewport: { width: 375, height: 812 }, hasTouch: true }), cdp = await page.context().newCDPSession(page);
  await page.goto(`${pathToFileURL(resolve(folder, 'index.html')).href}#8`);
  await page.waitForFunction(() => document.getElementById('making').hidden, null, { timeout: 120000 });
  await page.evaluate(() => { paused = true; requestAnimationFrame = () => 0; });
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 8 });
  const took = [];
  for (const seed of seeds) took.push(await page.evaluate(seed => { const t = performance.now(); window.kept = new World(seed); return Math.round(performance.now() - t); }, seed));
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 });
  const used = async () => { await cdp.send('HeapProfiler.collectGarbage'); const u = await cdp.send('Runtime.getHeapUsage'); return u.usedSize + (u.backingStorageSize ?? 0); };
  const all = await used();
  await page.evaluate(() => { window.kept = null; });
  console.log(`${folder} (${round}): ${took.join(' ')} ms, mean ${Math.round(took.reduce((a, b) => a + b, 0) / took.length)}; a world keeps ${((all - await used()) / 2 ** 20).toFixed(1)} MB`);
  await page.close();
}
await browser.close();
