// Order: how things are set down, a description beside the frozen judge and no
// part of its scores. All of it is read from the map and the names of things.
//   node tools/order/order.mjs report --root DIR --extra a.js,b.js --seeds 1,2,3 --seed 1 --name NAME --out DIR
//   node tools/order/order.mjs check --out DIR
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { averaged, dice, load, mean, survey } from '../judge/load.mjs';

const read = f => readFileSync(f, 'utf8'), here = f => new URL(f, import.meta.url);
const ORDER = new Function(`${read(here('kinds.js'))};return ORDER`)();
const DEALS = 8, SQUARE = 50, SIDES = ['inside', 'outside', 'under'], HEARTH = new Set(['灶', '炉']);

// The support table: what a thing can lean on, lie on or be kept by. A fixed
// thing serves on its eight sides, a wall on four.
const HOLDS = { seat: () => true, bed: () => true, store: () => true, work: () => true, stall: () => true, grave: () => true, pen: kind => ['farm', 'tack', 'food'].includes(kind), altar: kind => ['holy', 'food', 'jewel', 'music', 'cloth'].includes(kind) };

// The map as the measure needs it: what is fixed and what is movable at each
// tile, whether it is wall or can be stood on, and which place it is of.
function lay(game, world) {
  const map = survey(game, world), { wide, deep } = map, size = map.thing.length, words = new Map();
  for (const t of game.LEDGER.things(world)) { const i = map.at(t.at); if (i >= 0 && String(t.word).includes(map.thing[i])) words.set(i, t.word); }
  const wall = new Uint8Array(size), floor = new Uint8Array(size), fixed = Array(size).fill(null), kind = Array(size).fill(null), word = Array(size).fill(null), place = new Int32Array(size).fill(-1), strange = new Map(), kinds = [];
  const places = [...game.LEDGER.places(world)].sort((a, b) => b.box[2] * b.box[3] - a.box[2] * a.box[3]);
  places.forEach(({ box: [x, y, w, h], kind: is }, n) => { kinds.push(is); for (let v = y; v < y + h; v++) for (let u = x; u < x + w; u++) { const i = map.at([u, v]); if (i >= 0) place[i] = n; } });
  const side = i => map.house[i] ? 0 : i < wide * deep ? 1 : 2, of = i => map.house[i] ? `h${map.house[i]}` : place[i] >= 0 ? `p${place[i]} ${side(i)}` : `${Math.floor(i % wide / SQUARE)} ${Math.floor(i / wide / SQUARE)} ${side(i)}`;
  for (let i = 0; i < size; i++) {
    const { is } = world.tile(i % wide, Math.floor(i / wide));
    wall[i] = is.blocks && !is.wet ? 1 : 0;
    floor[i] = is.blocks ? 0 : 1;
    if (!map.thing[i]) continue;
    word[i] = words.get(i) ?? map.thing[i];
    kind[i] = ORDER.movable(word[i], map.house[i] > 0);
    if (!kind[i]) fixed[i] = ORDER.sort(word[i]) ?? {};
    if (!ORDER.sort(word[i])) strange.set(word[i], (strange.get(word[i]) ?? 0) + 1);
  }
  return { ...map, map, size, wall, floor, fixed, kind, word, side, of, strange, kinds, place };
}

const EIGHT = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]], FOUR = EIGHT.slice(0, 4);
const CLOSE = Array.from({ length: 25 }, (_, i) => [i % 5 - 2, Math.floor(i / 5) - 2]).filter(([a, b]) => a || b);

function measures(m) {
  const { wide, size, house } = m, step = (i, [dx, dy]) => { const x = i % wide + dx, j = i + dy * wide + dx; return x < 0 || x >= wide || j < 0 || j >= size ? -1 : j; };
  const around = (i, list) => list.map(d => step(i, d)).filter(j => j >= 0), kept = new Map();
  // What holds a thing of a kind at a tile, but for its own like.
  function held(i, kind) {
    const id = `${i} ${kind}`;
    if (!kept.has(id)) {
      const near = around(i, EIGHT), on = near.map(j => m.fixed[j]?.fixed);
      kept.set(id, around(i, FOUR).some(j => m.wall[j]) ? 'wall' : on.find(f => HOLDS[f]?.(kind)) ?? (kind === 'boat' && around(i, CLOSE).some(j => m.wet[j]) ? 'water' : kind === 'farm' && [i, ...near].some(j => ['垄', '田'].includes(m.ground[j])) ? 'field' : null));
    }
    return kept.get(id);
  }
  // In a straight row of three or more of its kind, a pace or two apart.
  function row(i, at) {
    for (const [dx, dy] of [[1, 0], [0, 1]]) for (const by of [1, 2]) {
      let n = 1;
      for (const way of [1, -1]) for (let j = step(i, [dx * by * way, dy * by * way]); j >= 0 && at[j] === at[i]; j = step(j, [dx * by * way, dy * by * way])) n++;
      if (n >= 3) return true;
    }
    return false;
  }
  const like = (i, at) => around(i, EIGHT).filter(j => at[j] === at[i]);
  const heap = (i, at) => { const near = like(i, at); return near.length > 1 || near.some(j => like(j, at).length > 1); };
  const serves = new Map();
  // With something within two tiles that belongs with it.
  function kin(i, at) {
    const id = `${i} ${at[i]}`;
    if (!serves.has(id)) serves.set(id, around(i, CLOSE).some(j => house[j] === house[i] && m.fixed[j]?.serves?.includes(at[i])));
    return serves.get(id) || around(i, CLOSE).some(j => house[j] === house[i] && at[j] === at[i]);
  }
  const inner = i => around(i, EIGHT).every(j => house[j] === house[i] && m.floor[j]);
  const loose = (i, at) => !held(i, at[i]) && !row(i, at) && !heap(i, at);
  return { held, row, loose, kin, inner, around };
}

// The doors of houses, and for each house with a hearth its shortest ways from
// a door to it, as layers of tiles: a thing is in the way when every one of
// these ways has a thing on it.
function ways(m, { around }) {
  const doors = [], hearths = [];
  const by = Map.groupBy(Array.from({ length: m.size }, (_, i) => i).filter(i => m.house[i]), i => m.house[i]);
  for (const tiles of by.values()) {
    const mine = tiles.filter(i => m.thing[i] === '门'), blocks = i => m.fixed[i] && !m.open[i];
    for (const d of mine) { const before = around(d, FOUR).filter(j => m.floor[j] && !m.fixed[j]); if (before.length) doors.push(before); }
    const ends = new Set(tiles.filter(i => HEARTH.has(m.word[i]) && m.fixed[i]).flatMap(i => around(i, FOUR)).filter(j => m.house[j] === m.house[tiles[0]] && m.floor[j] && !blocks(j)));
    if (!mine.length || !ends.size) continue;
    const far = new Map(mine.map(d => [d, 0])), order = [...mine], back = new Map();
    let least = Infinity;
    for (const i of order) {
      if (far.get(i) >= least) break;
      for (const j of around(i, FOUR)) {
        if (m.house[j] !== m.house[i] || !m.floor[j] || blocks(j)) continue;
        if (!far.has(j)) { far.set(j, far.get(i) + 1); order.push(j); back.set(j, []); if (ends.has(j)) least = far.get(j); }
        if (far.get(j) === far.get(i) + 1) back.get(j)?.push(i);
      }
    }
    const goals = order.filter(i => ends.has(i) && far.get(i) === least);
    if (goals.length) hearths.push({ order: order.filter(i => far.get(i) <= least), back, goals });
  }
  const barred = ({ order, back, goals }, at) => {
    const clear = new Set();
    for (const i of order) if (!back.has(i) || (!at[i] && back.get(i).some(j => clear.has(j)))) clear.add(i);
    return !goals.some(i => clear.has(i));
  };
  return { doors: at => doors.length ? mean(doors.map(d => +d.some(i => at[i]))) : null, hearth: at => hearths.length ? mean(hearths.map(h => +barred(h, at))) : null, count: [doors.length, hearths.length] };
}

const sum = by => [...by.values()].reduce((n, list) => n + list.length, 0), beyond = (v, by) => by > 0.99 ? null : (v - by) / (1 - by);

function describe(m, n, tools, way, { shuffled }) {
  const things = [], free = new Map();
  for (let i = 0; i < m.size; i++) if (m.kind[i] && m.side(i) === n) things.push(i);
  const words = new Set(things.map(i => m.word[i])).size, base = { things: things.length, words };
  if (things.length < 20) return base;
  // (What stands in water, on a road or on rock was put there: it stays.)
  const stays = i => !m.floor[i] || (!m.house[i] && !!(m.wet[i] || m.road[i])), by = Map.groupBy(things.filter(i => !stays(i)), m.of);
  if (!by.size) return base;
  // Free is what can be stood on, is not water or road, and has nothing fixed
  // or growing on it.
  for (let i = 0; i < m.size; i++) if (m.side(i) === n && !m.fixed[i] && !stays(i)) { const p = m.of(i); if (by.has(p)) free.has(p) ? free.get(p).push(i) : free.set(p, [i]); }
  const fresh = () => m.kind.map((k, i) => k && m.side(i) === n && !stays(i) ? null : k);
  const dealt = () => { const at = fresh(); for (const [p, list] of by) { const to = shuffled(free.get(p) ?? list); list.forEach((i, k) => { at[to[k] ?? i] = m.kind[i]; }); } return at; };
  const swapped = groups => { const at = fresh(); for (const list of groups) { const to = shuffled(list); list.forEach((i, k) => { at[to[k]] = m.kind[i]; }); } return at; };
  const share = (at, is) => { let all = 0, yes = 0; for (let i = 0; i < m.size; i++) if (at[i] && m.side(i) === n) (all++, yes += is(i, at)); return yes / all; };
  const { held, row, loose, kin, inner } = tools, often = is => mean(is);
  const deals = Array.from({ length: DEALS }, dealt), over = f => often(deals.map(f)), at = m.kind;
  const near = share(at, kin), withRow = share(at, row), out = {
    ...base, places: by.size, each: sum(by) / by.size, loose: share(at, loose), looseDealt: over(d => share(d, loose)),
    ...Object.fromEntries(['wall', 'seat', 'bed', 'store', 'work', 'stall', 'pen', 'altar', 'grave', 'water', 'field'].map(h => [`by_${h}`, share(at, i => held(i, at[i]) === h)])),
    by_like: share(at, i => !held(i, at[i]) && !loose(i, at)),
    kin: near, kinDealt: over(d => share(d, kin)), row: withRow, rowDealt: over(d => share(d, row)),
  };
  out.kinBeyond = beyond(near, out.kinDealt);
  out.kinSwap = beyond(near, often(Array.from({ length: DEALS }, () => share(swapped([...by.values()]), kin))));
  out.kinWorld = beyond(near, often(Array.from({ length: DEALS }, () => share(swapped([things.filter(i => !stays(i))]), kin))));
  out.rowBeyond = beyond(withRow, out.rowDealt);
  let open = 0;
  for (let i = 0; i < m.size; i++) if (m.side(i) === n && m.floor[i] && !m.wet[i]) open++;
  out.per100 = 100 * things.length / open;
  if (!n) Object.assign(out, { middle: share(at, inner), middleDealt: over(d => share(d, inner)), door: way.doors(at), doorDealt: over(way.doors), hearth: way.hearth(at), hearthDealt: over(way.hearth), doors: way.count[0], hearths: way.count[1] });
  return out;
}

// Movable things for each hundred open tiles, inside and out, by kind of place;
// and which of them are loose. `words` counts the loose ones outside.
function density(m, { loose }, words) {
  const by = new Map();
  for (let i = 0; i < m.size; i++) {
    const n = m.side(i);
    if (n === 2 || !m.floor[i] || m.wet[i]) continue;
    const kind = m.place[i] >= 0 ? m.kinds[m.place[i]] : 'no place', had = by.get(kind) ?? by.set(kind, { open: [0, 0], things: [0, 0], loose: [0, 0] }).get(kind);
    had.open[n]++;
    if (!m.kind[i]) continue;
    had.things[n]++;
    if (!loose(i, m.kind)) continue;
    had.loose[n]++;
    if (n) words.set(m.word[i], (words.get(m.word[i]) ?? 0) + 1);
  }
  return by;
}

const [command, ...rest] = process.argv.slice(2), flags = {};
for (let i = 0; i < rest.length; i += 2) flags[rest[i].replace('--', '')] = rest[i + 1];
const list = text => (text ?? '').split(',').filter(Boolean);
const n = v => v === null || v === undefined || !Number.isFinite(v) ? '?' : Math.abs(v) >= 20 ? v.toFixed(0) : v.toFixed(2), span = i => i ? `${n(i.mid)} [${n(i.lo)}, ${n(i.hi)}]${i.of < i.all ? ` in ${i.of}` : ''}` : '-';

function report() {
  const seeds = list(flags.seeds).map(Number);
  if (seeds.length < 3 || !seeds.every(Number.isSafeInteger)) throw Error('--seeds needs three worlds or more');
  const game = load(flags.root, list(flags.extra)), worlds = [], places = new Map(), strange = new Map(), astray = new Map();
  for (const seed of seeds) {
    const begun = performance.now(), m = lay(game, new game.World(seed)), tools = measures(m), way = ways(m, tools), random = dice(flags.seed ?? '1', seed, 'order');
    worlds.push({ seed, ...Object.fromEntries(SIDES.map((side, k) => [side, describe(m, k, tools, way, random)])) });
    for (const [kind, d] of density(m, tools, astray)) { const had = places.get(kind) ?? places.set(kind, { open: [0, 0], things: [0, 0], loose: [0, 0] }).get(kind); for (const k of [0, 1]) for (const what in d) had[what][k] += d[what][k]; }
    for (const [word, much] of m.strange) strange.set(word, (strange.get(word) ?? 0) + much);
    console.error(flags.name, seed, `${((performance.now() - begun) / 1000).toFixed(1)} s`);
  }
  const over = side => Object.fromEntries([...new Set(worlds.flatMap(w => Object.keys(w[side])))].map(k => { const values = worlds.map(w => w[side][k]).filter(v => v !== null && v !== undefined); return [k, values.length < 3 ? null : { ...averaged(values), of: values.length, all: worlds.length }]; }));
  const out = { name: flags.name ?? flags.root, seeds, ...Object.fromEntries(SIDES.map(s => [s, over(s)])), places: Object.fromEntries(places), astray: Object.fromEntries([...astray].sort((a, b) => b[1] - a[1])), strange: Object.fromEntries([...strange].sort((a, b) => b[1] - a[1])), worlds }, rows = [
    ['**How much there is**: movable things in a world', 'things'], ['different words among them', 'words'], ['houses or places with any', 'places'], ['things in each of these', 'each'], ['things for 100 open tiles', 'per100'],
    ['**1. Loose**: with nothing to hold them', 'loose'], ['the same, when dealt over the free tiles of the place', 'looseDealt'], ...['wall', 'seat', 'bed', 'store', 'work', 'stall', 'pen', 'altar', 'grave', 'water', 'field', 'like'].map(h => [`held by ${{ seat: 'table or seat', bed: 'bed or mat', store: 'shelf or chest', work: 'workstation', like: 'a row or heap of its like' }[h] ?? h}`, `by_${h}`]),
    ['**2. Pattern**: within two tiles of what belongs with it', 'kin'], ['the same, when dealt', 'kinDealt'], ['beyond dealing', 'kinBeyond'], ['**beyond changing places with each other in the same place**', 'kinSwap'], ['beyond changing places over the whole world', 'kinWorld'], ['in a row of three or more', 'row'], ['the same, when dealt', 'rowDealt'], ['beyond dealing', 'rowBeyond'],
    ['**3. Ways**: things in the middle of a room', 'middle'], ['the same, when dealt', 'middleDealt'], ['doors with a thing before or behind them', 'door'], ['the same, when dealt', 'doorDealt'], ['houses where a thing is on every shortest way from door to hearth', 'hearth'], ['the same, when dealt', 'hearthDealt'], ['doors', 'doors'], ['houses with a hearth', 'hearths'],
  ];
  mkdirSync(flags.out, { recursive: true });
  writeFileSync(join(flags.out, 'order.json'), JSON.stringify(out, null, 1));
  const dense = [...places].filter(([, d]) => d.things[0] + d.things[1]).sort((a, b) => b[1].things[1] / (b[1].open[1] || 1) - a[1].things[1] / (a[1].open[1] || 1)), per = (d, k) => d.open[k] ? n(100 * d.things[k] / d.open[k]) : '-', share = (d, k) => d.things[k] ? n(d.loose[k] / d.things[k]) : '-', most = map => [...map].sort((a, b) => b[1] - a[1]).slice(0, 40).map(([w, k]) => `${w} ${k}`).join(', ') || 'none';
  const text = `## Order: ${out.name}\n\nA description, not a score. Worlds ${seeds.join(', ')}; 95% intervals over worlds. Beyond: 0 is no more than chance, 1 is all.\n\n| | Inside | Outside | Under the ground |\n|---|---|---|---|\n${rows.map(([label, k]) => `| ${label} | ${SIDES.map(s => span(out[s][k])).join(' | ')} |`).join('\n')}\n\n**4. Density**: movable things for 100 open tiles, all worlds together\n\n| Place | Inside | Of them loose | Outside | Of them loose | Loose outside, in a world |\n|---|---|---|---|---|---|\n${dense.map(([kind, d]) => `| ${kind} | ${per(d, 0)} | ${share(d, 0)} | ${per(d, 1)} | ${share(d, 1)} | ${n(d.loose[1] / seeds.length)} |`).join('\n')}\n\nMost often loose outside, all worlds together: ${most(astray)}\n\nNames that the table does not know: ${most(strange)}\n`;
  writeFileSync(join(flags.out, 'order.md'), text);
  console.log(text);
}

// What expected.json foretold of each build. A bar is a number, or the like of
// "d.hi", another build's, and of "d.mid*0.1".
function verify() {
  const all = JSON.parse(read(here('expected.json'))), got = {}, bad = [], rows = [];
  for (const name in all) { const f = join(flags.out, name, 'order.json'); got[name] = existsSync(f) ? JSON.parse(read(f)) : {}; }
  for (const [name, { says }] of Object.entries(all)) for (const [side, k, end, sign, bar] of says) {
    const [, other, which, by = 1] = (typeof bar === 'string' && /^([\w-]+)\.(\w+)(?:\*([\d.]+))?$/.exec(bar)) || [], is = got[name][side]?.[k], v = is?.[end], than = other ? got[other][side]?.[k]?.[which] * by : bar;
    const ok = typeof v === 'number' && typeof than === 'number' && (sign === '>' ? v > than : v < than);
    if (!ok) bad.push(`${name}: ${side} ${k}`);
    rows.push(`| ${name} | ${side} ${k} | ${end} ${sign} ${bar}${other ? ` (${n(than)})` : ''} | ${span(is)} | ${ok ? 'yes' : 'NO'} |`);
  }
  const text = `# Foretold and found\n\n| Build | Measure | Foretold | Found | |\n|---|---|---|---|---|\n${rows.join('\n')}\n\n${bad.length ? `Not as foretold: ${bad.join(', ')}` : 'All as foretold.'}\n`;
  writeFileSync(join(flags.out, 'found.md'), text);
  console.log(text);
  process.exitCode = bad.length ? 1 : 0;
}

if (command === 'report') report();
else if (command === 'check') verify();
else throw Error('report or check');
