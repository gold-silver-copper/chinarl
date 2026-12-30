// Reads a world's ledger as the contract says a judge will, and says what
// does not hold. `node tools/bake/sample.mjs` prints what it finds; test.mjs
// holds the worlds to it.
import { readFileSync } from 'node:fs';

export function load(root = new URL('../../', import.meta.url), names = 'World, LEDGER, WIDE, HIGH, DEEP, QUOTES, LIBRARY, LEX, SITES, TRADES, HOUSES') {
  const page = readFileSync(new URL('index.html', root), 'utf8'), scripts = [...page.matchAll(/script src="([^"]+)"/g)].map(m => m[1]);
  const source = scripts.filter(f => !['glyphs.js', 'scene.js', 'render.js', 'ui.js', 'main.js'].includes(f)).map(f => readFileSync(new URL(f, root), 'utf8')).join('\n');
  return new Function(`${source}\n;return ({ ${names} })`)();
}

// The faults of one thing's trace: a list of what was claimed and is not so.
export function faults(G, world, thing, trace, rules) {
  const { WIDE } = G, wrong = [], tile = ([x, y]) => world.tile(x, y);
  const shows = (at, glyphs) => { const t = tile(at); return !!t && (glyphs.includes(t.is.zh) || glyphs.includes(t.on?.zh)); };
  const open = at => { const t = tile(at); return !!t && !t.is.blocks && !t.on?.blocks; };
  const together = (a, b) => Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) <= 3 || (tile(a).house && tile(a).house === tile(b).house);
  if (trace.unknown) return wrong;
  const where = new Map();
  for (const { word, at } of trace.materials) {
    if (!rules.yields[word]) wrong.push(`no rule yields ${word}`);
    else if (!shows(at, rules.yields[word])) wrong.push(`${word} is not had at ${at}: ${tile(at)?.is.zh}${tile(at)?.on?.zh ?? ''}`);
    where.set(word, at);
  }
  const unused = new Set(trace.materials.map(m => m.word)), hops = [];
  let last = trace.materials.at(-1)?.word, here = trace.materials.at(-1)?.at;
  for (const step of trace.steps) {
    const rule = rules.steps[step.do];
    if (!rule) { wrong.push(`no rule for ${step.do}`); continue; }
    const [x, y] = step.at;
    if (![-1, 0, 1].some(a => [-1, 0, 1].some(b => shows([x + a, y + b], rule.at)))) wrong.push(`nothing marks ${step.do} at ${step.at}`);
    if (!rule.makes.some(m => m.out === step.out && [...m.in].sort().join() === [...step.in].sort().join())) wrong.push(`no rule makes ${step.out} of ${step.in}`);
    for (const word of step.in) {
      if (!where.has(word)) wrong.push(`${word} went into ${step.out} from nowhere`);
      else hops.push([where.get(word), step.at, word]);
      unused.delete(word);
    }
    where.set(step.out, step.at);
    unused.add(step.out);
    [last, here] = [step.out, step.at];
  }
  unused.delete(last);
  if (unused.size) wrong.push(`unused: ${[...unused]}`);
  if (last !== thing.word) wrong.push(`ends as ${last}, not ${thing.word}`);
  if (here) hops.push([here, thing.at, thing.word]);
  for (const { by, path } of trace.routes) {
    if (by !== 'foot') wrong.push(`by ${by}`);
    path.forEach(([x, y], k) => {
      const [u, v] = path[k - 1] ?? [x, y];
      if (world.places.links.get(v * WIDE + u)?.join() === [x, y].join()) return;
      if (x !== u && y !== v) return wrong.push(`route bends between ${[u, v]} and ${[x, y]}`);
      for (let a = Math.min(x, u); a <= Math.max(x, u); a++) for (let b = Math.min(y, v); b <= Math.max(y, v); b++) if (!open([a, b])) return wrong.push(`route blocked at ${[a, b]}`);
    });
  }
  for (const [a, b, word] of hops) {
    if (together(a, b)) continue;
    if (!trace.routes.some(({ path }) => together(path[0], a) && together(path.at(-1), b))) wrong.push(`${word} has no way from ${a} to ${b}`);
  }
  if (trace.steps.length ? trace.maker?.at.join() !== trace.steps.at(-1).at.join() : trace.maker !== null) wrong.push('maker is not by the last step');
  if (tile(thing.at).house && !trace.owner && !['lost', 'buried', 'broken'].includes(trace.condition)) wrong.push('in a house and nobody\'s');
  if (!trace.condition) wrong.push('no condition');
  return wrong;
}

// A sample of a world's things, each word as often as the next, and what
// share of them is told truly, wrongly, or not at all.
export function audit(G, world, each = 2) {
  const things = G.LEDGER.things(world), rules = G.LEDGER.rules, byWord = new Map(), report = { things: things.length, words: {}, count: {}, verified: 0, unknown: 0, wrong: [], grown: 0, sampled: 0 };
  const glyphs = new Set();
  for (const t of things) {
    glyphs.add(t.glyph);
    if (![...t.word].includes(t.glyph)) report.wrong.push(`${t.glyph} is not of ${t.word}`);
    if (t.domain === 'other') continue;
    report.count[t.domain] = (report.count[t.domain] ?? 0) + 1;
    const list = byWord.get(t.word) ?? byWord.set(t.word, []).get(t.word);
    list.push(t);
  }
  report.glyphs = glyphs.size;
  for (const [word, list] of byWord) {
    (report.words[list[0].domain] ??= []).push(`${word}${list.length}`);
    for (let k = 0; k < each && k < list.length; k++) {
      const thing = list[Math.floor(k * list.length / each)], trace = G.LEDGER.trace(world, thing.id), wrong = faults(G, world, thing, trace, rules);
      report.sampled++;
      if (trace.unknown) report.unknown++;
      else if (wrong.length) report.wrong.push(`${word} at ${thing.at}: ${wrong.join('; ')}`);
      else (report.verified++, report.grown += !trace.steps.length && !trace.routes.length);
    }
  }
  return report;
}
