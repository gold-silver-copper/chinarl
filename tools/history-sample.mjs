// A short look at three seeds: counts, not a test.
import { readFileSync } from 'node:fs';

const page = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const scripts = [...page.matchAll(/script src="([^"']+)"/g)].map(m => m[1]);
const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8');
const skip = ['glyphs.js', 'scene.js', 'render.js', 'ui.js', 'main.js'];
const source = [...scripts.filter(file => !skip.includes(file)), 'cedict.js'].map(read).join('\n');
const G = new Function(`${source}
;return ({ World, LEDGER, WIDE, drawnAs, THINGS, WHO })`)();
if (!G.LEDGER) throw new Error('LEDGER missing');

for (const seed of [8, 1, 2]) {
  const t0 = Date.now();
  const world = new G.World(seed);
  const ms = Date.now() - t0;
  const things = G.LEDGER.things(world);
  const count = {}, cond = {};
  let known = 0, unknown = 0, made = 0, sample = null;
  for (const thing of things) {
    count[thing.domain] = (count[thing.domain] || 0) + 1;
    if (thing.domain !== 'cloth' && thing.domain !== 'metal' && thing.domain !== 'food') continue;
    const trace = G.LEDGER.trace(world, thing.id);
    const name = trace.unknown ? 'unknown' : trace.condition;
    cond[name] = (cond[name] || 0) + 1;
    if (trace.unknown) unknown++;
    else {
      known++;
      if (trace.steps.length) {
        made++;
        if (!sample) sample = { word: thing.word, at: thing.at, steps: trace.steps.map(step => step.do), cond: trace.condition, place: thing.domain };
      }
    }
  }
  const shown = new Set();
  for (let i = 0; i < world.ground.length; i++) {
    const x = i % G.WIDE, y = Math.floor(i / G.WIDE);
    shown.add(G.drawnAs(world.seed, world.groundAt(i).key, x, y));
    if (world.thing[i]) shown.add(G.THINGS[world.thing[i]].zh);
  }
  for (const actor of world.actors) shown.add(G.WHO[actor.who].glyph);
  console.log(JSON.stringify({ seed, ms, count, known, unknown, made, cond, shown: shown.size, note: world.past.note, spots: world.past.spots, sample }));
}
