// CI only: why a kiln yard shows what it does. `node tools/yard.mjs 8 77`
import { readFileSync } from 'node:fs';

const read = f => readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');
const scripts = [...read('index.html').matchAll(/script src="([^"]+)"/g)].map(m => m[1]).filter(f => !['glyphs.js', 'scene.js', 'render.js', 'ui.js', 'main.js'].includes(f));
const G = new Function(`${scripts.map(read).join('\n')};return { World, Lives, WIDE }`)(), W = G.WIDE, asked = [], was = G.Lives.prototype.pride;
G.Lives.prototype.pride = function (goal, homes) {
  const one = was.call(this, goal, homes), shops = homes.filter(h => h.works.has(goal.slice(1)));
  asked.push(`${shops[0]?.spot.site.zh} ${shops[0]?.spot.site.plan}: shops with a kiln ${shops.map(h => h.tools.has('kiln')).join()}; shows ${one ? `${one.type.key} (art ${one.offer.way.rule.art}${one.offer.way.rule.homed ? ', at home' : ''})` : 'nothing'}`);
  return one;
};
for (const seed of process.argv.slice(2).map(Number)) {
  asked.length = 0;
  const w = new G.World(seed);
  console.log(`world ${seed}`);
  for (const a of asked) console.log(`  ${a}`);
  for (const s of w.places.sites.filter(s => s.kind === 'kilns')) {
    const out = {};
    for (const [i, { lot }] of w.lives.goods) { const x = i % W, y = Math.floor(i / W); if (!w.house[i] && x >= s.x - 2 && y >= s.y - 2 && x < s.x + s.w + 2 && y < s.y + s.h + 2) out[w.thingAt(i).zh] = (out[w.thingAt(i).zh] ?? 0) + 1; }
    console.log(`  ${s.zh} ${s.plan} out of doors: ${Object.entries(out).map(e => e.join('')).join(' ')}`);
  }
}
