// CI only: the whole map of a world, and one village in each of its countries.
// `node tools/shots.mjs 8 77`
import { chromium } from 'playwright-core';
import { mkdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

mkdirSync('shots', { recursive: true });
const browser = await chromium.launch({ channel: 'chrome', args: ['--enable-unsafe-swiftshader'] });
for (const seed of process.argv.slice(2)) {
  const page = await browser.newPage({ viewport: { width: 1200, height: 860 } });
  page.on('pageerror', e => { console.error(seed, e); process.exitCode = 1; });
  await page.goto(`${pathToFileURL(resolve('index.html')).href}#${seed}`);
  await page.waitForFunction(() => typeof world !== 'undefined' && world && document.getElementById('making').hidden, null, { timeout: 90000 });
  await page.evaluate(() => { document.getElementById('ui').style.display = 'none'; atlas.toggle(); });
  await page.waitForTimeout(700);
  await page.locator('#atlas').screenshot({ path: `shots/${seed}-map.png` });
  await page.evaluate(() => atlas.toggle());
  const spots = await page.evaluate(() => {
    const out = {}, seen = new Set();
    for (const { site, region } of world.lives.spots) if (site.kind === 'village' && !seen.has(region)) (seen.add(region), out[`country-${seen.size}-${site.trade}`] = [site.mx, site.my]);
    const tents = world.lives.spots.find(({ site }) => site.plan === 'yurts')?.site;
    for (const s of world.places.sites) if (s.kind === 'kilns') out[`kilns-${s.plan}`] ??= [s.mx, s.my];
    if (tents) out.tents = [tents.mx, tents.my];
    world.places.sites.filter(s => s.ends).slice(0, 2).forEach((s, n) => out[`border-${n + 1}`] = [s.mx, s.my]);
    for (const s of world.places.sites) if (['capital', 'town', 'harbour'].includes(s.kind)) out[s.kind] ??= [s.mx, s.my];
    for (const [name, kind] of Object.entries({ pottery: 'pottery', china: 'chinashop', carpenter: 'carpenter', study: 'study', healer: 'healer', printer: 'printer', manor: 'manor', boatyard: 'boatyard' })) {
      const h = world.places.houses.find(h => h?.kind === kind);
      if (h) out[name] = [h.x + (h.w >> 1), h.y + (h.h >> 1)];
    }
    return out;
  });
  for (const [name, at] of Object.entries(spots)) {
    await page.evaluate(([x, y]) => { zoom = 0; paused = true; tour.next(now, { at: [x, y], when: 'noon', stay: true, inside: true }); }, at);
    await page.waitForTimeout(350);
    await page.screenshot({ path: `shots/${seed}-${name}.png` });
  }
  console.log(seed, JSON.stringify(spots));
  await page.close();
}
await browser.close();
