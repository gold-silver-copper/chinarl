// CI only: the published page is what is in this checkout, and it starts.
import { chromium } from 'playwright-core';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const [url] = process.argv.slice(2), page_ = readFileSync('index.html', 'utf8');
const files = ['index.html', 'style.css', 'cedict.js', ...[...page_.matchAll(/script src="([^"]+)"/g)].map(m => m[1])];
for (const f of files) {
  const r = await fetch(new URL(f, url), { cache: 'no-store' });
  assert.equal(r.status, 200, f);
  assert.ok(Buffer.from(await r.arrayBuffer()).equals(readFileSync(f)), `${f} is not what was landed`);
}
console.log(`${files.length} files are served as they are here`);
const browser = await chromium.launch({ channel: 'chrome', args: ['--enable-unsafe-swiftshader'] });
try {
  for (const [name, options] of [['desktop', { viewport: { width: 1280, height: 800 } }], ['phone', { viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true }]]) {
    const context = await browser.newContext(options), page = await context.newPage(), errors = [];
    page.on('pageerror', e => errors.push(String(e)));
    page.on('response', r => { if (r.status() >= 400) errors.push(`${r.status()} ${r.url()}`); });
    await page.goto(`${url}#8`);
    // (The hand is on the page while the world is made.)
    if (name === 'desktop') for (let i = 0; i < 20; i++) { await page.mouse.move(300 + 20 * i, 400); await page.waitForTimeout(50); }
    const play = page.getByText('玩', { exact: true });
    await play.waitFor({ timeout: 90000 });
    await (name === 'phone' ? play.tap() : play.click());
    await page.locator('#ui .foot .key').first().waitFor({ timeout: 90000 });
    await page.waitForFunction(() => !tour && document.getElementById('making').hidden, null, { timeout: 90000 });
    const got = await page.evaluate(() => ({ size: [WIDE, DEEP], places: world.places.sites.length, made: world.lives.goods.size, me: [world.me.x, world.me.y] }));
    await page.waitForTimeout(1500);
    await page.screenshot({ path: `live-${name}.png` });
    assert.deepEqual(errors, []);
    assert.equal(await page.locator('#wrong').count(), 0);
    assert.deepEqual(got.size, [850, 594]);
    console.log(name, JSON.stringify(got));
    await context.close();
  }
} finally { await browser.close(); }
