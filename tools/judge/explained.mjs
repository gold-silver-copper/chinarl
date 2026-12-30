// Explained: every claim of a trace is looked for on the map.
import { mean } from './load.mjs';

const WIDEST = { source: 0.25, fixture: 0.02 };  // a rule that more of the land would satisfy says nothing
const NEAR = 3;

// The listing against the map: which things are truly there, which tiles are
// not accounted for (or filed out of the way), and what is listed but not there.
export function listing(map, things, domains, scope, evidence) {
  const listed = new Map(), phantom = [];
  for (const t of things) {
    const i = Array.isArray(t.at) ? map.at(t.at) : -1;
    const whole = [t.word, t.glyph, t.pinyin, t.en, t.domain].every(s => typeof s === 'string' && s) && t.word.includes(t.glyph);
    if (i < 0 || !whole || map.thing[i] !== t.glyph || listed.has(i)) phantom.push(t);
    else listed.set(i, t);
  }
  const good = [];
  let due = 0, all = 0, told = 0, misfiled = 0, doubtful = 0;
  for (let i = 0; i < map.thing.length; i++) {
    if (!map.thing[i]) continue;
    all++;
    const t = listed.get(i), known = evidence.get(t?.word)?.map(e => e.domain), meant = known && !known.includes(scope.get(map.thing[i])) ? null : scope.get(map.thing[i]);
    if (t) told++;
    if (t && domains.includes(t.domain)) (due++, good.push(t));
    else if (!t || domains.includes(meant)) (due++, misfiled += !!t);
    // (The evidence has mulberry trees under cloth, so that alone is no fault.)
    else if (known?.some(d => domains.includes(d))) doubtful++;
  }
  const lost = phantom.filter(t => domains.includes(t.domain) || !t.domain).length;
  return { good, due: due + lost, told: all ? told / all : 0, coverage: due + lost ? good.length / (due + lost) : 0, misfiled, doubtful, phantom: phantom.length };
}

export function placeAt(places, x, y) {
  return places.filter(({ box: [a, b, w, h] }) => x >= a && y >= b && x < a + w && y < b + h).sort((p, q) => p.box[2] * p.box[3] - q.box[2] * q.box[3])[0];
}

// { status, faults, gaps, ... } of one trace. A fault is a claim that the map
// denies; a gap is a thing left unsaid, or said so loosely that it says nothing.
export function check(thing, trace, { map, rules, places }) {
  if (trace?.unknown === true) return { status: 'unknown', faults: [], gaps: [] };
  const faults = [], gaps = [], tiles = { source: [], fixture: [] };
  const claim = (ok, fault) => { if (!ok) faults.push(fault); return ok; };
  const near = (a, b) => Math.max(Math.abs(a[0] - b[0]), Math.abs(a[1] - b[1])) <= NEAR || (map.house[map.at(a)] > 0 && map.house[map.at(a)] === map.house[map.at(b)]);
  const lived = at => map.house[map.at(at)] > 0 || !!placeAt(places, ...at);
  const real = at => Array.isArray(at) && map.at(at) >= 0;
  // The word of `words` that the map shows at a tile, or within `reach` of it.
  const shown = (kind, words, at, reach) => {
    if (!Array.isArray(words) || !words.length || !real(at)) return claim(false, `${kind}: no rule or no place`);
    for (let v = -reach; v <= reach; v++) for (let u = -reach; u <= reach; u++) {
      const i = map.at([at[0] + u, at[1] + v]), word = i < 0 ? null : [map.thing[i], map.ground[i]].find(w => words.includes(w));
      if (!word) continue;
      if (words.reduce((n, w) => n + (map.count.get(w) ?? 0), 0) > WIDEST[kind] * map.wide * map.deep) gaps.push(`${kind}: ${words} is almost anywhere`);
      tiles[kind].push(word);
      return true;
    }
    return claim(false, `${kind}: no ${words} at ${at}`);
  };

  const { materials = [], steps = [], routes = [], maker, owner, condition } = trace ?? {};
  if (![materials, steps, routes].every(Array.isArray)) return { status: 'contradicted', faults: ['malformed'], gaps };
  claim(materials.length, 'no material');
  const legs = [];
  let paved = 0, walked = 0;
  for (const { by, path } of routes) {
    if (!claim(Array.isArray(path) && path.length && path.every(real) && ['foot', 'boat'].includes(by), 'malformed route')) continue;
    let ok = true;
    const step = at => { const i = map.at(at); (walked++, paved += map.road[i]); return by === 'foot' ? map.open[i] : map.wet[i]; };
    for (let k = 0; ok && k < path.length; k++) {
      let [x, y] = path[k];
      if (!k) { ok = step([x, y]); continue; }
      const from = path[k - 1], link = map.links.get(map.at(from));
      if (link && link[0] === x && link[1] === y) { ok = step([x, y]); continue; }
      if (x !== from[0] && y !== from[1]) { ok = false; break; }
      for (let [u, v] = from; ok && (u !== x || v !== y);) ok = step([u += Math.sign(x - u), v += Math.sign(y - v)]);
    }
    if (claim(ok, `route: cannot go by ${by}`)) legs.push([path[0], path.at(-1)]);
  }
  let carried = false;
  const hop = (a, b) => {
    if (!real(a) || !real(b) || near(a, b)) return;
    carried = true;
    if (!routes.length) return void gaps.push('no route told');
    const met = [a], left = [...legs];
    for (const at of met) for (let k = left.length - 1; k >= 0; k--) {
      const end = near(at, left[k][0]) ? 1 : near(at, left[k][1]) ? 0 : -1;
      if (end >= 0) met.push(left.splice(k, 1)[0][end]);
    }
    claim(met.some(at => near(at, b)), `route: ${a} and ${b} are not joined`);
  };

  const have = new Map(), used = new Set();
  for (const { word, at } of materials) if (shown('source', rules.yields?.[word], at, 0)) have.set(word, [...(have.get(word) ?? []), at]);
  for (const { do: how, at, in: takes, out } of steps) {
    const rule = rules.steps?.[how], wants = Array.isArray(takes) ? [...takes].sort().join() : null;
    claim(rule?.makes?.some(m => m.out === out && [...m.in].sort().join() === wants), `step: ${how} does not make ${out} of ${wants}`);
    if (!shown('fixture', rule?.at, at, 1)) continue;
    for (const word of takes ?? []) {
      used.add(word);
      if (claim(have.has(word), `chain: no ${word} for ${how}`)) for (const from of have.get(word)) hop(from, at);
    }
    have.set(out, [at]);
  }
  if (claim(have.has(thing.word), `chain: does not end in ${thing.word}`)) for (const from of have.get(thing.word)) hop(from, thing.at);
  claim([...have.keys()].every(w => w === thing.word || used.has(w)), 'chain: something is made or taken for nothing');
  if (steps.length) {
    if (!maker) gaps.push('no maker');
    else claim(real(maker.at) && steps.some(s => real(s.at) && near(s.at, maker.at)), 'maker: not where the work is');
  }
  if (owner === undefined) gaps.push('no owner told');
  else if (owner) claim(real(owner.at) && lived(owner.at), 'owner: nobody lives there');
  else if (map.house[map.at(thing.at)]) gaps.push('in a house, and nobody\'s');
  if (typeof condition !== 'string' || !condition) gaps.push('no condition');
  return {
    status: faults.length ? 'contradicted' : gaps.length ? 'partly' : 'verified', faults, gaps, carried, made: steps.length > 0,
    // (Not how many steps there were: that is a way of telling it, not a fact of the map.)
    does: `${[...new Set(tiles.source)].sort()}>${tiles.fixture.at(-1) ?? ''}`, last: steps.at(-1), paved: walked ? paved / walked : null,
    lands: materials.flatMap(m => rules.yields?.[m.word] ?? []), works: rules.steps?.[steps.at(-1)?.do]?.at ?? [],
  };
}

// A thing of each word in turn, until there are `most`: a field of wheat is
// one kind of thing, not five hundred good answers.
export function draw(good, most, { shuffled }) {
  const by = new Map();
  for (const t of good) by.has(t.word) ? by.get(t.word).push(t) : by.set(t.word, [t]);
  const words = shuffled([...by.keys()].sort()).map(w => shuffled(by.get(w))), picks = [];
  for (let k = 0; picks.length < most && words.some(w => w.length > k); k++) for (const w of words) if (w[k] && picks.length < most) picks.push(w[k]);
  return picks;
}

// How often a thing lies nearer to where it could have been made, and that to
// its land, than the other goods about it would if they were the same thing:
// 1 always, 0 as often as not. Goods are only held against goods within
// `ABOUT` tiles, for a trace made up afterwards can be made up only where
// there is some workshop to be found, and that alone looks like a cause when
// the whole map is the measure.
const ABOUT = 40;
export function pull(map, good, checks, { shuffled }) {
  const { wide, deep } = map, size = wide * deep, far = new Map();
  const spread = from => {
    for (let i = 0; i < size; i++) from[i] = Math.min(from[i], i % wide ? from[i - 1] + 1 : Infinity, i >= wide ? from[i - wide] + 1 : Infinity);
    for (let i = size - 1; i >= 0; i--) from[i] = Math.min(from[i], i % wide < wide - 1 ? from[i + 1] + 1 : Infinity, i < size - wide ? from[i + wide] + 1 : Infinity);
    return from;
  };
  const where = (words, value) => Float32Array.from({ length: size }, (_, i) => words.includes(map.thing[i]) || words.includes(map.ground[i]) ? value(i) : Infinity);
  for (const [{ word }, c] of checks) if (c.made && !far.has(word) && !['contradicted', 'unknown'].includes(c.status)) {
    const land = spread(where(c.lands, () => 0));
    far.set(word, spread(where(c.works, i => land[i])));
  }
  const things = good.filter(t => far.has(t.word) && t.at[1] < deep && Number.isFinite(far.get(t.word)[map.at(t.at)]));
  if (things.length < 30) return null;
  const some = shuffled(things).slice(0, 1500), most = new Map();
  for (const t of things) most.set(t.word, Math.max(most.get(t.word) ?? 0, far.get(t.word)[map.at(t.at)]));
  const trial = (about, capped) => {
    const leads = some.map(t => {
      const way = far.get(t.word), mine = way[map.at(t.at)];
      let lead = 0, n = 0;
      for (const o of things) {
        const its = way[map.at(o.at)];
        if (o !== t && Math.abs(o.at[0] - t.at[0]) <= about && Math.abs(o.at[1] - t.at[1]) <= about && !(capped && its > most.get(t.word))) (n++, lead += Math.sign(its - mine));
      }
      return n ? lead / n : null;
    }).filter(l => l !== null);
    return leads.length < 30 ? null : mean(leads);
  };
  const all = Object.fromEntries([40, 80, 150, 999].flatMap(r => [[r, trial(r, false)], [`${r}c`, trial(r, true)]]));
  console.error('PULL', JSON.stringify(all));
  return all['150c'];
}

export function shares(checks, coverage) {
  const by = Map.groupBy(checks, ([t]) => t.word);
  for (const [word, list] of by) by.set(word, list.map(([, c]) => c));
  const over = (lists, is) => lists.length ? coverage * mean(lists.map(list => mean(list.map(c => +is(c))))) : 0, share = is => over([...by.values()], is);
  // (What truly grew where it stands is the land's doing. The rest is the test.)
  const wrought = [...by.values()].map(list => list.filter(c => c.made || c.carried || c.status !== 'verified')).filter(list => list.length);
  return {
    ...Object.fromEntries(['verified', 'partly', 'contradicted', 'unknown'].map(s => [s, share(c => c.status === s)])),
    wrought: over(wrought, c => c.status === 'verified'), carried: share(c => c.status === 'verified' && c.carried),
    behaviours: by.size ? new Set([...by.values()].flatMap(list => list.filter(c => ['verified', 'partly'].includes(c.status)).slice(0, 1).map(c => c.does))).size / by.size : 0,
  };
}
