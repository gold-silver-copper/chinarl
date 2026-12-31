// CI only: many worlds, looked at quickly for what must never happen.
// `node tools/many.mjs 9000 30` makes thirty from 9000 on.
import { readFileSync } from 'node:fs';
import { verify } from './verify.mjs';

const read = f => readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');
const scripts = [...read('index.html').matchAll(/script src="([^"]+)"/g)].map(m => m[1]).filter(f => !['glyphs.js', 'scene.js', 'render.js', 'ui.js', 'main.js'].includes(f));
const G = new Function(`${scripts.map(read).join('\n')};return { World, LEDGER, WIDE, WAYS, drawnAs }`)();
const [from, many] = process.argv.slice(2).map(Number), scored = ['cloth', 'metal', 'food', 'drinks', 'ceramics', 'wood', 'hides', 'paper', 'stone', 'medicine', 'dyes'], met = new Map();
let bad = 0;
const reach = new WeakMap(), been = (w, i) => { if (!reach.has(w)) reach.set(w, w.joined(...w.near(...w.places.sites[0].gate), false)); return reach.get(w)[i]; };
for (let seed = from; seed < from + many; seed++) {
  const w = new G.World(seed), all = G.LEDGER.things(w).filter(t => scored.includes(t.domain)), words = new Map(), faults = [];
  for (const t of all) if (w.lives.goods.has(t.id) || G.LEDGER.trace(w, t.id).unknown) words.set(t.word, [...(words.get(t.word) ?? []), t]);
  let unknown = 0, made = 0;
  for (const list of words.values()) {
    made += list.length;
    const t = list[seed % list.length], trace = G.LEDGER.trace(w, t.id);
    if (trace.unknown) {
      unknown++;
      // (Where its history breaks off.)
      const all = [], tell = lot => { all.push(lot.at); (lot.parts ?? []).forEach(tell); }, good = w.lives.goods.get(t.id);
      if (good) tell(good.lot);
      console.log(`   ${t.word} ${t.at} in ${w.place(...t.at).zh}: ${trace.why}; ${[t.id, ...all].map(i => `${i % G.WIDE},${Math.floor(i / G.WIDE)}${w.lives.foot(i) < 0 ? '!' : been(w, w.lives.foot(i)) ? '' : '?'}`).join(' ')}`);
    }
    else faults.push(...verify(G, w, t, trace).map(f => `${t.word} ${t.at}: ${f}`));
  }
  const places = G.LEDGER.places(w), came = w.joined(w.me.x, w.me.y);
  const lost = places.filter(({ gate: [x, y] }) => ![-1, 0, 1].some(a => [-1, 0, 1].some(b => came[(y + b) * G.WIDE + x + a])));
  const tight = places.filter(({ box: [x, y, a, b] }) => { let n = 0; for (let v = y; v < y + b; v++) for (let u = x; u < x + a; u++) n += came[v * G.WIDE + u]; return n <= 20; });
  if (places.length < 20 || !places.some(p => p.chief) || lost.length > places.length / 50 || tight.length > places.length / 5 || [...lost, ...tight].some(p => p.chief)) faults.push(`places (${unknown}): ${places.length}, lost ${lost.map(p => p.name)}, tight ${tight.map(p => p.name)}`);
  for (const word of words.keys()) met.set(word, (met.get(word) ?? 0) + 1);
  console.log(`${seed}: ${made} things of ${words.size} words, ${unknown} words unknown, ${places.length} places, ${faults.length} faults${w.lives.lacks?.length ? `, lacks ${w.lives.lacks}` : ''} ${faults.slice(0, 6).join(' | ')}`);
  bad += faults.length;
}
console.log(`words met: ${met.size}; in how many worlds: ${[...met].sort((a, b) => a[1] - b[1]).slice(0, 60).map(([z, n]) => `${z}${n}`).join(' ')}`);
process.exitCode = bad ? 1 : 0;
