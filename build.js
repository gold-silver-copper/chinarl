// The tools that places are built with: houses of any plan with roofs that
// follow it, land divided among houses, and one rule of topology that keeps
// every way open.

// What is in a house of each kind, who lives there, and what is over it.
const HOUSES = {
  home: { has: ['bed', 'table', 'stove', 'jar', 'chest', 'bench'], who: ['farmer', 'woman', 'child', 'elder'], roof: ['tiles', 'thatch', 'thatch'] },
  manor: { has: ['bed', 'screen', 'table', 'bench', 'book', 'chest', 'shelf'], who: ['scholar', 'woman', 'child'], roof: ['tiles'] },
  inn: { has: ['table', 'bench', 'wine', 'table', 'bench', 'wine', 'stove', 'bed'], who: ['merchant', 'swordsman', 'beggar'], roof: ['tiles'] },
  smithy: { has: ['forge', 'anvil', 'sword', 'chest', 'jar'], who: ['smith'], roof: ['tiles'] },
  shop: { has: ['shelf', 'shelf', 'cloth', 'table', 'jar'], who: ['merchant', 'woman'], roof: ['tiles'] },
  healer: { has: ['medicine', 'medicine', 'shelf', 'table', 'bed'], who: ['healer'], roof: ['tiles'] },
  school: { has: ['book', 'book', 'table', 'bench', 'mat', 'mat'], who: ['scholar', 'child', 'child'], roof: ['tiles'] },
  weaver: { has: ['loom', 'loom', 'cloth', 'cloth'], who: ['woman', 'woman'], roof: ['thatch'] },
  barn: { has: ['hay', 'hay', 'hay', 'mill'], who: ['cat', 'farmer'], roof: ['thatch'] },
  barracks: { has: ['bed', 'bed', 'bed', 'bed', 'sword', 'chest'], who: ['soldier', 'soldier'], roof: ['tiles'] },
  armory: { has: ['sword', 'sword', 'sword', 'chest', 'anvil'], who: ['disciple'], roof: ['gilded'] },
  cells: { has: ['bed', 'bed', 'mat', 'mat', 'book'], who: ['monk'], roof: ['gilded'] },
  library: { has: ['scripture', 'scripture', 'scripture', 'book', 'table'], who: ['monk'], roof: ['gilded'] },
  den: { has: ['bed', 'wine', 'wine', 'chest', 'table'], who: ['bandit', 'bandit'], roof: ['thatch'] },
};

// Which way a piece of roof falls.
const SLOPE = { crest: 1, north: 2, south: 3, west: 4, east: 5 };

class Builder {
  constructor(world, land) {
    Object.assign(this, { world, land, houses: [null], drawn: 0, paint: 0, stream: false });
  }

  random() { return chance(this.world.seed, 71, this.drawn++); }
  upto(n) { return Math.floor(this.random() * n); }
  pick(list) { return list[this.upto(list.length)]; }
  shuffled(list) {
    const out = [...list];
    for (let i = out.length - 1; i > 0; i--) { const j = this.upto(i + 1); [out[i], out[j]] = [out[j], out[i]]; }
    return out;
  }

  summed(is) {
    const all = new Int32Array((WIDE + 1) * (DEEP + 1));
    for (let y = 0; y < DEEP; y++) for (let x = 0, row = 0; x < WIDE; x++) {
      row += is(y * WIDE + x) ? 1 : 0;
      all[(y + 1) * (WIDE + 1) + x + 1] = all[y * (WIDE + 1) + x + 1] + row;
    }
    return all;
  }
  sum(name, x, y, w, h) {
    const x0 = clamp(x, 0, WIDE), x1 = clamp(x + w, 0, WIDE), y0 = clamp(y, 0, DEEP), y1 = clamp(y + h, 0, DEEP);
    const all = this.sums[name], at = (u, v) => all[v * (WIDE + 1) + u];
    return at(x1, y1) - at(x0, y1) - at(x1, y0) + at(x0, y0);
  }


  // (What is built takes the colours of its people. Where `stream` is set,
  // water stays, and roads go over it.)
  put(x, y, ground, thing = null, house) {
    if (this.stream && GROUND[this.world.tile(x, y)?.ground]?.wet) {
      if (ground === 'road') this.world.put(x, y, 'bridge');
      return;
    }
    this.world.put(x, y, ground, thing, house);
    if (ground && x >= 0 && x < WIDE && y >= 0 && y < HIGH) this.world.style[y * WIDE + x] = this.paint;
  }
  dry(x, y, w, h) {
    for (let v = y; v < y + h; v++) for (let u = x; u < x + w; u++) if (GROUND[this.world.tile(u, v)?.ground]?.wet) return false;
    return true;
  }
  stand(x, y, thing) { this.world.put(x, y, undefined, thing); }
  fill(x, y, w, h, ground, thing = null) { for (let v = y; v < y + h; v++) for (let u = x; u < x + w; u++) this.put(u, v, ground, thing); }
  ring(x, y, w, h, ground, thing = null) {
    for (let u = x; u < x + w; u++) (this.put(u, y, ground, thing), this.put(u, y + h - 1, ground, thing));
    for (let v = y; v < y + h; v++) (this.put(x, v, ground, thing), this.put(x + w - 1, v, ground, thing));
  }
  live(who, x, y) { return this.world.arrive(who, Math.round(x), Math.round(y)); }

  // Whether a tile can be filled and every way past it stay open: the open
  // tiles beside it are still joined through the eight round it. (Yokoi's
  // number of the tile is 1 or 0.) Whatever is only ever set down by this
  // rule can never shut anything in.
  spare(x, y) {
    const o = [[1, 0], [1, -1], [0, -1], [-1, -1], [-1, 0], [-1, 1], [0, 1], [1, 1], [1, 0]].map(([dx, dy]) => this.world.open('me', x + dx, y + dy));
    let n = 0;
    for (const k of [0, 2, 4, 6]) if (o[k] && !(o[k + 1] && o[k + 2])) n++;
    return n <= 1;
  }
  // Sets a thing down on an empty tile, if that is allowed.
  set(x, y, thing) {
    [x, y] = [Math.round(x), Math.round(y)];
    const t = this.world.tile(x, y);
    if (!t || t.thing || !this.world.open('me', x, y) || (GROUND[t.ground].wet && thing !== 'willow' && thing !== 'lotus') || (THING[thing].blocks && !this.spare(x, y))) return false;
    this.stand(x, y, thing);
    return true;
  }

  // Every tile of a site: its place, how far it is from the middle in tiles,
  // and the same with the edge at 1.
  each({ x, y, w, h }, f, mx = x + (w >> 1), my = y + (h >> 1)) {
    for (let v = y; v < y + h; v++) for (let u = x; u < x + w; u++) f(u, v, u - mx, v - my, (u - mx) / (w / 2), (v - my) / (h / 2));
  }

  // The floor of a school, by its pattern about a middle.
  inlay(style, dx, dy) { return ['slab', 'plaza', 'mosaic', 'brocade'][FLOORS[style.floor](dx, dy)]; }

  // A house on any plan. `side` is where its doors look; `ways` opens it on
  // all four; `floor` lays its floor. Its roof rises from the eaves inward,
  // so that it is hipped, round or many-sided as the plan is.
  raise({ kind = 'home', x, y, w, h, plan = 'hall', side = 's', ways = 1, wide = 1, roof, wall = 'wall', floor, back, has, who, tiers = false, doors, grand = wide > 1 || ['manor', 'school', 'theatre', 'study'].includes(kind) }) {
    const { world } = this, what = HOUSES[kind] ?? { has: [], who: [], roof: ['tiles'] }, within = typeof plan === 'function' ? plan : PLANS[plan];
    const id = this.houses.push({ kind, x, y, w, h, roof: roof ?? this.pick(what.roof), grand }) - 1;
    const is = (u, v) => u >= 0 && v >= 0 && u < w && v < h && within(u, v, w, h);
    // How far in each tile is, by steps of 1 and of the diagonal.
    const deep = new Float32Array(w * h).fill(99), at = (u, v) => is(u, v) ? deep[v * w + u] : 0;
    const near = (u, v, list) => { for (const [a, b, far] of list) deep[v * w + u] = Math.min(deep[v * w + u], at(u + a, v + b) + far); };
    for (let v = 0; v < h; v++) for (let u = 0; u < w; u++) if (is(u, v)) near(u, v, [[-1, 0, 1], [0, -1, 1], [-1, -1, 1.4], [1, -1, 1.4]]);
    for (let v = h - 1; v >= 0; v--) for (let u = w - 1; u >= 0; u--) if (is(u, v)) near(u, v, [[1, 0, 1], [0, 1, 1], [1, 1, 1.4], [-1, 1, 1.4]]);
    const rooms = [];
    for (let v = 0; v < h; v++) for (let u = 0; u < w; u++) {
      if (!is(u, v)) continue;
      const d = at(u, v), dx = at(u + 1, v) - at(u - 1, v), dy = at(u, v + 1) - at(u, v - 1), edge = d < 1.5 && [-1, 0, 1].some(a => [-1, 0, 1].some(b => !is(u + a, v + b)));
      this.put(x + u, y + v, edge ? wall : floor ? floor(u - (w >> 1), v - (h >> 1)) : 'floor', null, id);
      if (!edge) rooms.push([x + u, y + v]);
      world.tall[(y + v) * WIDE + x + u] = 1.6 + Math.min(d * (tiers ? 0.75 : 0.35), 6);
      const crest = d >= Math.max(at(u + 1, v), at(u - 1, v), at(u, v + 1), at(u, v - 1)) && d > 1.5;
      world.slope[(y + v) * WIDE + x + u] = crest ? SLOPE.crest : tiers ? (Math.floor(d * 0.72) % 2 ? SLOPE.south : SLOPE.north) : Math.abs(dy) >= Math.abs(dx) ? (dy > 0 ? SLOPE.north : SLOPE.south) : dx > 0 ? SLOPE.west : SLOPE.east;
    }
    // Doors: down the middle from the back to the front, at both ends of each
    // run of rooms but the very back.
    const opened = doors ?? [];
    const cu = w >> 1, cv = h >> 1, lines = {
      s: k => [cu, k], n: k => [cu, h - 1 - k], e: k => [k, cv], w: k => [w - 1 - k, cv],
    };
    if (!doors) for (const s of ways === 4 ? ['s', 'n', 'e', 'w'] : [side]) {
      const line = lines[s], long = s === 's' || s === 'n' ? h : w;
      for (let k = 0, runs = 0; k < long; k++) {
        if (!is(...line(k))) continue;
        if (!is(...line(k - 1)) && runs++) opened.push(line(k));
        if (!is(...line(k + 1))) opened.push(line(k));
      }
    }
    for (const [u, v] of opened) for (let k = -(wide >> 1); k <= wide >> 1; k++) {
      const [a, b] = side === 's' || side === 'n' ? [u + k, v] : [u, v + k];
      if (is(a, b) && at(a, b) < 1.5) this.put(x + a, y + b, 'floor', 'door', id);
    }
    // (A door on a slant is cut through until it meets the room.)
    for (const [u, v, dx = 0, dy = 0] of opened) for (let k = 1; k < 4 && (dx || dy); k++) {
      const [a, b] = [x + u + dx * k, y + v + dy * k];
      if (world.open('me', a, b)) break;
      this.put(a, b, 'floor', null, id);
    }
    // A great house stands on a terrace, with steps before each door and a
    // lion on either hand; a shop has its sign out.
    const paved = (u, v) => ['plaza', 'slab', 'mosaic', 'brocade', 'grass', 'terrace', 'lane'].includes(world.tile(x + u, y + v)?.ground) && !world.tile(x + u, y + v).house;
    if (wide > 1) for (let v = -1; v <= h; v++) for (let u = -1; u <= w; u++) if (!is(u, v) && paved(u, v) && [-1, 0, 1].some(a => [-1, 0, 1].some(b => is(u + a, v + b)))) this.put(x + u, y + v, 'terrace');
    for (const [u, v] of opened) for (const [dx, dy] of WAYS) {
      if (is(u + dx, v + dy) || !paved(u + dx, v + dy) || !world.tile(x + u, y + v)?.house) continue;
      if (wide > 1) for (let k = -(wide >> 1); k <= wide >> 1; k++) if (paved(u + dx + k * dy, v + dy + k * dx)) this.put(x + u + dx + k * Math.abs(dy), y + v + dy + k * Math.abs(dx), 'stairs');
      const s = (wide >> 1) + 1;
      if (wide > 1 && wall !== 'wall') for (const k of [-s, s]) this.set(x + u + 2 * dx + k * Math.abs(dy), y + v + 2 * dy + k * Math.abs(dx), 'lion');
      if (what.sign) this.set(x + u + dx + Math.abs(dy), y + v + dy + Math.abs(dx), what.sign);
    }
    // What is in it: the greatest thing at the back, the rest by the walls.
    if (back) {
      const line = lines[side];
      for (let k = ways === 4 ? (h >> 1) : 1; k < h; k++) if (is(...line(k)) && at(...line(k)) > 1.2) { const [u, v] = line(k); if (this.set(x + u, y + v, back)) { this.heart = [x + u, y + v]; break; } }
    }
    const walls = this.shuffled(rooms.filter(([u, v]) => at(u - x, v - y) < 2.5)), own = has ?? what.has;
    // Its two chief things come first, the rest in any order: a small house has
    // not room for all.
    const all = [...own.slice(0, 2), ...this.shuffled([...own.slice(2), ...this.stock(kind)])];
    let room = Math.max(Math.floor(walls.length * 0.62), 1);
    for (const [u, v] of walls) if (all.length && room && this.set(u, v, all[0])) (all.shift(), room--);
    const people = who ?? this.shuffled(what.who).slice(0, 1 + this.upto(2)), free = this.shuffled(rooms);
    for (const one of people) for (let tries = 0; tries < 6 && free.length; tries++) if (this.live(one, ...free.pop())) break;
    return { id, x, y, w, h };
  }

  // Divides a ground among houses: wherever one of `sizes` fits on tiles that
  // are `free`, one is raised, looking toward the nearest `street`.
  pack({ x, y, w, h }, free, street, sizes, kind, most = 99, more = {}) {
    const taken = new Set(), key = (u, v) => v * WIDE + u;
    let built = 0;
    for (let v = y; v < y + h; v++) for (let u = x; u < x + w; u++) {
      if (built >= most) return built;
      if (!free(u, v) || taken.has(key(u, v))) continue;
      for (const [bw, bh, plan] of this.shuffled(sizes)) {
        let ok = u + bw <= x + w && v + bh <= y + h;
        for (let b = v - 1; ok && b <= v + bh; b++) for (let a = u - 1; ok && a <= u + bw; a++) {
          const inside = a >= u && b >= v && a < u + bw && b < v + bh;
          if (taken.has(key(a, b)) || (inside && !free(a, b))) ok = false;
        }
        if (!ok || (this.stream && !this.dry(u, v, bw, bh))) continue;
        const cx = u + (bw >> 1), cy = v + (bh >> 1);
        let side = 's', best = 99;
        for (const [s, dx, dy, from] of [['s', 0, 1, bh >> 1], ['n', 0, -1, bh >> 1], ['e', 1, 0, bw >> 1], ['w', -1, 0, bw >> 1]]) {
          for (let k = from + 1; k < from + 12; k++) if (street(cx + dx * k, cy + dy * k)) { if (k - from < best) [side, best] = [s, k - from]; break; }
        }
        for (let b = v; b < v + bh; b++) for (let a = u; a < u + bw; a++) taken.add(key(a, b));
        const made = this.raise({ kind: kind(), x: u, y: v, w: bw, h: bh, plan, side, ...more });
        if (plan === 'court' || plan === 'wings') this.court(made);
        built++;
        break;
      }
    }
    return built;
  }

  // The open court of a house, made a small garden: a pool, a rock from the
  // bed of a lake, a tree, somewhere to sit.
  court({ x, y, w, h }) {
    const free = [];
    for (let v = y; v < y + h; v++) for (let u = x; u < x + w; u++) {
      const t = this.world.tile(u, v);
      if (!t.house && !t.thing && u > x + 2 && v > y + 2 && u < x + w - 3) free.push([u, v]);
    }
    for (const [u, v] of free) this.put(u, v, 'slab');
    const [cx, cy] = [x + (w >> 1), y + (h >> 1)];
    if (free.length > 15) for (const [u, v] of free) if (Math.abs(u - cx) <= 1 && v === cy && this.spare(u, v)) this.put(u, v, 'pond', this.random() < 0.3 ? 'lotus' : null);
    const what = this.shuffled(['rockery', 'plum', 'chessboard', 'osmanthus', 'well', 'jar', 'bamboo', 'peony', 'zither']);
    for (const [u, v] of this.shuffled(free).slice(0, 4)) this.set(u, v, what.pop());
  }

  // Ground given to a trade: its work set out in rows, with ways between.
  yard(x, y, w, h, trade) {
    if (trade.pans) {
      for (let v = y; v < y + h; v++) for (let u = x; u < x + w; u++) this.put(u, v, (u - x) % 4 === 3 || (v - y) % 3 === 2 ? 'soil' : 'saltpan');
      for (let i = 0; i < 3; i++) this.set(x + 3 + 4 * i, y + 2, 'salt');
    } else {
      this.fill(x, y, w, h, trade.ground ?? 'soil');
      const lined = ['satin', 'paper', 'driedfish'];
      for (let v = 0; v < h; v += 2) {
        const thing = trade.yard[(v >> 1) % trade.yard.length];
        for (let u = 0; u < w; u++) if (lined.includes(thing) ? u % 6 !== 5 : u % 2 === 0) this.set(x + u, y + v, thing);
      }
    }
    for (const who of trade.who) this.live(who, x + this.upto(w), y + 1 + 2 * this.upto(h >> 1));
  }

  field(x, y, w, h, crop) {
    const wet = crop === 'rice', trees = THING[crop].tree || crop === 'tea';
    for (let v = y; v < y + h; v++) for (let u = x; u < x + w; u++) {
      const bank = (u - x) % 7 === 6 || (wet && (v - y) % 4 === 3);
      const grows = !bank && (trees ? (u - x) % 2 === 0 && (v - y) % 2 === 0 : wet ? (u + v) % 2 === 0 : (v - y) % 2 === 0);
      this.put(u, v, bank ? (wet && (u - x) % 7 === 6 ? 'canal' : 'soil') : wet ? 'paddy' : 'field', grows ? crop : null);
    }
    if (this.random() < 0.6) this.live(this.among('farm'), x + this.upto(w), y + 1);
    if (this.random() < 0.35) this.set(x + (w >> 1), y + 1, this.pick(['scarecrow', 'plough', '锄', '耙', '镰', '篮']));
  }

  pen(x, y, w, h, who, count) {
    this.fill(x, y, w, h, 'grass');
    this.ring(x, y, w, h, 'soil', 'fence');
    this.put(x + (w >> 1), y + h - 1, 'soil', 'gate');
    this.stand(x + 1, y + 1, 'hay');
    for (let i = 0; i < count; i++) this.live(who, x + 1 + this.upto(w - 2), y + 2 + this.upto(h - 3));
    const young = { sheep: '羔', ox: '犊', yak: '犊', horse: '驹' }[who];
    if (young) for (let i = 0; i < 2; i++) { const a = this.live(young, x + 1 + this.upto(w - 2), y + 2 + this.upto(h - 3)); if (a) a.kept = true; }
  }

  // What a house of a kind has from its stores, different in each.
  stock(kind) {
    const pools = HOUSES[kind]?.stock ?? [];
    return pools.flatMap(pool => this.shuffled(STOCK[pool]).slice(0, pools.length > 1 ? 3 : 5));
  }

  // Someone who is met in such a place (life.js).
  among(place) { return drawn_(FOLK[place], this.random()).key; }

  // Men in rows.
  ranks(who, x, y, across, down) { for (let v = 0; v < down; v++) for (let u = 0; u < across; u++) this.live(who, x + u * 2, y + v * 2); }
}
