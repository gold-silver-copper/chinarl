// One moment of the world as what the GPU draws: every tile with its
// character and colours, and the figures over them.

// A tile's side and a map character's size, in CSS pixels. A bitmap look has
// them the same, a whole number of times its face's own size (main.js: fit).
let TILE = 40, EM = 36;

// The kinds of figure, as the shaders number them.
const KIND = { actor: 1, mote: 3, dragon: 4, pop: 5, rain: 6, glow: 7 };

const FIGURE = 20;  // numbers a figure: rect, atlas rect, colour, back, [kind, param, turn, seed]
const rgb = hex => [(hex >> 16 & 255) / 255, (hex >> 8 & 255) / 255, (hex & 255) / 255];
const shaded = (v, by) => clamp((v + 0.012) * (1 + by), 0, 1) * 255;
const middle = (x, y) => [(x + 0.5) * TILE, (y + 0.5) * TILE];

// Where an actor is drawn: gliding from tile to tile, lunging as it strikes.
function glide(a, now) {
  const t = smoothstep(0, 1, (now - a.moved) / (STEP * 0.95));
  const [x0, y0] = middle(...a.from), [x1, y1] = middle(a.x, a.y);
  let x = lerp(x0, x1, t), y = lerp(y0, y1, t) - Math.sin(t * Math.PI) * 5;
  if (a.struck) {
    const reach = Math.sin(clamp((now - a.struck.when) / 0.24, 0, 1) * Math.PI) * 17;
    const [u, v] = middle(a.struck.x, a.struck.y), far = Math.max(Math.hypot(u - x1, v - y1), 1);
    x += (u - x1) / far * reach;
    y += (v - y1) / far * reach;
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
    this.cells = new Uint32Array(WIDE * HIGH * 8);
    this.figures = new Float32Array(FIGURE * 1024);
    this.count = 0;
    this.eye = null;
  }

  // The world at `now` seconds, for a map `wide` by `high` pixels.
  build(world, sky, look, now, wide, high) {
    Object.assign(this, { world, sky, look, now, wide, high, count: 0 });
    this.mine = glide(world.me, now);
    this.follow();
    this.head = sky.dragon === null ? [-99999, -99999] : dragonAt(sky.dragon);
    this.tiles();
    this.motes();
    this.actors();
    if (sky.dragon !== null) this.serpent();
    this.rain();
    this.pops();
  }

  // The nearest whole pixel; in a bitmap look, of its enlarged ones.
  on(v) {
    const step = this.look.bitmap ? EM / this.look.bitmap : 1;
    return Math.round(v / step) * step;
  }

  // A character of the map's face in the atlas.
  glyph(c, px) {
    const { look, glyphs } = this;
    if (look.bitmap) return px < EM ? glyphs.bitmap(look.tiny, c, px, 8) : glyphs.bitmap(look.map, c, px, look.bitmap);
    return glyphs.get(look.map, c, Math.round(px * look.swell));
  }

  follow() {
    const goal = [0, 1].map(i => {
      const half = [this.wide, this.high][i] / 2, far = [WIDE, HIGH][i] * TILE;
      return far < half * 2 ? far / 2 : clamp(this.mine[i], half, far - half);
    });
    const { eye, now } = this;
    // (Time running back is a walk begun again.)
    const k = eye && now >= eye.when && now - eye.when < 1 ? 1 - Math.exp(-(now - eye.when) * 5) : 1;
    this.eye = { at: goal.map((v, i) => k === 1 ? v : lerp(eye.at[i], v, k)), when: now };
    this.view = [this.on(this.eye.at[0] - this.wide / 2), this.on(this.eye.at[1] - this.high / 2)];
  }

  // Only the tiles in sight are filled: the shader asks for no others, but
  // for the lamplight of their neighbours.
  tiles() {
    const { world, look, cells } = this;
    const bytes = new Uint8Array(cells.buffer);
    const shown = (x, y) => world.roofed(x, y) ? 'roof' : world.tile(x, y)?.ground;
    const taken = new Set(world.actors.filter(a => a.life > 0).map(a => a.y * WIDE + a.x));
    const x0 = Math.max(Math.floor(this.view[0] / TILE) - 1, 0), y0 = Math.max(Math.floor(this.view[1] / TILE) - 1, 0);
    const x1 = Math.min(x0 + Math.ceil(this.wide / TILE) + 3, WIDE), y1 = Math.min(y0 + Math.ceil(this.high / TILE) + 3, HIGH);
    for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) {
      const i = y * WIDE + x, tile = world.tiles[i], ground = shown(x, y);
      const thing = ground === 'roof' ? null : tile.thing;
      const h = hash(world.seed, 21, x, y);
      let edges = 0;
      [[0, -1], [1, 0], [0, 1], [-1, 0]].forEach(([dx, dy], bit) => {
        const other = shown(x + dx, y + dy);
        if (other && GROUND[other].family !== GROUND[ground].family) edges |= 1 << bit;
      });
      const by = look.vary * (noise(world.seed, 11, x * 0.17, y * 0.17) * 1.4 + (h / 2 ** 32 - 0.5) * 0.7);
      const [bg, fg] = look.ground[ground];
      const { drawn } = GROUND[ground];
      const c = thing ? THING[thing].zh : drawn[h % drawn.length];
      const [u, v, w, k] = taken.has(i) ? [0, 0, 0, 0] : this.glyph(c, EM);
      // Atlas places in sixteenths of a pixel, so that any scale is exact enough.
      cells[i * 8] = u * 16 | v * 16 << 16;
      cells[i * 8 + 1] = w * 16 | k * 16 << 16;
      cells[i * 8 + 2] = GROUNDS.indexOf(ground) | (THINGS.indexOf(thing) + 1) << 8 | edges << 16 | tile.blood << 24;
      const ink = rgb(thing ? look.thing[thing] : fg), dim = thing ? by * 0.5 : by;
      bytes.set(ink.map(v => shaded(v, dim)), i * 32 + 12);
      bytes.set(rgb(bg).map(v => v * 255), i * 32 + 16);
      cells[i * 8 + 5] = world.lamp[i] * 255;
      cells[i * 8 + 6] = h;
    }
  }

  // A character of the map's face, its middle at a point of the world.
  figure(kind, c, px, [x, y], color, alpha, { back = 0, param = 0, turn = 0, seed = 0 } = {}) {
    if (this.look.bitmap) {
      // Upright, on one grid: what is small has a face of eight pixels, not
      // smaller ones; what is large is twice or three times the rest.
      px = px < 20 ? EM * 8 / this.look.bitmap : Math.max(Math.round(px / 36), 1) * EM;
      turn = 0;
    }
    const [u, v, w, h] = this.glyph(c, px);
    let left = x - this.view[0] - w / 2, top = y - this.view[1] - h / 2;
    if (left > this.wide || top > this.high || left < -w || top < -h) return;
    if (!turn) [left, top] = [this.on(left), this.on(top)];
    if ((this.count + 1) * FIGURE > this.figures.length) return;
    this.figures.set([
      left, top, w, h, u, v, w, h, ...rgb(color), alpha, ...rgb(back), alpha, KIND[kind], param, turn, seed,
    ], this.count++ * FIGURE);
  }

  actors() {
    const { world, look, now } = this;
    // (I am drawn last, over everyone.)
    for (const a of [...world.actors].reverse()) {
      const gone = a.life > 0 ? 0 : (now - a.hurt - 0.15) / 0.7;
      if (gone >= 1 || world.roofed(a.x, a.y)) continue;
      const [fg, back] = look.who[a.who];
      const param = clamp(1 - (now - a.hurt) / 0.35, 0, 1);
      this.figure('actor', WHO[a.who].glyph, EM, glide(a, now), fg, 1 - Math.max(gone, 0), { back, param });
    }
  }

  // Petals from the peach trees, smoke from the fires, fireflies at night.
  motes() {
    const { world, look, now, view: [vx, vy], wide, high, sky } = this;
    const x0 = Math.floor(vx / TILE) - 2, y0 = Math.floor(vy / TILE) - 2;
    for (let y = y0; y < y0 + high / TILE + 4; y++) for (let x = x0; x < x0 + wide / TILE + 4; x++) {
      const thing = world.tile(x, y)?.thing;
      const [count, c, color, long] = {
        peach: [1, '花', look.thing.flower, 5],
        fire: [3, '烟', look.words.faint, 3.2],
        incense: [2, '烟', look.words.faint, 4],
      }[thing] ?? [0];
      if (!count || world.roofed(x, y)) continue;
      const [cx, cy] = middle(x, y);
      for (let i = 0; i < count; i++) {
        const seed = chance(world.seed, 31 + i, x, y) + i / count, t = (now / long + seed) % 1;
        const sway = Math.sin(now * 1.7 + seed * 40);
        const at = thing === 'peach' ? [cx + 14 + t * 95 + sway * 12, cy + t * 70] : [cx + t * 26 + sway * 8, cy - 14 - t * 110];
        this.figure('mote', c, 15, at, color, Math.sin(t * Math.PI) * 0.75, { param: t, turn: sway * 0.6, seed });
      }
    }
    const flies = 26 * smoothstep(0.75, 1, sky.night);
    // Each keeps to its own place in the world, and wanders there.
    const wrap = (v, about, span) => about + (((v - about) % span) + span) % span;
    for (let i = 0; i < Math.floor(flies); i++) {
      const a = chance(world.seed, 41, i), b = chance(world.seed, 42, i);
      const at = [
        wrap(a * 9000, vx, wide) + Math.sin(now * 0.7 + a * 60) * 40,
        wrap(b * 7000, vy, high) + Math.cos(now * 0.9 + b * 60) * 28,
      ];
      const blink = 0.5 + 0.5 * Math.sin(now * 2.3 + a * 50);
      this.figure('glow', '萤', 13, at, look.thing.lantern, blink, { param: blink, seed: a });
    }
  }

  serpent() {
    const long = 34, u = this.sky.dragon, [fg, back] = this.look.who.dragon;
    // Tail first, so that each part lies over the one behind it.
    for (let i = long; i >= 0; i--) {
      const t = i / long, at = u - (i ? 0.07 + i * 0.082 : 0);
      const [x0, y0] = dragonAt(at - 0.02), [x1, y1] = dragonAt(at + 0.02);
      // Turned with the body, never upside down.
      let way = Math.atan2(y1 - y0, x1 - x0);
      if (way > Math.PI / 2) way -= Math.PI;
      if (way < -Math.PI / 2) way += Math.PI;
      const [c, px] = !i ? ['龙', 108] : i === long ? ['尾', 34] : i % 9 === 4 ? ['爪', 62 - 22 * t] : ['鳞', 58 - 28 * t];
      this.figure('dragon', c, px, dragonAt(at), fg, 1, { back, param: t, turn: way * (i ? 0.55 : 0.3) + 0.001, seed: t });
    }
  }

  rain() {
    const { now, wide, high, view: [vx, vy], look } = this;
    const count = 230 * this.sky.rain * (wide * high) / (1440 * 1080);
    for (let i = 0; i < count; i++) {
      const near = 0.6 + 0.4 * chance(5, 43, i), whole = i % 6 === 0;
      const fall = (chance(5, 44, i) + now * 1.15 * near) % 1;
      const span = wide + 60, x = ((chance(5, 45, i) * span - fall * 130) % span + span) % span - 30;
      const at = [vx + x, vy + fall * (high + 60) - 30];
      this.figure('rain', whole ? '雨' : '丶', whole ? 16 : 24, at, look.rain, near * (whole ? 0.8 : 0.6), { param: near, turn: 0.12, seed: near });
    }
  }

  // Numbers that rise from a blow.
  pops() {
    const { words } = this.look;
    for (const p of this.world.pops) {
      const t = this.now - p.when;
      if (t < 0 || t >= 1) continue;
      const [x, y] = middle(p.x, p.y), rise = 1 - (1 - t) ** 2;
      this.figure('pop', number(p.harm), 40, [x + 20, y - 26 - rise * 34], p.mine ? words.life : words.gear, 1 - smoothstep(0.6, 1, t), { back: words.paper, param: t });
    }
  }
}
