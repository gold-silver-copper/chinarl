// One moment of the world as what the GPU draws: every tile with its
// character, colours and how well it is seen, and the figures over them.
// Places are in the face's own pixels, sixteen to a tile, so that everything
// lies on one grid whatever it is enlarged by.

const TILE = 16;

// The kinds of figure, as the shader numbers them.
const KIND = { actor: 1, mote: 2, glow: 3, pop: 4 };

const FIGURE = 16;  // numbers a figure: [x, y, side, 0], [atlas x, y, kind, param], colour, outline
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

// The part of the world that is drawn, in tiles: no window shows more.
const SHOWN = 100;
// What the shader is told of a tile beside its colours.
const FLAG = { blood: 1, shade: 2, sways: 4, wet: 8, glints: 16, shines: 32, soft: 64, open: 128 };
// What nature made: such ground runs raggedly into its neighbours.
const SOFT = new Set(['tundra', 'alpine', 'loess', 'alkali', 'karst', 'glacier', 'tidal', 'reef', 'hotspring', 'lava', 'crater', 'brook', 'ravine', 'great', 'spring', 'pool', 'bay', 'islet', 'cliff', 'slope', 'hill', 'ridgeway', 'valley', 'gully', 'clay', 'path', 'highway', 'rubble', 'ash', 'char', 'waste', 'pond', 'road', 'falls', 'deep', 'shallow', 'water', 'lake', 'beach', 'sand', 'desert', 'steppe', 'grass', 'moss', 'marsh', 'soil', 'rock', 'mountain', 'peak', 'snow', 'cavern']);
const SWAYS = new Set(['alpine', 'slope', 'hill', 'ridgeway', 'valley', 'islet', 'waste', 'grass', 'moss', 'steppe', 'marsh', 'paddy', 'field']);
// Grounds that are green, and how light each is.
const GREEN = { grass: 0, moss: -0.08, slope: 0.1, hill: 0.2, ridgeway: 0.3, valley: -0.2, waste: -0.12 };
const IS_TREE = [false, ...THINGS.map(t => !!THING[t].tree)];
// How light a roof is that falls each way (build.js: SLOPE).
const FALLS = [0, 0.32, -0.2, 0.1, -0.08, 0.02];
const TALL = new Set(['karst', 'logs', 'masonry', 'wattle', 'shingle', 'slate', 'sod', 'cliff', 'frieze', 'window', 'wall', 'rampart', 'palace', 'palisade', 'mountain', 'peak', 'tiles', 'thatch', 'gilded', 'felt', 'earth', 'ridge', 'stone', 'slabs']);

// A colour between two.
const mixed = (a, b, t) => [16, 8, 0].reduce((c, at) => c | lerp(a >> at & 255, b >> at & 255, t) << at, 0);
// A colour a little lighter or darker.
const tinted = (hex, by) => by ? [16, 8, 0].reduce((c, at) => c | clamp((hex >> at & 255) * (1 + by), 0, 255) << at, 0) : hex;

class Scene {
  constructor(glyphs) {
    this.glyphs = glyphs;
    this.cells = new Uint32Array(SHOWN * SHOWN * 4);
    // Four numbers a tile that the shader reads smoothly between tiles: how
    // the land leans to the light, sunlight, depth of water, height.
    this.lie = new Uint8Array(SHOWN * SHOWN * 4);
    this.figures = new Float32Array(FIGURE * 1400);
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

  // The world at `now` seconds, for a map `wide` by `high` of its pixels;
  // `eye` is the tile to look at when it is not mine.
  build(world, sky, now, wide, high, eye = null) {
    const dt = this.eye ? clamp(now - this.eye.when, 0, 1) : 1;
    Object.assign(this, { world, sky, now, wide, high, count: 0 });
    this.mine = eye ? [-9999, -9999] : glide(world.me, now);
    this.follow(dt, eye);
    this.tiles(dt);
    this.motes();
    this.actors(eye);
    this.weather();
    this.pops();
  }

  follow(dt, eye) {
    const to = eye ? [(eye[0] + 0.5) * TILE, (eye[1] + 0.5) * TILE] : this.mine;
    // (Above and below are apart, though they are one map.)
    const deep = to[1] >= DEEP * TILE, from = [0, deep ? DEEP * TILE : 0], upto = [WIDE * TILE, (deep ? HIGH : DEEP) * TILE];
    const goal = [0, 1].map(i => {
      const half = [this.wide, this.high][i] / 2;
      return upto[i] - from[i] < half * 2 ? (from[i] + upto[i]) / 2 : clamp(to[i], from[i] + half, upto[i] - half);
    });
    const leap = !this.eye || dt >= 1 || Math.hypot(goal[0] - this.eye.at[0], goal[1] - this.eye.at[1]) > 20 * TILE;
    const k = leap || eye ? 1 : 1 - Math.exp(-dt * 5);
    this.eye = { at: goal.map((v, i) => k === 1 ? v : lerp(this.eye.at[i], v, k)), when: this.now };
    this.view = [Math.round(this.eye.at[0] - this.wide / 2), Math.round(this.eye.at[1] - this.high / 2)];
    this.corner = this.view.map(v => Math.floor(v / TILE) - 1);
  }

  // How much of the sun a tile has: none behind what stands higher than the
  // ray to it. It comes from the west, and lower as the day goes.
  sun(x, y) {
    const { world: { tall }, sky } = this, i = y * WIDE + x;
    if (sky.under || sky.night > 0.8 || y >= DEEP) return 1;
    const low = lerp(1.5, 0.3, clamp(sky.night * 2, 0, 1)), far = lerp(5, 15, clamp(sky.night * 2, 0, 1));
    let dark = 0;
    for (let k = 1; k <= far && dark < 1; k++) {
      const u = Math.round(x - k * 0.92), v = Math.round(y - k * 0.4);
      if (u < 0 || v < 0) break;
      dark = Math.max(dark, clamp((tall[v * WIDE + u] - tall[i] - k * low) * 2.2, 0, 1));
    }
    return 1 - dark * (1 - smoothstep(0.5, 0.8, sky.night));
  }

  // The green of a place by its climate.
  green(i) {
    const { warmth, rainfall } = this.world.land, [dry, wet] = LOOK.green, t = clamp((warmth[i] - 0.15) / 0.75, 0, 1) * 2;
    const at = list => mixed(list[Math.floor(Math.min(t, 1.999))], list[Math.floor(Math.min(t, 1.999)) + 1], t - Math.floor(Math.min(t, 1.999)));
    return mixed(at(dry), at(wet), smoothstep(0.02, 0.5, rainfall[i]));
  }

  tiles(dt) {
    const { world, cells, glyphs, lie, sky, corner: [x0, y0] } = this, bytes = new Uint8Array(cells.buffer);
    const ease = 1 - Math.exp(-dt * 7), across = Math.min(Math.ceil(this.wide / TILE) + 3, SHOWN), down = Math.min(Math.ceil(this.high / TILE) + 3, SHOWN);
    const covers = (x, y) => y < 0 || (y < DEEP) !== (y0 + 2 < DEEP) ? 'void' : world.roof(x, y) ?? GROUNDS[world.ground[y * WIDE + x]];
    for (let v = 0; v < down; v++) for (let u = 0; u < across; u++) {
      const x = x0 + u, y = y0 + v, k = v * SHOWN + u, i = y * WIDE + x;
      if (x < 0 || y < 0 || x >= WIDE || y >= HIGH) { cells.fill(0, k * 4, k * 4 + 4); cells[k * 4] = 0xffff; lie.fill(255, k * 4, k * 4 + 4); continue; }
      const [known, clear] = world.open_ ? [1, 1] : [world.known[i], world.visible[i]];
      this.known[i] += (known - this.known[i]) * (world.open_ ? 1 : ease);
      this.clear[i] += (clear - this.clear[i]) * (world.open_ ? 1 : ease);
      const ground = covers(x, y), bare = ground !== GROUNDS[world.ground[i]];
      const thing = bare ? null : THINGS[world.thing[i] - 1] ?? null, what = THING[thing];
      const h = hash(world.seed, 21, x, y), a = !bare && world.standing(x, y);
      const { wet } = GROUND[ground];
      // On clear cold nights there is frost on the grass.
      const frost = !what && GREEN[ground] !== undefined && sky.night > 0.8 && !sky.rain && world.land.warmth[i] < 0.42 && (h >>> 12) % 5 < 2;
      const c = what ? what.zh : frost ? '霜' : drawnAs(world.seed, ground, x, y);
      const [gu, gv] = (a && world.sees(x, y)) || ground === 'void' ? [0xffff, 0] : glyphs.get('full', c);
      // A roof is dark to the north and light to the south, and its ridge of its
      // own colour.
      const house = bare && ground !== 'void' ? world.places.houses[world.house[i]] : null;
      const named = house && (ground === 'ridge' || ground === 'finial' || ground === house.roof) ? house.roof : ground, [bg, plainFg] = world.styles[world.style[i]]?.colors[named] ?? LOOK.ground[named], fg = ground === 'finial' ? LOOK.ground.finial[1] : plainFg, slope = house && named === house.roof ? FALLS[world.slope[i]] : 0;
      const green = !bare && y < DEEP && GREEN[ground] !== undefined ? tinted(this.green(i), GREEN[ground]) : null;
      // Broad patches of lighter and darker land, and no two trees alike.
      const patch = slope + Math.round(noise(world.seed, 22, x / 9, y / 9, 2) * 3) / 3 * (bare || !SWAYS.has(ground) ? 0.05 : 0.1);
      const own = what?.dyed ? 0 : what?.tree ? ((h >>> 8) % 5 - 2) * 0.075 : 0;
      // Under trees it is dim, the more of them the dimmer.
      let canopy = what?.tree ? 1.5 : 0;
      if (!bare && y < DEEP) for (let d = -1; d <= 1; d++) for (let e = -1; e <= 1; e++) if ((d || e) && IS_TREE[world.thing[i + d * WIDE + e]]) canopy++;
      const shade = !TALL.has(ground) && TALL.has(covers(x, y - 1));
      const flags = (world.blood[i] && FLAG.blood) | (shade && FLAG.shade) | ((what ? what.tree || !what.blocks : SWAYS.has(ground)) && y < DEEP && FLAG.sways)
        | (wet && FLAG.wet) | (what?.ore && FLAG.glints) | ((what?.shines || ground === 'array' || GLOWS[ground] || (ground === 'window' && sky.night > 0.4 && chance(world.seed, 23, x, y) < 0.72)) && FLAG.shines)
        | (SOFT.has(ground) && FLAG.soft) | (y < DEEP && FLAG.open);
      lie[k * 4] = world.relief[i];
      lie[k * 4 + 1] = this.sun(x, y) * 255;
      lie[k * 4 + 2] = world.depth[i];
      lie[k * 4 + 3] = Math.min(world.tall[i] * 30, 255);
      const back = tinted(green ?? bg, patch - Math.min(canopy, 6) * 0.055 - (what && !what.tree ? (SOFT.has(ground) ? 0.08 : 0.34) : 0));
      cells[k * 4] = gu | gv << 16;
      cells[k * 4 + 1] = tinted(what?.dyed ? LOOK.dyes[(x * 3 + (y >> 1)) % LOOK.dyes.length] : what ? (what.tree ? LOOK.thing[thing] : legible(LOOK.thing[thing], back)) : frost ? 0xb8d0e8 : green ? mixed(green, 0xc8e890, 0.17) : fg, what ? own : patch) | (what ? 1 : 0) << 24;
      cells[k * 4 + 2] = back | GROUND_NO.get(ground) << 24;
      bytes.set([world.lamp[i] * 255, this.known[i] * 255, this.clear[i] * 255, flags], k * 16 + 12);
    }
  }

  // A character with its middle at a point of the world.
  figure(kind, c, [x, y], color, alpha, { face = 'full', param = 0 } = {}) {
    const [u, v, side] = this.glyphs.get(face, c);
    const left = Math.round(x - this.view[0] - side / 2), top = Math.round(y - this.view[1] - side / 2);
    if (left > this.wide || top > this.high || left < -side || top < -side) return;
    if ((this.count + 1) * FIGURE > this.figures.length) return;
    this.figures.set([left, top, side, 0, u, v, KIND[kind], param, ...rgb(color), alpha, ...rgb(LOOK.outline), 1], this.count++ * FIGURE);
  }

  actors(eye) {
    const { world, now, corner: [x0, y0] } = this;
    // (I am drawn last, over everyone.)
    for (const a of [...world.actors].reverse()) {
      if (a.x < x0 - 1 || a.y < y0 - 1 || a.x > x0 + SHOWN || a.y > y0 + SHOWN || (eye && a === world.me)) continue;
      const gone = a.life > 0 ? 0 : (now - a.hurt - 0.15) / 0.7;
      if (gone >= 1 || !world.sees(a.x, a.y) || world.roof(a.x, a.y)) continue;
      const param = clamp(1 - (now - a.hurt) / 0.35, 0, 1);
      this.figure('actor', WHO[a.who].glyph, glide(a, now), LOOK.who[a.who], 1 - Math.max(gone, 0), { param });
    }
  }

  // Petals, falling leaves, smoke from the fires and the chimneys, and
  // fireflies at night.
  motes() {
    const { world, now, view: [vx, vy], wide, high, sky, corner: [x0, y0] } = this;
    for (let y = y0; y < y0 + high / TILE + 4; y++) for (let x = x0; x < x0 + wide / TILE + 4; x++) {
      if (!world.sees(x, y)) continue;
      const thing = THINGS[world.thing[y * WIDE + x] - 1], roof = world.roof(x, y);
      if (roof && thing !== 'stove' && thing !== 'forge') continue;
      const [count, c, color, long] = {
        peach: [1, '花', LOOK.thing.flower, 5], cherry: [2, '花', LOOK.thing.cherry, 5], plum: [1, '花', LOOK.thing.plum, 6],
        maple: [1, '叶', LOOK.thing.maple, 6], osmanthus: [1, '花', LOOK.thing.osmanthus, 7],
        fire: [3, '烟', LOOK.smoke, 3.2], stove: [2, '烟', LOOK.smoke, 4], forge: [3, '烟', LOOK.smoke, 3], incense: [2, '烟', LOOK.smoke, 4], censer: [2, '烟', LOOK.smoke, 4.5],
      }[thing] ?? { hotspring: [1, '烟', LOOK.snow, 3.5], crater: [2, '烟', LOOK.smoke, 5] }[GROUNDS[world.ground[y * WIDE + x]]] ?? [0];
      if (!count || (c !== '烟' && chance(world.seed, 30, x, y) > 0.4)) continue;
      const [cx, cy] = middle(x, y);
      for (let i = 0; i < count; i++) {
        const seed = chance(world.seed, 31 + i, x, y) + i / count, t = (now / long + seed) % 1;
        const sway = Math.sin(now * 1.7 + seed * 40);
        const at = c !== '烟' ? [cx + 6 + t * 40 + sway * 5, cy + t * 30] : [cx + t * 11 + sway * 4, cy - 6 - t * 46];
        this.figure('mote', c, at, color, Math.sin(t * Math.PI), { face: 'tiny' });
      }
    }
    if (sky.under) return;
    // Each keeps to its own place in the world, and wanders there.
    const wrap = (v, about, span) => about + (((v - about) % span) + span) % span;
    const flies = 22 * smoothstep(0.75, 1, sky.night) * (wide * high) / (480 * 360);
    for (let i = 0; i < Math.floor(flies); i++) {
      const a = chance(world.seed, 41, i), b = chance(world.seed, 42, i);
      const at = [wrap(a * 9000, vx, wide) + Math.sin(now * 0.7 + a * 60) * 16, wrap(b * 7000, vy, high) + Math.cos(now * 0.9 + b * 60) * 12];
      this.figure('glow', '萤', at, LOOK.thing.lantern, 1, { face: 'tiny', param: 0.5 + 0.5 * Math.sin(now * 2.3 + a * 50) });
    }
  }

  weather() {
    const { now, wide, high, view: [vx, vy], sky } = this, area = (wide * high) / (480 * 360);
    for (let i = 0; i < 230 * sky.rain * area; i++) {
      const near = 0.6 + 0.4 * chance(5, 43, i), whole = i % 6 === 0;
      const fall = (chance(5, 44, i) + now * 1.15 * near) % 1;
      const span = wide + 20, x = ((chance(5, 45, i) * span - fall * 44) % span + span) % span - 10;
      this.figure('mote', whole ? '雨' : '丶', [vx + x, vy + fall * (high + 20) - 10], LOOK.rain, near * 0.8, { face: whole ? 'tiny' : 'full' });
    }
    for (let i = 0; i < 46 * sky.fog * area; i++) {
      const slow = 0.5 + 0.5 * chance(5, 56, i), span = wide + 40, x = ((chance(5, 57, i) * span + now * 9 * slow) % span + span) % span - 20;
      this.figure('mote', '雾', [vx + x, vy + chance(5, 58, i) * high + Math.sin(now * 0.4 + i) * 9], LOOK.snow, 0.35 + 0.25 * Math.sin(now * 0.5 + i * 2), { face: 'tiny' });
    }
    for (let i = 0; i < 90 * sky.snow * area; i++) {
      const slow = 0.6 + 0.4 * chance(5, 46, i), fall = (chance(5, 47, i) + now * 0.11 * slow) % 1, span = wide + 20;
      const x = ((chance(5, 48, i) * span + Math.sin(now * 0.8 + i) * 12 + fall * 60) % span + span) % span - 10;
      this.figure('mote', '雪', [vx + x, vy + fall * (high + 20) - 10], LOOK.snow, slow, { face: 'tiny' });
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
