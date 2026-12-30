// CI only: pictures of the page itself at some sights and by some things.
import { chromium } from 'playwright-core';
import { mkdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

mkdirSync('shots', { recursive: true });
const browser = await chromium.launch({ channel: 'chrome', args: ['--enable-unsafe-swiftshader'] });
const page = await browser.newPage({ viewport: { width: 1100, height: 760 } });
page.on('pageerror', e => { console.error(e); process.exitCode = 1; });
const url = pathToFileURL(resolve('index.html')).href;
for (const seed of process.argv.slice(2)) {
  await page.goto('about:blank');
  await page.goto(`${url}#${seed}`);
  await page.waitForFunction(() => typeof world !== 'undefined' && world && document.getElementById('making').hidden, null, { timeout: 90000 });
  const wanted = await page.evaluate(() => {
    const out = [], seen = new Set();
    for (const s of world.places.sites) { const k = s.kind + (s.trade ?? ''); if (['capital', 'village', 'town', 'monastery', 'fortress', 'tombs', 'mine', 'fair', 'battlefield', 'harbour'].includes(s.kind) && !seen.has(k)) (seen.add(k), out.push([k + (s.under ? '-below' : ''), s.under ? s.see : [s.mx, s.my]])); }
    return out;
  });
  for (const [name, at] of wanted.slice(0, 14)) {
    await page.evaluate(([x, y]) => { tour.next(now, { at: [x, y], when: y >= DEEP ? 'under' : 'noon', stay: true, inside: true }); if (y >= DEEP) tour.spot.when = null; }, at);
    await page.waitForTimeout(700);
    await page.screenshot({ path: `shots/${seed}-${name}.png` });
  }
  // The card of one thing, as 看 shows it.
  await page.evaluate(() => { const [i] = [...world.lives.goods].find(([i, g]) => g.lot.parts?.[0]?.parts && i < WIDE * DEEP && !world.house[i]); tour.next(now, { at: [i % WIDE, Math.floor(i / WIDE)], when: 'noon', stay: true }); window.asked = [i % WIDE, Math.floor(i / WIDE)]; });
  await page.waitForTimeout(700);
  await page.evaluate(() => ui.open(askedOf(world.seen(...window.asked)), { y: 500 }));
  await page.screenshot({ path: `shots/${seed}-card.png` });
  console.log(seed, 'card:', (await page.innerText('.card')).replace(/\s+/g, ' ').slice(0, 400));
}
await browser.close();
