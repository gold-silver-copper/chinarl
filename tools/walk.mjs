// CI only: what a world is like to one who walks it, in text. It prints how
// long worlds take, what is in some of their places, and the histories of some
// things. `node tools/walk.mjs 8 77`
import { readFileSync } from 'node:fs';

const read = f => readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');
const scripts = [...read('index.html').matchAll(/script src="([^"]+)"/g)].map(m => m[1]).filter(f => !['glyphs.js', 'scene.js', 'render.js', 'ui.js', 'main.js'].includes(f));
const born = performance.now();
const G = new Function(`${scripts.map(read).join('\n')};return { World, LEDGER, TYPES, WIDE, DEEP, Lives, drawnAs, THING, KEY_OF }`)();
// How long each part takes.
const spent = {};
for (const [name, of] of [['Lives', G.Lives]]) for (const part of ['traps', 'equip', 'scan', 'bind', 'furnish', 'outside', 'grant', 'wreck', 'who', 'menu', 'cost', 'foot']) {
  const was = of.prototype[part];
  let deep = 0;
  of.prototype[part] = function (...a) { if (deep++) { try { return was.apply(this, a); } finally { deep--; } } const t = performance.now(); try { return was.apply(this, a); } finally { deep--; spent[part] = (spent[part] ?? 0) + performance.now() - t; } };
}
console.log(`grammar and all: ${Math.round(performance.now() - born)} ms, ${G.TYPES.length} types`);
const flat = side => side.map(([text]) => text).join('');
const rules = G.LEDGER.rules, makes = Object.values(rules.steps).reduce((n, s) => n + s.makes.length, 0);
console.log(`rules: ${Object.keys(rules.yields).length} yields, ${Object.keys(rules.steps).length} works, ${makes} makings`);
if (process.argv.includes('rules')) for (const [verb, { at, makes }] of Object.entries(rules.steps)) {
  const by = {};
  for (const { in: into, out } of makes) (by[out] ??= []).push(into.join('+'));
  console.log(`${verb} @${at.join('')}: ${Object.entries(by).map(([out, list]) => `${out} < ${list.join(' / ')}`).join('; ')}`);
}
const everywhere = new Set();
const scored = new Set(['cloth', 'metal', 'food', 'drinks', 'ceramics', 'wood', 'hides', 'paper', 'stone', 'medicine', 'dyes']), tally = list => { const n = {}; for (const w of list) n[w] = (n[w] ?? 0) + 1; return Object.entries(n).sort((a, b) => b[1] - a[1]).map(([w, k]) => k > 1 ? `${w}${k}` : w).join(' '); };
for (const seed of process.argv.slice(2).filter(Number).map(Number)) {
  const began = performance.now(), w = new G.World(seed), took = Math.round(performance.now() - began), all = G.LEDGER.things(w).filter(t => scored.has(t.domain)), made = all.filter(t => w.lives.goods.has(t.id));
  console.log(`\n==== world ${seed}, ${w.lives.season}: ${took} ms, ${made.length} made things of ${new Set(made.map(t => t.word)).size} words, ${all.length - made.length} wild or unknown`);
  console.log(tally(made.map(t => t.word)));
  if (w.lives.lacks.length) console.log(`nobody has: ${w.lives.lacks.join(' ')}`);
  console.log('ms: ' + Object.entries(spent).map(([k, t]) => { spent[k] = 0; return `${k} ${Math.round(t)}`; }).join(', '));
  const shown = new Set();
  G.LEDGER.places(w).forEach((p, k) => {
    const [x, y, wide, high] = p.box, here = made.filter(t => t.at[0] >= x && t.at[1] >= y && t.at[0] < x + wide && t.at[1] < y + high), site = w.places.sites[k];
    if (shown.has(p.kind) && p.kind !== 'village') return;
    shown.add(p.kind);
    console.log(`-- ${p.name} ${p.kind} ${site.trade ?? ''} [${[...w.lives.who(w.lives.spots[k], null).roles].join(' ')}] ${x},${y}: ${tally(here.map(t => t.word))}`);
  });
  // The map itself, with the roofs off.
  const drawn = new Set();
  for (const [k, p] of G.LEDGER.places(w).entries()) {
    const kind = p.kind + (w.places.sites[k].trade ?? '');
    if (drawn.has(kind) || !/^(village|town|capital|monastery|fortress|mine|temple fair|manor|tombs|harbour|stronghold|battlefield)/.test(kind)) continue;
    drawn.add(kind);
    const [x, y, wide, high] = p.box;
    console.log(`\n${p.name} ${p.kind} ${w.places.sites[k].trade ?? ''}`);
    for (let v = y; v < y + high; v++) console.log(Array.from({ length: wide }, (_, u) => {
      const t = w.tile(x + u, v);
      return t.on ? t.on.zh : w.at.has(v * G.WIDE + x + u) ? '人' : t.house && !t.is.blocks ? '　' : ['grass', 'soil', 'plaza', 'slab', 'street', 'road', 'moss'].includes(t.ground) ? '・' : G.drawnAs(w.seed, t.ground, x + u, v);
    }).join(''));
  }
  made.forEach(t => everywhere.add(t.word));
  // What is worth a journey: the work of the few who know how.
  const best = new Map();
  for (const t of made) { const { lot } = w.lives.goods.get(t.id); if (lot.rule?.art > 2 && !best.has(t.word)) best.set(t.word, t); }
  for (const t of best.values()) console.log(`rare: ${t.word} ${t.at} at ${w.place(...t.at).zh} | ${flat(w.lives.tale(...t.at).zh)}`);
  const lines = new Map();
  for (const t of made) if (!lines.has(t.word)) lines.set(t.word, t);
  for (const t of [...lines.values()].filter((_, i) => i % 6 === 0)) {
    const { zh, en } = w.lives.tale(...t.at), trace = G.LEDGER.trace(w, t.id);
    console.log(`${t.word} ${t.at} | ${flat(zh)} | ${flat(en)} | ${trace.steps.map(s => `${s.do}(${s.in})>${s.out}`).join(' ')} | ${trace.routes.map(r => r.path.reduce((n, [a, b], i, all) => i ? n + Math.abs(a - all[i - 1][0]) + Math.abs(b - all[i - 1][1]) : 0, 0)).join('+')} | ${trace.owner?.who ?? '-'} ${trace.condition}`);
  }
}
const all = new Set(G.TYPES.flatMap(t => [t.key && G.THING[t.key].zh, ...t.raw.map(r => r.word)]).filter(z => z && [...G.KEY_OF.keys()].includes(z)));
console.log(`\nof ${all.size} words not met in these worlds: ${[...all].filter(z => !everywhere.has(z)).join(' ')}`);
