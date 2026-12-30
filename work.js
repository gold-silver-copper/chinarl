// A bounded constraint solver. Keep the witness when eliminating a variable:
// not just 'brocade possible', but these threads, at this loom. A later
// constraint can bind a room to that solution, or leave the floor empty.
const lexicon = Object.fromEntries(SENSES.trim().split('\n').map(row => {
  const [word, pinyin, en, domain, axes] = row.split('\t');
  return [word, { word, pinyin, en, domain, properties: Object.fromEntries(axes.split(';').map(a => a.split('='))) }];
}));
const letters = Object.fromEntries(LETTERS.trim().split(/\s+/).map(pair => [pair.slice(0, -1), pair.at(-1)]));
const stamp = word => letters[word] ?? (word.endsWith('子') ? word[0] : word.at(-1));
const address = i => [i % WIDE, Math.floor(i / WIDE)];
const indexOfTile = ([x, y]) => y * WIDE + x;
const distance = (i, j) => Math.abs(i % WIDE - j % WIDE) + Math.abs(Math.floor(i / WIDE) - Math.floor(j / WIDE));
const aroundTile = i => [i, i - WIDE, i + WIDE, i - 1, i + 1].filter(j => distance(i, j) <= 1);
const farming = Object.fromEntries([...LAND_WORDS.matchAll(/(\S+) (\S+)/g)].map(([, k, word]) => [k, word]));
const rules = { yields: Object.fromEntries(Object.entries(SOURCES).map(([word, chars]) => [word, [...chars]])), steps: {} };
const dyes = { red: 0xff6058, yellow: 0xfcb03c, blue: 0x5698ff, patterned: 0xff5898, white: 0xfffce0 };
const hue = { silk: 'p', cotton: 'w', hemp: 'n', wool: 'o', ramie: 'y', gold: 'a', silver: 'w', bronze: 'c', copper: 'o', iron: 's', steel: 'b', fruit: 'r', meat: 'p', grain: 'y', vegetable: 'g', sugar: 'w', salt: 'w', hearth: 'o', furnace: 'o', pigment: 'r', rust: 'n', food: 'a', cloth: 'v', metal: 's', drinks: 'g', tea: 'g', liquor: 'y', drink: 'c' };
function display(word, base = {}) {
  const { en, domain, properties: p } = lexicon[word], zh = base.zh && word.includes(base.zh) ? base.zh : stamp(word);
  const shade = hue[p.metal ?? p.alloy ?? p.fibre] ?? hue[p.form] ?? hue[domain];
  const key = { 灶: 'stove', 炉: 'forge', 香炉: 'censer' }[word] ?? base.key ?? word;
  const t = { ...base, key, word, zh, en, n: THINGS.length, color: base.color ?? dyes[p.dye] ?? colour(shade, zh), shines: THING[key]?.shines };
  THINGS.push(t);
  return t;
}
const goods = {}, crop = {};
for (const [k, word] of Object.entries(farming)) {
  const t = crop[k] = display(word, THING[k]);
  (rules.yields[word] ??= []).push(t.zh);
}
const plots = rows(FIELDS).flatMap(([low, high, ...words]) => words.map(word => {
  const t = display(word);
  rules.yields[word] = [...new Set([...(rules.yields[word] ?? []), t.zh])];
  return { low: +low, high: +high, t };
}));

// A relation has a separate row for each legal tuple. A slash is a
// disjunction, not another ingredient. The ledger is the public projection.
const families = Object.fromEntries(rows(FAMILIES).map(([head, ...specific]) => [head, specific]));
function nameOf(head, p) {
  return families[head]?.find(word => Object.entries(lexicon[word].properties).every(([k, v]) => p[k] === v)) ?? head;
}
const relations = [];
for (const [action, stations, need, ...outputs] of rows(WORK)) {
  const local = action.startsWith('@'), verb = local ? action.slice(1) : action;
  const uses = outputs.at(-1).startsWith(':') ? outputs.pop().slice(1).split(',') : [];
  const step = rules.steps[verb] ??= { at: [], makes: [] };
  for (const c of stations) if (!step.at.includes(c)) step.at.push(c);
  const choices = need.split('+').reduce((list, input) => list.flatMap(prev => input.split('/').map(w => [...prev, w])), [[]]);
  for (const out of outputs.flatMap(o => [o, ...families[o] ?? []])) {
    goods[out] ??= display(out);
  }
  for (const input of choices) for (const head of outputs) {
    // 麻 in these relations is stripped from a hemp plant, never flax.
    const first = input[0] === '麻' ? { fibre: 'hemp' } : lexicon[input[0]]?.properties;
    const out = nameOf(head, { ...first, ...lexicon[head].properties });
    step.makes.push({ in: input, out });
  }
  relations.push({ local, verb, stations, choices, outputs, uses });
}
function constraints(text) {
  const all = {};
  for (const line of rows(text)) for (const kind of line.slice(0, line.indexOf(':'))) (all[kind] ??= []).push(...line.slice(line.indexOf(':') + 1));
  return all;
}
const wants = constraints(WANTS), equipment = constraints(PLANT), customs = constraints(CUSTOMS), patrons = constraints(PATRONS);
const flesh = new Set(['meat', 'offal', 'roe', 'sausage', 'fish', 'chicken', 'pig', 'pork', 'mutton', 'venison']);

// Shape alone cannot tell a wool garment from silk, nor rice porridge
// from millet. Preserve the material axes through a change of shape.
function formLot(r, word, at, inputs) {
  const { domain, properties } = lexicon[word], first = inputs[0].properties;
  const p = { ...properties }, tags = [...r.uses, domain];
  if (first) {
    for (const k of ['fibre', 'weave', 'dye', 'ingredient']) if (first[k] && !p[k] && lexicon[inputs[0].word].domain === domain) p[k] = first[k];
    if (first.form === 'metal' && !p.alloy && !p.metal && !['slag', 'scale'].includes(p.form)) {
      if (first.alloy) p.alloy = first.alloy;
      else if (first.metal) p.metal = first.metal;
    }
  }
  word = nameOf(word, p);
  tags.push(...Object.values(p));
  if (tags.some(v => flesh.has(v)) || inputs.some(a => a.tags?.includes('flesh'))) tags.push('flesh');
  if (['gold', 'silver', 'brocade', 'silk', 'ornament', 'mirror'].some(v => tags.includes(v))) tags.push('dear');
  return { word, at, inputs, properties: p, tags, verb: r.verb };
}
// The north-south difference bounds the price of a journey. In a large
// country, stop looking as soon as even free production cannot compete.
function nearestWork(pool, i) {
  let best, min = Infinity;
  if (pool.length < 64) {
    for (const item of pool) {
      const cost = distance(i, item.at) + (item.freight ?? 0);
      if (cost < min) { best = item; min = cost; }
    }
    return best;
  }
  if (pool.sorted !== pool.length) {
    pool.sort((a, b) => a.at - b.at);
    pool.sorted = pool.length;
  }
  let lo = 0, hi = pool.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (pool[mid].at < i) lo = mid + 1;
    else hi = mid;
  }
  for (const dir of [-1, 1]) for (let j = dir < 0 ? lo - 1 : lo; j >= 0 && j < pool.length; j += dir) {
    const item = pool[j];
    if (Math.abs(i - item.at) >= (min + 1) * WIDE) break;
    const cost = distance(i, item.at) + (item.freight ?? 0);
    if (cost < min) { best = item; min = cost; }
  }
  return best;
}

// Architectural focal points, not inventories. The empty spot of a lost
// industry stays empty. Everything placed by the solver is walkable.
const focal = {
  sword: 'weapon', spear: 'weapon', helmet: 'armour', banner: 'banner', 幡: 'banner', 炮: 'guard', tent: 'tent',
  censer: 'rite', bell: 'bell', chain: 'chain', rusted: 'rust', 纛: 'banner', 帆: 'sail', charcoal: 'fuel', 锚: 'anchor',
  hammer: 'craft', chisel: 'craft', axe: 'edge', driedfish: 'fish', net: 'net', 缆: 'rope', 袋: 'bag',
  stove: 'hearth', jar: 'vessel', loom: 'machine', 饼: 'bread', 毯: 'blanket', 肉: 'meat', 碾: 'machine', 仪: 'instrument',
  wine: 'wine', teapot: 'tea', 杯: 'drink', 盏: 'tea', 瓯: 'tea', 盅: 'drink',
};
// One tree for the long hauls. Use the roads where possible. The price of
// entry depends only on the destination tile, so the first offer wins.
function transport(w, root) {
  const back = new Int32Array(w.thing.length).fill(-1), byCost = [[root]], limit = WIDE * DEEP;
  for (let d = 0; d < byCost.length; d++) for (const i of byCost[d] ?? []) {
    const down = w.places.links.get(i);
    if (down && i >= limit) continue;
    for (const j of down ? [indexOfTile(down)] : [i - 1, i + 1, i - WIDE, i + WIDE]) {
      if (j === root || back[j] !== -1 || !down && distance(i, j) !== 1) continue;
      const g = w.groundAt(j);
      if (g.blocks || w.thingAt(j)?.blocks) continue;
      back[j] = i;
      (byCost[d + (g.road ? 1 : w.house[j] ? 4 : 3)] ??= []).push(j);
    }
  }
  return back;
}
function livelihood(w) {
  const { seed, places, thing, house } = w, { sites, houses } = places;
  const history = w.history = new Map(), demand = new Map(), lots = {}, stations = {}, origins = {};
  const add = (table, k, a) => (table[k] ??= []).push(a);
  const spot = (i, lot, who, condition) => {
    thing[i] = goods[lot.word].n;
    const p = lot.properties, thread = lot.inputs.find(a => a.properties?.dye);
    const color = dyes[thread?.properties.dye] ?? dyes[p.dye] ?? SHADES[hue[p.fibre ?? p.alloy ?? p.metal]] ?? goods[lot.word].color;
    history.set(i, { lot, who, condition, color });
  };
  for (let i = 0; i < thing.length; i++) {
    const t = w.thingAt(i);
    if (!t) continue;
    if (crop[t.key]) thing[i] = crop[t.key].n;
    else if (focal[t.key]) { demand.set(i, focal[t.key]); thing[i] = 0; }
  }
  // Supplement large fields with beds in kitchen gardens. Climate is a
  // hard constraint even in rich towns. Each plot shares a sowing.
  for (const s of sites) if (['village', 'town', 'estate'].includes(s.kind)) {
    const warm = w.land.warmth[s.my * WIDE + s.mx] * 100;
    const beds = plots.filter(b => b.low <= warm && warm <= b.high);
    if (!beds.length) continue;
    for (let y = s.y; y < s.y + s.h; y++) for (let x = s.x; x < s.x + s.w; x++) {
      const i = y * WIDE + x;
      if (!thing[i] && !house[i] && w.groundAt(i).key === 'field' && y % 3 === 0 && x % 5) {
        thing[i] = beds[hash(seed, 105, x >> 3, y) % beds.length].t.n;
      }
    }
  }
  const root = indexOfTile(sites[0].gate), back = w.carriage = transport(w, root);
  const access = i => (i === root || back[i] >= 0) && !places.links.has(i);
  const herds = {};
  for (const a of w.actors) if (WHO[a.who].herd) add(herds, WHO[a.who].glyph, indexOfTile(a.home));
  const material = (i, word) => add(origins, word, { at: i, word, properties: lexicon[word]?.properties });
  const byLetter = {};
  for (const [word, chars] of Object.entries(SOURCES)) for (const c of chars) add(byLetter, c, word);
  const keep = i => i < WIDE * DEEP && (access(i) || aroundTile(i).some(access));
  for (let i = 0; i < WIDE * DEEP; i++) {
    const t = w.thingAt(i), g = w.groundAt(i), ch = t?.zh ?? g.zh;
    if (!t?.word && !byLetter[ch] && ch !== '窑') continue;
    if (!keep(i)) continue;
    if (t?.word) material(i, t.word);
    // Don't take a legend painted on another thing for a source.
    if (byLetter[ch] && !t?.word) for (const word of byLetter[ch]) {
      if ('槽栏'.includes(ch) && !herds[word]?.some(at => distance(i, at) < 10)) continue;
      if (word === '卤水' && g.key !== 'saltpan') continue;
      if (word === '鱼' && w.land.toWater[i] > 10 && w.land.toSea[i] > 10) continue;
      material(i, word);
    }
    if ('窑槽栏窝篓'.includes(ch) && t) add(stations, ch, i);
  }

  // Rooms are all-different cells, with a capacity. Workshops reserve
  // their tools first. Open courts can host a trade too, even in a yurt
  // village without a dedicated building.
  const rooms = [], seen = new Set(), atHome = {};
  for (const a of w.actors) {
    const id = house[indexOfTile(a.home)];
    if (id && WHO[a.who].person) atHome[id] ??= WHO[a.who].zh;
  }
  function room(s, id, area) {
    const { x, y, w: width, h } = area, kind = id ? area.kind : s.kind;
    const center = (y + (h >> 1)) * WIDE + x + (width >> 1), free = [], fixed = [];
    for (let v = y; v < y + h; v++) for (let u = x; u < x + width; u++) {
      const i = v * WIDE + u;
      if (house[i] !== id || !access(i) || seen.has(i) || places.links.has(i)) continue;
      if (demand.has(i)) fixed.push(i);
      else if (!thing[i] && (id || !w.groundAt(i).road && !w.groundAt(i).wet) && !w.standing(u, v)) free.push(i);
    }
    if (!free.length && !fixed.length) return;
    const order = i => chance(seed, 106, i) + distance(i, center) * (id ? -0.15 : 0.08);
    free.sort((a, b) => order(a) - order(b));
    const plant = s.kind === 'ruins' ? [] : [...new Set([...(equipment[kind] ?? []), ...(!id ? equipment[s.trade] ?? [] : [])])];
    const n = id ? Math.min(8, Math.ceil(free.length * 0.42)) : kind === 'capital' ? 26 : kind === 'cave' ? 0 : 5 + hash(seed, 108, center) % 7;
    const cells = [...free.slice(0, plant.length), ...fixed, ...free.slice(plant.length, n + plant.length)];
    for (const i of cells) seen.add(i);
    rooms.push({ s, kind, center, cells, plant, id, who: atHome[id] ?? s.zh });
  }
  // Stretch a rack beside a line of baskets. The tradespeople stand in
  // the aisles. A road or a flooded bank takes precedence over a yard.
  for (const s of sites) if (s.trade) {
    const cells = [], tag = RACKS[s.trade];
    for (let y = s.y; y < s.y + s.h; y++) for (let x = s.x; x < s.x + s.w; x++) {
      const i = y * WIDE + x;
      if (thing[i] || house[i] || !access(i) || demand.has(i) || w.standing(x, y) || w.groundAt(i).road) continue;
      const yard = w.thingAt(i - WIDE)?.key;
      if (!TRADES[s.trade].yard.includes(yard) && w.groundAt(i).key !== 'saltpan') continue;
      if (x % 6 !== 0 && cells.length < 18) {
        cells.push(i);
        demand.set(i, tag);
        seen.add(i);
      }
    }
    if (cells.length) rooms.push({ s, cells, center: cells[0], plant: [], who: WHO[TRADES[s.trade].who[0]].zh, rack: tag });
  }
  houses.forEach((h, id) => { if (h) room(w.site(h.x, h.y) ?? h, id, h); });
  for (const s of sites) room(s, 0, s);
  for (const i of demand.keys()) if (!seen.has(i) && access(i)) rooms.push({ s: {}, center: i, cells: [i], plant: [], id: 0 });

  function bind(r, output, i, inputs) {
    const lot = formLot(r, output, i, inputs);
    // Add a fraction of upstream carriage costs. Equal ways need not
    // make two towns use the same thread or fuel.
    lot.freight = Math.min(48, inputs.reduce((cost, a) => cost + distance(i, a.at) * 0.11 + (a.freight ?? 0) * 0.4, 0)) + chance(seed, 116, i, goods[output].n + inputs[0].at) * 12;
    add(lots, lot.word, lot);
    return lot;
  }
  // Seed the crafts whose witness is the material itself. For an ore
  // field or a grove, only a few producers per district are needed.
  const local = new Set();
  for (const r of relations) if (r.local) for (const [input] of r.choices) {
    for (const a of origins[input] ?? []) {
      const i = a.at, ch = w.thingAt(i)?.zh ?? w.groundAt(i).zh;
      if (!r.stations.includes(ch)) continue;
      const region = (Math.floor(i / WIDE) >> 5) * WIDE + (i % WIDE >> 5);
      const key = input + r.verb + region;
      if (local.has(key)) continue;
      local.add(key);
      for (const out of r.outputs) bind(r, out, i, [a]);
    }
  }
  function install(room, word) {
    const i = room.cells[0];
    if (i === undefined) return;
    const lot = nearestWork(lots[word], i);
    spot(i, lot, room.who, 'in use');
    room.cells.shift();
    add(stations, goods[word].zh, i);
  }
  const needed = new Map();
  for (const room of rooms) for (const word of room.plant) {
    if (lots[word]) install(room, word);
    else {
      if (!needed.has(word)) needed.set(word, []);
      needed.get(word).push(room);
    }
  }

  // Eliminate inputs in process order. For each alternative keep its
  // lowest transport cost witness at each compatible station. A recycling
  // edge only sees the previous generation, never itself.
  let pending = relations.filter(r => !r.local).flatMap(r => r.choices.map(choice => ({ r, choice })));
  for (let sweep = 0; sweep < 5; sweep++) {
    const wait = [];
    for (const edge of pending) {
      const { r, choice } = edge;
      const pools = choice.map(k => lots[k] ?? origins[k]);
      if (!pools.every(Boolean) || ![...r.stations].some(ch => stations[ch])) {
        wait.push(edge);
        continue;
      }
      for (const ch of r.stations) for (const i of stations[ch] ?? []) {
        const parts = pools.map(pool => nearestWork(pool, i));
        for (const out of r.outputs) bind(r, out, i, parts);
      }
      for (const word of r.outputs) if (needed.has(word) && lots[word]) {
        for (const room of needed.get(word)) install(room, word);
        needed.delete(word);
      }
    }
    if (pending.length === wait.length) break;
    pending = wait;
  }
  furnish(w, rooms, lots, demand, spot);
}

// Soft constraints for the whole room. At each binding recompute the
// marginal gain: a missing function is worth more than its second copy,
// and shared materials, colour and provenance pull the group together.
function furnish(w, rooms, lots, demand, spot) {
  const { seed } = w, stock = Object.values(lots), districts = new Map();
  const byWard = new Map();
  const season = hash(seed, 111, 0) % 2 ? 'summer' : 'winter';
  for (const { s, kind, id, center, cells, who, rack } of rooms) {
    if (!cells.length) continue;
    const power = [s.kind, s.trade, id && kind], debt = {}, district = districts.get(s) ?? {};
    districts.set(s, district);
    power.forEach((key, n) => { for (const tag of wants[key] ?? []) debt[tag] = n ? 7 : 5; });
    const cold = center < WIDE * DEEP && w.land.warmth[center] < 0.32;
    const custom = customs[s.kind];
    if (custom) for (const t of custom[hash(seed, 117, s.mx, s.my) % custom.length].split('+')) debt[t] = (debt[t] ?? 0) + 4;
    const climate = cold ? 'winter' : season;
    debt[climate] = 3;
    if (cold) debt.wool = (debt.wool ?? 0) + 3;
    const rich = ['palace', 'gilded', 'tiles'].includes(w.places.houses[id]?.roof) || ['capital', 'tombs', 'estate'].includes(s.kind);
    const costly = rich ? 1.5 : -3, left = ['ruins', 'battlefield', 'tombs'].includes(s.kind) || !s.zh;
    const workshop = equipment[kind] || equipment[s.trade];
    const market = !id && ['capital', 'town', 'fair', 'harbour'].includes(s.kind) || ['shop', 'pawnshop', 'warehouse', 'guild', 'grocer'].includes(kind);
    const focus = new Set(cells.map(i => demand.get(i)).filter(Boolean));
    const candidates = [];
    // Neighbours use the same suppliers unless this is a workshop.
    const ward = (center % WIDE >> 4) + WIDE * (Math.floor(center / WIDE) >> 4);
    if (!byWard.has(ward)) byWard.set(ward, stock.map(pool => nearestWork(pool, center)));
    const near = byWard.get(ward);
    for (let j = 0; j < near.length; j++) {
      const a = id && equipment[kind] && distance(near[j].at, center) < 40 ? nearestWork(stock[j], center) : near[j];
      const { tags, word, at, properties: p } = a;
      if (tags.some(t => debt['!' + t]) || rack && !tags.includes(rack)) continue;
      if (tags.some(tag => patrons[tag] && !focus.has(tag) && !power.some(k => patrons[tag].includes(k)))) continue;
      if (left && tags.includes('food') && !p.keeping) continue;
      if (tags.includes(climate === 'summer' ? 'winter' : 'summer')) continue;
      const d = distance(at, center), local = d < 14, here = id && w.house[at] === id;
      const affinity = tags.filter(t => debt[t] && t !== climate);
      const match = affinity.length || here || (workshop && local);
      if (!match && !market && !tags.some(t => focus.has(t))) continue;
      if (d > 65 && !p.keeping && ['noodle', 'soup', 'porridge', 'offal', 'milk', 'meat', 'cooked-grain', 'drink'].includes(p.form)) continue;
      const price = Math.min(8, d / (market || rich ? 95 : 35)) + a.freight * 0.05 - (tags.includes('dear') ? costly : 0);
      const fashion = chance(seed, 112, goods[word].n) * 6 + chance(seed, 110, s.mx ?? center, goods[word].n) * 5;
      const merit = fashion - price + (here ? 9 : local ? 4 : d < 38 ? 1 : 0) + (tags.includes(climate) ? 3 : 0) + chance(seed, 113, center, goods[word].n) * 6;
      candidates.push({ a, affinity, merit, match, used: 0 });
    }
    const shared = new Set();
    for (const i of cells) {
      let best, score = -Infinity;
      const required = demand.get(i);
      for (const c of candidates) {
        const { a, merit, affinity, used } = c, { word, properties: p } = a;
        if (!c.match && !market && !a.tags.includes(required)) continue;
        let value = merit - used * (rack ? 0.7 : 8) - Math.min(5, (district[word] ?? 0) * 2);
        for (const tag of affinity) value += debt[tag];
        if (required && a.tags.includes(required)) value += 32;
        if (rack && w.thingAt(i - 1)?.word === word) value += 4;
        if (shared.has(p.fibre ?? p.alloy ?? p.ingredient ?? p.metal)) value += 2;
        if (value > score) [score, best] = [value, c];
      }
      if (!best) continue;
      const { a, affinity } = best, { word, properties: p } = a;
      const substance = p.fibre ?? p.alloy ?? p.ingredient ?? p.metal;
      if (substance) shared.add(substance);
      best.used++;
      for (const tag of affinity) debt[tag] = Math.max(2, debt[tag] * 0.7);
      district[word] = (district[word] ?? 0) + 1;

      const condition = s.kind === 'tombs' ? 'buried' : left ? (hash(seed, 114, i) % 2 ? 'lost' : 'broken')
        : p.finish === 'patched' ? 'mended' : p.form === 'scrap' || p.form === 'rust' ? 'broken'
        : id && ['tool', 'garment', 'footwear', 'bedding', 'armour', 'weapon'].includes(p.form) ? 'worn' : 'new';
      spot(i, a, !left || id ? who : null, condition);
    }
  }
}

// Carry a load over the common road tree. Paths are expanded only for a
// reader. A stair is directional, and a cart never returns up a down stair.
function carry(w, a, b) {
  if (distance(a, b) <= 3 || w.house[a] && w.house[a] === w.house[b]) return;
  const enter = i => aroundTile(i).find(j => !w.places.links.has(j) && (w.carriage[j] >= 0 || j === indexOfTile(w.places.sites[0].gate)));
  const start = enter(a), end = enter(b);
  if (distance(start, end) < 32) {
    // For a short errand, first try walking straight through the yard.
    for (const turn of [start - start % WIDE + end % WIDE, end - end % WIDE + start % WIDE]) {
      const line = [...new Set([start, turn, end])];
      if (line.every((to, k) => {
        if (!k) return true;
        const from = line[k - 1], by = Math.sign(to - from) * (to % WIDE === from % WIDE ? WIDE : 1);
        for (let j = from; j !== to; j += by) if (w.places.links.has(j) || w.groundAt(j).blocks || w.thingAt(j)?.blocks) return false;
        return true;
      })) return { by: 'foot', path: line.map(address) };
    }
  }
  const from = wayBack(w.carriage, start), to = wayBack(w.carriage, end);
  while (from.length > 1 && to.length > 1 && from.at(-2) === to.at(-2)) { from.pop(); to.pop(); }
  const steps = from.concat(to.reverse().slice(1));
  const path = steps.filter((x, j) => !j || j === steps.length - 1 || x - steps[j - 1] !== steps[j + 1] - x).map(address);
  if (path.length > 1) return { by: 'foot', path };
}
function life(w, i) {
  const t = w.thingAt(i), story = w.history.get(i), at = address(i);
  const who = story?.who ?? (w.house[i] ? w.site(...at)?.zh ?? WHO.farmer.zh : null);
  const owner = who ? { at, who } : null;
  if (!story) return t?.word ? { materials: [{ word: t.word, at }], steps: [], routes: [], maker: null, owner, condition: t.ore || t.key === 'coal' ? 'unmined' : 'growing' }
    : { unknown: true, why: 'outside the working trades' };
  const { lot, condition } = story, materials = [], steps = [], routes = [];
  function visit(a, dest) {
    if (a.inputs) {
      for (const child of a.inputs) visit(child, a.at);
      steps.push({ do: a.verb, at: address(a.at), in: a.inputs.map(x => x.word), out: a.word });
    } else materials.push({ word: a.word, at: address(a.at) });
    const road = carry(w, a.at, dest);
    if (road) routes.push(road);
  }
  visit(lot, i);
  return { materials, steps, routes, maker: { at: address(lot.at) }, owner, condition };
}
const LEDGER = {
  rules, trace: life,
  things(w) {
    const all = [];
    for (let id = 0; id < w.thing.length; id++) {
      const t = w.thingAt(id);
      if (!t) continue;
      const e = lexicon[t.word], word = t.word ?? t.zh;
      all.push({ id, at: address(id), glyph: t.zh, word, pinyin: e?.pinyin ?? t.pinyin, en: e?.en ?? t.en,
        domain: e?.domain ?? 'other', properties: { ...(w.history.get(id)?.lot.properties ?? e?.properties) } });
    }
    return all;
  },
  places(w) {
    return w.places.sites.map(({ zh, kind, x, y, w: width, h, gate, under }, id) => ({ id, name: zh, kind: SITES[kind].name[1], box: [x, y, width, h], gate: [...(under ? [...w.places.links.values()].find(([a, b]) => a >= x && a < x + width && b >= y && b < y + h) ?? gate : gate)], chief: kind === 'capital' }));
  },
};
