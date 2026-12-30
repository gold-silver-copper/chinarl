// Regions: a description of one world's parts, beside the frozen judge and no
// part of its scores. It reads builds with the judge's own tools.
//   node tools/regions/regions.mjs report --root DIR --extra a.js,b.js --seeds 1,2,3 --seed 1 --domains cloth,metal,food --evidence e.tsv --name NAME --out DIR
//   node tools/regions/regions.mjs check --out DIR
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { averaged, dice, load, mean, quantile, survey } from '../judge/load.mjs';
import { check, isWrought, listing } from '../judge/explained.mjs';
import { evidence } from '../judge/true.mjs';

const GRIDS = [[3, 2], [6, 4], [12, 8]], GRID = GRIDS[1], SQUARE = 10, LEAST = 8, DEALS = 20, MOST = 12000;
const FIRST = [0.05, 0.1, 0.25, 0.5], STEPS = [50, 100, 200, 400, 800, 1600];

// Steps on foot from the start to every tile, stairs and all, and for what is
// under the ground the tile of the land where one went down.
function walk(map, me) {
  const { wide, deep } = map, size = map.open.length, far = new Int32Array(size).fill(-1), door = new Int32Array(size).fill(-1), next = [me.y * wide + me.x];
  far[next[0]] = 0;
  door[next[0]] = next[0];
  for (const i of next) {
    const x = i % wide, way = map.links.get(i), to = [x && i - 1, x < wide - 1 && i + 1, i - wide, i + wide];
    if (way) to.push(way[1] * wide + way[0]);
    for (const j of to) if (j !== false && j >= 0 && j < size && map.open[j] && far[j] < 0) (far[j] = far[i] + 1, door[j] = j < wide * deep ? j : door[i], next.push(j));
  }
  return { far, door };
}

// One find for each word in each square of ten tiles, so that a heap is not
// sixty finds: its word, the tile of the land it is at or under, and how far
// it is to walk to, or null.
function finds(map, things, { far, door }) {
  const by = new Map(), { wide, deep } = map;
  for (const { word, at: [x, y] } of things) {
    let near = -1;
    for (let v = y - 1; v <= y + 1; v++) for (let u = x - 1; u <= x + 1; u++) { const j = map.at([u, v]); if (j >= 0 && far[j] >= 0 && (near < 0 || far[j] < far[near])) near = j; }
    const i = y < deep ? y * wide + x : near < 0 ? -1 : door[near], key = `${word}|${Math.floor(x / SQUARE)}|${Math.floor(y / SQUARE)}`, had = by.get(key), steps = near < 0 ? null : far[near];
    if (i < 0) continue;
    if (!had) by.set(key, { word, square: key.slice(word.length), x: i % wide, y: Math.floor(i / wide), steps });
    else if (steps !== null && (had.steps === null || steps < had.steps)) had.steps = steps;
  }
  return [...by.values()];
}

const tally = words => { const n = new Map(); for (const w of words) n.set(w, (n.get(w) ?? 0) + 1); return n; };
// How little of what two parts hold is the same, as shares: 0 to 1.
function unlike(a, b, na, nb) {
  let both = 0;
  for (const [w, n] of a) if (b.has(w)) both += Math.min(n / na, b.get(w) / nb);
  return 1 - both;
}
// The same, every type that either has counting alike.
function unlikeTypes(a, b, na, nb) {
  let both = 0, all = a.size;
  for (const [w, n] of b) if (a.has(w)) both += Math.min(n / nb, a.get(w) / na) / Math.max(n / nb, a.get(w) / na); else all++;
  return 1 - both / all;
}

// Deals the words out again among the same finds, and as in the world none
// twice in one square, if a few swaps can help it.
function dealer(all, { roll, shuffled }) {
  const words = all.map(t => t.word);
  return () => {
    const out = shuffled(words), has = new Map(), n = (i, w) => has.get(`${all[i].square}|${w}`) ?? 0, add = (i, w, by) => has.set(`${all[i].square}|${w}`, n(i, w) + by);
    out.forEach((w, i) => add(i, w, 1));
    out.forEach((_, i) => {
      for (let tries = 0; tries < 30 && n(i, out[i]) > 1; tries++) {
        const j = Math.floor(roll() * out.length), a = out[i], b = out[j];
        if (all[i].square === all[j].square || n(i, b) || n(j, a)) continue;
        for (const [k, w, by] of [[i, a, -1], [j, b, -1], [i, b, 1], [j, a, 1]]) add(k, w, by);
        [out[i], out[j]] = [b, a];
      }
    });
    return out;
  };
}
function ranks(list) {
  const order = list.map((v, i) => [v, i]).sort((a, b) => a[0] - b[0]), out = [];
  for (let i = 0; i < order.length;) { let j = i; while (j < order.length && order[j][0] === order[i][0]) j++; for (let k = i; k < j; k++) out[order[k][1]] = (i + j - 1) / 2; i = j; }
  return out;
}
function together(a, b) {
  const x = ranks(a), y = ranks(b), mx = mean(x), my = mean(y), dot = (p, q, mp, mq) => p.reduce((s, v, i) => s + (v - mp) * (q[i] - mq), 0), all = Math.sqrt(dot(x, x, mx, mx) * dot(y, y, my, my));
  return all ? dot(x, y, mx, my) / all : 0;
}
const alone = (ab, ac, bc) => { const all = Math.sqrt((1 - ac ** 2) * (1 - bc ** 2)); return all ? (ab - ac * bc) / all : 0; };

// The parts of a grid against each other, beyond what the same words dealt out
// again among the same finds would give.
function parts(map, all, [across, down], random) {
  const { wide, deep } = map, within = ([a, d]) => t => Math.floor(t.x * a / wide) + a * Math.floor(t.y * d / deep), of = within([across, down]), deal = dealer(all, random);
  const groups = [...Map.groupBy(all.map((t, i) => i), i => of(all[i]))].filter(([, list]) => list.length >= LEAST);
  if (groups.length < 4) return { held: groups.length, apart: null };
  const held = words => groups.map(([, list]) => tally(list.map(i => words[i]))), pairs = groups.flatMap((_, a) => groups.map((_, b) => [a, b]).filter(([a, b]) => a < b));
  const measure = (words, how = unlike) => { const h = held(words); return pairs.map(([a, b]) => how(h[a], h[b], groups[a][1].length, groups[b][1].length)); };
  const words = all.map(t => t.word), plain = measure(words), dealt = plain.map(() => 0), types = mean(measure(words, unlikeTypes)), typesDealt = [];
  for (let k = 0; k < DEALS; k++) { const again = deal(); measure(again).forEach((v, i) => dealt[i] += v / DEALS); typesDealt.push(mean(measure(again, unlikeTypes))); }
  // All that is in each of the small parts, dealt out whole among them: shops
  // of many kinds put down anywhere are no regions.
  const small = [...Map.groupBy(all, within(GRIDS[2]))], home = small.map(([, list]) => of(list[0])), wholes = Array.from({ length: DEALS }, () => {
    const by = new Map();
    random.shuffled(small).forEach(([, list], k) => by.set(home[k], [...(by.get(home[k]) ?? []), ...list.map(t => t.word)]));
    const h = groups.map(([part]) => by.get(part));
    return mean(pairs.map(([a, b]) => unlike(tally(h[a]), tally(h[b]), h[a].length, h[b].length)));
  });
  const beyond = (v, by) => by > 0.99 ? 0 : (v - by) / (1 - by);
  const more = plain.map((v, i) => beyond(v, dealt[i]));
  // The land is what the ground displays, whatever stands on it.
  const land = groups.map(([part]) => { const n = new Map(), w = wide / across, h = deep / down, x = part % across, y = Math.floor(part / across); let sum = 0; for (let v = Math.ceil(y * h); v < (y + 1) * h; v++) for (let u = Math.ceil(x * w); u < (x + 1) * w; u++) { const g = map.ground[v * wide + u]; n.set(g, (n.get(g) ?? 0) + 1); sum++; } return [n, sum]; });
  const away = pairs.map(([a, b]) => Math.hypot((groups[a][0] % across - groups[b][0] % across) * wide / across, (Math.floor(groups[a][0] / across) - Math.floor(groups[b][0] / across)) * deep / down));
  const strange = pairs.map(([a, b]) => unlike(land[a][0], land[b][0], land[a][1], land[b][1])), near = together(more, away), like = together(more, strange), mixed = together(away, strange), order = pairs.map((_, i) => i).sort((a, b) => away[a] - away[b]), third = Math.max(1, Math.floor(order.length / 3));
  return {
    held: groups.length, plain: mean(plain), dealt: mean(dealt), apart: mean(more), apartTypes: beyond(types, mean(typesDealt)), apartWhole: beyond(mean(plain), mean(wholes)), near, land: like, nearAlone: alone(near, like, mixed), landAlone: alone(like, near, mixed),
    nearThird: mean(order.slice(0, third).map(i => more[i])), farThird: mean(order.slice(-third).map(i => more[i])),
  };
}

// How many finds each type has, against an even share of them.
function rarity(map, all, random) {
  const deal = dealer(all, random);
  const words = all.map(t => t.word), n = tally(words), even = all.length / n.size, counts = [...n.values()].sort((a, b) => b - a), share = is => counts.filter(is).length / n.size;
  const at = all.map(t => Math.floor(t.x * GRID[0] / map.wide) + GRID[0] * Math.floor(t.y * GRID[1] / map.deep)), enough = counts.filter(c => c >= 3), half = enough.length ? quantile(enough, 0.5) : 0;
  const scarce = new Set([...n].filter(([, c]) => c >= 3 && c <= half).map(([w]) => w)), kept = list => new Set(list.flatMap((w, i) => scarce.has(w) ? [`${w}|${at[i]}`] : [])).size;
  return {
    types: n.size, finds: all.length, common: share(c => c >= 2 * even), middling: share(c => c < 2 * even && c > even / 4), rare: share(c => c <= even / 4), once: share(c => c === 1),
    tenth: counts.slice(0, Math.ceil(n.size / 10)).reduce((a, b) => a + b, 0) / all.length,
    strewn: scarce.size ? kept(words) / mean(Array.from({ length: DEALS }, () => kept(deal()))) : null,
  };
}

// The share of all types that has been met, by finds in the order they are
// come to, and by steps from the start.
function growth(all, random) {
  const types = new Set(all.map(t => t.word)).size, way = all.filter(t => t.steps !== null).sort((a, b) => a.steps - b.steps), words = way.map(t => t.word), deal = dealer(way, random);
  const met = (list, n) => new Set(list.slice(0, n)).size / types, after = list => FIRST.map(f => met(list, Math.ceil(f * list.length)));
  if (way.length < 20) return { later: null };
  const seen = after(words), dealt = Array.from({ length: DEALS }, () => after(deal())), first = new Map();
  for (const t of way) if (!first.has(t.word)) first.set(t.word, t.steps);
  const when = [...first.values()], reach = share => when[Math.ceil(share * types) - 1] ?? null;
  return {
    later: mean(seen.map((s, i) => mean(dealt.map(d => d[i])) - s)), ...Object.fromEntries(FIRST.flatMap((f, i) => [[`first${f}`, seen[i]], [`dealt${f}`, mean(dealt.map(d => d[i]))]])),
    ...Object.fromEntries(STEPS.map(s => [`within${s}`, when.filter(w => w <= s).length / types])), half: reach(0.5), most: reach(0.9), farthest: quantile(way.map(t => t.steps), 0.95), never: 1 - first.size / types,
  };
}

function describe(map, all, random) {
  if (!all.length) return { apart: null };
  const [large, middle, small] = GRIDS.map(g => parts(map, all, g, random));
  return { ...middle, apartLarge: large.apart, apartSmall: small.apart, ...rarity(map, all, random), ...growth(all, random) };
}

const [command, ...rest] = process.argv.slice(2), flags = {};
for (let i = 0; i < rest.length; i += 2) flags[rest[i].replace('--', '')] = rest[i + 1];
const list = text => (text ?? '').split(',').filter(Boolean), read = f => readFileSync(f, 'utf8'), here = f => new URL(f, import.meta.url);
const n = v => v === null || !Number.isFinite(v) ? '?' : Math.abs(v) >= 10 ? v.toFixed(0) : v.toFixed(2), span = i => i ? `${n(i.mid)} [${n(i.lo)}, ${n(i.hi)}]${i.of < i.all ? ` in ${i.of}` : ''}` : 'too few';

function report() {
  const seeds = list(flags.seeds).map(Number), domains = list(flags.domains ?? 'cloth,metal,food'), proof = flags.evidence ? evidence(read(flags.evidence)) : new Map();
  if (seeds.length < 3 || !seeds.every(Number.isSafeInteger)) throw Error('--seeds needs three worlds or more');
  const scope = new Map(read(here('../judge/scope.tsv')).trim().split('\n').flatMap(l => { const [domain, all] = l.split('\t'); return all.split(' ').map(c => [c, domain]); }));
  const game = load(flags.root, list(flags.extra)), worlds = [];
  for (const seed of seeds) {
    const begun = performance.now(), world = new game.World(seed), map = survey(game, world), random = dice(flags.seed ?? '1', seed, 'regions');
    const { good } = listing(map, [...game.LEDGER.things(world)], domains, scope, proof), places = [...game.LEDGER.places(world)], rules = game.LEDGER.rules, drawn = random.shuffled(good).slice(0, MOST);
    const goods = drawn.filter(t => { let trace; try { trace = JSON.parse(JSON.stringify(game.LEDGER.trace(world, t.id))); } catch { trace = { materials: 'threw' }; } return isWrought(check(t, trace, { map, rules, places })); });
    const way = walk(map, world.me);
    worlds.push({ seed, listed: good.length, read: drawn.length, goods: describe(map, finds(map, goods, way), random), all: describe(map, finds(map, drawn, way), random) });
    console.error(flags.name, seed, `${((performance.now() - begun) / 1000).toFixed(1)} s`);
  }
  const over = side => Object.fromEntries([...new Set(worlds.flatMap(w => Object.keys(w[side])))].map(k => { const values = worlds.map(w => w[side][k]).filter(v => v !== null && v !== undefined); return [k, values.length < 3 ? null : { ...averaged(values), of: values.length, all: worlds.length }]; }));
  const out = { name: flags.name ?? flags.root, seeds, domains, goods: over('goods'), all: over('all'), worlds }, rows = [
    ['**1. Parts differ**, beyond dealing (0 no more than chance, 1 nothing shared)', 'apart'], ['the same, every type counting alike', 'apartTypes'], ['beyond dealing whole neighbourhoods of 50 tiles', 'apartWhole'], ['the same, plain', 'plain'], ['the same, when dealt', 'dealt'], ['beyond dealing, in 6 large parts', 'apartLarge'], ['beyond dealing, in 96 small parts', 'apartSmall'], ['parts with enough to tell, of 24', 'held'],
    ['**2. With a reason**: farther parts differ more (-1 to 1)', 'near'], ['parts on unlike land differ more (-1 to 1)', 'land'], ['farther, the land being equal', 'nearAlone'], ['land, the way being equal', 'landAlone'], ['beyond dealing, nearest third of pairs', 'nearThird'], ['beyond dealing, farthest third of pairs', 'farThird'],
    ['**3. Rarity**: types', 'types'], ['finds', 'finds'], ['common types (twice an even share or more)', 'common'], ['uncommon types', 'middling'], ['rare types (a quarter of an even share or less)', 'rare'], ['types found once', 'once'], ['finds held by the commonest tenth of types', 'tenth'], ['parts that the scarcer half keeps to, against dealing (1 strewn, less kept)', 'strewn'],
    ['**4. Growth**: later than dealing (0 no, more is later)', 'later'], ...FIRST.flatMap(f => [[`types met in the nearest ${100 * f}% of finds`, `first${f}`], ['the same, when dealt', `dealt${f}`]]), ...STEPS.map(s => [`types met within ${s} steps`, `within${s}`]), ['steps to half of all types', 'half'], ['steps to nine in ten', 'most'], ['steps to the 95th of a hundred finds', 'farthest'], ['types that feet never reach', 'never'],
  ];
  mkdirSync(flags.out, { recursive: true });
  writeFileSync(join(flags.out, 'regions.json'), JSON.stringify(out, null, 1));
  const text = `## Regions: ${out.name}\n\nA description, not a score. Worlds ${seeds.join(', ')}; ${domains.join(', ')}; 95% intervals over worlds. Things read: ${Math.min(...worlds.map(w => w.read))} or more a world, of ${Math.min(...worlds.map(w => w.listed))} or more.\n\n| | Goods | With crops |\n|---|---|---|\n${rows.map(([label, k]) => `| ${label} | ${span(out.goods[k])} | ${span(out.all[k])} |`).join('\n')}\n`;
  writeFileSync(join(flags.out, 'regions.md'), text);
  console.log(text);
}

// What expected.json said of each build before it was run.
function verify() {
  const bad = [], rows = [];
  for (const [name, { says }] of Object.entries(JSON.parse(read(here('expected.json'))))) {
    const f = join(flags.out, name, 'regions.json'), got = existsSync(f) ? JSON.parse(read(f)).goods : {};
    for (const [k, end, sign, bar] of says) {
      const v = end === 'size' ? Math.abs(got[k]?.mid) : got[k]?.[end], ok = typeof v === 'number' && (sign === '>' ? v > bar : v < bar);
      if (!ok) bad.push(`${name}: ${k}`);
      rows.push(`| ${name} | ${k} | ${end} ${sign} ${bar} | ${span(got[k])} | ${ok ? 'yes' : 'NO'} |`);
    }
  }
  const text = `# Foretold and found\n\n| World | Measure | Foretold | Found | |\n|---|---|---|---|---|\n${rows.join('\n')}\n\n${bad.length ? `Not as foretold: ${bad.join(', ')}` : 'All as foretold.'}\n`;
  writeFileSync(join(flags.out, 'found.md'), text);
  console.log(text);
  process.exitCode = bad.length ? 1 : 0;
}

if (command === 'report') report();
else if (command === 'check') verify();
else throw Error('report or check');
