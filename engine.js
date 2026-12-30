// How things come to be. The land gives materials, tools mark where work is
// done, and a thing is what some matter became on its way from one to the
// other: a path through one graph (matter.js), the same for cloth, metal and
// food. Nothing is set down from a list. A house asks for what its people
// want; the world answers with what can be made from the nearest cause, and
// remembers how, so that every thing can tell where it is from.

const push = (map, key, value) => { const list = map.get(key); if (list) list.push(value); else map.set(key, [value]); };
const lex = word => LEX.get(word) ?? { word, domain: 'other', axes: {} };

// ------------------------------------------------------------ the graph

// What marks each work, and what it makes true; what each tool marks.
const MARKS = new Map(), GIVES = new Map(), MARKED = new Map();
for (const [verb, tools, gives] of rows(VERBS_)) {
  MARKS.set(verb, tools.split(','));
  GIVES.set(verb, gives?.split('='));
  for (const tool of tools.split(',')) push(MARKED, tool, verb);
}
// Where each material is had from, and what each source gives.
const YIELDS = new Map(), GIVEN = new Map(), OF_FORM = new Map();
const asked = word => { const { form } = lex(word).axes; if (form && !OF_FORM.get(form)?.includes(word)) push(OF_FORM, form, word); };
for (const [word, sources] of rows(YIELDS_)) {
  YIELDS.set(word, sources.split(','));
  for (const source of sources.split(',')) push(GIVEN, source, word);
  asked(word);
}
// The ways to make each thing, and the works by their kind.
const RECIPES = [], WAYS_OF = new Map(), WORKS = new Map(), LEFT = new Set();
for (const [verb, needs, outs, over] of rows(RECIPES_)) for (const [list, left] of [[outs, false], [over?.slice(1), true]]) for (const out of list?.split(',') ?? []) {
  const recipe = { n: RECIPES.length, verb, needs: needs.split('+').map(alts => alts.split('|')), out: out.replace('!', ''), named: out[0] === '!', left };
  RECIPES.push(recipe);
  push(WAYS_OF, recipe.out, recipe);
  push(WORKS, verb, recipe);
  if (left) LEFT.add(recipe.out);
  else if (!recipe.named) asked(recipe.out);
}
// The finer words for each word: those that end in it and say more.
const FINER = new Map(), PASSED = new Set(PASSED_.split(' ')), COARSE = new Set(COARSE_.split(' '));
for (const [word, { axes, domain }] of LEX) for (const [base, coarse] of LEX) {
  const said = Object.entries(coarse.axes);
  if (word !== base && word.endsWith(base) && domain === coarse.domain && !COARSE.has(word) && said.length < Object.keys(axes).length && said.every(([k, v]) => axes[k] === v)) push(FINER, base, word);
}
// The world makes the thing, then gives it the finest word that is true of
// it: what it is, what its making made of it, and what it keeps of what
// went into it.
function finest(recipe, from) {
  const finer = FINER.get(recipe.out);
  if (!finer) return recipe.out;
  const is = { ...lex(recipe.out).axes }, [axis, value] = GIVES.get(recipe.verb) ?? [];
  if (axis) is[axis] ??= value;
  for (const word of from) for (const [k, v] of Object.entries(lex(word).axes)) if (PASSED.has(k)) is[k] ??= v;
  let best = recipe.out, most = 0;
  for (const word of finer) {
    const says = Object.entries(lex(word).axes);
    if (says.length > most && says.every(([k, v]) => is[k] === v)) [best, most] = [word, says.length];
  }
  return best;
}
// The words that a need or a want may be met by: a word, or any of a form.
function meant(token) {
  if (token[0] !== '@') return [token];
  const [form, must] = token.slice(1).split(':'), [k, v] = must?.split('=') ?? [];
  return (OF_FORM.get(form) ?? []).filter(word => !k || lex(word).axes[k] === v);
}
const HOUSEHOLD = new Map(rows(HOUSEHOLD_).map(([kind, tools, wants, wares = 6]) => [kind, [...[tools, wants].map(list => list === '-' ? [] : list.split(',').map(alts => alts.split('|'))), +wares]]));
const LEAVINGS = new Map(rows(LEAVINGS_).map(([kind, age, state, left, wants]) => [kind, { old: age === 'old', state, left: left === '-' ? [] : left.split(','), wants: wants.split(',').map(alts => alts.split('|')) }]));
const WORD_N = new Map([...LEX.keys()].map((word, n) => [word, n]));
// The tiles within two steps of a tile, the nearest first.
const BESIDE = [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1], [2, 0], [-2, 0], [0, 2], [0, -2]];

// ------------------------------------------------------------ a world's making

class Making {
  constructor(world, joined) {
    Object.assign(this, { world, joined, p: world.places, is: new Map(), plans: new Map(), feet: new Map(), sources: new Map(), shops: new Map(), near: new Map(), free: new Map(), homes: new Map() });
    // Where the stair to each place under the ground comes up.
    this.mouths = this.p.sites.filter(s => s.under).map(s => {
      const up = [...this.p.links].find(([, [u, v]]) => u >= s.x && v >= s.y && u < s.x + s.w && v < s.y + s.h)?.[0];
      return { ...s, up: up === undefined ? [s.x, s.y - DEEP] : [up % WIDE, Math.floor(up / WIDE)] };
    });
    const began = performance.now();
    this.equip();
    this.survey();
    this.furnish();
    this.adopt();
    this.feet.clear();
    this.near.clear();
    this.took = performance.now() - began;
  }

  roll(salt, i) { return chance(this.world.seed, 130 + salt, i); }
  wordAt(i) {
    const key = this.world.thingAt(i)?.key;
    return this.is.get(i)?.word ?? (key && (STAND[key] ?? `:${key}`));
  }
  // Where a tile is for the road to it: what lies under the ground is as far
  // as its stair.
  at(i) {
    const x = i % WIDE, y = (i - x) / WIDE;
    if (y < DEEP) return [x, y];
    return this.mouths.find(s => x >= s.x && y >= s.y && x < s.x + s.w && y < s.y + s.h)?.up ?? [x, y - DEEP];
  }
  gap(i, x, y) { const [u, v] = this.at(i); return Math.abs(u - x) + Math.abs(v - y); }
  // Where one stands to take a thing up or set it down: on it or beside it,
  // somewhere that feet can come.
  foot(i) {
    let foot = this.feet.get(i);
    if (foot !== undefined) return foot;
    const x = i % WIDE, y = (i - x) / WIDE;
    foot = -1;
    for (const [a, b] of BESIDE) {
      const u = x + a, v = y + b;
      if (u >= 0 && v >= 0 && u < WIDE && v < HIGH && this.joined[v * WIDE + u] && this.world.open('me', u, v)) { foot = v * WIDE + u; break; }
    }
    this.feet.set(i, foot);
    return foot;
  }
  site(i) {
    const x = i % WIDE, y = (i - x) / WIDE;
    return this.world.site(x, y);
  }
  // The free floor of a house, by the walls first.
  slots(id) {
    let slots = this.free.get(id);
    if (slots) return slots;
    const { world } = this, h = this.p.houses[id], open = [];
    for (let y = h.y; y < h.y + h.h; y++) for (let x = h.x; x < h.x + h.w; x++) {
      const i = y * WIDE + x;
      if (world.house[i] !== id || world.thing[i] || world.groundAt(i).blocks) continue;
      const by = WAYS.map(([a, b]) => i + b * WIDE + a);
      if (by.some(j => world.thingAt(j)?.key === 'door')) continue;
      open.push([(by.some(j => world.groundAt(j).blocks) ? 0 : 1) + this.roll(1, i), i]);
    }
    slots = open.sort((a, b) => b[0] - a[0]).map(([, i]) => i);
    this.free.set(id, slots);
    return slots;
  }
  // Sets what was made on a tile, and remembers how it was made.
  set(i, word, plan, state, self) {
    const x = i % WIDE, y = (i - x) / WIDE;
    if (!this.p.set(x, y, word[0] === ':' ? word.slice(1) : lex(word).key)) return false;
    if (word[0] !== ':') this.is.set(i, { word, plan, state, self });
    return true;
  }
  // In a house: on the next free tile of its floor.
  keep(id, word, plan, state) {
    const slots = this.slots(id);
    while (slots.length) if (this.set(slots.pop(), word, plan, state)) return true;
    return false;
  }
  // On open ground about a place.
  strew(site, word, plan, state, self, salt) {
    for (let tries = 0; tries < 30; tries++) {
      const x = site.x + 1 + Math.floor(this.roll(2, salt * 31 + tries) * (site.w - 2)), y = site.y + 1 + Math.floor(this.roll(3, salt * 31 + tries) * (site.h - 2)), i = y * WIDE + x;
      if (!this.world.house[i] && !this.world.groundAt(i).road && this.foot(i) === i && this.set(i, word, plan, state, self)) return i;
    }
    return -1;
  }

  // The tools of every house, and what old work has left where it was done.
  equip() {
    const { p } = this;
    p.houses.forEach((h, id) => {
      const [tools] = HOUSEHOLD.get(h?.kind) ?? [[]];
      for (const alts of tools) this.keep(id, alts[Math.floor(this.roll(4, id * 7 + alts.length) * alts.length)]);
    });
    p.sites.forEach((site, n) => { for (const word of LEAVINGS.get(site.kind)?.left ?? []) if (!site.under) this.strew(site, word, null, null, true, n); });
  }

  // What the land gives and where, and where each work can be done.
  survey() {
    const { world, sources, shops } = this, seen = new Set(), grounds = GROUNDS.map(g => GIVEN.get(`_${g.key}`));
    const found = (word, i) => {
      const x = i % WIDE, y = (i - x) / WIDE, key = WORD_N.get(word) * 8192 + (y >> 3) * 80 + (x >> 3);
      if (WORD_N.has(word) ? seen.has(key) : (x + y) % 3) return;
      seen.add(key);
      push(sources, word, i);
    };
    for (let i = 0; i < world.thing.length; i++) {
      if (!world.thing[i]) {
        if (grounds[world.ground[i]] && i % 7 === 0) for (const word of grounds[world.ground[i]]) found(word, i);
        continue;
      }
      const key = world.thingAt(i).key, word = this.is.get(i)?.word ?? STAND[key] ?? `:${key}`;
      for (const got of GIVEN.get(key) ?? []) found(got, i);
      for (const verb of MARKED.get(word) ?? []) push(shops, (LEFT.has(word) ? '<' : '') + verb, i);
      if (MARKED.has(word) && world.house[i]) {
        const works = this.homes.get(world.house[i]) ?? this.homes.set(world.house[i], new Map()).get(world.house[i]);
        for (const verb of MARKED.get(word)) works.set(verb, i);
      }
    }
    world.pens.forEach((who, i) => { for (const word of GIVEN.get(`pen:${who}`) ?? []) push(sources, word, i); });
  }

  // The nearest of some tiles that feet can come to, at most `many`: found
  // once for each list and each stretch of country.
  nearest(all, name, x, y, many) {
    const key = `${all === this.shops ? '!' : ''}${name}@${(y >> 5) * 32 + (x >> 5)}`, list = all.get(name), best = [];
    if (this.near.has(key)) return this.near.get(key);
    [x, y] = [(x >> 5) * 32 + 16, (y >> 5) * 32 + 16];
    for (const i of list ?? []) {
      const far = this.gap(i, x, y);
      if (best.length === many && far >= best[many - 1][0]) continue;
      if (this.foot(i) < 0) continue;
      best.push([far, i]);
      best.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
      if (best.length > many) best.pop();
    }
    this.near.set(key, best.map(([, i]) => i));
    return this.near.get(key);
  }

  // How a recipe can be followed at a place of work: every need met from
  // the nearest cause. A plan is { word, verb, shop, ins, cost }, or for
  // what the land gives { word, at, cost }; cost is how far it all came.
  make(recipe, shop, old = false, deep = 0) {
    const ins = [];
    // (Work is dear as well as distance: what many hands made is rarer than what one did.)
    let cost = 25;
    for (const alts of recipe.needs) {
      const got = this.any(alts, shop, old, deep + 1);
      if (!got) return null;
      ins.push(got);
      cost += got.cost;
    }
    return { word: finest(recipe, ins.map(q => q.word)), verb: recipe.verb, shop, ins, cost };
  }
  // The nearest way for there to be such a thing at a tile, or none.
  supply(word, near, old = false, deep = 0) {
    const ways = WAYS_OF.get(word) ?? [], [x, y] = this.at(near), self = ways.some(r => MARKS.get(r.verb)[0] === '*');
    const key = `${word}@${self ? near : (y >> 5) * 32 + (x >> 5)}${old ? '<' : ''}`;
    if (this.plans.has(key)) return this.plans.get(key);
    this.plans.set(key, null);
    if (deep > 9) return null;
    let best = null;
    const [source] = this.nearest(this.sources, word, x, y, 2);
    if (source !== undefined) best = { word, at: source, cost: this.gap(source, x, y) };
    else for (const recipe of ways) {
      const here = MARKS.get(recipe.verb)[0] === '*';
      // (What is old was made where such work has left its traces, if anywhere.)
      const shops = here ? [near] : [...(old ? this.nearest(this.shops, `<${recipe.verb}`, x, y, 2) : []), ...this.nearest(this.shops, recipe.verb, x, y, 2)];
      for (const shop of shops) {
        const plan = this.make(recipe, shop, old, deep);
        if (!plan) continue;
        plan.cost += this.gap(shop, x, y);
        if (!best || plan.cost < best.cost) best = plan;
        break;
      }
    }
    this.plans.set(key, best);
    return best;
  }
  // One of several things that would do: what has the nearest cause is the
  // likeliest, and what came far is rare.
  any(alts, near, old, deep = 0) {
    let best = null, least = Infinity;
    for (const token of alts) for (const word of meant(token)) {
      const plan = this.supply(word, near, old, deep);
      if (!plan) continue;
      const weight = (plan.cost + 40) * (0.5 + this.roll(5 + (WORD_N.get(word) ?? 0) % 97, near));
      if (weight < least) [best, least] = [plan, weight];
    }
    return best;
  }

  // Every house makes what its tools and the land allow, and is given what
  // its people want; then the yards, the stalls, and what time has left.
  furnish() {
    const { p, world } = this, made = new Map();
    p.houses.forEach((h, id) => {
      if (!h) return;
      const works = this.homes.get(id), plans = [], site = this.site(h.y * WIDE + h.x);
      for (const [verb, shop] of works ?? []) for (const recipe of WORKS.get(verb)) {
        if (recipe.named || MARKS.get(verb)[0] === '*') continue;
        const plan = this.make(recipe, shop);
        // (A house sells what few can make before what every kitchen can.)
        if (plan) plans.push([(plan.cost + 20) * (0.7 + 0.6 * this.roll(6, shop + recipe.n)) * (recipe.left ? 0.5 : 1) * Math.log2(2 + this.shops.get(verb).length), plan]);
      }
      // (A house sells what it has near at hand, not what it must send far for.)
      const [, wants, most] = HOUSEHOLD.get(h.kind) ?? [[], [], 0], least = Math.min(...plans.map(([, plan]) => plan.cost));
      const wares = plans.filter(([, plan]) => plan.cost <= 2 * least + 80).sort((a, b) => a[0] - b[0]).slice(0, most);
      for (const [, plan] of wares) this.keep(id, plan.word, plan, 'new');
      if (site?.trade) for (const [, plan] of wares) push(made, site, plan);
      // What its people want, in no order: a small house has not room for all.
      const centre = (h.y + (h.h >> 1)) * WIDE + h.x + (h.w >> 1);
      for (const [, alts] of wants.map((alts, k) => [this.roll(9, id * 16 + k), alts]).sort((a, b) => a[0] - b[0])) {
        const plan = this.any(alts, centre);
        if (plan) this.keep(id, plan.word, plan);
      }
    });
    // The yards of a village: what its houses make, set out in rows.
    for (const yard of p.yards) {
      const plans = made.get([...made.keys()].find(s => touches(s, [yard.x, yard.y, yard.w, yard.h], 9))) ?? [];
      for (let v = yard.h > 3 ? 2 : 0; v < yard.h && plans.length; v += 2) {
        const plan = plans[(v >> 1) % plans.length];
        for (let u = 0; u < yard.w; u += 2) this.set((yard.y + v) * WIDE + yard.x + u, plan.word, plan, 'new');
      }
    }
    // At market, the goods of the villages; by the road, what was lost.
    const villages = [...made.keys()];
    p.wares.forEach(([x, y, from, lost], n) => {
      const i = y * WIDE + x, plans = made.get(from) ?? made.get(villages.map(s => [(Math.abs(s.mx - x) + Math.abs(s.my - y) + 60) * (0.2 + this.roll(7, i + s.mx)), s]).sort((a, b) => a[0] - b[0])[0]?.[1]);
      if (!plans || this.foot(i) < 0) return;
      const plan = plans[Math.floor(this.roll(8, i) * plans.length)];
      this.set(i, plan.word, plan, lost ? 'lost' : 'new');
    });
    p.sites.forEach((site, n) => {
      const left = LEAVINGS.get(site.kind);
      if (!left) return;
      left.wants.forEach((alts, k) => {
        const plan = this.any(alts, site.y * WIDE + site.x + (site.w >> 1), left.old);
        if (plan) this.strew(site, plan.word, plan, left.state, false, n * 17 + k + 1);
      });
    });
  }

  // Whatever a builder set down that has a word here is accounted for like
  // the rest: it was made somewhere, of something.
  adopt() {
    const { world } = this;
    for (let i = 0; i < world.thing.length; i++) {
      if (!world.thing[i]) continue;
      const key = world.thingAt(i).key, had = this.is.get(i), word = had?.word ?? STAND[key];
      if (!word || had?.plan || YIELDS.get(word)?.includes(key)) continue;
      const left = LEAVINGS.get(this.site(i)?.kind);
      const plan = had?.self ? WAYS_OF.get(word).map(r => this.make(r, i)).find(Boolean) : this.supply(word, i, !!left?.old);
      this.is.set(i, { ...had, word: plan?.word ?? word, plan, state: had?.state ?? left?.state });
    }
  }

  // ---------------------------------------------------------- telling

  // The word for what stands on a tile, where it has one of these.
  word(i) {
    const key = this.world.thingAt(i)?.key;
    return this.is.get(i)?.word ?? STAND[key] ?? null;
  }
  // A way on foot between two tiles that feet can stand on: its corners.
  // Every way goes by the roads that lead to the capital, as far as where
  // they part: the ways to the capital are found once, and no way is sought.
  way(a, b) {
    const { world } = this, size = WIDE * HIGH;
    if (!this.up) {
      // (Where feet can go does not change once the world is made.)
      const walk = this.joined.map((reached, j) => reached && world.open('me', j % WIDE, Math.floor(j / WIDE)) ? 1 : 0);
      const up = this.up = new Int32Array(size).fill(-1), next = new Int32Array(size), root = walk.indexOf(1, this.p.sites[0].gate[1] * WIDE);
      up[root] = root;
      next[0] = root;
      for (let head = 0, tail = 1; head < tail; head++) {
        const i = next[head], x = i % WIDE, link = this.p.links.get(i);
        for (const j of [x > 0 ? i - 1 : i, x < WIDE - 1 ? i + 1 : i, i >= WIDE ? i - WIDE : i, i < size - WIDE ? i + WIDE : i, link ? link[1] * WIDE + link[0] : i]) if (up[j] < 0 && walk[j]) (up[j] = i, next[tail++] = j);
      }
    }
    const { up } = this, out = new Map(), back = [];
    if (up[a] < 0 || up[b] < 0) return null;
    for (let i = a; ; i = up[i]) { out.set(i, out.size); if (up[i] === i) break; }
    let meet = b;
    for (; !out.has(meet); meet = up[meet]) back.push(meet);
    const near = d => Math.abs(d) === 1 || Math.abs(d) === WIDE, tiles = [], { links } = this.p;
    // (A stair is climbed from its own foot: the way back up is not the way down.)
    for (const i of [...[...out.keys()].slice(0, out.get(meet) + 1), ...back.reverse()]) {
      const last = tiles.at(-1), lands = k => { const to = links.get(k); return to ? to[1] * WIDE + to[0] : -1; };
      if (tiles.length && !near(i - last) && lands(last) !== i) for (const k of [last - WIDE, last + WIDE, last - 1, last + 1]) {
        const to = lands(k);
        if (to !== i && !near(to - i)) continue;
        tiles.push(k);
        if (to !== i) tiles.push(to);
        break;
      }
      tiles.push(i);
    }
    const path = [], step = k => tiles[k + 1] - tiles[k];
    tiles.forEach((i, k) => {
      const first = k === 0, last = k === tiles.length - 1;
      if (first || last || step(k) !== step(k - 1) || !near(step(k)) || !near(step(k - 1))) path.push([i % WIDE, Math.floor(i / WIDE)]);
    });
    return path;
  }
  together(a, b) {
    const { house } = this.world;
    return (house[a] && house[a] === house[b]) || Math.abs(a % WIDE - b % WIDE) + Math.abs(Math.floor(a / WIDE) - Math.floor(b / WIDE)) <= 3;
  }
  state(i, had) {
    if (had.state) return had.state;
    const { kind } = this.p.houses[this.world.house[i]] ?? {};
    return kind ? 'worn' : this.site(i) ? 'in use' : 'lost';
  }
  owner(i, had) {
    const { world, p } = this, x = i % WIDE, y = (i - x) / WIDE, h = p.houses[world.house[i]], site = this.site(i);
    if (['lost', 'buried', 'broken'].includes(this.state(i, had))) return null;
    if (h) return { at: [x, y], who: WHO[HOUSES[h.kind]?.who[0]]?.zh ?? '主人' };
    return site ? { at: [x, y], who: WHO[TRADES[site.trade]?.who[0]]?.zh ?? '主人' } : null;
  }
  // How a thing came to be where it is, as the contract tells it.
  trace(i) {
    const { world } = this, thing = world.thingAt(i), had = this.is.get(i), x = i % WIDE, y = (i - x) / WIDE;
    if (!thing) return { unknown: true, why: 'nothing stands there' };
    const word = this.word(i);
    if (!had?.plan) {
      const grows = thing.tree || GROWING.has(thing.key);
      if (word ? YIELDS.get(word)?.includes(thing.key) : grows) return { materials: [{ word: word ?? thing.zh, at: [x, y] }], steps: [], routes: [], maker: null, owner: null, condition: grows ? 'growing' : 'unworked' };
      return { unknown: true, why: word ? 'nobody near could have made it, and no road leads to who could' : 'it is not of cloth, metal or food' };
    }
    const materials = [], steps = [], routes = [];
    let cut = false;
    const carry = (a, b) => {
      if (this.together(a, b)) return;
      const path = this.foot(a) >= 0 && this.foot(b) >= 0 && this.way(this.foot(a), this.foot(b));
      if (path) routes.push({ by: 'foot', path });
      else cut = true;
    };
    // (What two things in it are made of is had once, and from one place.)
    const got = new Map(), follow = plan => {
      if (got.has(plan.word)) return got.get(plan.word);
      const shop = !plan.verb ? plan.at : MARKS.get(plan.verb)[0] === '*' ? i : plan.shop, at = [shop % WIDE, Math.floor(shop / WIDE)];
      if (plan.verb) {
        const went = plan.ins.map(q => (carry(follow(q), shop), q.word));
        steps.push({ do: plan.verb, at, in: went, out: plan.word });
      } else materials.push({ word: plan.word, at });
      got.set(plan.word, shop);
      return shop;
    };
    carry(follow(had.plan), i);
    if (cut) return { unknown: true, why: 'the way it came can no longer be walked' };
    return { materials, steps, routes, maker: steps.length ? { at: steps.at(-1).at } : null, owner: this.owner(i, had), condition: this.state(i, had) };
  }
  // The same in a line, for the card: the state it is in, what it is of
  // and from where, the work done on it and where, and whose it is.
  noun(i) {
    const word = this.word(i), known = LEX.get(word), had = this.is.get(i), making = this;
    if (!known) return null;
    return {
      zh: word, pinyin: known.pinyin, en: known.en,
      get told() {
        if (!had?.plan) return '';
        const of = [], works = [], where = j => { const [x, y] = making.at(j); return making.world.place(x, y)[0]; };
        const follow = plan => { if (plan.verb) (plan.ins.forEach(follow), works.push(`${plan.verb}${plan.word}`)); else of.push(`${where(plan.at)}${plan.word}`); };
        follow(had.plan);
        const last = had.plan.verb && MARKS.get(had.plan.verb)[0] !== '*' ? where(had.plan.shop) : '', owner = making.owner(i, had);
        return [making.state(i, had), [...new Set(of)].join('、'), works.join('→') + (last ? ` ${last}` : ''), owner?.who].filter(Boolean).join(' · ');
      },
    };
  }
}
// What grows of itself, by the catalogue.
const GROWING = new Set(Object.values(FLORA).flat().map(e => e.key));

// ------------------------------------------------------------ the ledger

// What a world shows of itself to whoever asks: its things, how each came to
// be, its places, and the rules that hold in every world. Asking changes
// nothing.
const LEDGER = {
  things(world) {
    const all = [];
    for (let i = 0; i < world.thing.length; i++) {
      const thing = world.thingAt(i);
      if (!thing) continue;
      const known = LEX.get(world.made.word(i));
      all.push({ id: i, at: [i % WIDE, Math.floor(i / WIDE)], glyph: thing.zh, word: known?.word ?? thing.zh, pinyin: known?.pinyin ?? thing.pinyin, en: known?.en ?? thing.en, domain: known?.domain ?? 'other', properties: { ...known?.axes } });
    }
    return all;
  },
  trace(world, id) { return world.made.trace(id); },
  places(world) {
    const links = [...world.places.links.values()];
    return world.places.sites.map((s, id) => {
      const inside = ([x, y]) => x >= s.x && y >= s.y && x < s.x + s.w && y < s.y + s.h;
      const gate = (s.under && (links.find(inside) ?? s.see)) || s.gate, [x, y] = gate;
      const [a, b] = BESIDE.find(([a, b]) => world.open('me', x + a, y + b)) ?? [0, 0];
      return { id, name: s.zh, kind: s.under ? `${s.kind} underground` : s.kind, box: [s.x, s.y, s.w, s.h], gate: [x + a, y + b], chief: s.kind === 'capital' && !s.under };
    });
  },
  get rules() {
    const glyphs = token => token[0] === '_' ? [...new Set(GROUND[token.slice(1)].drawn)] : token.startsWith('pen:') ? [THING.pen.zh] : [THING[token].zh];
    const yields = Object.fromEntries([...YIELDS].map(([word, sources]) => [word, [...new Set(sources.flatMap(glyphs))]]));
    const steps = {};
    for (const [verb, tools] of MARKS) {
      const makes = new Map();
      for (const recipe of WORKS.get(verb) ?? []) {
        const each = (k, from) => {
          if (k === recipe.needs.length) { const out = finest(recipe, from); return makes.set(`${from}>${out}`, { in: from, out }); }
          for (const token of recipe.needs[k]) for (const word of token[0] === '@' ? meant(token).flatMap(w => [w, ...FINER.get(w) ?? []]) : [token, ...FINER.get(token) ?? []]) each(k + 1, [...from, word]);
        };
        each(0, []);
      }
      const marks = tools[0] === '*' ? [...makes.values()].map(m => lex(m.out).glyph) : tools.map(tool => tool[0] === ':' ? THING[tool.slice(1)].zh : lex(tool).glyph);
      steps[verb] = { at: [...new Set(marks)], makes: [...makes.values()] };
    }
    Object.defineProperty(this, 'rules', { value: { yields, steps }, enumerable: true });
    return this.rules;
  },
};
