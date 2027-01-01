// The world and who is in it, one turn at a time. The same seed and moves
// give the same world; `now` (seconds) only dates what happened, for the
// drawing.

const MY_LIFE = 10;
const LONG_AGO = -100;

// How many beginnings of herds there are in a thousand tiles of each country.
const TEEMING = {
  bamboo: 14, jungle: 13, trees: 9, taiga: 7, grass: 6, steppe: 3.4, desert: 5, alpine: 6, loess: 6, tundra: 5, marsh: 15, clear: 16, great: 14, lake: 11, shallow: 9, cool: 12,
  beach: 18, tidal: 26, deep: 2.6, reef: 22, mangrove: 18, rock: 6, hot: 90, paddy: 9,
};
// Which country a ground is; where there are two, some of it is each.
const HOME = {
  water: ['clear'], great: ['clear', 'great'], bay: ['deep'], waterway: ['clear'], estuary: ['clear', 'great'], reservoir: ['lake'], rapids: ['cool'], brook: ['shallow', 'cool'], ravine: ['cool'], gully: ['loess'], alkali: ['desert'], islet: ['marsh'], sand: ['shallow', 'grass'], clay: ['grass'],
  dune: ['desert'], scree: ['rock'], litter: ['green'],
  cliff: ['rock'], hotspring: ['hot'], ...Object.fromEntries(['grass', 'moss', 'soil', 'snow', 'slope', 'hill', 'ridgeway', 'valley'].map(g => [g, ['green']])),
};
// And who may be met there: [how many in a thousand tiles, among whom].
const ROAMED = { trees: [0.7, 'wild'], bamboo: [0.8, 'wild'], jungle: [0.7, 'wild'], taiga: [0.4, 'wild'], alpine: [0.6, 'wild'], steppe: [0.5, 'steppe'], desert: [0.35, 'desert'], beach: [2.5, 'coast'], tidal: [2, 'coast'], sand: [5, 'shore'], clay: [5, 'shore'], rock: [0.1, 'peak'] };


// What can be done to those beside me, and its colour.
const VERBS = { 打: toned_(noun('打'), 'foe'), 问: toned_(noun('问'), 'friend'), 看: toned_(noun('看'), 'gear') };
// What stops feet, by the number of a ground or a thing.
const SHUTS = { ground: Uint8Array.from(GROUNDS, g => g.blocks ? 1 : 0), thing: Uint8Array.from(THINGS, t => t?.blocks ? 1 : 0) };

class World {
  constructor(seed) {
    const size = WIDE * HIGH;
    Object.assign(this, {
      seed, drawn: 0, turn: 0, night: 0, open_: false, lifted: false,
      ground: new Uint8Array(size), thing: new Uint16Array(size), house: new Uint16Array(size), blood: new Uint8Array(size),
      style: new Uint8Array(size), slope: new Uint8Array(size), styles: [null],
      tall: new Float32Array(size), relief: new Uint8Array(size).fill(128), depth: new Uint8Array(size),
      visible: new Uint8Array(size), known: new Uint8Array(size),
      actors: [], at: new Map(), log: [], unsaid: [], mused: -99, pops: [], met: new Set(), been: new Set(),
    });
    this.land = makeLand(seed, (x, y, ground, thing) => this.put(x, y, ground, thing));
    this.places = new Places(this, this.land);
    // I set out from a village that is not cut off from the city.
    const city = this.places.sites[0];
    this.places.doorsteps(city.gate);
    const joined = this.joined(...city.gate), begin = [...this.places.sites.filter(s => s.kind === 'village'), city], reached = s => { const [u, v] = this.near(s.mx, s.my); return joined[v * WIDE + u]; };
    this.lives = new Lives(this, begin.find(reached) ?? city);
    const starts = begin.map(s => this.near(s.mx, s.my));
    const [x, y] = starts.find(([u, v]) => joined[v * WIDE + u]) ?? starts.at(-1);
    this.libraries();
    this.wild();
    this.wise();
    // Whoever a wall or a tree was built upon is not there after all.
    this.leave(a => !this.open(a.who, a.x, a.y) || (a.x === x && a.y === y));
    this.me = this.arrive('me', x, y);
    this.actors.splice(this.actors.indexOf(this.me), 1);
    this.actors.unshift(this.me);
    this.lamp = this.lamps();
    this.shape();
    this.look();
    if (QUOTES.start.start) this.say(0, recite(QUOTES.start.start));
  }

  random() { return chance(this.seed, 99, this.drawn++); }
  pick(list) { return list[Math.floor(this.random() * list.length)]; }

  groundAt(i) { return GROUNDS[this.ground[i]]; }
  thingAt(i) { return THINGS[this.thing[i]]; }
  // A tile: what its ground and the thing on it are called, and what they are.
  tile(x, y) {
    if (x < 0 || y < 0 || x >= WIDE || y >= HIGH) return undefined;
    const i = y * WIDE + x, is = this.groundAt(i), on = SHOWN_AS[this.thing[i]];
    return { ground: is.key, is, thing: on?.key ?? null, on, house: this.house[i] };
  }
  // Ground (or what was there), what stands on it, and the house it is in.
  put(x, y, ground, thing = null, house) {
    if (x < 0 || y < 0 || x >= WIDE || y >= HIGH) return;
    const i = y * WIDE + x;
    if (ground) (this.ground[i] = GROUND[ground].n, this.house[i] = house ?? 0);
    this.thing[i] = THING[thing]?.n ?? 0;
  }

  arrive(who, x, y) {
    if (!this.open(who, x, y) || this.standing(x, y)) return null;
    const a = { who, x, y, home: [x, y], from: [x, y], moved: LONG_AGO, struck: null, hurt: LONG_AGO, life: WHO[who].life ?? MY_LIFE };
    this.actors.push(a);
    this.at.set(y * WIDE + x, a);
    return a;
  }

  // Whoever is of such a sort is here no more.
  leave(sort) {
    this.actors = this.actors.filter(a => {
      if (!sort(a)) return true;
      if (this.standing(a.x, a.y) === a) this.at.delete(a.y * WIDE + a.x);
      return false;
    });
  }

  // The nearest tile to one that can be stood on.
  near(x, y) {
    for (let r = 0; r < 20; r++) for (let v = y - r; v <= y + r; v++) for (let u = x - r; u <= x + r; u++) {
      if (Math.max(Math.abs(u - x), Math.abs(v - y)) === r && this.open('me', u, v)) return [u, v];
    }
    return [x, y];
  }

  // Where feet can go from a tile, stairs and all; or, not going `over` a stair,
  // only where they come who are at its other end when they step on it.
  joined(x, y, over = true, { links } = this.places) {
    const { ground, thing } = this, been = new Uint8Array(WIDE * HIGH), next = new Int32Array(WIDE * HIGH);
    let many = 0;
    const visit = i => { if (!been[i] && !SHUTS.ground[ground[i]] && !SHUTS.thing[thing[i]]) (been[i] = 1, next[many++] = i); };
    been[next[many++] = y * WIDE + x] = 1;
    for (let k = 0; k < many; k++) {
      const i = next[k], u = i % WIDE, way = links.get(i);
      if (over || !way) {
        if (u < WIDE - 1) visit(i + 1);
        if (u > 0) visit(i - 1);
        if (i + WIDE < been.length) visit(i + WIDE);
        if (i >= WIDE) visit(i - WIDE);
      }
      if (way) visit(way[1] * WIDE + way[0]);
    }
    return been;
  }

  // Settles a kind of creature about a tile: one leads, and the rest keep near.
  settle({ key, many }, x, y) {
    const lead = this.arrive(key, x, y), n = many > 1 ? 1 + Math.round((many - 1) * (0.6 + 0.8 * chance(this.seed, 52, x, y))) : 1;
    for (let i = 1; lead && i < n; i++) {
      const h = hash(this.seed, 53 + i, x, y), a = this.arrive(key, x + (h & 255) % 7 - 3, y + (h >>> 8 & 255) % 7 - 3);
      if (a) a.lead = lead;
    }
    return lead;
  }

  // The country a tile is, for what lives there.
  country(x, y) {
    const i = y * WIDE + x, on = this.groundAt(i).key, homes = HOME[on] ?? [on], warm = this.land.warmth[i];
    let home = homes[hash(this.seed, 54, x >> 3, y >> 3) % homes.length];
    if (on === 'shallow' && warm > 0.7 && this.land.toSea[i] < 3) home = hash(this.seed, 55, x >> 2, y >> 2) & 1 ? 'mangrove' : 'shallow';
    if (home !== 'green') return home;
    let by = null;
    for (const [dx, dy] of WAYS) {
      const u = x + 2 * dx, v = y + 2 * dy, one = u < 0 || v < 0 || u >= WIDE || v >= HIGH ? null : this.thingAt(v * WIDE + u);
      if (one?.tree) { by = one.key; break; }
    }
    if (on === 'snow') return by || warm > 0.06 ? 'taiga' : 'tundra';
    return by === 'bamboo' ? 'bamboo' : by ? (warm > 0.66 ? 'jungle' : 'trees') : 'grass';
  }

  wild() {
    const towns = this.places.sites.filter(s => !s.under && !['cave', 'battlefield', 'ruins', 'hermitage', 'lodge', 'mill'].includes(s.kind));
    // The most that could be met on each kind of ground, whichever country it is of:
    // most tiles have nobody, and need no more looking into.
    const kinds = { green: ['taiga', 'tundra', 'bamboo', 'jungle', 'trees', 'grass'], shallow: ['shallow', 'mangrove'] }, homes = GROUNDS.map(g => (HOME[g.key] ?? [g.key]).flatMap(h => kinds[h] ?? [h]));
    // (In parts of 65536, as they are drawn.)
    const beasts = Float64Array.from(homes, all => 65.536 * Math.max(...all.map(h => TEEMING[h] ?? 0))), folks = Float64Array.from(homes, (all, n) => 65.536 * (ROAMED[GROUNDS[n].key]?.[0] ?? Math.max(...all.map(h => ROAMED[h]?.[0] ?? 0))));
    const { seed, ground: on, thing, house } = this, some = [];
    for (let y = 0, i = 0; y < DEEP; y++) for (let x = 0; x < WIDE; x++, i++) {
      if (thing[i] || house[i]) continue;
      const h = hash(seed, 51, x, y);
      if ((h & 0xffff) < beasts[on[i]] || (h >>> 16) < folks[on[i]]) some.push(i, h);
    }
    for (let k = 0; k < some.length; k += 2) {
      const i = some[k], h = some[k + 1], x = i % WIDE, y = (i - x) / WIDE, c = (h & 0xffff) / 65.536, d = (h >>> 16) / 65.536;
      const home = this.country(x, y), ground = this.groundAt(i).key, [often, folk] = ROAMED[ground] ?? ROAMED[home] ?? [0];
      if (c >= (TEEMING[home] ?? 0) && d >= often) continue;
      // (Nobody is born among the houses but what lives in the fields.)
      if (home !== 'paddy' && towns.some(s => x > s.x - 3 && x < s.x + s.w + 3 && y > s.y - 3 && y < s.y + s.h + 3)) continue;
      if (c < (TEEMING[home] ?? 0) && FAUNA[home]) this.settle(drawn_(FAUNA[home], chance(this.seed, 57, x, y)), x, y);
      else if (d < often) this.settle(drawn_(FOLK[folk], chance(this.seed, 58, x, y)), x, y);
    }
  }

  // Every village and town has a library: a small house near its middle, under a roof of
  // its own, with bookcases along the walls. (It is made of a house that is there, after
  // all the rest, and of one that nothing elsewhere was made in: so the land, the other
  // houses and the history of every thing are as they would be.)
  libraries() {
    const { places, lives: { goods } } = this, workshops = new Set(), makers = ({ at, parts = [] }, in_) => { if (this.house[at] !== in_) workshops.add(this.house[at]); for (const part of parts) makers(part, in_); };
    for (const [i, { lot }] of goods) makers(lot, this.house[i]);
    const beside = [...WAYS, [1, 1], [1, -1], [-1, 1], [-1, -1]];
    for (const s of places.sites) if (['village', 'town', 'capital', 'harbour'].includes(s.kind)) {
      const far = h => Math.hypot(h.x + h.w / 2 - s.mx, h.y + h.h / 2 - s.my) + 0.3 * h.w * h.h;
      const all = places.houses.map((h, id) => ({ h, id })).filter(({ h, id }) => h && !workshops.has(id) && h.w > 4 && h.h > 4 && h.x >= s.x && h.y >= s.y && h.x + h.w <= s.x + s.w && h.y + h.h <= s.y + s.h);
      // (In a town nobody has a house but by his trade: one goes that can be spared.)
      const kept = ['court', 'yamen', 'gaol', 'godhouse', 'ancestors', 'inn', 'library'], some = [...['home', 'manor', 'dicehouse', 'gambling', 'umbrellas', 'hatter', 'warehouse'].map(kind => all.filter(({ h }) => h.kind === kind)), all.filter(({ h }) => !kept.includes(h.kind))].find(l => l.length);
      if (!some) continue;
      const { h, id } = some.reduce((a, b) => far(b.h) < far(a.h) ? b : a), mine = (x, y) => this.house[y * WIDE + x] === id, doors = [], rooms = [];
      for (let y = h.y; y < h.y + h.h; y++) for (let x = h.x; x < h.x + h.w; x++) if (mine(x, y)) {
        const i = y * WIDE + x;
        if (this.thingAt(i)?.key === 'door') doors.push([x, y]);
        else if (!this.groundAt(i).blocks) (rooms.push([x, y]), this.thing[i] = 0, goods.delete(i));
      }
      Object.assign(h, { kind: 'library', roof: 'gilded' });
      // (What the household had set out by its walls goes with it.)
      for (const [i, { by }] of goods) if (by !== undefined && this.house[by] === id && !this.house[i]) (this.thing[i] = 0, goods.delete(i));
      this.leave(a => mine(a.x, a.y));
      const wall = (x, y) => !mine(x, y) || this.groundAt(y * WIDE + x).blocks, way = (x, y) => doors.some(([u, v]) => Math.abs(u - x) + Math.abs(v - y) < 3 && (u === x || v === y));
      for (const [x, y] of rooms) if (!way(x, y) && beside.some(([a, b]) => wall(x + a, y + b))) this.put(x, y, null, '书柜');
      const free = rooms.filter(([x, y]) => this.open('scholar', x, y));
      if (free.length > 2) this.arrive('scholar', ...free[hash(this.seed, 69, h.x, h.y) % free.length]);
    }
  }

  // Whoever has something to teach is met in every village and on the roads. (By
  // dice of their own, after all the rest: nothing else is moved for them. One in
  // each village tells stories.)
  wise() {
    const { seed, places } = this, who = (x, y) => drawn_(FOLK.wise, chance(seed, 64, x, y)).key;
    for (const s of places.sites) if (s.kind === 'village') {
      for (let n = 0, left = 5; n < 400 && left; n++) {
        const x = s.x + Math.floor(chance(seed, 65, s.x + n, s.y) * s.w), y = s.y + Math.floor(chance(seed, 66, s.x + n, s.y) * s.h), t = this.tile(x, y);
        if (['road', 'bridge'].includes(t.ground) && !t.house && this.arrive(left === 5 ? '说' : who(x, y), x, y)) left--;
      }
    }
    for (const i of new Set(places.ways.flat())) {
      const x = i % WIDE, y = Math.floor(i / WIDE);
      if (chance(seed, 67, x, y) < 0.035 / Math.sqrt(places.use[i]) && !places.site_(x, y)) this.arrive(who(x, y), x, y);
    }
  }

  // How the world stands to the light: which way the land leans, how tall each
  // tile is (in tiles, for its shadow; roofs have theirs already), and how
  // far from the shore water is.
  shape() {
    const { land, relief, tall, depth, ground } = this, { height, foot, top } = land;
    // (Small bumps would only be noise: the land is smoothed first.)
    const smooth = new Float32Array(height.length);
    for (let y = 0, i = 0; y < DEEP; y++) for (let x = 0; x < WIDE; x++, i++) {
      const l = x ? 1 : 0, r = x < WIDE - 1 ? 1 : 0, u = y ? WIDE : 0, d = y < DEEP - 1 ? WIDE : 0;
      smooth[i] = (2.5 * height[i] + 1.5 * (height[i - l] + height[i + r] + height[i - u] + height[i + d]) + 0.5 * (height[i - u - l] + height[i - u + r] + height[i + d - l] + height[i + d + r])) / 10.5;
    }
    const steep = 9 / (top - foot), at = (x, y) => smooth[clamp(y, 0, DEEP - 1) * WIDE + clamp(x, 0, WIDE - 1)];
    const far = new Uint8Array(ground.length).fill(9);
    let edge = [];
    for (let i = 0; i < ground.length; i++) {
      const x = i % WIDE, y = (i - x) / WIDE, what = this.thingAt(i), g = this.groundAt(i);
      if (!g.wet || g.span) (far[i] = 0, edge.push(i));
      if (y >= DEEP) continue;
      // The light comes from the north-west, as on a painted map.
      const dx = (at(x + 1, y) - at(x - 1, y)) * steep, dy = (at(x, y + 1) - at(x, y - 1)) * steep;
      relief[i] = clamp(0.5 + 0.5 * (dx * 0.8 + dy * 0.6) / Math.hypot(1, dx, dy) * 1.25, 0, 1) * 255;
      const rise = g.rises ? 7 * clamp((smooth[i] - foot) / (top - foot), 0, 1.4) : 0;
      tall[i] = Math.max(tall[i], rise + (what?.tree ? 1.3 : what?.hides ? 3 : what?.blocks ? 0.7 : 0), g.high ?? 0);
    }
    for (let d = 1; d < 9; d++) {
      const next = [];
      for (const i of edge) for (const j of [i - 1, i + 1, i - WIDE, i + WIDE]) if (far[j] === 9) (far[j] = d, next.push(j));
      edge = next;
    }
    for (let i = 0; i < far.length; i++) depth[i] = far[i] * 28;
  }

  // Lamplight on each tile, 0 to 1; walls stop it.
  lamps() {
    const lamp = new Float32Array(WIDE * HIGH);
    const clear = (x0, y0, x1, y1) => {
      const steps = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0));
      for (let i = 1; i < steps; i++) {
        const j = Math.round(lerp(y0, y1, i / steps)) * WIDE + Math.round(lerp(x0, x1, i / steps));
        if (this.groundAt(j).hides) return false;
      }
      return true;
    };
    for (let i = 0; i < lamp.length; i++) {
      const reach = this.thingAt(i)?.shines ?? this.groundAt(i).shines;
      if (!reach) continue;
      const x = i % WIDE, y = Math.floor(i / WIDE), r = Math.ceil(reach);
      for (let v = Math.max(y - r, 0); v <= Math.min(y + r, HIGH - 1); v++) for (let u = Math.max(x - r, 0); u <= Math.min(x + r, WIDE - 1); u++) {
        const near = 1 - Math.hypot(u - x, v - y) / reach;
        if (near <= 0 || !clear(x, y, u, v)) continue;
        lamp[v * WIDE + u] = 1 - (1 - lamp[v * WIDE + u]) * (1 - near * near);
      }
    }
    return lamp;
  }

  // The roof over a tile, if one hides it: that of a house I am not in.
  roof(x, y) {
    const i = y * WIDE + x, id = this.house[i];
    if (!id || this.lifted || this.thingAt(i)?.key === 'door' || (!this.open_ && id === this.house[this.me.y * WIDE + this.me.x])) return null;
    // The front of a house, its south wall, is seen under the eaves, and every
    // other pace of it is a window.
    const { roof, x: left, grand } = this.places.houses[id], door = j => this.house[j] === id && this.thingAt(j)?.key === 'door';
    if (this.house[i + WIDE] !== id && this.slope[i] !== SLOPE.crest) {
      // (Verses hang on both sides of a great door.)
      if (grand && (door(i - 1) || door(i + 1))) return 'couplet';
      return (x - left) % 2 ? 'window' : this.groundAt(i).key;
    }
    // Over it is a name in gold; and dragons bite the ends of the ridge.
    if (grand && door(i + WIDE) && this.house[i + 2 * WIDE] !== id && !(door(i + WIDE - 1) !== door(i + WIDE + 1))) return 'plaque';
    if (this.slope[i] !== SLOPE.crest) return roof;
    const on = k => this.slope[i + k] === SLOPE.crest;
    return grand && on(-1) !== on(1) && on(on(1) ? 2 : -2) && this.slope[i - WIDE] !== SLOPE.crest && this.slope[i + WIDE] !== SLOPE.crest ? 'finial' : 'ridge';
  }
  under(y) { return y >= DEEP; }

  hides(x, y) {
    if (x < 0 || y < 0 || x >= WIDE || y >= HIGH) return true;
    const i = y * WIDE + x;
    return !!this.groundAt(i).hides || !!this.thingAt(i)?.hides;
  }
  sees(x, y) { return x >= 0 && y >= 0 && x < WIDE && y < HIGH && (this.open_ || this.visible[y * WIDE + x] === 1); }
  knows(x, y) { return x >= 0 && y >= 0 && x < WIDE && y < HIGH && (this.open_ || this.known[y * WIDE + x] === 1); }

  // What I see from where I stand: far by day, near by night but for what a
  // lamp lights. A house is seen whole when any of it is.
  look(night = this.night) {
    const { me, visible, known, lamp } = this;
    this.night = night;
    visible.fill(0);
    const reach = this.under(me.y) ? 7 : lerp(30, 8, night), houses = new Set();
    lookAround(me.x, me.y, 32, (x, y) => this.hides(x, y), (x, y) => {
      if (x < 0 || y < 0 || x >= WIDE || y >= HIGH) return;
      const i = y * WIDE + x;
      if (Math.hypot(x - me.x, y - me.y) > reach && lamp[i] < 0.12) return;
      visible[i] = known[i] = 1;
      if (this.house[i] && this.roof(x, y)) houses.add(this.house[i]);
    });
    for (const id of houses) {
      const h = this.places.houses[id];
      for (let y = h.y; y < h.y + h.h; y++) for (let x = h.x; x < h.x + h.w; x++) if (this.house[y * WIDE + x] === id) visible[y * WIDE + x] = known[y * WIDE + x] = 1;
    }
  }

  say(now, line) { this.log.push({ when: now, ...line }); }
  standing(x, y) { return this.at.get(y * WIDE + x); }

  // Whether `who` can be there: what swims in deep water, birds
  // anywhere under the sky, the rest on land.
  open(who, x, y) {
    if (x < 0 || y < 0 || x >= WIDE || y >= HIGH) return false;
    const i = y * WIDE + x, g = this.groundAt(i), t = this.thingAt(i);
    // (Birds go over water and trees, not through walls or under the ground.)
    if (WHO[who].flies) return y < DEEP && !this.house[i] && !g.hides;
    return !t?.blocks && (WHO[who].swims ? !!g.wet && !!g.blocks : !g.blocks);
  }

  // Whoever I pass says what such people say, once.
  greet(one, now) { if (!one.said && KIND_OF_SPEAKER[one.who]) this.tell(one, now); }
  // People always have something more to say.
  tell(one, now) {
    const all = sayings(one.who, hash(this.seed, 88, ...one.home)), n = one.said ?? 0;
    one.said = n + 1;
    this.say(now, { ...recite(all[n % all.length], WHO[one.who]), by: one });
  }

  // Everyone on the eight tiles beside me that I can see, and what is done to
  // such a one.
  beside() {
    const { me } = this, all = [];
    for (let y = me.y - 1; y <= me.y + 1; y++) for (let x = me.x - 1; x <= me.x + 1; x++) {
      const one = this.standing(x, y);
      if (one && one !== me && one.life > 0 && this.sees(x, y)) all.push({ x, y, one, what: this.seen(x, y), verb: hostile(one.who) ? '打' : talks(one) ? '问' : '看' });
    }
    return all;
  }

  // I strike a foe beside me, whichever way he stands. It takes my turn.
  hit(one, now) {
    this.strike(this.me, one, now);
    this.go(0, 0, now);
  }

  // I talk to someone, which takes my turn.
  talk(one, now) {
    one.spoke = this.turn;
    this.tell(one, now);
    this.go(0, 0, now);
  }

  // I step, or strike the foe who stands there (a friend changes places with
  // me); then everyone near takes a turn. False when the way is blocked.
  go(dx, dy, now) {
    const { me } = this, x = me.x + dx, y = me.y + dy;
    if (dx || dy) {
      const other = this.standing(x, y);
      if (other && hostile(other.who)) this.strike(me, other, now);
      else if (other && !this.open(other.who, me.x, me.y)) return false;
      else if (!this.open('me', x, y)) return false;
      else {
        if (other) (this.walk(other, me.x, me.y, now), this.greet(other, now));
        this.walk(me, x, y, now);
        // A cave mouth or a stair leads on.
        const way = this.places.links.get(y * WIDE + x);
        if (way) {
          this.leave(a => a === this.standing(...way));
          this.walk(me, ...way, now);
          me.from = way;
        }
      }
    }
    this.look();
    const site = this.site();
    if (site && !this.been.has(site)) {
      this.been.add(site);
      this.say(now, arrive(site));
      this.unsaid = [saidOf(site), QUOTES.trades[site.trade]].filter(Boolean);
    } else if (!site && !this.under(me.y)) {
      // The first time in each kind of country, what has been said of it.
      const { zh } = this.place();
      if (QUOTES.land[zh] && !this.been.has(zh)) (this.been.add(zh), this.unsaid = [QUOTES.land[zh]]);
    }
    this.muse(now);
    this.turn++;
    if (this.turn % 12 === 0 && me.life < MY_LIFE) me.life++;
    this.live(now, me.x, me.y);
    return true;
  }

  // What there is to say of a place is said one thing at a time, and never with
  // a foe about.
  muse(now) {
    const { me } = this;
    if (!this.unsaid.length || this.turn - this.mused < 14 || this.foes().some(f => Math.hypot(f.x - me.x, f.y - me.y) < 9)) return;
    this.mused = this.turn;
    this.say(now, recite(this.unsaid.shift()));
  }

  // My steps to a tile over what I know of the land, or to as near it as feet
  // can come; onto a foe only from beside it. Stairs are not taken on the way.
  wayTo(x, y) {
    const { me } = this, other = this.sees(x, y) && this.standing(x, y), start = me.y * WIDE + me.x, goal = y * WIDE + x;
    if (other && other !== me && hostile(other.who) && Math.abs(x - me.x) + Math.abs(y - me.y) === 1) return [[x, y]];
    const off = i => Math.hypot(i % WIDE - x, Math.floor(i / WIDE) - y);
    let best = start;
    const back = flood(start, i => { if (off(i) < off(best)) best = i; return i === goal; }, (u, v, j, so) => {
      const one = this.sees(u, v) && this.standing(u, v);
      return so < 9000 && this.open('me', u, v) && this.knows(u, v) && !(one && one !== me && hostile(one.who)) && (j === goal || !this.places.links.has(j));
    });
    const steps = [];
    for (let i = best; i !== start; i = back.get(i)) steps.push([i % WIDE, Math.floor(i / WIDE)]);
    return steps.reverse();
  }
  // The foes in my sight.
  foes() { return this.actors.filter(a => a !== this.me && a.life > 0 && hostile(a.who) && this.sees(a.x, a.y)); }

  // Everyone within reach of a place takes a turn.
  live(now, x, y) {
    const near = this.actors.filter(a => a !== this.me && a.life > 0 && Math.abs(a.x - x) < 44 && Math.abs(a.y - y) < 34);
    this.hunters = near.filter(a => WHO[a.who].hunts);
    this.prey = near.filter(a => WHO[a.who].shy);
    for (const a of near) if (a.life > 0) this.think(a, now);
  }

  walk(a, x, y, now) {
    if (this.at.get(a.y * WIDE + a.x) === a) this.at.delete(a.y * WIDE + a.x);
    a.from = [a.x, a.y];
    [a.x, a.y, a.moved] = [x, y, now];
    this.at.set(y * WIDE + x, a);
  }

  strike(a, b, now) {
    const mine = a === this.me;
    const deed = this.pick(mine ? [DEED.slash, DEED.stab] : a.who === 'bandit' ? [DEED.slash, DEED.stab] : [DEED.bite, DEED.claw]);
    const harm = 1 + Math.floor(this.random() * (mine ? 3 : 2));
    this.say(now, strike(a.who, deed, b.who, mine ? GEAR.sword : null));
    this.pops.push({ x: b.x, y: b.y, when: now, harm, mine: b === this.me });
    a.struck = { when: now, x: b.x, y: b.y };
    b.hurt = now;
    // (I cannot die yet: there is no game to lose so far.)
    b.life = Math.max(b.life - harm, b === this.me ? 1 : 0);
    if (harm > 1) this.blood[b.y * WIDE + b.x] = 1;
    if (!b.life) (this.at.delete(b.y * WIDE + b.x), this.say(now, death(b.who)));
  }

  think(a, now) {
    const dx = this.me.x - a.x, dy = this.me.y - a.y, far = Math.max(Math.abs(dx), Math.abs(dy));
    const met = !this.open_ && this.sees(a.x, a.y) && !this.roof(a.x, a.y);
    if (met && far <= 8 && a !== this.me && !this.met.has(a.who)) {
      this.met.add(a.who);
      this.say(now, sight(a.who));
    }
    let step = null;
    // (Sight goes both ways.)
    if (hostile(a.who) && met && far <= 8) {
      if (Math.abs(dx) + Math.abs(dy) === 1) return this.strike(a, this.me, now);
      step = this.way([a.x, a.y], [this.me.x, this.me.y]);
    }
    const nearest = (list, reach) => {
      let best = null, top = reach + 1;
      for (const b of list) { const d = Math.max(Math.abs(b.x - a.x), Math.abs(b.y - a.y)); if (d < top && b !== a && b.life > 0) [best, top] = [b, d]; }
      return best;
    };
    if (!step && WHO[a.who].shy) {
      // What is shy runs from what hunts it, and from me.
      const feared = nearest(this.hunters, 5) ?? (met && far <= 4 ? this.me : null);
      if (feared) {
        const [dx, dy] = [a.x - feared.x, a.y - feared.y], away = Math.abs(dx) >= Math.abs(dy) ? [[Math.sign(dx) || 1, 0], [0, Math.sign(dy) || 1]] : [[0, Math.sign(dy) || 1], [Math.sign(dx) || 1, 0]];
        step = away.find(([u, v]) => this.open(a.who, a.x + u, a.y + v) && !this.standing(a.x + u, a.y + v)) ?? null;
      }
    }
    if (!step && WHO[a.who].hunts && !a.fed && this.random() < 0.6) {
      const prey = nearest(this.prey, 6);
      if (prey) {
        const [dx, dy] = [prey.x - a.x, prey.y - a.y];
        if (Math.abs(dx) + Math.abs(dy) === 1) {
          a.struck = { when: now, x: prey.x, y: prey.y };
          prey.hurt = now;
          if ((prey.life -= 2) <= 0) (this.at.delete(prey.y * WIDE + prey.x), this.blood[prey.y * WIDE + prey.x] = 1, a.fed = true);
          return;
        }
        step = Math.abs(dx) >= Math.abs(dy) ? [Math.sign(dx), 0] : [0, Math.sign(dy)];
      }
    }
    // A herd keeps by the one that leads it.
    if (!step && a.lead?.life > 0 && Math.max(Math.abs(a.lead.x - a.x), Math.abs(a.lead.y - a.y)) > 4 && this.random() < 0.6) {
      const [dx, dy] = [a.lead.x - a.x, a.lead.y - a.y];
      step = Math.abs(dx) >= Math.abs(dy) ? [Math.sign(dx), 0] : [0, Math.sign(dy)];
    }
    if (!step) {
      // (Nobody walks off in the middle of a talk.)
      if (this.turn - a.spoke < 5) return;
      if (this.random() > (WHO[a.who].still ?? 0.2)) return;
      step = this.pick(WAYS);
      // Nobody strays far from where they belong.
      if (Math.abs(a.x + step[0] - a.home[0]) > 9 || Math.abs(a.y + step[1] - a.home[1]) > 9) return;
    }
    const x = a.x + step[0], y = a.y + step[1];
    if (this.thingAt(y * WIDE + x)?.key === 'gate' && WHO[a.who].herd) return;
    if (this.open(a.who, x, y) && !this.standing(x, y) && !this.places.links.has(y * WIDE + x)) this.walk(a, x, y, now);
  }

  // The first step of a shortest way over land from one tile to another near
  // it, or none (searched from its end, so that the start is met from the
  // step).
  way(from, to) {
    const end = from[1] * WIDE + from[0], step = flood(to[1] * WIDE + to[0], i => i === end, (u, v, j, so) => j === end || (so <= 900 && this.open('me', u, v))).get(end);
    return step === undefined ? null : [step % WIDE - from[0], Math.floor(step / WIDE) - from[1]];
  }

  // What I see at a tile or remember there, for the card.
  seen(x, y) {
    if (!this.knows(x, y)) return null;
    const roof = this.roof(x, y), t = this.tile(x, y);
    if (roof) return { noun: KIND_OF[drawnAs(this.seed, roof, x, y)] ?? GROUND[roof], tone: 'plain' };
    const a = this.sees(x, y) && this.standing(x, y);
    if (a) return { glyph: WHO[a.who].glyph, noun: WHO[a.who], tone: WHO[a.who].tone };
    // (A mountain may be a 岭 or a 嶂: the card tells of the one that is seen.)
    return { noun: this.thingAt(y * WIDE + x) ?? KIND_OF[drawnAs(this.seed, t.ground, x, y)] ?? t.is, tone: 'plain', glyph: t.on?.zh ?? drawnAs(this.seed, t.ground, x, y), tale: () => this.lives.tale(x, y), read: READ.has(t.thing) ? hash(this.seed, 68, x, y) : null };
  }

  // The place that a tile is in, if it has a name.
  site(x = this.me.x, y = this.me.y) {
    return this.places.sites.find(s => x >= s.x && y >= s.y && x < s.x + s.w && y < s.y + s.h && !!s.under === this.under(y));
  }
  // What it is called there, as a noun: by its name, or by what grows about.
  place(x = this.me.x, y = this.me.y) {
    const site = this.site(x, y), house = CALLED[this.places.houses[this.house[y * WIDE + x]]?.kind];
    if (house) return house;
    if (site) return site;
    const mark = this.places.marks.find(m => x >= m.x - 1 && y >= m.y - 1 && x <= m.x + m.w && y <= m.y + m.h);
    if (mark) return mark;
    const wonder = !this.under(y) && this.land.wonders.find(w => Math.hypot(w.at[0] - x, w.at[1] - y) < (w.radius ?? (w.name === 'volcano' ? 16 : 7)));
    if (wonder) return wonder.label ?? { volcano: noun('火山'), hot: noun('温泉'), oasis: noun('绿洲') }[wonder.name];
    for (let v = y - 4; v <= y + 4; v++) for (let u = x - 4; u <= x + 4; u++) if (!this.under(y) && this.tile(u, v)?.ground === 'rampart') return noun('长城');
    for (let v = y - 4; v <= y + 4; v++) for (let u = x - 5; u <= x + 5; u++) if (this.tile(u, v)?.ground === 'waterway') return noun('大运河');
    const count = {};
    for (let v = y - 6; v <= y + 6; v += 2) for (let u = x - 8; u <= x + 8; u += 2) {
      const t = this.tile(u, v);
      if (!t) continue;
      if (t.on?.tree) count[t.thing] = (count[t.thing] ?? 0) + 9;
      count[t.ground] = (count[t.ground] ?? 0) + 1;
    }
    const most = Object.entries(count).sort((a, b) => b[1] - a[1])[0]?.[0];
    return THING[most] ? compound(THING[most].zh, '林') : GROUND[most]?.called ?? noun('野外');
  }
}
