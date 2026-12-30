// CI only: what a world is like to one who walks it, in text. It prints how
// long worlds take, what is in some of their places, and the histories of some
// things. `node tools/walk.mjs 8 77`
import { readFileSync } from 'node:fs';

const read = f => readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');
const scripts = [...read('index.html').matchAll(/script src="([^"]+)"/g)].map(m => m[1]).filter(f => !['glyphs.js', 'scene.js', 'render.js', 'ui.js', 'main.js'].includes(f));
const born = performance.now();
const G = new Function(`${scripts.map(read).join('\n')};return { World, LEDGER, TYPES, WIDE }`)();
console.log(`grammar and all: ${Math.round(performance.now() - born)} ms, ${G.TYPES.length} types`);
const rules = G.LEDGER.rules, makes = Object.values(rules.steps).reduce((n, s) => n + s.makes.length, 0);
console.log(`rules: ${Object.keys(rules.yields).length} yields, ${Object.keys(rules.steps).length} works, ${makes} makings`);
const scored = new Set(['cloth', 'metal', 'food']), tally = list => { const n = {}; for (const w of list) n[w] = (n[w] ?? 0) + 1; return Object.entries(n).sort((a, b) => b[1] - a[1]).map(([w, k]) => k > 1 ? `${w}${k}` : w).join(' '); };
for (const seed of process.argv.slice(2).map(Number)) {
  const began = performance.now(), w = new G.World(seed), took = Math.round(performance.now() - began), all = G.LEDGER.things(w).filter(t => scored.has(t.domain)), made = all.filter(t => w.lives.goods.has(t.id));
  console.log(`\n==== world ${seed}, ${w.lives.season}: ${took} ms, ${made.length} made things of ${new Set(made.map(t => t.word)).size} words, ${all.length - made.length} wild or unknown`);
  console.log(tally(made.map(t => t.word)));
  const shown = new Set();
  G.LEDGER.places(w).forEach((p, k) => {
    const [x, y, wide, high] = p.box, here = made.filter(t => t.at[0] >= x && t.at[1] >= y && t.at[0] < x + wide && t.at[1] < y + high), site = w.places.sites[k];
    if (shown.has(p.kind) && p.kind !== 'village') return;
    shown.add(p.kind);
    console.log(`-- ${p.name} ${p.kind} ${site.trade ?? ''} [${[...w.lives.who(site, null).roles].join(' ')}] ${x},${y}: ${tally(here.map(t => t.word))}`);
  });
  const lines = new Map();
  for (const t of made) if (!lines.has(t.word)) lines.set(t.word, t);
  for (const t of [...lines.values()].filter((_, i) => i % 6 === 0)) {
    const { zh, en } = w.lives.tale(...t.at), trace = G.LEDGER.trace(w, t.id);
    console.log(`${t.word} ${t.at} | ${zh} | ${en} | ${trace.steps.map(s => `${s.do}(${s.in})>${s.out}`).join(' ')} | ${trace.routes.map(r => r.path.reduce((n, [a, b], i, all) => i ? n + Math.abs(a - all[i - 1][0]) + Math.abs(b - all[i - 1][1]) : 0, 0)).join('+')} | ${trace.owner?.who ?? '-'} ${trace.condition}`);
  }
}
