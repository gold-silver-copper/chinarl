// What people have, and how they came by it. When the land is built on, every
// household asks for what such people need, and every workshop makes what it
// can of what there is. An asking is answered from the grammar (grammar.js):
// each rule wants a workshop that has its tools, each of its materials is asked
// for there in turn, and so down to a plant, a beast or a rock that stands on
// the map. What is near is had sooner than what is far. The answer is kept, and
// it is the thing's history.

// Who lives how: [wealth, what they are, what they have a mind to, what they
// will not have, what stands in the open]. A place, its trade, what has befallen the
// country and the season each add to it.
const LIFE = Object.fromEntries(rows(LIFE_).map(([kind, wealth, ...lists]) => [kind, { wealth: +wealth, all: lists.map(l => l === '-' ? [] : l.split(',')) }]));
const SEASONS = ['spring', 'summer', 'autumn', 'winter'], FATES = ['peace', 'war', 'plenty', 'dearth', 'peace', 'mourning', 'peace'];
// What a workshop does not make for whoever asks.
const KEPT = new Set(['~old', '~king', '~court', '~mourning', ...SEASONS.map(s => '~' + s)]);
// What is caught in is only where it is set, not where it is kept.
const TRAPS = new Set(['夹', '罝', '笱', '罾', '筌']);
const NEAR = Array.from({ length: 49 }, (_, i) => [i % 7 - 3, Math.floor(i / 7) - 3]).sort((a, b) => Math.hypot(...a) - Math.hypot(...b));

// All types that answer an asking, whoever asks.
const ANSWERS = new Map();
function answers(goal) {
  if (!ANSWERS.has(goal)) {
    const made = goal[0] === '=' && goal.slice(1), { fits } = pattern(goal.slice(1));
    ANSWERS.set(goal, TYPES.filter(type => (type.key || type.raw.some(r => KEY_OF.has(r.word))) && (made ? type.ways.some(w => w.rule.do === made) : fits(type))));
  }
  return ANSWERS.get(goal);
}

class Lives {
  // (`outset` is the place that I shall begin from.)
  constructor(world, outset) {
    Object.assign(this, { world, p: world.places, seed: world.seed, outset, drawn: 0, masters: new Set(), goods: new Map(), found: new Map(), lots: new Map(), menus: new Map(), arts: new Map(), folk: new Map() });
    this.season = SEASONS[hash(this.seed, 111, 0) % 4];
    const { places } = world, city = places.sites[0];
    this.been = world.joined(...world.near(...city.gate), false);
    // What is under the ground is as far as the way down to it.
    // (Each country has its own ways and its own fortune: `taste` and `fate`.)
    this.spots = places.sites.map((site, n) => {
      const down = site.under && [...places.links].find(([, [x, y]]) => x >= site.x && y >= site.y && x < site.x + site.w && y < site.y + site.h)?.[0];
      return { n, site, x: down ? down % WIDE : site.mx, y: down ? Math.floor(down / WIDE) : site.my, region: regionAt(this.seed, down ? down % WIDE : site.mx, down ? Math.floor(down / WIDE) : site.my), costs: new Array(TYPES.length), shops: new Map(), bound: new Map() };
    });
    this.lanes = this.network();
    this.homes = places.houses.map((h, id) => h && { ...h, id, tools: new Map(), spot: this.spotAt(h.x + (h.w >> 1), h.y + (h.h >> 1)) });
    this.traps();
    this.equip();
    this.scan();
    this.bind();
    for (const home of this.homes) if (home) this.furnish(home);
    for (const spot of this.spots) this.outside(spot);
    for (const wish of places.wishes) this.grant(wish);
    this.wreck(2);
    for (const spot of this.spots) this.outside(spot, this.lone(spot));
    for (const house of [...this.homes, ...places.houses]) if (house) (delete house.rest, delete house.spare);
    delete this.found;
    delete this.lanes;
    delete this.menus;
    delete this.lots;
    for (const spot of this.spots) (spot.costs = spot.shops = spot.bound = spot.laid = spot.roads = null);
  }

  random() { return chance(this.seed, 110, this.drawn++); }
  upto(n) { return Math.floor(this.random() * n); }
  shuffled(list) { return list.map(e => [this.random(), e]).sort((a, b) => a[0] - b[0]).map(e => e[1]); }

  spotAt(x, y) {
    const under = y >= DEEP;
    let best = null, top = Infinity;
    for (const spot of this.spots) {
      const s = spot.site;
      if (!!s.under !== under) continue;
      const far = Math.hypot(Math.max(s.x - x, 0, x - s.x - s.w + 1), Math.max(s.y - y, 0, y - s.y - s.h + 1));
      if (far < top) [best, top] = [spot, far];
    }
    return best;
  }
  // The tile that one stands on to be at another, if feet can come there.
  foot(i) {
    const x = i % WIDE, y = (i - x) / WIDE, house = this.world.house[i];
    let any = -1;
    for (const [dx, dy] of NEAR) {
      const u = x + dx, v = y + dy, j = v * WIDE + u;
      if (u < 0 || v < 0 || u >= WIDE || v >= HIGH || !this.been[j] || (y < DEEP) !== (v < DEEP) || !this.world.open('me', u, v) || this.p.links.has(j)) continue;
      if (this.world.house[j] === house) return j;
      if (any < 0) any = j;
    }
    return any;
  }

  // ------------------------------------------------------- what there is

  // Snares in the woods about the hunters, traps in the water by those who fish,
  // and a sty, a fold and coops behind the houses: where flesh, milk and eggs are
  // from.
  traps() {
    const { world, p } = this;
    const lay = (site, far, key, many, ok) => {
      for (let tries = 0; tries < 260 && many; tries++) {
        const x = site.mx + Math.round((this.random() - 0.5) * 2 * far), y = site.my + Math.round((this.random() - 0.5) * 2 * far), t = world.tile(x, y);
        if (!t || y >= DEEP || t.thing || t.house || t.is.road || !ok(t, x, y) || this.foot(y * WIDE + x) < 0) continue;
        if (THING[key].blocks && world.open('me', x, y) && !p.spare(x, y)) continue;
        p.stand(x, y, key);
        many--;
      }
    };
    const wood = (t, x, y) => !t.is.wet && world.open('me', x, y) && !p.site_(x, y) && WAYS.some(([a, b]) => world.tile(x + 2 * a, y + 2 * b)?.on?.tree);
    const shore = (t, x, y) => t.is.wet && !['paddy', 'canal', 'saltpan', 'hotspring'].includes(t.ground) && WAYS.some(([a, b]) => { const s = world.tile(x + a, y + b); return s && !s.is.wet && !s.is.blocks; });
    const behind = (t, x, y) => vacant(t) && WAYS.some(([a, b]) => world.tile(x + 2 * a, y + 2 * b)?.house);
    for (const site of p.sites) {
      if (site.under) continue;
      if (['village', 'town', 'estate'].includes(site.kind)) (lay(site, site.w / 2, 'pigsty', 1, behind), lay(site, site.w / 2, '窝', 2, behind));
      if (site.kind === 'village') for (const key of site.trade === 'herding' ? ['fold', 'byre'] : [this.random() < 0.5 ? 'fold' : 'byre']) lay(site, site.w / 2, key, 1, behind);
      if (['lodge', 'camp', 'hermitage'].includes(site.kind)) (lay(site, 22, '夹', 3, wood), lay(site, 22, '罝', 2, wood));
      if (site.kind === 'village' && !site.trade) continue;
      if (['village', 'harbour', 'stilts', 'waterfort', 'lotusfarm', 'town'].includes(site.kind)) for (const key of ['笱', '罾', '筌']) lay(site, site.w * 0.7 + 8, key, site.trade === 'fishing' ? 3 : 1, shore);
    }
  }

  // Every house is given its tools first: where they stand is where the work of
  // the world can be done.
  equip() {
    for (const home of this.homes) {
      if (!home) continue;
      const { wants } = HOUSES[home.kind];
      home.works = new Set([...wants, ...home.wants].filter(w => w[0] === '=').map(w => w.slice(1).split('*')[0]));
      home.who = [home.who, ...HOUSES[home.kind].who].find(who => WHO[who]?.person);
    }
  }

  // Finds all that anything can be had from or be made at.
  scan() {
    const { world, found } = this, wanted = new Set([...TYPES.flatMap(t => t.raw.flatMap(r => r.from)), ...RULES.flatMap(r => r.at ?? [])]), tools = new Set(RULES.flatMap(r => r.at ?? [])), thin = new Set();
    for (const key of wanted) found.set(key, []);
    const note = (i, key) => {
      const x = i % WIDE, y = (i - x) / WIDE, tool = tools.has(key);
      // (One of a grove is enough.)
      const patch = `${key} ${x >> 4} ${y >> 4}`;
      if ((!tool && thin.has(patch)) || this.foot(i) < 0) return;
      thin.add(patch);
      const home = this.homes[world.house[i]] ?? null, spot = home?.spot ?? (tool || y >= DEEP ? this.spotAt(x, y) : null), at = { i, x, y, home, spot };
      if (y >= DEEP) [at.x, at.y] = [spot.x, spot.y];
      found.get(key).push(at);
      if (home && !home.tools.has(key)) home.tools.set(key, at);
    };
    for (let i = 0; i < world.ground.length; i++) {
      const thing = world.thingAt(i)?.key, ground = world.groundAt(i).key, key = thing && wanted.has(thing) ? thing : !thing && wanted.has(ground) ? ground : null;
      if (key && !(world.house[i] && TRAPS.has(key))) note(i, key);
    }
    // A tool that no house has is taken up by somebody in a town, who gives it a
    // place by a wall, far from where I begin if there is a town there; and an art
    // that nobody has is somebody's secret.
    const away = ({ x, y }) => Math.hypot(x - this.outset.mx, y - this.outset.my) > 0.3 * WIDE;
    const towns = this.homes.filter(h => h && HOUSES[h.kind].wants.length && h.kind !== 'court' && ['capital', 'town', 'harbour', 'estate'].includes(h.spot.site.kind));
    for (const key of tools) for (const home of found.get(key).length || !LEXICON[key] || key === '炉渣' ? [] : this.shuffled(towns).sort((a, b) => away(b) - away(a))) {
      const at = [...home.spare ?? [], ...(home.rest ?? []).map(r => r.i)].find(i => this.been[i] && this.p.set(i % WIDE, Math.floor(i / WIDE), key));
      if (at) { note(at, key); break; }
    }
    // (Nobody in this world has these: only for looking into.)
    this.lacks = [...tools].filter(key => !found.get(key).length);
    // The rarest arts are each known to two houses at the most, far from where I begin,
    // and of those that do such work if any there does; an art that no country knows is
    // somebody's secret.
    // An art that is at home in one country is known to all there whose work it is;
    // such arts of one kind of work are shared out among the countries.
    this.masters = new Set();
    const given = new Map();
    for (const rule of RULES) if (rule.at && rule.art > 1) {
      const all = rule.at.flatMap(key => found.get(key)), able = all.filter(shop => shop.home?.works.has(rule.do));
      const from = [able.filter(away), all.filter(away), able, all].find(list => list.length);
      if (rule.homed && able.length) {
        const load = r => given.get(`${rule.do} ${r}`) ?? 0, luck = r => chance(this.seed, 115, rule.n, Math.floor(r * 1e6));
        // (Before all in a country where there are whole villages that do such work.)
        const many = r => able.filter(shop => shop.home.spot.region === r && SITES[shop.home.spot.site.kind].craft === rule.do).length;
        const [land] = [...new Set(able.map(shop => shop.home.spot.region))].sort((a, b) => load(a) + (many(a) ? 0 : 1.5) - load(b) - (many(b) ? 0 : 1.5) || many(b) - many(a) || luck(a) - luck(b));
        given.set(`${rule.do} ${land}`, load(land) + 1);
        for (const shop of able) if (shop.home.spot.region === land) this.masters.add(`${rule.n} ${shop.i}`);
        continue;
      }
      if (!from || (rule.art === 2 && all.some(shop => this.knows(shop, rule)))) continue;
      const far = shop => Math.hypot(shop.x - this.outset.mx, shop.y - this.outset.my) * (0.7 + 0.3 * chance(this.seed, 113, rule.n, shop.i));
      for (const shop of from.sort((a, b) => far(b) - far(a)).slice(0, rule.art === 3 ? 2 : 1)) this.masters.add(`${rule.n} ${shop.i}`);
    }
  }

  // What is anybody's work is done wherever there are the tools. A greater art is
  // known in some countries and not in others, and there to those whose work it is;
  // but of every kind of work each country knows two of the greater arts.
  knows(shop, rule) {
    if (rule.art < 2 || this.masters.has(`${rule.n} ${shop.i}`)) return true;
    if (rule.art > 2 || rule.homed || !shop.home?.works.has(rule.do)) return false;
    const id = `${rule.do} ${shop.home.spot.region}`, luck = r => chance(this.seed, 114, r.n, Math.floor(shop.home.spot.region * 1e6));
    if (!this.arts.has(id)) this.arts.set(id, RULES.filter(r => r.art === 2 && !r.homed && r.do === rule.do).sort((a, b) => luck(a) - luck(b)).filter((r, k) => k < 2 || luck(r) < 0.4));
    return this.arts.get(id).includes(rule);
  }

  // The tiles of all the roads, by number, and those next to each on a road.
  network() {
    const { use = [] } = this.p, tiles = [], number = new Map();
    for (let i = 0; i < use.length; i++) if (use[i]) (number.set(i, tiles.length), tiles.push(i));
    const next = new Int32Array(tiles.length * 4).fill(-1);
    tiles.forEach((i, n) => [1, -1, WIDE, -WIDE].forEach((d, k) => next[n * 4 + k] = number.get(i + d) ?? -1));
    return { number, next };
  }

  // How far goods are carried from a workshop to a place: by the roads from gate
  // to gate, or where none goes, the long way over open country.
  carried(shop, spot) {
    const straight = Math.hypot(shop.x - spot.x, shop.y - spot.y), from = shop.home?.spot ?? shop.spot, gate = s => this.lanes.number.get(s.site.gate[1] * WIDE + s.site.gate[0]);
    if (!from || from === spot) return straight;
    if (!spot.roads) {
      const { next } = this.lanes, far = spot.roads = new Int32Array(next.length / 4).fill(-1), queue = new Int32Array(far.length), start = gate(spot);
      let many = 0;
      if (start !== undefined) (far[start] = 0, queue[many++] = start);
      for (let k = 0; k < many; k++) for (let d = 0; d < 4; d++) {
        const n = next[queue[k] * 4 + d];
        if (n >= 0 && far[n] < 0) (far[n] = far[queue[k]] + 1, queue[many++] = n);
      }
    }
    const far = spot.roads[gate(from)] ?? -1;
    return far < 0 ? straight * 1.5 : Math.max(far, straight);
  }

  shops(rule, spot) {
    // (What is anybody's work is done at the same two, whatever it is.)
    const id = rule.art < 2 ? String(rule.at) : rule.n;
    if (!spot.shops.has(id)) {
      const all = rule.at.flatMap(key => this.found.get(key)).filter(shop => this.knows(shop, rule)).map(shop => [this.carried(shop, spot), shop]);
      spot.shops.set(id, all.sort((a, b) => a[0] - b[0]).slice(0, 2));
    }
    return spot.shops.get(id);
  }
  haul(type, far) { return far * (is(type, 'fresh') ? 6 : 1); }

  // The easiest way to have a type of thing at a place: { far, and either raw
  // and i, or way and shop }.
  cost(type, spot) {
    const had = spot.costs[type.n];
    if (had) return had;
    const best = { far: Infinity };
    spot.costs[type.n] = best;  // (nothing is made of itself)
    const near = [];
    for (const raw of type.raw) {
      let top = null, far = Infinity;
      for (const key of raw.from) for (const at of this.found.get(key)) { const d = Math.hypot(at.x - spot.x, at.y - spot.y); if (d < far) [top, far] = [at, d]; }
      if (top) near.push({ far: this.haul(type, far), raw, i: top.i });
    }
    if (near.length) {
      // (Where two will do and both are near, places differ in which they use.)
      const least = Math.min(...near.map(n => n.far)), good = near.filter(n => n.far <= least * 1.4 + 12);
      Object.assign(best, good[hash(this.seed, 116, type.n, spot.n) % good.length]);
    }
    for (const way of type.ways) {
      for (const [d, shop] of way.rule.at ? this.shops(way.rule, spot) : [[0, null]]) {
        let far = this.haul(type, d) + 6 * way.rule.art;
        for (const part of way.parts) if (far < best.far) far += this.cost(part, shop?.spot ?? spot).far;
        if (far < best.far) (delete best.raw, Object.assign(best, { far, way, shop }));
      }
    }
    return best;
  }
  // The same, made in one's own house, by one's own tools.
  own(type, home) {
    let best = null;
    for (const way of type.ways) {
      const shop = way.rule.at?.map(key => home.tools.get(key)).find(at => at && this.knows(at, way.rule));
      if (!shop && way.rule.at) continue;
      const far = 6 * way.rule.art + sum(way.parts, part => this.cost(part, home.spot).far);
      if (far < (best?.far ?? Infinity)) best = { far, way, shop: shop ?? null };
    }
    return best;
  }
  offer(type, spot, home) {
    const other = this.cost(type, spot), mine = home && this.own(type, home);
    return mine && mine.far <= other.far + 1 ? mine : other;
  }

  // One made so: { type, word, at, rule, parts }. What a workshop makes of a
  // sort is all of one making.
  make(type, offer, spot, i) {
    if (offer.raw) return { type, word: offer.raw.word, en: offer.raw.en, at: offer.i };
    const { way, shop } = offer, at = shop?.i ?? i, id = shop && `${type.n} ${at}`;
    if (this.lots.has(id)) return this.lots.get(id);
    const lot = { type, word: THING[type.key].zh, en: THING[type.key].en, at, rule: way.rule };
    lot.parts = way.parts.map(part => this.make(part, this.offer(part, shop?.spot ?? spot, shop?.home), shop?.spot ?? spot, at));
    if (id) this.lots.set(id, lot);
    return lot;
  }

  // ------------------------------------------------------- who wants what

  // What people of a place, in such a house, are like.
  who({ site, region }, home) {
    const fate = FATES[Math.floor(region * FATES.length)], id = [site.kind, site.trade, fate, home?.kind, ...(home?.wants ?? [])].join();
    if (!this.folk.has(id)) {
      const who = { id, wealth: 0, roles: new Set(['~' + this.season]), likes: new Set(), bans: new Set(), about: [] };
      for (const { wealth, all: [roles = [], likes = [], bans = [], about = []] } of [site.kind, `${site.trade}-village`, fate, this.season].map(k => LIFE[k]).filter(Boolean)) {
        who.wealth += wealth;
        for (const r of roles) who.roles.add('~' + r);
        for (const t of likes) who.likes.add(t);
        for (const t of bans) who.bans.add(t);
        who.about.push(...about);
      }
      for (const w of home ? [...home.wants, ...HOUSES[home.kind].wants] : []) w[0] === '+' ? who.wealth = Math.max(who.wealth, +w) : w[0] === '~' && who.roles.add(w);
      who.wealth = clamp(who.wealth, 0, 4);
      this.folk.set(id, who);
    }
    return this.folk.get(id);
  }

  // All that would answer an asking of such people, and how gladly each would
  // be had, if roads were nothing.
  menu(goal, who) {
    const id = `${goal} ${who.id}`;
    if (this.menus.has(id)) return this.menus.get(id);
    const made = goal[0] === '=', types = [], upto = [];
    let all = 0;
    for (const type of answers(goal)) {
      let much = type.share ?? 1;
      for (const tag of type.tags) if (tag[0] === '~') much *= who.roles.has(tag) ? 4 : made && !KEPT.has(tag) ? 0.5 : 0;
      for (const what of who.likes) if (is(type, what)) much *= 2.5;
      for (const what of who.bans) if (is(type, what)) much = 0;
      if (!made) much *= Math.exp(type.dear > who.wealth ? 1.1 * (who.wealth - type.dear) : 0.4 * (type.dear - who.wealth));
      if (much > 0) (types.push(type), upto.push(all += much));
    }
    const menu = { types, upto, all };
    this.menus.set(id, menu);
    return menu;
  }

  // One of them, once the roads are counted: { type, offer }.
  // (`shy`: how much rather it is something that they have not got.)
  choose(goal, who, spot, home, had = new Map(), shy = 4) {
    const { types, upto, all } = this.menu(goal, who), made = goal[0] === '=';
    let best = null, total = 0;
    for (let k = 0; k < 9 && all; k++) {
      const roll = this.random() * all;
      let lo = 0, hi = upto.length - 1;
      while (lo < hi) { const mid = (lo + hi) >> 1; upto[mid] > roll ? hi = mid : lo = mid + 1; }
      const type = types[lo], offer = made ? this.own(type, home) : this.offer(type, spot, home);
      if (!offer || offer.far === Infinity || (made && offer.way.rule.do !== goal.slice(1))) continue;
      if (offer.raw && !KEY_OF.has(offer.raw.word)) continue;
      const word = offer.raw?.word ?? type.key;
      // (What everybody needs is liked alike in every country; the rest is not.)
      const taste = is(type, 'everyday') ? 1 : 9 ** (2 * chance(this.seed, 131, LEXICON[offer.raw ? KEY_OF.get(word) : type.key].id, Math.floor(spot.region * 1e6)) - 1);
      // (What is precious is carried far; who knows a greater art lives by it; and what
      // one country alone makes is what people have there, and few have elsewhere.)
      const { way, shop } = offer, local = way?.rule.homed ? (shop?.home?.spot.region === spot.region ? 16 : 0.6) : 1, reach = (60 + 50 * who.wealth) * (way?.rule.homed ? 1 : 1 + 0.35 * type.dear);
      const much = taste * local * (made ? 3 ** Math.max(way.rule.art - 1, 0) : 1) * Math.exp(-offer.far / reach) / (1 + shy * (had.get(word) ?? 0));
      total += much;
      if (this.random() * total < much) best = { type, offer };
    }
    if (best) { const word = best.offer.raw?.word ?? best.type.key; had.set(word, (had.get(word) ?? 0) + 1); }
    return best;
  }

  // ------------------------------------------------------- where it is put

  // Sets one down, with what is known of it.
  lay({ type, offer }, spot, i, note) {
    const lot = this.make(type, offer, spot, i), key = KEY_OF.get(lot.word);
    if (!key || !this.p.set(i % WIDE, Math.floor(i / WIDE), key)) return false;
    this.goods.set(i, { lot, ...note });
    return true;
  }

  // What the builders stood up by name is given its history, and where its
  // name is a loose one the right name.
  bind() {
    const { world } = this;
    for (let i = 0; i < world.thing.length; i++) {
      const key = world.thingAt(i)?.key;
      if (!key || !LEXICON[key]) continue;
      const x = i % WIDE, y = (i - x) / WIDE, home = this.homes[world.house[i]] ?? null, spot = home?.spot ?? this.spotAt(x, y), who = this.who(spot, home);
      if (!spot.bound.has(key)) {
        const least = list => {
          let best = null, far = Infinity;
          for (const type of list) { const offer = this.cost(type, spot); if (offer.far < far) [best, far] = [{ type, offer }, offer.far]; }
          return best;
        };
        // (Whatever else it might be called is looked for only where nothing is called so.)
        spot.bound.set(key, least(BY_KEY.get(key) ?? []) ?? least(TYPES.filter(t => t.key && t.form === LEXICON[key].tags[0] && LEXICON[key].tags.every(tag => t.tags.has(tag)) && [...t.tags].every(tag => tag[0] !== '~' || who.roles.has(tag)))));
      }
      const best = spot.bound.get(key);
      if (!best) continue;
      // (What nobody can come to, nobody has brought there.)
      if (this.foot(i) < 0) { world.put(x, y, undefined, null); continue; }
      const lot = this.make(best.type, best.offer, spot, i), right = KEY_OF.get(lot.word);
      if (right !== key) {
        if (THING[right].blocks && !THING[key].blocks && !this.p.spare(x, y)) continue;
        world.put(x, y, undefined, right);
      }
      this.goods.set(i, { lot, home: home?.id, condition: spot.site.kind === 'tombs' ? 'old' : ['battlefield', 'ruins'].includes(spot.site.kind) ? 'broken' : this.worn(best.type) });
    }
  }

  // Fills a house: what is made in it and of what, then what is wanted there. It
  // is put in the part of the room where it belongs (rests.js), like by like.
  furnish(home) {
    const { world } = this, rest = (home.rest ?? []).filter(({ i, by }) => world.house[i] === home.id && !world.thing[i] && world.thing[by] && this.been[i]);
    if (!rest.length) return;
    const { spot } = home, who = this.who(spot, home), had = new Map(), room = {}, kept = [], ruined = spot.site.kind === 'ruins';
    for (const { part } of rest) room[part] = (room[part] ?? 0) + 1;
    const twins = rest.some(r => r.twin) ? 'altar' : null;
    // (An inn by a border has goods of both countries, by turns.)
    const ends = spot.site.ends?.map(s => this.spots.find(t => t.site === s));
    let turn = 0;
    const whence = () => ends ? ends[turn++ % 2] : spot;
    const keep = (one, parts, condition, tool) => {
      const part = parts.find(q => room[q] > 0);
      if (!part) return false;
      // (Before a great thing there is one to each side.)
      for (let n = part === twins ? 2 : 1; n && room[part]; n--, room[part]--) kept.push({ ...one, part, tool, condition, form: `${tool} ${one.type.form}`, word: one.offer.raw?.word ?? one.type.key });
      return true;
    };
    const asked = ruined ? ['?crockery', '?tool'] : [...home.wants, ...HOUSES[home.kind].wants], great = rest.length > 20 ? 2 : 1;
    const theirs = home.wants.filter(w => w[0] === '?'), common = asked.slice(ruined ? 0 : home.wants.length).filter(w => w[0] === '?');
    // (Surest are the first two that all such houses want, of a home its food and
    // its bedding, and then what tells whose it is.)
    const wanted = ruined ? common : [...common.slice(0, 2), ...theirs, ...common.slice(2)], sure = 2 + theirs.length;
    const goals = [...asked.filter(w => w[0] === '='), ...wanted.slice(0, sure), ...this.shuffled(wanted.slice(sure))].map(w => w.split('*'));
    // (One of each before a second of any, for a small house has not room for all.)
    for (let round = 0; round < 16 && kept.length < rest.length; round++) for (const [goal, many = 1] of goals) {
      if (round >= many * (twins ? 1 : great) || (goal[0] === '?' && !restOf(goal).within.some(q => room[q] > 0))) continue;
      // (Of what they have, no two alike if it can be helped.)
      const one = this.choose(goal, who, goal[0] === '?' ? whence() : spot, home, had, goal[0] === '?' ? 20 : 4);
      if (!one) continue;
      const { within } = restOf(one.type), { way, shop } = one.offer;
      if (goal[0] === '?') { keep(one, goal === '?ware' ? ['shelf', ...within] : within, ruined ? 'broken' : this.worn(one.type)); continue; }
      // (What is made stands by the tool that it was made with, and by it some of
      // what it is made of.)
      const tool = way.rule.at?.find(key => home.tools.get(key) === shop), parts = [PART_OF[tool], ...within];
      for (let n = this.random() < 0.5 ? 2 : 1; n && keep(one, parts, 'new', tool); n--);
      const type = way.parts[this.upto(way.parts.length)], offer = this.offer(type, spot, home);
      if (this.random() < 0.4 && offer.far < Infinity) keep({ type, offer }, parts, 'new', tool);
    }
    // Places that are still kept go to whatever else suits that part of the room.
    if (!ruined && goals.length) for (const part in room) for (let n = 0, all = this.shuffled(SUITS[part]); room[part] > 0 && n < 6; n++) {
      const one = this.choose(all[n % all.length], who, whence(), home, had, 20);
      if (one && restOf(one.type).within.concat('shelf').includes(part)) keep(one, [part], this.worn(one.type));
    }
    const first = (list, of) => { const at = new Map(); for (const k of list) if (!at.has(k[of])) at.set(k[of], at.size); return k => at.get(k[of]); };
    const form = first(kept, 'form'), word = first(kept, 'word');
    for (const one of kept.sort((a, b) => form(a) - form(b) || word(a) - word(b))) for (;;) {
      const own = one.tool ? rest.findIndex(r => r.part === one.part && r.key === one.tool) : -1, n = own < 0 ? rest.findIndex(r => r.part === one.part) : own;
      if (n < 0) break;
      const [{ i, by, twin }] = rest.splice(n, 1);
      if (this.lay(one, spot, i, { home: home.id, by, condition: one.condition }) || twin) break;
    }
  }
  worn(type) {
    const c = this.random(), any = (...all) => all.some(what => is(type, what));
    if (any('wear', 'bedding', 'linen')) return c < 0.4 ? 'new' : c < 0.8 ? 'worn' : 'mended';
    return any('tool', 'arms', 'crockery') ? (c < 0.5 ? 'new' : 'worn') : 'new';
  }

  // Whether something could stand at a tile and be in nobody's way: no road, no
  // water, not before a door, and not between two walls.
  bare(i) {
    const { world } = this, g = world.groundAt(i), x = i % WIDE, y = (i - x) / WIDE, door = j => ['door', 'gate'].includes(world.thingAt(j)?.key), shut = j => world.house[j] || world.groundAt(j).blocks;
    if (x < 3 || y < 3 || x > WIDE - 4 || y > HIGH - 4) return false;
    return !world.thing[i] && !world.house[i] && !g.wet && !g.blocks && !g.road && this.been[i] === 1 && !this.p.links.has(i) && !(shut(i - 1) && shut(i + 1)) && !(shut(i - WIDE) && shut(i + WIDE)) && !WAYS.some(([a, b]) => door(i + a + b * WIDE) || door(i + 2 * a + 2 * b * WIDE));
  }

  // What a place is proud of: of what is made there by such a work, and stands by the
  // walls of that workshop, whatever no other country makes, if there is any.
  pride(goal, homes) {
    const verb = goal.slice(1), all = answers(goal).filter(type => ![...type.tags].some(tag => tag[0] === '~'));
    // (Of whichever of its workshops: a small one may have had no room for the tool.)
    const made = homes.filter(h => h.works.has(verb)).flatMap(home => all.filter(type => restOf(type).without.includes(home.kind)).map(type => ({ type, offer: this.own(type, home) })))
      .filter(({ offer }) => offer && offer.far < Infinity && offer.way.rule.do === verb), own = made.filter(({ offer }) => offer.way.rule.homed), from = own.length ? own : made;
    return from[this.upto(from.length)] ?? null;
  }

  // The arts of a country that has no village of their craft are shown where the
  // workshops are that know them, in two rows as a village has. (Last of all, so
  // that nothing else moves for it.)
  lone(spot) {
    const homes = this.homes.filter(h => h?.spot === spot), here = ({ region }) => region === spot.region;
    const arts = RULES.filter(r => r.homed && homes.some(h => h.works.has(r.do) && r.at.some(key => this.masters.has(`${r.n} ${h.tools.get(key)?.i}`))));
    return [...new Set(arts.map(r => r.do))].filter(verb => !this.spots.some(s => here(s) && SITES[s.site.kind].craft === verb)).flatMap(verb => [`=${verb}*4`, `=${verb}*4`]);
  }

  // What stands in the open at a place: rows of one thing each, that begin at
  // something (rests.js). Where there is nothing for them to begin at, or no
  // room there, there are none.
  outside(spot, about = this.who(spot, null).about) {
    const { world } = this, { site } = spot, who = this.who(spot, null), had = new Map(), rows = new Map(), homes = about.length ? this.homes.filter(h => h?.spot === spot) : [];
    for (const text of about) {
      const [goal, many = 1] = text.split('*'), one = goal[0] === '?' ? this.choose(goal, who, spot, null, had) : goal[0] === '=' ? this.pride(goal, homes) : { key: goal };
      if (!one) continue;
      let row = null;
      for (const name of restOf(one.type ?? goal).without) {
        if (!rows.has(name)) rows.set(name, rowsBy(world, site, homes, name));
        const all = rows.get(name), laid = name[0] === '^';
        for (let tries = 0; tries < (goal[0] === '=' ? 90 : 24) && all.length && !row; tries++) {
          let run = [];
          for (const at of all[this.upto(all.length)]) {
            if (this.bare(at.i)) run.push(at);
            else if (run.length >= Math.min(many, 2)) break;
            else run = [];
          }
          // (It begins at its thing, not beyond something else. An offering is
          // whole or is not made.)
          if (run.length >= (laid ? 3 : Math.min(many, 2)) && Math.abs(run[0].i % WIDE - run[0].by % WIDE) < 2) row = run.slice(0, many);
        }
        if (row) { Object.assign(row, { laid, name }); break; }
      }
      for (const { i, by } of row ?? []) {
        if (one.key) { this.p.set(i % WIDE, Math.floor(i / WIDE), one.key); continue; }
        // (Offerings are each a different thing; what is stacked is all of one.)
        const other = row.laid && i !== row[0].i && this.choose(goal, who, spot, null, had, 40), next = other && restOf(other.type).without.includes(row.name) ? other : one;
        this.lay(next, spot, i, { home: world.house[by] || undefined, by, condition: { tombs: 'old', ruins: 'broken' }[site.kind] ?? 'new' });
      }
    }
  }

  // What the builders wished for (build.js: pile): all of a kind, or a set of
  // different things. What is by nothing in particular is by its wall. (Where a
  // house was built since, the wish is off.)
  grant({ tiles, goal, by, set }) {
    const { world } = this, all = tiles.map(([x, y]) => y * WIDE + x).filter(i => this.been[i] && !world.thing[i] && (!by || world.house[i] === world.house[by[1] * WIDE + by[0]]));
    if (!all.length) return;
    const spot = this.spotAt(...tiles[0]), had = set ? spot.laid ??= new Map() : new Map(), who = this.who(spot, null), condition = { tombs: 'old', battlefield: 'broken' }[spot.site.kind] ?? 'new';
    let one = this.choose(goal, who, spot, null, had, 40);
    for (const i of all) {
      if (!one) return;
      const from = by ? by[1] * WIDE + by[0] : [1, -1, WIDE, -WIDE].map(d => i + d).find(j => world.groundAt(j).blocks) ?? i;
      this.lay(one, spot, i, { by: from, wished: true, seller: world.thingAt(from)?.key === 'stall', condition });
      if (set) one = this.choose(goal, who, spot, null, had, 40);
    }
  }

  // Carts that broke down on the way, their loads beside them.
  wreck(many) {
    const { world, p } = this, ways = p.ways ?? [];
    for (let tries = 0; tries < 600 && many && ways.length; tries++) {
      const way = ways[this.upto(ways.length)], i = way[4 + this.upto(Math.max(way.length - 8, 1))], x = i % WIDE, y = (i - x) / WIDE;
      if (i === undefined || !this.been[i] || p.site_(x, y) || world.groundAt(i).span) continue;
      const row = [1, -1].map(side => [0, 1, 2, 3, 4].map(k => i + side * WIDE + k)).find(row => row.every(j => this.bare(j)));
      const spot = this.spotAt(way[0] % WIDE, Math.floor(way[0] / WIDE)), one = row && this.choose('?ware', this.who(spot, null), spot, null);
      if (!one) continue;
      const cart = ['?cart.ox', '?cart.wheel'].map(goal => this.choose(goal, this.who(spot, null), spot, null));
      if (cart.some(c => !c) || !cart.every((c, k) => this.lay(c, spot, row[k], { by: row[0], wished: true, condition: 'broken' }))) continue;
      for (const j of row.slice(2)) this.lay(one, spot, j, { by: row[0], wished: true, condition: 'lost' });
      many--;
    }
  }

  // ------------------------------------------------------- the telling of it

  // What can be told of the thing at a tile, in one line of both languages.
  tale(x, y) {
    const good = this.goods.get(y * WIDE + x);
    if (!good) return null;
    const where = i => this.world.place(i % WIDE, Math.floor(i / WIDE)), { lot, condition } = good;
    let raw = lot;
    while (raw.parts) raw = raw.parts[0];
    const [zh, en] = where(raw.at), [zh2, en2] = where(lot.at), [how, said] = { worn: ['旧了。', ' Worn.'], mended: ['补过。', ' Mended.'], lost: ['有人丢了。', ' Somebody lost it.'], old: ['很古老。', ' Very old.'], broken: ['坏了。', ' Broken.'] }[condition] ?? ['', ''];
    return {
      zh: lot.rule ? `${zh}的${raw.word}，${zh2 === zh ? '就地' : zh2}${lot.rule.do}成。${how}` : `${zh}的${raw.word}。${how}`,
      en: lot.rule ? `Of ${raw.en} from ${en}, ${lot.rule.done} ${zh2 === zh ? 'there' : 'at ' + en2}.${said}` : `From ${en}.${said}`,
    };
  }
}
