// The tools that places are built with: houses of any plan with roofs that
// follow it, land divided among houses, and one rule of topology that keeps
// every way open.

// Ground that nobody has built on, and that feet can go on.
const vacant = t => t && !t.house && !t.is.wet && !t.is.blocks && !t.is.road;
// Whether what stands on a tile would have to be moved: a tree is only felled.
const fixed = t => t.on?.blocks && !t.on.tree;

// Which way a piece of roof falls.
const SLOPE = { crest: 1, north: 2, south: 3, west: 4, east: 5 };

class Builder {
  constructor(world, land) {
    Object.assign(this, { world, land, houses: [null], wishes: [], callings: null, drawn: 0, paint: 0, stream: false });
  }

  random() { return chance(this.world.seed, 71, this.drawn++); }
  upto(n) { return Math.floor(this.random() * n); }
  pick(list) { return list[this.upto(list.length)]; }
  shuffled(list) {
    const out = [...list];
    for (let i = out.length - 1; i > 0; i--) { const j = this.upto(i + 1); [out[i], out[j]] = [out[j], out[i]]; }
    return out;
  }

  // How many tiles there are above and before each of what `is` says, by number,
  // of the grounds or the things of the land.
  summed(is, of) {
    const all = new Int32Array((WIDE + 1) * (DEEP + 1));
    for (let y = 0, i = 0, k = WIDE + 2; y < DEEP; y++, k++) for (let x = 0, row = 0; x < WIDE; x++, i++, k++) all[k] = all[k - WIDE - 1] + (row += is[of[i]]);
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
    if (this.stream && this.world.tile(x, y)?.is.wet) {
      if (ground === 'road') this.world.put(x, y, 'bridge');
      return;
    }
    this.world.put(x, y, ground, thing, house);
    if (ground && x >= 0 && x < WIDE && y >= 0 && y < HIGH) this.world.style[y * WIDE + x] = this.paint;
  }
  // Whether every tile of a rectangle passes, given (tile, x, y).
  all(x, y, w, h, ok) {
    for (let v = y; v < y + h; v++) for (let u = x; u < x + w; u++) if (!ok(this.world.tile(u, v), u, v)) return false;
    return true;
  }
  dry(x, y, w, h) { return this.all(x, y, w, h, t => !t?.is.wet); }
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
    if (!t || t.thing || !this.world.open('me', x, y) || (t.is.wet && thing !== 'willow' && thing !== 'lotus') || (THING[thing]?.blocks && !this.spare(x, y))) return false;
    this.stand(x, y, thing);
    return true;
  }

  // Several of one thing, by what is at `by`. `?ware` is not a thing yet but a wish
  // for one, which is granted when all is built and it is known what there is to
  // be had (lives.js).
  // (`set`: they are of one sort, but no two alike.)
  pile(tiles, what, by = null, set = false) {
    if (what[0] === '?') this.wishes.push({ tiles, goal: what, by, set });
    else for (const [x, y] of tiles) this.set(x, y, what);
  }
  // A stall, its goods beside it, all of a kind.
  stall(x, y, what, many = 2, dx = 1) {
    if (this.set(x, y, 'stall')) this.pile(Array.from({ length: many }, (_, k) => [x + dx * (k + 1), y]), what, [x, y]);
  }

  // Things about a point, or people: 'pine 4 -2, chessboard 2 2'.
  arrange(x, y, list) { for (const [thing, a, b] of list.split(', ').map(l => l.split(' '))) this.set(x + +a, y + +b, thing); }
  people(x, y, list) { for (const [who, a, b] of list.split(', ').map(l => l.split(' '))) this.live(who, x + +a, y + +b); }
  // People and beasts somewhere in a rectangle.
  crowd(all, x, y, w, h = 0) { for (const who of all) this.live(who, x + this.upto(w), y + (h && this.upto(h))); }

  // A garden that is the same whichever way it is turned: what grows at a
  // tile is what grows at all its images in the square.
  garden(x, y, dx, dy, thick, ...trees) {
    const a = Math.max(Math.abs(dx), Math.abs(dy)), b = Math.min(Math.abs(dx), Math.abs(dy));
    if (b > 1 && chance(this.world.seed, 62 + this.paint, a, b) < thick) this.set(x, y, trees[(a + b) % trees.length]);
  }

  // Every tile of a site: its place, how far it is from the middle in tiles,
  // and the same with the edge at 1.
  each({ x, y, w, h }, f, mx = x + (w >> 1), my = y + (h >> 1)) {
    for (let v = y; v < y + h; v++) for (let u = x; u < x + w; u++) f(u, v, u - mx, v - my, (u - mx) / (w / 2), (v - my) / (h / 2));
  }

  // A house on any plan. `side` is where its doors look; `ways` opens it on
  // all four; `floor` lays its floor. Its roof rises from the eaves inward,
  // so that it is hipped, round or many-sided as the plan is.
  raise({ kind = 'home', x, y, w, h, plan = 'hall', side = 's', ways = 1, wide = 1, roof, wall = 'wall', floor, back, midst, has, who, tiers = false, doors, grand = wide > 1 || ['manor', 'school', 'theatre', 'study'].includes(kind) }) {
    const { world } = this, what = HOUSES[kind], within = typeof plan === 'function' ? plan : PLANS[plan];
    const id = this.houses.push({ kind, x, y, w, h, roof: roof ?? this.pick(what.roof), grand, wants: (has ?? []).filter(h => h[0] === '?'), who: who?.[0] }) - 1;
    const is = (u, v) => u >= 0 && v >= 0 && u < w && v < h && within(u, v, w, h);
    // On a gabled hall only the front and back have eaves. Keep the true
    // distance to all four walls for the rooms and doors below.
    const gable = plan === 'hall' && ['shingle', 'slate', 'thatch'].includes(this.houses[id].roof);
    const across = side === 's' || side === 'n';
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
      const i = (y + v) * WIDE + x + u;
      if (gable) {
        const k = across ? v : u, span = across ? h : w, rise = Math.min(k + 1, span - k);
        world.tall[i] = 1.6 + rise * 0.5;
        world.slope[i] = rise === Math.ceil(span / 2) ? SLOPE.crest : across ? (k < span / 2 ? SLOPE.north : SLOPE.south) : k < span / 2 ? SLOPE.west : SLOPE.east;
      } else {
        world.tall[i] = 1.6 + Math.min(d * (tiers ? 0.75 : 0.35), 6);
        const crest = d >= Math.max(at(u + 1, v), at(u - 1, v), at(u, v + 1), at(u, v - 1)) && d > 1.5;
        world.slope[i] = crest ? SLOPE.crest : tiers ? (Math.floor(d * 0.72) % 2 ? SLOPE.south : SLOPE.north) : Math.abs(dy) >= Math.abs(dx) ? (dy > 0 ? SLOPE.north : SLOPE.south) : dx > 0 ? SLOPE.west : SLOPE.east;
      }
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
    // What is in it: the greatest thing at the back.
    if (back) {
      const line = lines[side];
      for (let k = ways === 4 ? (h >> 1) : 1; k < h; k++) if (is(...line(k)) && at(...line(k)) > 1.2) { const [u, v] = line(k); if (this.set(x + u, y + v, back)) { this.heart = [x + u, y + v]; break; } }
    }
    // Along the walls the furniture, and room for what belongs to it (rests.js).
    // (A home is somebody's, and shows whose.)
    const own = [...(has ?? what.has).filter(h => h[0] !== '?'), ...this.stock(kind)], calling = kind === 'home' && !has ? CALLINGS[this.callings ? this.pick(this.callings) : this.pick(Object.keys(CALLINGS))] : null;
    if (calling) (own.splice(2, 0, ...calling.has), who ??= [calling.who, this.pick(what.who)], Object.assign(this.houses[id], { who: calling.who, wants: calling.wants }));
    const wants = [...this.houses[id].wants, ...what.wants];
    // (In a round tent the hearth is in the middle, and food and pots are about it.)
    const mid = [x + cu, y + cv], lit = midst && this.set(...mid, midst);
    layRoom(this, id, own, wants, back && this.world.tile(...(this.heart ?? [x, y])).house === id ? this.heart : null, { s: [0, 1], n: [0, -1], e: [1, 0], w: [-1, 0] }[side], wide > 1);
    if (lit) for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) this.houses[id].rest.push({ i: (mid[1] + b) * WIDE + mid[0] + a, part: PART_OF[midst], by: mid[1] * WIDE + mid[0], key: midst });
    const people = who ?? this.shuffled(what.who).slice(0, 1 + this.upto(2)), free = this.shuffled(rooms);
    for (const one of people) for (let tries = 0; tries < 6 && free.length; tries++) if (this.live(one, ...free.pop())) break;
    return { id, x, y, w, h };
  }

  // Divides a ground among houses: wherever one of `sizes` fits on tiles that
  // are `free`, one is raised, looking toward the nearest `street`.
  // (`gap` is how far they stand apart: in a city, wall to wall.)
  pack({ x, y, w, h }, free, street, sizes, kind, most, more = () => null, gap = 1) {
    const taken = new Set(), key = (u, v) => v * WIDE + u;
    let built = 0;
    for (let v = y; v < y + h; v++) for (let u = x; u < x + w; u++) {
      if (built >= most) return built;
      if (!free(u, v) || taken.has(key(u, v))) continue;
      for (const [bw, bh, plan] of this.shuffled(sizes)) {
        if (u + bw > x + w || v + bh > y + h || !this.all(u - gap, v - gap, bw + 2 * gap, bh + 2 * gap, (t, a, b) => !taken.has(key(a, b)))
          || !this.all(u, v, bw, bh, (t, a, b) => free(a, b)) || (this.stream && !this.dry(u, v, bw, bh))) continue;
        const cx = u + (bw >> 1), cy = v + (bh >> 1);
        let side = 's', best = 99;
        for (const [s, dx, dy, from] of [['s', 0, 1, (bh - 1) >> 1], ['n', 0, -1, bh >> 1], ['e', 1, 0, (bw - 1) >> 1], ['w', -1, 0, bw >> 1]]) {
          for (let k = from + 1; k < from + 12; k++) if (street(cx + dx * k, cy + dy * k)) { if (k - from < best) [side, best] = [s, k - from]; break; }
        }
        for (let b = v; b < v + bh; b++) for (let a = u; a < u + bw; a++) taken.add(key(a, b));
        // Turn the open end of a court towards the street, not always south.
        let shape = plan;
        if (['wings', 'ell', 'tee'].includes(plan)) {
          const span = side === 's' || side === 'n' ? bw : bh;
          const f = plan === 'wings' && span < 10 ? (a, b, w, h) => b < Math.ceil(h / 2) || a < 3 || a >= w - 3 : PLANS[plan];
          shape = f;
          if (side === 'n') shape = (a, b) => f(bw - 1 - a, bh - 1 - b, bw, bh);
          if (side === 'e') shape = (a, b) => f(bh - 1 - b, a, bh, bw);
          if (side === 'w') shape = (a, b) => f(b, bw - 1 - a, bh, bw);
        }
        const made = this.raise({ kind: kind(), x: u, y: v, w: bw, h: bh, plan: shape, side, ...more(cx, cy) });
        if (plan === 'court' || plan === 'wings') this.court(made, side, plan === 'court');
        built++;
        break;
      }
    }
    return built;
  }

  // The open court of a house, made a small garden: a pool, a rock from the
  // bed of a lake, a tree, somewhere to sit.
  court({ x, y, w, h }, side, enclosed) {
    const free = [];
    for (let v = y; v < y + h; v++) for (let u = x; u < x + w; u++) {
      const t = this.world.tile(u, v);
      if (!t.house && !t.thing) free.push([u, v]);
    }
    for (const [u, v] of free) this.put(u, v, 'slab');
    const [cx, cy] = [x + (w >> 1), y + (h >> 1)];
    if (enclosed && free.length > 15) for (const [u, v] of free) if (Math.abs(u - cx) <= 1 && v === cy && this.spare(u, v)) this.put(u, v, 'pond', this.random() < 0.3 ? 'lotus' : null);
    const what = this.shuffled(['rockery', 'plum', 'chessboard', 'osmanthus', 'well', 'bamboo', 'peony', 'rockery']);
    const edges = free.filter(([u, v]) => side === 's' || side === 'n' ? u !== cx : v !== cy);
    for (const [u, v] of this.shuffled(edges).slice(0, 4)) this.set(u, v, what.pop());
  }

  // Ground given to a trade: its work set out in rows, with ways between.
  yard(x, y, w, h, trade) {
    if (trade.pans) {
      for (let v = y; v < y + h; v++) for (let u = x; u < x + w; u++) this.put(u, v, (u - x) % 4 === 3 || (v - y) % 3 === 2 ? 'soil' : 'saltpan');
      for (let i = 0; i < 3; i++) this.set(x + 3 + 4 * i, y + 2, '海盐');
    } else {
      this.fill(x, y, w, h, trade.ground ?? 'soil');
      const lined = ['绢', '麻布', 'paper', 'driedfish'];
      for (let v = 0; v < h; v += 2) {
        const thing = trade.yard[(v >> 1) % trade.yard.length];
        for (let u = 0; u < w; u++) if (lined.includes(thing) ? u % 6 !== 5 : u % 2 === 0) this.set(x + u, y + v, thing);
      }
    }
    for (const who of trade.who) this.live(who, x + this.upto(w), y + 1 + 2 * this.upto(h >> 1));
  }

  field(x, y, w, h, crop) {
    const wet = floodedCrop(crop), trees = THING[crop].tree || crop === 'tea';
    for (let v = y; v < y + h; v++) for (let u = x; u < x + w; u++) {
      const bank = (u - x) % 7 === 6 || (wet && (v - y) % 4 === 3);
      const grows = !bank && (trees ? (u - x) % 2 === 0 && (v - y) % 2 === 0 : wet ? (u + v) % 2 === 0 : (v - y) % 2 === 0);
      this.put(u, v, bank ? (wet && (u - x) % 7 === 6 ? 'canal' : 'soil') : wet ? 'paddy' : 'field', grows ? crop : null);
    }
    if (this.random() < 0.6) this.live(this.among('farm'), x + this.upto(w), y + 1);
    if (this.random() < 0.35) this.set(x + (w >> 1), y + 1, 'scarecrow');
  }

  pen(x, y, w, h, who, count) {
    this.fill(x, y, w, h, 'grass');
    this.ring(x, y, w, h, 'soil', 'fence');
    this.put(x + (w >> 1), y + h - 1, 'soil', 'gate');
    this.stand(x + 1, y + 1, 'hay');
    const kept = { sheep: 'fold', pig: 'pigsty', ox: 'byre', yak: 'byre' }[who];
    if (kept) this.stand(x + 3, y + 1, kept);
    for (let i = 0; i < count; i++) this.live(who, x + 1 + this.upto(w - 2), y + 2 + this.upto(h - 3));
    const young = { sheep: '羔', ox: '犊', yak: '犊', horse: '驹' }[who];
    if (young) for (let i = 0; i < 2; i++) this.live(young, x + 1 + this.upto(w - 2), y + 2 + this.upto(h - 3));
  }

  // What a house of a kind has from its stores, different in each.
  stock(kind) {
    const pools = HOUSES[kind].stock;
    return pools.flatMap(pool => this.shuffled(STOCK[pool] ?? []).slice(0, pools.length > 1 ? 2 : 4));
  }

  // Someone who is met in such a place (catalogue.js).
  among(place) { return drawn_(FOLK[place], this.random()).key; }

  // Men in rows.
  ranks(who, x, y, across, down) { for (let v = 0; v < down; v++) for (let u = 0; u < across; u++) this.live(who, x + u * 2, y + v * 2); }
}
