// CI only: what sets the countries of a world apart. For each: how much of the
// land it is, how warm and wet, who lives there by what, and what there is much
// more of than elsewhere. `node tools/countries.mjs 8 77`
import { readFileSync } from 'node:fs';

const read = f => readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');
const scripts = [...read('index.html').matchAll(/script src="([^"]+)"/g)].map(m => m[1]).filter(f => !['glyphs.js', 'scene.js', 'render.js', 'ui.js', 'main.js'].includes(f));
const G = new Function(`${scripts.map(read).join('\n')};return { World, LEDGER, WIDE, DEEP, regionAt, FATES, drawnAs }`)(), scored = ['cloth', 'metal', 'food', 'drinks', 'ceramics', 'wood', 'hides', 'paper', 'stone', 'medicine', 'dyes'];
for (const seed of process.argv.slice(2).map(Number)) {
  const w = new G.World(seed), lands = new Map(), W = G.WIDE, of = r => lands.get(r) ?? lands.set(r, { tiles: 0, warm: 0, wet: 0, sites: [], words: new Map() }).get(r);
  for (let y = 0; y < G.DEEP; y += 4) for (let x = 0; x < W; x += 4) {
    if (w.groundAt(y * W + x).wet) continue;
    const land = of(G.regionAt(seed, x, y));
    land.tiles++; land.warm += w.land.warmth[y * W + x]; land.wet += w.land.rainfall[y * W + x];
  }
  for (const spot of w.lives.spots) of(spot.region).sites.push(spot.site);
  const everywhere = new Map();
  for (const [i, { lot }] of w.lives.goods) {
    const { region } = w.lives.spotAt(i % W, Math.floor(i / W)), word = w.thingAt(i).zh, { words } = of(region);
    if (!lot) continue;
    words.set(word, (words.get(word) ?? 0) + 1);
    everywhere.set(word, (everywhere.get(word) ?? 0) + 1);
  }
  const all = [...lands].filter(([, l]) => l.tiles > 60).sort((a, b) => b[1].tiles - a[1].tiles), sum = [...lands.values()].reduce((n, l) => n + l.tiles, 0), things = [...everywhere.values()].reduce((a, b) => a + b, 0);
  const homes = word => all.filter(([, l]) => l.words.has(word)).length;
  console.log(`\n==== world ${seed}: ${all.length} countries, ${w.places.sites.length} places, ${everywhere.size} words, ${things} things; I begin at ${w.me.x},${w.me.y}`);
  const at = Array.from({ length: all.length }, (_, k) => [...everywhere.keys()].filter(z => homes(z) === k + 1).length);
  console.log(`words found in one country only, in two, and so on: ${at.join(' ')}`);
  for (const [r, l] of all) {
    const n = [...l.words.values()].reduce((a, b) => a + b, 0), own = [...l.words].map(([z, k]) => [z, k, (k / n) / (everywhere.get(z) / things)]).filter(([, k, more]) => k > 1 && more > 2).sort((a, b) => b[1] * Math.log(b[2]) - a[1] * Math.log(a[2]));
    const only = [...l.words.keys()].filter(z => homes(z) === 1), villages = l.sites.filter(s => s.trade);
    console.log(`-- ${Math.round(100 * l.tiles / sum)}% of the land, warm ${(l.warm / l.tiles).toFixed(2)}, wet ${(l.wet / l.tiles).toFixed(2)}, ${G.FATES[Math.floor(r * G.FATES.length)]}; ${l.sites.length} places, ${l.words.size} words; ${villages.map(s => `${s.zh}(${s.trade})`).join(' ')}`);
    console.log(`   more than elsewhere: ${own.slice(0, 26).map(([z, k]) => z + k).join(' ')}`);
    console.log(`   only here: ${only.slice(0, 40).join(' ')}`);
  }
  // Whose the great wares are: all that is of one glaze, pots and bowls too, by
  // the country that it is in; and the countries where it was fired.
  for (const tag of ['celadon', 'whiteware', 'bluewhite', 'jian', 'jun', 'ge', 'ru']) {
    const by = new Map(), from = new Set(), where = {};
    let many = 0;
    for (const [i, { lot }] of w.lives.goods) {
      if (!lot.type.tags.has(tag) || !['crock', 'chinaware'].includes(lot.type.form)) continue;
      const [x, y] = [i % W, Math.floor(i / W)], { region, site: { kind } } = w.lives.spotAt(x, y), k = region.toFixed(2);
      many++; by.set(k, (by.get(k) ?? 0) + 1); where[kind] = (where[kind] ?? 0) + 1;
      from.add(w.lives.spotAt(lot.at % W, Math.floor(lot.at / W)).region.toFixed(2));
    }
    const home = [...from][0], share = home && many ? Math.round(100 * (by.get(home) ?? 0) / many) : 0;
    console.log(`ware ${tag} ${many}, ${share}% at home: ${[...by].sort((a, b) => b[1] - a[1]).map(e => e.join('x')).join(' ')}; fired in ${[...from].join(' ')}; ${Object.entries(where).map(e => e.join(' ')).join(', ')}`);
  }
  console.log(`kilns: ${w.places.sites.filter(s => s.kind === 'kilns').map(s => `${s.zh} ${s.plan} ${w.places.houses.filter(h => h?.kind === 'pottery' && h.x >= s.x && h.y >= s.y && h.x < s.x + s.w && h.y < s.y + s.h).length} at ${s.mx},${s.my}`).join('; ')}`);
  // The inns by the borders: what is in them, and how much of it was made or had
  // in the one country, in the other, and elsewhere.
  const land = (x, y) => G.regionAt(seed, x, y);
  console.log(`${w.places.trunks.length} great roads, of ${w.places.trunks.map(t => t.way.length).join(' ')} steps`);
  for (const s of w.places.sites.filter(s => s.ends)) {
    const [a, b] = s.ends.map(e => land(...e.gate)), from = [0, 0, 0], held = [];
    for (const [i, { lot }] of w.lives.goods) {
      const x = i % W, y = Math.floor(i / W);
      if (x < s.x || y < s.y || x >= s.x + s.w || y >= s.y + s.h) continue;
      const of_ = land(lot.at % W, Math.floor(lot.at / W));
      from[of_ === a ? 0 : of_ === b ? 1 : 2]++;
      held.push(w.thingAt(i).zh);
    }
    console.log(`border inn ${s.zh} ${s.mx},${s.my} between ${s.ends.map(e => e.zh).join(' and ')}: ${from.join('/')}: ${held.join(' ')}`);
  }
  // The rarest arts, and how far they are from where I begin.
  const rare = new Map();
  for (const [i, { lot }] of w.lives.goods) if (lot.rule?.art > 2) { const [x, y] = [lot.at % W, Math.floor(lot.at / W)]; rare.set(`${w.thingAt(i).zh} at ${w.place(x, y).zh} ${Math.round(Math.hypot(x - w.me.x, y - w.me.y))}`, 1); }
  console.log(`rarest: ${[...rare.keys()].join(', ')}`);
}
