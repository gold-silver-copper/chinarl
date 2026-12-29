// The land and who is in it, one turn at a time. The same seed and moves
// give the same world; `now` (seconds) only dates what happened, for the
// drawing.

const WIDE = 84, HIGH = 46;
const ROAD = 23;            // the road from the village to the temple
const TEMPLE = [66, 21];
const MY_LIFE = 10;
const LONG_AGO = -100;
const WAYS = [[1, 0], [-1, 0], [0, 1], [0, -1]];

const clamp = (v, lo, hi) => Math.min(Math.max(v, lo), hi);
const lerp = (a, b, t) => a + (b - a) * t;
function smoothstep(a, b, x) {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
}

// A whole number hashed from four, and one from 0 to 1.
function hash(seed, salt, x, y) {
  let h = Math.imul(seed ^ 0x9e3779b9, 0x85ebca6b) ^ Math.imul(salt + 1, 0xc2b2ae35);
  h = Math.imul(h ^ (h >>> 15) ^ Math.imul(x + 1013, 0x27d4eb2f), 0x2c1b3c6d);
  h = Math.imul(h ^ (h >>> 12) ^ Math.imul(y + 7919, 0x165667b1), 0x297a2d39);
  h = Math.imul(h ^ (h >>> 15), 0x85ebca6b);
  return (h ^ (h >>> 13)) >>> 0;
}
const chance = (seed, salt, x, y = 0) => hash(seed, salt, x, y) / 2 ** 32;

// Smooth noise in three layers, about -0.6 to 0.6.
function noise(seed, salt, x, y) {
  let sum = 0;
  for (let i = 0, fine = 1, weight = 0.6; i < 3; i++, fine *= 2, weight *= 0.5) {
    const u = x * fine, v = y * fine, i0 = Math.floor(u), j0 = Math.floor(v);
    const s = smoothstep(0, 1, u - i0), t = smoothstep(0, 1, v - j0);
    const at = (i, j) => chance(seed, salt + fine, i, j);
    sum += weight * (2 * lerp(lerp(at(i0, j0), at(i0 + 1, j0), s), lerp(at(i0, j0 + 1), at(i0 + 1, j0 + 1), s), t) - 1);
  }
  return sum;
}

const river = y => 38 + 3.4 * Math.sin(y * 0.19 + 0.6) + 1.3 * Math.sin(y * 0.47);

class World {
  constructor(seed) {
    this.seed = seed;
    this.drawn = 0;
    this.tiles = Array.from({ length: WIDE * HIGH }, () => ({ ground: 'grass', thing: null, house: 0, blood: false }));
    this.land();
    this.fields();
    this.road();
    this.village();
    this.temple();
    this.actors = [
      ['me', 16, 18], ['tiger', 53, 21], ['merchant', 24, 22], ['child', 28, 25], ['dog', 27, 26],
      ['hen', 11, 25], ['hen', 12, 27], ['ox', 17, 34], ['fish', 37, 19], ['fish', 38, 28],
      ['fish', 36, 32], ['crane', 33, 30], ['monk', 64, 20], ['ghost', 70, 33],
    ].map(([who, x, y]) => {
      // Nobody begins in a tree or a wall.
      const tile = this.tile(x, y);
      tile.thing = null;
      if (who === 'fish') tile.ground = 'water';
      else if (GROUND[tile.ground].blocks) tile.ground = 'grass';
      return { who, x, y, from: [x, y], moved: LONG_AGO, struck: null, hurt: LONG_AGO, life: WHO[who].life ?? MY_LIFE };
    });
    this.me = this.actors[0];
    this.lamp = this.lamps();
    this.visible = new Uint8Array(WIDE * HIGH);
    this.known = new Uint8Array(WIDE * HIGH);
    this.night = 0;
    this.look();
    this.log = [];
    this.pops = [];
    this.met = new Set();
    this.places = [
      [t => t.ground === 'bridge', arrive('你走上', '石桥', 'You step onto the', 'stone bridge')],
      [(t, x) => x > 60 && t.ground === 'floor', arrive('你来到', '山中古寺', 'You come to the', 'old mountain temple')],
    ];
    this.turn = 0;
    this.say(0, plain('天亮了，该上路了。', 'Day breaks. Time to set out.'));
  }

  random() { return chance(this.seed, 99, this.drawn++); }
  pick(list) { return list[Math.floor(this.random() * list.length)]; }
  tile(x, y) { return x >= 0 && y >= 0 && x < WIDE && y < HIGH ? this.tiles[y * WIDE + x] : undefined; }
  put(x, y, what) { const t = this.tile(x, y); if (t) Object.assign(t, what); }

  land() {
    for (let y = 0; y < HIGH; y++) for (let x = 0; x < WIDE; x++) {
      const rough = noise(this.seed, 1, x * 0.13, y * 0.13);
      const off = Math.abs(x - river(y)) + rough * 1.6;
      const peak = 6.5 + rough * 7 + (x > 46 ? 1.5 : 0) - y;
      const ground = off < 2.7 ? 'water' : off < 3.7 ? 'shallow' : off < 6.2 + rough * 3 ? 'sand'
        : peak > 3.4 ? 'snow' : peak > 0 ? 'mountain' : peak > -1.4 ? 'rock'
        : x > 45 && rough > -0.02 ? 'moss' : rough > 0.33 ? 'soil' : 'grass';
      const c = chance(this.seed, 2, x, y);
      const among = {
        grass: x > 45 ? [[0.05, 'flower'], [0.24, 'pine']] : [[x < 34 ? 0.035 : 0, 'peach'], [0.09, 'flower']],
        moss: [[y < 33 ? 0.3 : 0, 'bamboo'], [0.34, 'pine'], [0.38, 'mushroom']],
        rock: [[0.22, 'boulder'], [0.4, 'pine']],
        sand: [[off > 5 ? 0.13 : 0, 'willow']],
        shallow: [[0.22, 'reed'], [0.34, 'lotus']],
      }[ground] ?? [];
      this.put(x, y, { ground, thing: among.find(([p]) => c < p)?.[1] ?? null });
    }
  }

  fields() {
    for (let y = 29; y < 41; y++) for (let x = 5; x < 27; x++) {
      const bank = (y - 29) % 4 === 0 || (x - 5) % 7 === 0;
      this.put(x, y, { ground: bank ? 'soil' : 'paddy', thing: !bank && (x + y * 3) % 2 === 0 ? 'rice' : null });
    }
  }

  road() {
    for (let x = 0; x < TEMPLE[0]; x++) for (let y = ROAD; y < ROAD + 2; y++) {
      this.put(x, y, { ground: Math.abs(x - river(ROAD)) < 5 ? 'bridge' : 'road', thing: null });
    }
    for (let y = ROAD; y < 30; y++) this.put(15, y, { ground: 'road', thing: null });
  }

  // Walls round a floor, a door in them, and a way from it to the road.
  house(house, x0, y0, w, h, door) {
    for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) {
      const edge = x === x0 || y === y0 || x === x0 + w - 1 || y === y0 + h - 1;
      this.put(x, y, { ground: edge ? 'wall' : 'floor', thing: null, house });
    }
    this.put(door, y0 + h - 1, { ground: 'floor', thing: 'door' });
    for (let y = y0 + h; y < ROAD; y++) this.put(door, y, { ground: 'road', thing: null });
  }

  village() {
    this.house(1, 12, 14, 10, 7, 18);
    this.house(2, 3, 15, 7, 6, 6);
    this.house(3, 24, 13, 7, 6, 27);
    for (const [thing, ...places] of [
      ['bed', [14, 16]], ['table', [19, 16]], ['wine', [20, 16]], ['well', [22, 21]], ['fire', [23, 26]],
      ['lantern', [13, 19], [16, 22], [20, 22], [8, 22], [25, 20], [31, 22], [31, 25], [45, 22], [45, 25], [56, 22]],
    ]) for (const [x, y] of places) {
      this.put(x, y, this.tile(x, y).house ? { thing } : { thing, ground: 'soil' });
    }
  }

  temple() {
    const [x0, y0, x1, y1] = [60, 15, 73, 28];
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      const edge = x === x0 || y === y0 || x === x1 || y === y1;
      const gate = x === x0 && (y === ROAD || y === ROAD + 1);
      this.put(x, y, { ground: gate ? 'road' : edge ? 'wall' : 'floor', thing: null });
    }
    for (const [thing, ...places] of [
      ['buddha', [67, 17]], ['incense', [66, 19], [68, 19]], ['lotus', [67, 25]],
      ['lantern', [59, 22], [59, 25], [62, 17], [71, 17], [62, 26], [71, 26]],
    ]) for (const [x, y] of places) this.put(x, y, { thing });
  }

  // Lamplight on each tile, 0 to 1; walls stop it.
  lamps() {
    const lamp = new Float32Array(WIDE * HIGH);
    const clear = (x0, y0, x1, y1) => {
      const steps = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0));
      for (let i = 1; i < steps; i++) {
        const t = this.tile(Math.round(lerp(x0, x1, i / steps)), Math.round(lerp(y0, y1, i / steps)));
        if (t?.ground === 'wall') return false;
      }
      return true;
    };
    this.tiles.forEach((tile, i) => {
      const reach = THING[tile.thing]?.shines;
      if (!reach) return;
      const x = i % WIDE, y = Math.floor(i / WIDE), r = Math.ceil(reach);
      for (let v = y - r; v <= y + r; v++) for (let u = x - r; u <= x + r; u++) {
        const near = 1 - Math.hypot(u - x, v - y) / reach;
        if (near <= 0 || !this.tile(u, v) || !clear(x, y, u, v)) continue;
        lamp[v * WIDE + u] = 1 - (1 - lamp[v * WIDE + u]) * (1 - near * near);
      }
    });
    return lamp;
  }

  // Whether a roof hides the tile: a house I am not in.
  roofed(x, y) {
    const t = this.tile(x, y);
    return !!t?.house && t.thing !== 'door' && t.house !== this.tile(this.me.x, this.me.y).house;
  }

  hides(x, y) {
    const t = this.tile(x, y);
    return !t || !!GROUND[t.ground].hides || !!THING[t.thing]?.hides;
  }
  sees(x, y) { return !!this.tile(x, y) && this.visible[y * WIDE + x] === 1; }
  knows(x, y) { return !!this.tile(x, y) && this.known[y * WIDE + x] === 1; }

  // What I see from where I stand: far by day, near by night but for what a
  // lamp lights. A house is seen whole when any of it is. `light` is a tile
  // lit from the sky (the dragon's head), and what lies round it is seen
  // whatever stands between.
  look(night = this.night, light = null) {
    const { me, visible, known, lamp } = this;
    this.night = night;
    visible.fill(0);
    const reach = lerp(28, 7.5, night), houses = new Set();
    const see = (x, y) => {
      const tile = this.tile(x, y);
      if (!tile) return;
      visible[y * WIDE + x] = 1;
      if (this.roofed(x, y)) houses.add(tile.house);
    };
    lookAround(me.x, me.y, 30, (x, y) => this.hides(x, y), (x, y) => {
      if (Math.hypot(x - me.x, y - me.y) <= reach || (this.tile(x, y) && lamp[y * WIDE + x] > 0.12)) see(x, y);
    });
    if (light) for (let y = light[1] - 6; y <= light[1] + 6; y++) for (let x = light[0] - 6; x <= light[0] + 6; x++) {
      if (Math.hypot(x - light[0], y - light[1]) < 6) see(x, y);
    }
    if (houses.size) this.tiles.forEach((t, i) => { if (houses.has(t.house)) visible[i] = 1; });
    for (let i = 0; i < known.length; i++) known[i] |= visible[i];
  }

  say(now, line) { this.log.push({ when: now, ...line }); }
  standing(x, y) { return this.actors.find(a => a.life > 0 && a.x === x && a.y === y); }

  // Whether `who` can be there: fish in water, the rest on land.
  open(who, x, y) {
    const t = this.tile(x, y);
    if (!t) return false;
    return who === 'fish' ? t.ground === 'water' : !GROUND[t.ground].blocks && !THING[t.thing]?.blocks;
  }

  // I step, or strike the foe who stands there (a friend changes places with
  // me); then everyone else takes a turn. False when the way is blocked.
  go(dx, dy, now) {
    const { me } = this, x = me.x + dx, y = me.y + dy;
    if (dx || dy) {
      const other = this.standing(x, y);
      if (other && hostile(other.who)) this.strike(me, other, now);
      else if (other && !this.open(other.who, me.x, me.y)) return false;
      else if (!this.open('me', x, y)) return false;
      else {
        if (other) this.walk(other, me.x, me.y, now);
        this.walk(me, x, y, now);
      }
    }
    this.look();
    // Somewhere I had not been is told of once.
    const come = this.places.findIndex(([here]) => here(this.tile(me.x, me.y), me.x));
    if (come >= 0) this.say(now, this.places.splice(come, 1)[0][1]);
    this.turn++;
    for (const a of this.actors) if (a !== me && a.life > 0) this.think(a, now);
    return true;
  }

  walk(a, x, y, now) {
    a.from = [a.x, a.y];
    [a.x, a.y, a.moved] = [x, y, now];
  }

  strike(a, b, now) {
    const mine = a === this.me;
    const deed = this.pick(mine ? [DEED.slash, DEED.stab] : [DEED.bite, DEED.claw]);
    const harm = 1 + Math.floor(this.random() * (mine ? 3 : 2));
    this.say(now, strike(a.who, deed, b.who, this.pick(PARTS), mine ? GEAR.sword : null));
    this.pops.push({ x: b.x, y: b.y, when: now, harm, mine: b === this.me });
    a.struck = { when: now, x: b.x, y: b.y };
    b.hurt = now;
    // (I cannot die yet: there is no game to lose so far.)
    b.life = Math.max(b.life - harm, b === this.me ? 1 : 0);
    if (harm > 1) this.tile(b.x, b.y).blood = true;
    if (!b.life) this.say(now, death(b.who));
  }

  think(a, now) {
    const dx = this.me.x - a.x, dy = this.me.y - a.y;
    const far = Math.max(Math.abs(dx), Math.abs(dy));
    const met = this.sees(a.x, a.y);
    if (met && far <= 8 && WHO[a.who].one && !this.met.has(a.who)) {
      this.met.add(a.who);
      this.say(now, sight(a.who));
    }
    let step;
    if (hostile(a.who)) {
      if (Math.abs(dx) + Math.abs(dy) === 1) return this.strike(a, this.me, now);
      // (Sight goes both ways.)
      if (far > 8 || !met) return;
      step = this.way([a.x, a.y], [this.me.x, this.me.y]);
      if (!step) return;
    } else {
      if (this.random() > 0.22) return;
      step = this.pick(WAYS);
    }
    const x = a.x + step[0], y = a.y + step[1];
    if (this.open(a.who, x, y) && !this.standing(x, y)) this.walk(a, x, y, now);
  }

  // The first step of a shortest way over land from one tile to another, or
  // none (searched from its end, so that the start is met from the step).
  way(from, to) {
    const been = new Set([to[1] * WIDE + to[0]]), next = [to];
    for (const [x, y] of next) for (const [dx, dy] of WAYS) {
      const u = x + dx, v = y + dy;
      if (u === from[0] && v === from[1]) return [-dx, -dy];
      if (been.has(v * WIDE + u) || !this.open('me', u, v)) continue;
      been.add(v * WIDE + u);
      next.push([u, v]);
    }
    return null;
  }

  // What I see at a tile or remember there, for the card.
  seen(x, y) {
    if (!this.knows(x, y)) return null;
    if (this.roofed(x, y)) return { noun: GROUND.roof, tone: 'plain' };
    const a = this.sees(x, y) && this.standing(x, y);
    if (a) return { glyph: WHO[a.who].glyph, noun: WHO[a.who], tone: WHO[a.who].tone };
    const t = this.tile(x, y);
    if (!t) return null;
    const noun = THING[t.thing] ?? GROUND[t.ground];
    return { noun, tone: 'plain' };
  }

  // What is most worth a look near me: a foe, then anyone, then a thing.
  notable() {
    const { me } = this;
    const far = (x, y) => Math.max(Math.abs(x - me.x), Math.abs(y - me.y));
    const others = this.actors.filter(a => a !== me && a.life > 0 && this.sees(a.x, a.y) && !this.roofed(a.x, a.y));
    const nearest = (list, reach) => list.filter(a => far(a.x, a.y) <= reach).sort((a, b) => far(a.x, a.y) - far(b.x, b.y))[0];
    const who = nearest(others.filter(a => hostile(a.who)), 6) ?? nearest(others, 3);
    if (who) return this.seen(who.x, who.y);
    const things = [];
    for (let y = me.y - 3; y <= me.y + 3; y++) for (let x = me.x - 3; x <= me.x + 3; x++) {
      if (this.sees(x, y) && this.tile(x, y).thing && !this.roofed(x, y)) things.push({ x, y });
    }
    const thing = nearest(things, 3);
    if (thing) return this.seen(thing.x, thing.y);
    const ground = GROUND[this.tile(me.x, me.y).ground];
    return { noun: ground, tone: 'plain' };
  }

  place() {
    return this.me.x < 36 ? ['柳河村', 'Willow River Village'] : this.me.x < 58 ? ['竹林', 'Bamboo Forest'] : ['古寺', 'Old Temple'];
  }
}
