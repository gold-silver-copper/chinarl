// CI only: how many kinds of goods one has met after so many steps, going from
// where I begin, or from some other places, always on to the nearest place not
// yet seen. What is within eight tiles of the way is met, roofs or no.
// `node tools/journey.mjs FOLDER 8 77`
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const [folder, ...seeds] = process.argv.slice(2), read = f => readFileSync(resolve(folder, f), 'utf8');
const scripts = [...read('index.html').matchAll(/script src="([^"]+)"/g)].map(m => m[1]).filter(f => !['glyphs.js', 'scene.js', 'render.js', 'ui.js', 'main.js'].includes(f));
const G = new Function(`${scripts.map(read).join('\n')};return { World, LEDGER, WIDE, DEEP, WAYS }`)(), W = G.WIDE, shares = [0.25, 0.5, 0.75, 0.9], steps = [100, 250, 500, 1000, 2000, 4000];
const sum = { at: shares.map(() => []), after: steps.map(() => []), words: [], things: [], places: [], full: [], homes: [] }, kinds = { altar: [], bath: [], monastery: [], nunnery: [], shrine: [] }, held_ = {};
for (const seed of seeds.map(Number)) {
  const w = new G.World(seed), words = new Map(), places = w.places.sites.filter(s => !s.under), size = w.thing.length;
  for (const [i] of w.lives.goods) if (i < W * G.DEEP) words.set(i, w.thingAt(i).zh);
  const all = new Set(words.values()).size;
  sum.words.push(new Set([...w.lives.goods.keys()].map(i => w.thingAt(i).zh)).size);
  sum.things.push(w.lives.goods.size);
  sum.places.push(w.places.sites.length);
  // How full the houses are: things to a hundred tiles of floor, doors aside.
  const floor = [0, 0], held = [0, 0];
  for (let i = 0; i < W * G.DEEP; i++) {
    const [x, y] = [i % W, Math.floor(i / W)], t = w.tile(x, y);
    if (!t.house || t.is.blocks || t.thing === 'door') continue;
    for (const k of w.places.houses[t.house]?.kind === 'home' ? [0, 1] : [0]) (floor[k]++, held[k] += t.thing ? 1 : 0);
  }
  sum.full.push(100 * held[0] / floor[0]);
  sum.homes.push(100 * held[1] / floor[1]);
  const open = Uint8Array.from({ length: size }, (_, i) => i < W * G.DEEP && w.open('me', i % W, Math.floor(i / W)) ? 1 : 0);
  // What there is at an altar, a bath, a monastery.
  for (const kind in kinds) {
    let many = 0;
    for (const [i, { lot }] of w.lives.goods) if (w.lives.spotAt(i % W, Math.floor(i / W)).site.kind === kind) (many++, (held_[kind] ??= {})[w.thingAt(i).zh] = (held_[kind][w.thingAt(i).zh] ?? 0) + 1);
    kinds[kind].push(many);
  }
  const starts = [w.me.y * W + w.me.x, ...[7, 19, 31].map(k => { const s = places[k % places.length], [x, y] = w.near(s.mx, s.my); return y * W + x; })];
  for (const start of starts) {
    const left = new Set(places), met = new Set(), curve = [];
    let here = start, gone = 0;
    const look = i => { const x = i % W, y = Math.floor(i / W); for (let b = -8; b <= 8; b++) for (let a = -8; a <= 8; a++) { const z = x + a >= 0 && x + a < W && words.get((y + b) * W + x + a); if (z) met.add(z); } };
    while (left.size && met.size < all) {
      // The nearest place from here, by foot.
      const goal = new Map();
      for (const s of left) { const [x, y] = w.near(s.mx, s.my); goal.set(y * W + x, s); }
      const back = new Int32Array(size).fill(-1), queue = [here];
      back[here] = here;
      let end = -1;
      for (const i of queue) {
        if (goal.has(i)) { end = i; break; }
        for (const d of [1, -1, W, -W]) if (open[i + d] && back[i + d] < 0) (back[i + d] = i, queue.push(i + d));
      }
      if (end < 0) break;
      const way = [];
      for (let i = end; i !== here; i = back[i]) way.push(i);
      for (const i of way.reverse()) { gone++; if (gone % 3 === 0 || i === end) look(i); curve[gone] = met.size; }
      look(end);
      curve[gone] = met.size;
      left.delete(goal.get(end));
      here = end;
    }
    shares.forEach((p, k) => { const n = curve.findIndex(m => m >= p * all); sum.at[k].push(n < 0 ? Infinity : n); });
    steps.forEach((n, k) => sum.after[k].push((curve[Math.min(n, curve.length - 1)] ?? 0) / all));
  }
}
const mid = list => list.sort((a, b) => a - b)[list.length >> 1], mean = list => Math.round(list.reduce((a, b) => a + b, 0) / list.length);
console.log(`${folder}: places ${mean(sum.places)}, words ${mean(sum.words)}, things ${mean(sum.things)}; things to 100 tiles of floor ${mean(sum.full)}, in homes ${mean(sum.homes)}`);
console.log(`steps to meet ${shares.map((p, k) => `${p * 100}%: ${mid(sum.at[k])}`).join(', ')}`);
console.log(`met after ${steps.map((n, k) => `${n}: ${Math.round(100 * mid(sum.after[k]))}%`).join(', ')}`);
for (const kind in kinds) console.log(`goods at ${kind}: ${mean(kinds[kind])} a world: ${Object.entries(held_[kind] ?? {}).sort((a, b) => b[1] - a[1]).slice(0, 30).map(e => e.join('')).join(' ')}`);
