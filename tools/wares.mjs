// CI only: the great wares of many worlds. `node tools/wares.mjs DIR 1 2 3`
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const [dir, ...seeds] = process.argv.slice(2), read = f => readFileSync(join(dir, f), 'utf8');
const scripts = [...read('index.html').matchAll(/script src="([^"]+)"/g)].map(m => m[1]).filter(f => !['glyphs.js', 'scene.js', 'render.js', 'ui.js', 'main.js'].includes(f));
const G = new Function(`${scripts.map(read).join('\n')};return { World, WIDE, RULES, SITES }`)(), wares = ['celadon', 'whiteware', 'jian', 'jun'];
let short = 0, thin = 0, things = 0, ms = 0;
for (const seed of seeds.map(Number)) {
  const t = performance.now(), w = new G.World(seed); ms += performance.now() - t; things += w.lives.goods.size;
  const at = i => w.lives.spotAt(i % G.WIDE, Math.floor(i / G.WIDE)), names = new Map(), of = r => names.get(r) ?? names.set(r, 'ABCDEFGH'[names.size]).get(r), n = r => w.lives.spots.filter(s => s.region === r).length;
  const yards = w.lives.spots.filter(s => s.site.kind === 'kilns').map(s => of(s.region)), out = [];
  for (const tag of wares) {
    const all = [...w.lives.goods].filter(([, { lot }]) => lot.type.tags.has(tag) && ['crock', 'chinaware'].includes(lot.type.form)), land = all.length ? at(all[0][1].lot.at).region : null;
    const home = all.filter(([i]) => at(i).region === land), near = land === null ? 0 : n(land), far = w.lives.spots.length - near, thick = home.length / near / Math.max((all.length - home.length) / far, 1e-3);
    if (all.length < 6) short++; else if (thick < 3) thin++;
    out.push(`${tag} ${land === null ? '-' : of(land)}(${near}) ${home.length}+${all.length - home.length}${all.length < 6 ? ' SHORT' : thick < 3 ? ' THIN' : ''} yards ${home.filter(([i]) => at(i).site.kind === 'kilns').length}`);
  }
  console.log(`${seed}: kiln villages in ${yards.sort().join('') || 'none'}; ${out.join('; ')}`);
}
console.log(`${dir}: ${short} short and ${thin} thin of ${seeds.length * wares.length}; ${Math.round(things / seeds.length)} things, ${Math.round(ms / seeds.length)} ms`);
