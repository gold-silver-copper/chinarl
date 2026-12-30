// A look at some seeds: counts, not a test. `history-sample.mjs [folder] [seeds]`
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const folder = resolve(process.argv[2] ?? '.'), seeds = (process.argv[3] ?? '8,1,2').split(',').map(Number);
const read = file => readFileSync(`${folder}/${file}`, 'utf8');
const scripts = [...read('index.html').matchAll(/script src="([^"']+)"/g)].map(m => m[1]);
const skip = ['glyphs.js', 'scene.js', 'render.js', 'ui.js', 'main.js'];
const G = new Function(`${[...scripts.filter(file => !skip.includes(file)), 'cedict.js'].map(read).join('\n')}
;return ({ World, LEDGER, WIDE, DEEP, drawnAs, THINGS, HIST })`)();
const { yields, steps } = G.LEDGER.rules, near = ([a, b], [c, d]) => Math.abs(a - c) + Math.abs(b - d) <= 3;
const every = {}, tally = (all, key, by = 1) => all[key] = (all[key] ?? 0) + by;

// What of a trace is not to be seen on the map.
function wrong(world, trace) {
  const shows = ([x, y]) => { const t = world.tile(x, y); return t && (t.on?.zh ?? G.drawnAs(world.seed, t.ground, x, y)); };
  const gone = trace.materials.find(m => !yields[m.word]?.includes(shows(m.at)));
  if (gone) return `${gone.word} is ${shows(gone.at)}`;
  for (const step of trace.steps) {
    let seen = false;
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) seen ||= steps[step.do].at.includes(shows([step.at[0] + dx, step.at[1] + dy]));
    if (!seen) return 'step';
  }
  for (const { path } of trace.routes) for (let n = 1; n < path.length; n++) {
    const [[a, b], [c, d]] = [path[n - 1], path[n]];
    for (let k = 0; k <= Math.max(Math.abs(c - a), Math.abs(d - b)); k++) if (!world.open('me', a + k * Math.sign(c - a), b + k * Math.sign(d - b))) return 'route';
  }
  return trace.routes.length && trace.materials.length && !trace.routes.some(r => r.path.some(p => near(p, trace.materials[0].at))) ? 'far' : null;
}

for (const seed of seeds) {
  const t0 = Date.now(), world = new G.World(seed), ms = Date.now() - t0;
  const domains = {}, faults = {}, houses = {}, spots = [];
  for (const thing of G.LEDGER.things(world)) {
    const { domain, word, id, at } = thing;
    if (domain === 'other') continue;
    const trace = G.LEDGER.trace(world, id), of = domains[domain] ??= { all: 0, made: 0, unknown: 0, words: new Set() };
    of.all++;
    if (trace.unknown) { of.unknown++; if (domain === 'drinks') (every[word] ??= [0, 0])[1]++; }
    else if (trace.steps.length) {
      of.made++;
      of.words.add(word);
      const fault = wrong(world, trace);
      if (fault) tally(faults, fault);
    }
    if (domain !== 'drinks') continue;
    if (!trace.unknown) (every[word] ??= [0, 0])[0]++;
    const kind = world.places.houses[world.house[id]]?.kind ?? (at[1] >= G.DEEP ? 'below' : 'outdoors');
    tally(houses[kind] ??= {}, word);
    if (trace.steps?.length && trace.routes.length > 1 && spots.length < 4) spots.push([word, at, kind, trace.steps.map(s => s.do + s.in).join('>'), trace.routes.length]);
  }
  for (const of of Object.values(domains)) of.words = of.words.size;
  console.log(JSON.stringify({ seed, ms, domains, faults, note: world.past.note }));
  if (houses.outdoors) console.log(JSON.stringify({ seed, sites: world.places.sites.filter(s => s.trade || ['teahill', 'monastery', 'tombs', 'vineyard'].includes(s.kind)).map(s => [s.zh, s.kind, s.trade, s.x, s.y].join(' ')), houses, spots }));
}
console.log('drinks [explained, unknown]', JSON.stringify(every));
if (G.HIST) console.log('never seen', Object.values(Object.fromEntries(G.HIST.word)).filter(w => w.domain === 'drinks' && !every[w.word]).map(w => w.word).join(' '));
