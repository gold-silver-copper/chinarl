// CI only: the same spots of the same worlds, before and after.
// `node tools/shots.mjs ../before . 8 77` takes them from two folders of the
// game and lays each pair side by side in shots/.
import { chromium } from 'playwright-core';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const [before, after, ...seeds] = process.argv.slice(2);
mkdirSync('shots', { recursive: true });
const browser = await chromium.launch({ channel: 'chrome', args: ['--enable-unsafe-swiftshader'] });

// In the page: where each spot is. (Houses are dealt anew, so that one of the
// same kind nearest to where it was is taken: `were` is what the first told.)
function spots(were) {
  const { sites, houses, ways } = world.places, out = {}, of = kind => sites.find(s => s.kind === kind && !s.under), middle = h => [h.x + (h.w >> 1), h.y + (h.h >> 1)];
  const city = of('capital'), near = (h, [x, y]) => Math.hypot(h.x - x, h.y - y);
  for (const [name, kind] of [['home', 'home'], ['inn', 'inn'], ['shop', 'shop'], ['smithy', 'smithy'], ['weaver', 'weaver'], ['tailor', 'tailor'], ['brewery', 'brewery']]) {
    const from = were?.[name] ?? (name === 'home' ? [of('village').mx, of('village').my] : [city.mx, city.my]), all = houses.filter(h => h?.kind === kind && h.y < DEEP && world.house[(h.y + (h.h >> 1)) * WIDE + h.x + (h.w >> 1)] === houses.indexOf(h));
    const one = all.sort((a, b) => near(a, from) - near(b, from))[0];
    if (one) out[name] = middle(one);
  }
  for (const [name, kind] of [['village', 'village'], ['town-market', 'town'], ['harbour', 'harbour'], ['mine', 'mine'], ['monastery', 'monastery'], ['camp', 'camp'], ['fortress', 'fortress'], ['battlefield', 'battlefield']]) { const s = of(kind); if (s) out[name] = [s.mx, s.my]; }
  sites.filter(s => s.kind === 'village').slice(1, 3).forEach((s, k) => out[`village-${k + 2}`] = [s.mx, s.my]);
  const market = city.kind && [city.mx + 7, city.my + (city.plan === 'chess' || city.plan === 'canals' ? 6 : Math.round(city.h * 0.22) + 5)], tomb = sites.find(s => s.kind === 'tombs' && s.under);
  out['city-market'] = market;
  if (tomb) out.tomb = tomb.see;
  // A stretch of road, where something was lost.
  const lost = [...world.lives.goods].find(([i, g]) => g.condition === 'lost' && i < WIDE * DEEP)?.[0];
  out.road = lost ? [lost % WIDE, Math.floor(lost / WIDE)] : [ways[0][40] % WIDE, Math.floor(ways[0][40] / WIDE)];
  if (were) out['road-as-it-was'] = were.road;
  return out;
}
const WIDER = new Set(['village', 'village-2', 'village-3', 'town-market', 'harbour', 'mine', 'monastery', 'camp', 'fortress', 'battlefield', 'city-market', 'tomb']);

async function take(folder, name, seed, were) {
  const page = await browser.newPage({ viewport: { width: 900, height: 700 } });
  page.on('pageerror', e => { console.error(name, e); process.exitCode = 1; });
  await page.goto(`${pathToFileURL(resolve(folder, 'index.html')).href}#${seed}`);
  await page.waitForFunction(() => typeof world !== 'undefined' && world && document.getElementById('making').hidden, null, { timeout: 90000 });
  await page.addStyleTag({ content: '#ui { display: none }' });
  const found = await page.evaluate(spots, were);
  if (!were) found['road-as-it-was'] = found.road;
  for (const [spot, at] of Object.entries(found)) {
    await page.evaluate(([[x, y], wide]) => { zoom = wide ? 0 : 1; paused = true; tour.next(now, { at: [x, y], when: y >= DEEP ? 'under' : 'noon', stay: true, inside: true }); }, [at, WIDER.has(spot)]);
    await page.waitForTimeout(350);
    await page.screenshot({ path: `shots/${name}-${seed}-${spot}.png` });
  }
  await page.close();
  return found;
}

for (const seed of seeds) {
  const were = await take(before, 'before', seed), are = await take(after, 'after', seed, were);
  const page = await browser.newPage({ viewport: { width: 1824, height: 750 } });
  for (const spot of Object.keys(are)) if (were[spot]) {
    const img = name => `data:image/png;base64,${readFileSync(`shots/${name}-${seed}-${spot}.png`).toString('base64')}`;
    await page.setContent(`<body style="margin:8px;background:#111;color:#eee;font:20px sans-serif;display:grid;grid-template-columns:900px 900px;gap:8px"><div>before: ${seed} ${spot} ${were[spot]}</div><div>after: ${seed} ${spot} ${are[spot]}</div><img src="${img('before')}"><img src="${img('after')}"></body>`);
    await page.waitForTimeout(60);
    await page.screenshot({ path: `shots/${seed}-${spot}.png` });
  }
  await page.close();
  console.log(seed, JSON.stringify({ were, are }));
}
writeFileSync('shots/README.txt', 'SEED-SPOT.png is before and after side by side; before-* and after-* are each alone.\n');
await browser.close();
