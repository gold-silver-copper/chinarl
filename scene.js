// One moment of the world as what the GPU draws: every tile with its
// character, colours and how well it is seen, and the figures over them.
// Places are in the face's own pixels, sixteen to a tile, so that everything
// lies on one grid whatever it is enlarged by.

const TILE = 16;

// The kinds of figure, as the shader numbers them.
const KIND = { actor: 1, mote: 2, glow: 3, pop: 4, dragon: 5 };

const FIGURE = 16;  // numbers a figure: [x, y, side, enlarged], [atlas x, y, kind, param], colour, back
const rgb = hex => [(hex >> 16 & 255) / 255, (hex >> 8 & 255) / 255, (hex & 255) / 255];
const middle = (x, y) => [(x + 0.5) * TILE, (y + 0.5) * TILE];

// Where an actor is drawn: gliding from tile to tile, lunging as it strikes.
function glide(a, now) {
  const t = smoothstep(0, 1, (now - a.moved) / (STEP * 0.95));
  const [x0, y0] = middle(...a.from), [x1, y1] = middle(a.x, a.y);
  let x = lerp(x0, x1, t), y = lerp(y0, y1, t) - Math.sin(t * Math.PI) * 2;
  if (a.struck) {
    const reach = Math.sin(clamp((now - a.struck.when) / 0.24, 0, 1) * Math.PI) * 7;
    x += Math.sign(a.struck.x - a.x) * reach;
    y += Math.sign(a.struck.y - a.y) * reach;
  }
  return [x, y];
}

// The dragon's path: in from far off, round and round the temple.
function dragonAt(u) {
  const [x, y] = middle(...TEMPLE);
  const reach = (8.2 + 24 * Math.exp(-u * 1.15)) * TILE, turn = 3.5 + u * 1.12;
  const wave = Math.sin(u * 5.2) * 0.9 * TILE;
  return [x + Math.cos(turn) * (reach + wave), y + Math.sin(turn) * (reach * 0.72 + wave)];
}

class Scene {
  constructor(glyphs) {
    this.glyphs = glyphs;
    this.cells = new Uint32Array(WIDE * HIGH * 4);
    this.figures = new Float32Array(FIGURE * 1024);
    this.begin();
  }

  // Another world is to be drawn.
  begin() {
    this.count = 0;
    this.eye = null;
    // How far each tile has come out of the dark, and into sight.
    this.known = new Float32Array(WIDE * HIGH);
    this.clear = new Float32Array(WIDE * HIGH);
  }

  // The world at `now` seconds, for a map `wide` by `high` of its pixels.
  build(world, sky, now, wide, high) {
    const dt = this.eye ? clamp(now - this.eye.when, 0, 1) : 1;
    Object.assign(this, { world, sky, now, wide, high, count: 0 });
    this.mine = glide(world.me, now);
    this.head = sky.dragon === null ? [-9999, -9999] : dragonAt(sky.dragon);
    this.follow(dt);
    this.tiles(dt);
    this.motes();
    this.actors();
    if (sky.dragon !== null) this.serpent();
    this.rain();
    this.pops();
  }

  follow(dt) {
    const goal = [0, 1].map(i => {
      const half = [this.wide, this.high][i] / 2, far = [WIDE, HIGH][i] * TILE;
      return far < half * 2 ? far / 2 : clamp(this.mine[i], half, far - half);
    });
    const k = this.eye && dt < 1 ? 1 - Math.exp(-dt * 5) : 1;
    this.eye = { at: goal.map((v, i) => k === 1 ? v : lerp(this.eye.at[i], v, k)), when: this.now };
    this.view = [Math.round(this.eye.at[0] - this.wide / 2), Math.round(this.eye.at[1] - this.high / 2)];
  }

  tiles(dt) {
    const { world, cells, glyphs } = this, bytes = new Uint8Array(cells.buffer);
    const taken = new Set(world.actors.filter(a => a.life > 0 && world.sees(a.x, a.y)).map(a => a.y * WIDE + a.x));
    const ease = 1 - Math.exp(-dt * 7);
    world.tiles.forEach((tile, i) => {
      this.known[i] += (world.known[i] - this.known[i]) * ease;
      this.clear[i] += (world.visible[i] - this.clear[i]) * ease;
      const x = i % WIDE, y = Math.floor(i / WIDE);
      const ground = world.roofed(x, y) ? 'roof' : tile.ground, thing = ground === 'roof' ? null : tile.thing;
      const { drawn } = GROUND[ground], c = thing ? THING[thing].zh : drawn[hash(world.seed, 21, x, y) % drawn.length];
      const [u, v] = taken.has(i) ? [0xffff, 0] : glyphs.get('full', c);
      const [bg, fg] = LOOK.ground[ground];
      cells[i * 4] = u | v << 16;
      cells[i * 4 + 1] = (thing ? LOOK.thing[thing] : fg) | (THINGS.indexOf(thing) + 1) << 24;
      cells[i * 4 + 2] = bg | GROUNDS.indexOf(ground) << 24;
      bytes.set([world.lamp[i] * 255, this.known[i] * 255, this.clear[i] * 255, tile.blood], i * 16 + 12);
    });
  }

  // A character with its middle at a point of the world, `times` its size.
  figure(kind, c, [x, y], color, alpha, { face = 'full', times = 1, param = 0, back = LOOK.outline } = {}) {
    const [u, v, side] = this.glyphs.get(face, c), wide = side * times;
    const left = Math.round(x - this.view[0] - wide / 2), top = Math.round(y - this.view[1] - wide / 2);
    if (left > this.wide || top > this.high || left < -wide || top < -wide) return;
    if ((this.count + 1) * FIGURE > this.figures.length) return;
    this.figures.set([left, top, side, times, u, v, KIND[kind], param, ...rgb(color), alpha, ...rgb(back), 1], this.count++ * FIGURE);
  }

  actors() {
    const { world, now } = this;
    // (I am drawn last, over everyone.)
    for (const a of [...world.actors].reverse()) {
      const gone = a.life > 0 ? 0 : (now - a.hurt - 0.15) / 0.7;
      if (gone >= 1 || !world.sees(a.x, a.y) || world.roofed(a.x, a.y)) continue;
      const param = clamp(1 - (now - a.hurt) / 0.35, 0, 1);
      this.figure('actor', WHO[a.who].glyph, glide(a, now), LOOK.who[a.who], 1 - Math.max(gone, 0), { param });
    }
  }

  // Petals from the peach trees, smoke from the fires, fireflies at night.
  motes() {
    const { world, now, view: [vx, vy], wide, high, sky } = this;
    const x0 = Math.floor(vx / TILE) - 2, y0 = Math.floor(vy / TILE) - 2;
    for (let y = y0; y < y0 + high / TILE + 4; y++) for (let x = x0; x < x0 + wide / TILE + 4; x++) {
      if (!world.sees(x, y) || world.roofed(x, y)) continue;
      const thing = world.tile(x, y).thing;
      const [count, c, color, long] = {
        peach: [1, '花', LOOK.thing.flower, 5],
        fire: [3, '烟', LOOK.smoke, 3.2],
        incense: [2, '烟', LOOK.smoke, 4],
      }[thing] ?? [0];
      const [cx, cy] = middle(x, y);
      for (let i = 0; i < count; i++) {
        const seed = chance(world.seed, 31 + i, x, y) + i / count, t = (now / long + seed) % 1;
        const sway = Math.sin(now * 1.7 + seed * 40);
        const at = thing === 'peach' ? [cx + 6 + t * 40 + sway * 5, cy + t * 30] : [cx + t * 11 + sway * 4, cy - 6 - t * 46];
        this.figure('mote', c, at, color, Math.sin(t * Math.PI), { face: 'tiny' });
      }
    }
    // Each keeps to its own place in the world, and wanders there.
    const wrap = (v, about, span) => about + (((v - about) % span) + span) % span;
    const flies = 26 * smoothstep(0.75, 1, sky.night) * (wide * high) / (480 * 360);
    for (let i = 0; i < Math.floor(flies); i++) {
      const a = chance(world.seed, 41, i), b = chance(world.seed, 42, i);
      const at = [
        wrap(a * 9000, vx, wide) + Math.sin(now * 0.7 + a * 60) * 16,
        wrap(b * 7000, vy, high) + Math.cos(now * 0.9 + b * 60) * 12,
      ];
      this.figure('glow', '萤', at, LOOK.thing.lantern, 1, { face: 'tiny', param: 0.5 + 0.5 * Math.sin(now * 2.3 + a * 50) });
    }
  }

  serpent() {
    const long = 34, u = this.sky.dragon;
    // Tail first, so that each part lies over the one behind it.
    for (let i = long; i >= 0; i--) {
      const [c, times] = !i ? ['龙', 3] : i === long ? ['尾', 1] : i % 9 === 4 ? ['爪', i < 9 ? 2 : 1] : ['鳞', i < 5 ? 2 : 1];
      this.figure('dragon', c, dragonAt(u - (i ? 0.07 + i * 0.082 : 0)), LOOK.who.dragon, 1, { times, param: i / long, back: LOOK.scales });
    }
  }

  rain() {
    const { now, wide, high, view: [vx, vy] } = this;
    const count = 230 * this.sky.rain * (wide * high) / (480 * 360);
    for (let i = 0; i < count; i++) {
      const near = 0.6 + 0.4 * chance(5, 43, i), whole = i % 6 === 0;
      const fall = (chance(5, 44, i) + now * 1.15 * near) % 1;
      const span = wide + 20, x = ((chance(5, 45, i) * span - fall * 44) % span + span) % span - 10;
      this.figure('mote', whole ? '雨' : '丶', [vx + x, vy + fall * (high + 20) - 10], LOOK.rain, near * 0.8, { face: whole ? 'tiny' : 'full' });
    }
  }

  // Numbers that rise from a blow.
  pops() {
    for (const p of this.world.pops) {
      const t = this.now - p.when;
      if (t < 0 || t >= 1) continue;
      const [x, y] = middle(p.x, p.y), rise = 1 - (1 - t) ** 2;
      this.figure('pop', number(p.harm), [x + 8, y - 10 - rise * 14], p.mine ? LOOK.harm.mine : LOOK.harm.theirs, 1 - smoothstep(0.6, 1, t));
    }
  }
}
