// CI: node tools/atlas/measure.mjs baseline .
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { performance } from 'node:perf_hooks';

const fixed = [8, 1, 2, 30, 77, 1234, 42, 999], sampled = [77233, 25227, 20140];
const seeds = [...fixed, ...sampled];

// Each checkout supplies its own script list and private game globals, as in test.mjs.
function load(root) {
  const read = file => readFileSync(join(root, file), 'utf8');
  const page = [...read('index.html').matchAll(/script src="([^"]+)"/g)].map(m => m[1]);
  const browser = ['glyphs.js', 'scene.js', 'render.js', 'ui.js', 'main.js'];
  const source = page.filter(file => !browser.includes(file)).map(read).join('\n');
  return new Function(`${source}\n;return { World, WIDE, DEEP, drawnAs, WHO, TRADES }`)();
}

function measure({ World, WIDE, DEEP, drawnAs, WHO, TRADES }, seed) {
  const start = performance.now(), w = new World(seed), ms = performance.now() - start;
  const reached = w.joined(w.me.x, w.me.y), { sites } = w.places;
  const glyphs = new Set(), counts = new Map(), houses = new Set(), shut = new Set();
  let open = 0, visited = 0;
  for (let i = 0; i < w.ground.length; i++) {
    const x = i % WIDE, y = Math.floor(i / WIDE), ground = w.groundAt(i).key;
    glyphs.add(drawnAs(seed, ground, x, y));
    if (w.thing[i]) glyphs.add(w.thingAt(i).zh);
    if (y >= DEEP || !w.open('me', x, y)) continue;
    open++;
    if (w.house[i]) {
      houses.add(w.house[i]);
      if (!reached[i]) shut.add(w.house[i]);
    }
    if (!reached[i]) continue;
    visited++;
    counts.set(ground, (counts.get(ground) ?? 0) + 1);
  }
  for (const a of w.actors) glyphs.add(WHO[a.who].glyph);
  let entropy = 0;
  for (const count of counts.values()) {
    const p = count / visited;
    entropy -= p * Math.log(p);
  }
  const entered = sites.filter(s => {
    let n = 0;
    for (let y = s.y; y < s.y + s.h; y++) for (let x = s.x; x < s.x + s.w; x++) n += reached[y * WIDE + x];
    return n > 20;
  });
  // Use the same evidence of a village's trade as the game tests.
  const trades = new Set();
  for (const s of entered) {
    if (!s.trade) continue;
    const { yard, pans } = TRADES[s.trade];
    let shown = 0;
    for (let y = Math.max(0, s.y - 8); y < Math.min(DEEP, s.y + s.h + 8); y++) {
      for (let x = Math.max(0, s.x - 8); x < Math.min(WIDE, s.x + s.w + 8); x++) {
        if (yard.includes(w.thingAt(y * WIDE + x)?.key)) shown++;
      }
    }
    if (shown >= (pans ? 2 : 5)) trades.add(s.trade);
  }
  return {
    marks: new Set(w.places.marks.map(m => m.zh)).size, wonders: new Set(w.land.wonders.map(m => m.name)).size,
    trades: trades.size, glyphs: glyphs.size, grounds: Math.exp(entropy), plans: new Set(entered.map(s => s.plan)).size,
    connected: 100 * visited / open, sites: 100 * entered.length / sites.length,
    whole: houses.size - shut.size, shut: shut.size, ms,
  };
}

const [base, head] = process.argv.slice(2).map(load);
// Warm both constructors off-sample, then alternate which revision goes first.
for (const game of [base, head]) new game.World(17);
const pairs = seeds.map((seed, i) => {
  const order = i % 2 ? [head, base] : [base, head];
  const pair = order.map(game => measure(game, seed));
  return i % 2 ? pair.reverse() : pair;
});

console.log(`### Atlas comparison\n\nFixed seeds: ${fixed.join(', ')}. Frozen random sample: ${sampled.join(', ')}.\n`);
console.log('| Per world | b3acb74 median | Head median | Median paired Δ | b3acb74 worst (seed) | Head worst (seed) |');
console.log('|---|---:|---:|---:|---:|---:|');
const median = values => values.sort((a, b) => a - b)[Math.floor(values.length / 2)].toFixed(2);
function row(key, label, lower = false) {
  const values = side => pairs.map(pair => pair[side][key]);
  const worst = list => {
    const value = lower ? Math.max(...list) : Math.min(...list);
    return `${value.toFixed(2)} (${seeds[list.indexOf(value)]})`;
  };
  const before = values(0), after = values(1), delta = after.map((n, i) => n - before[i]);
  console.log(`| ${label} | ${median([...before])} | ${median([...after])} | ${median(delta)} | ${worst(before)} | ${worst(after)} |`);
}
row('glyphs', 'Distinct map glyphs');
row('grounds', 'Effective ground types');
row('marks', 'Distinct small scenes');
row('wonders', 'Natural wonder types');
row('plans', 'Distinct plans entered');
row('connected', 'Open surface reached (%)');
row('sites', 'Sites entered (%)');
row('trades', 'Distinct trades evidenced in entered villages');
row('whole', 'Fully accessible houses');
row('shut', 'Partly or fully inaccessible houses ↓', true);
row('ms', 'World construction (ms) ↓', true);
console.log(`
Δ is head minus baseline per seed (percentage points for %). Worst is minimum except ↓ (maximum), first tie shown.
Glyphs count terrain, objects and actors across both layers, even obscured ones. Effective types = exp(Shannon entropy) of ground on reachable surface tiles.
Reach starts at spawn, includes stairs and ignores actors. Entry requires >20 reachable tiles inside a site rectangle, including underground sites.
Trade evidence requires at least five yard objects (two for pans) within the village rectangle plus eight tiles.
Houses count surface IDs with walkable tiles; every such tile must be reachable for full access. This measures usability, not aesthetics.
Timing is one construction per seed after one warm-up per revision, alternating order. Runner and GC noise apply. No thresholds.`);
