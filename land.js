// The shape of the land: heights, where the rain goes, how warm it is, and so
// what the ground is and what grows. Mountains stand in the west and the sea
// lies in the east and south; every river is the rain of its own country
// finding the way down.

// How large it all is. The land is WIDE by DEEP tiles, and below it in the same map
// lies what is under it, in rows of plots, each for one place of its own. All
// else is told from these: SPAN is how much longer a side is than of the land
// that the numbers here were first made for, and a country is as wide as REGION.
const WIDE = 850, DEEP = 594, PLOT = [100, 66], PLOTS = 3;
const HIGH = DEEP + PLOTS * PLOT[1], SPAN = Math.sqrt(WIDE * DEEP / (600 * 420)), REGION = 285;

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

// Smooth noise in `layers`, each twice as fine and half as strong: about -1 to 1.
// The four corners of the cell that each layer was last asked of are kept, for
// whoever goes over the land tile by tile asks of the same cell again and again.
const CELLS = { seed: new Int32Array(4096), i: new Int32Array(4096).fill(0x7fffffff), j: new Int32Array(4096), at: new Float64Array(4 * 4096) };
function noise(seed, salt, x, y, layers = 3) {
  const { at } = CELLS;
  let sum = 0, all = 0;
  for (let n = 0, fine = 1, weight = 1; n < layers; n++, fine *= 2, weight *= 0.5) {
    const u = x * fine, v = y * fine, i = Math.floor(u), j = Math.floor(v), k = salt * 16 + fine, c = k * 4;
    if (CELLS.i[k] !== i || CELLS.j[k] !== j || CELLS.seed[k] !== (seed | 0)) {
      CELLS.i[k] = i;
      CELLS.j[k] = j;
      CELLS.seed[k] = seed;
      at[c] = chance(seed, k, i, j);
      at[c + 1] = chance(seed, k, i + 1, j);
      at[c + 2] = chance(seed, k, i, j + 1);
      at[c + 3] = chance(seed, k, i + 1, j + 1);
    }
    const a = u - i, b = v - j, s = a * a * (3 - 2 * a), t = b * b * (3 - 2 * b);
    sum += weight * (2 * lerp(lerp(at[c], at[c + 1], s), lerp(at[c + 2], at[c + 3], s), t) - 1);
    all += weight;
  }
  return sum / all * 1.5;
}

// The least first: [key, value] pairs in a binary heap.
class Heap {
  constructor() { this.keys = []; this.values = []; }
  get size() { return this.keys.length; }
  push(key, value) {
    const { keys, values } = this;
    let i = keys.length;
    for (; i > 0;) {
      const up = (i - 1) >> 1;
      if (keys[up] <= key) break;
      keys[i] = keys[up];
      values[i] = values[up];
      i = up;
    }
    keys[i] = key;
    values[i] = value;
  }
  pop() {
    const { keys, values } = this, top = values[0], key = keys.pop(), value = values.pop();
    for (let i = 0; keys.length;) {
      let down = 2 * i + 1;
      if (down < keys.length - 1 && keys[down + 1] < keys[down]) down++;
      if (down >= keys.length || keys[down] >= key) {
        keys[i] = key;
        values[i] = value;
        break;
      }
      keys[i] = keys[down];
      values[i] = values[down];
      i = down;
    }
    return top;
  }
}

const WAYS = [[1, 0], [-1, 0], [0, 1], [0, -1]];

// The cheapest ways from `starts` through whatever is numbered up to `size`:
// `steps(i, to)` calls to(j, cost) for each that can be gone to from i. Ends
// at the first, in order of cost, for which `done` is true, or when all are
// reached: { end, far, back }, where back[i] is the step before i, or -1.
// (They wait in rows, by halves of a cost, and not in one great queue: of two that
// come to nearly the same either may be first.)
function cheapest(size, starts, steps, done = () => false) {
  const far = new Float32Array(size).fill(Infinity), back = new Int32Array(size).fill(-1), rows = [[]];
  for (const i of starts) (far[i] = 0, rows[0].push(i));
  let from = 0;
  const to = (j, cost) => {
    const d = far[from] + cost;
    if (d < far[j]) (far[j] = d, back[j] = from, (rows[Math.floor(2 * d)] ??= []).push(j));
  };
  for (let n = 0; n < rows.length; n++) {
    const row = rows[n];
    if (!row) continue;
    for (let k = 0; k < row.length; k++) {
      from = row[k];
      // (It was come to more cheaply since.)
      if (2 * far[from] < n) continue;
      if (done(from, far[from])) return { end: from, far, back };
      steps(from, to);
    }
    rows[n] = null;
  }
  return { end: -1, far, back };
}
// The way that ends at i, from its end to its start.
function wayBack(back, i) {
  const way = [];
  for (; i >= 0; i = back[i]) way.push(i);
  return way;
}
// Outward from a tile, a step at a time, over all that `can(x, y, i, so)` be
// gone to (`so` many already), until `done(i)`: where each was come to from.
function flood(start, done, can) {
  const back = new Map([[start, -1]]);
  // (What is added while it is gone through is gone through too.)
  for (const i of back.keys()) {
    if (done(i)) break;
    const x = i % WIDE, y = (i - x) / WIDE;
    for (const [dx, dy] of WAYS) { const j = i + dy * WIDE + dx; if (!back.has(j) && can(x + dx, y + dy, j, back.size)) back.set(j, i); }
  }
  return back;
}
// Steps over the land, at the cost of the tile stepped on.
const over = cost => (i, to) => {
  const x = i % WIDE;
  if (x < WIDE - 1) to(i + 1, cost[i + 1]);
  if (x > 0) to(i - 1, cost[i - 1]);
  if (i < WIDE * (DEEP - 1)) to(i + WIDE, cost[i + WIDE]);
  if (i >= WIDE) to(i - WIDE, cost[i - WIDE]);
};

// The grove or the drift of flowers a place is in: which of a scatter of
// points is nearest, told as a number from 0 to 1.
function grove(seed, salt, x, y, wide) {
  const gx = Math.floor(x / wide), gy = Math.floor(y / wide);
  let best = Infinity, which = 0;
  for (let v = gy - 1; v <= gy + 1; v++) for (let u = gx - 1; u <= gx + 1; u++) {
    const h = hash(seed, salt, u, v), dx = (u + (h & 255) / 256) * wide - x, dy = (v + (h >>> 8 & 255) / 256) * wide - y, far = dx * dx + dy * dy;
    if (far < best) [best, which] = [far, (h >>> 16) / 65536];
  }
  return which;
}

// The country that a tile is in, as a number from 0 to 1: that of the nearest of
// a few middles, one to each REGION of the land, with borders that wander. Each
// has its own fortune, and its people like, sow and know what others do not
// (lives.js).
const ACROSS = Math.round(WIDE / REGION), DOWN = Math.round(DEEP / REGION);
function regionAt(seed, x, y) {
  const u = x + 30 * noise(seed, 70, x / 70, y / 70, 2), v = y + 30 * noise(seed, 71, x / 70, y / 70, 2), many = ACROSS * DOWN;
  let best = Infinity, which = 0;
  for (let n = 0; n < many; n++) {
    const h = hash(seed, 117, n, 0), a = (n % ACROSS + 0.2 + 0.6 * (h & 1023) / 1024) * WIDE / ACROSS - u, b = (Math.floor(n / ACROSS) + 0.2 + 0.6 * (h >>> 10 & 1023) / 1024) * DEEP / DOWN - v, far = a * a + b * b;
    if (far < best) [best, which] = [far, n];
  }
  return ((which + hash(seed, 118, 0, 0)) % many + 0.5) / many;
}

// The same seams run through the face of a mountain and the caves below it.
function surfaceOre(seed, x, y) {
  const ores = ['iron', 'copper', 'tin', 'coal', 'lead', 'silver', 'calamine', 'salt', 'jade', 'cinnabar', 'gold'];
  const seam = grove(seed, 13, x + 0.45 * y, y, 24);
  return ores[Math.floor(ores.length * seam ** 1.4)];
}

// Fills `put(x, y, ground, thing)` for the whole land, and tells what was
// found of it: { height, warmth, rainfall, flow, ... }.
function makeLand(seed, put) {
  const size = WIDE * DEEP, height = new Float32Array(size), warmth = new Float32Array(size), rainfall = new Float32Array(size);
  const each = f => { for (let y = 0, i = 0; y < DEEP; y++) for (let x = 0; x < WIDE; x++, i++) f(i, x, y); };
  const beside = (i, f) => {
    const x = i % WIDE, y = (i - x) / WIDE;
    if (x > 0) f(i - 1);
    if (x < WIDE - 1) f(i + 1);
    if (y > 0) f(i - WIDE);
    if (y < DEEP - 1) f(i + WIDE);
  };

  // A spine across the west, a low pass through it, and a gulf between two
  // capes. They move and turn together with the folding of the land.
  const tilt = lerp(-0.48, 0.48, chance(seed, 42, 0)), spine = lerp(0.14, 0.34, chance(seed, 42, 1)) * WIDE;
  const pass = lerp(0.2, 0.75, chance(seed, 42, 2)) * DEEP, gulf = lerp(0.17, 0.69, chance(seed, 42, 3)) * DEEP;
  const reach = lerp(0.16, 0.44, chance(seed, 42, 4));
  each((i, x, y) => {
    const u = x / WIDE, v = y / DEEP;
    const a = x + 22 * noise(seed, 1, x / 60, y / 60, 2), b = y + 22 * noise(seed, 2, x / 60, y / 60, 2);
    const across = a - spine - (b - DEEP / 2) * tilt, along = b + (a - spine) * tilt;
    const range = smoothstep(100 * SPAN, 15 * SPAN, Math.abs(across)), gap = smoothstep(63 * SPAN, 8 * SPAN, Math.abs(along - pass));
    const shore = Math.abs(b - gulf - 0.22 * (a - 0.77 * WIDE));
    const coast = smoothstep(0.475 * WIDE, 0.77 * WIDE, a) * (0.13 * smoothstep(190 * SPAN, 95 * SPAN, shore) - reach * smoothstep(85 * SPAN, 15 * SPAN, shore));
    const slope = 0.62 - 1.05 * u ** 1.4 - 0.55 * smoothstep(0.62, 1.05, v) * smoothstep(0.1, 0.7, u);
    const base = slope + coast + range * (0.3 - 0.55 * gap) + 0.47 * noise(seed, 3, a / 90, b / 90, 4);
    const crest = Math.max(0, 1 - Math.abs(noise(seed, 4, across / 34, along / 74, 4)) * 1.7);
    height[i] = base + 0.75 * smoothstep(0.05, 0.75, base) * crest * crest + 0.04 * noise(seed, 5, x / 7, y / 7, 2);
    warmth[i] = v + 0.18 * noise(seed, 6, x / (80 * SPAN), y / (80 * SPAN), 2);
    rainfall[i] = 0.3 * u + 0.25 * v + 0.44 * noise(seed, 7, x / (62 * SPAN), y / (62 * SPAN), 3);
  });
  // Air from the eastern sea sheds rain as it rises. A ridge shelters the
  // valleys behind it until the wind picks up moisture again.
  for (let y = 0; y < DEEP; y++) {
    let wind = 0, barrier = 0;
    for (let i = (y + 1) * WIDE - 1; i >= y * WIDE; i--) {
      const rise = Math.max(0, height[i]) - wind;
      wind += 0.16 * rise;
      barrier = Math.max(wind, barrier - 0.009);
      rainfall[i] += 0.22 * rise - 0.36 * (barrier - wind);
    }
  }
  // Bounds are shares of the land, not heights: there is some of everything
  // in every world.
  // (Every seventh tile tells them well enough.)
  const shares = values => { const ranks = new Float32Array(Math.floor(size / 7)); for (let k = 0; k < ranks.length; k++) ranks[k] = values[7 * k]; ranks.sort(); return share => ranks[Math.floor(share * (ranks.length - 1))]; };
  const at = shares(height), rain = shares(rainfall);
  const sea = at(0.2), foot = at(0.79), hill = at(0.85), top = at(0.955);
  const arid = rain(0.07), dryish = rain(0.17), damp = rain(0.72), soaked = rain(0.93);

  // The sea is what is low and open to the edge; water rises from it over the
  // land, so every tile learns where it drains to and what stands in a bowl.
  const level = new Float32Array(size), down = new Int32Array(size).fill(-1), order = [], open = new Heap(), met = new Uint8Array(size);
  // Everything already below the spillway has one level. Draw from this
  // pool in random order so the channels across a flat don't run in rows.
  const isSea = new Uint8Array(size), pool = [];
  each((i, x, y) => {
    if ((x === 0 || y === 0 || x === WIDE - 1 || y === DEEP - 1) && height[i] < sea) {
      isSea[i] = met[i] = 1;
      level[i] = sea;
      pool.push(i);
    }
  });
  while (open.size || pool.length) {
    let i;
    if (pool.length) {
      const k = Math.floor(chance(seed, 8, order.length) * pool.length);
      i = pool[k];
      pool[k] = pool[pool.length - 1];
      pool.pop();
    } else i = open.pop();
    order.push(i);
    beside(i, j => {
      if (met[j]) return;
      met[j] = 1;
      down[j] = i;
      isSea[j] = isSea[i] && height[j] < sea ? 1 : 0;
      level[j] = Math.max(height[j], level[i]);
      if (level[j] === level[i]) pool.push(j);
      else open.push(level[j], j);
    });
  }
  const flow = new Float32Array(size), rainLine = rain(0.32);
  for (let k = order.length - 1; k >= 0; k--) {
    const i = order[k];
    if (isSea[i]) continue;
    flow[i] += 0.12 + 0.88 * smoothstep(arid, rainLine, rainfall[i]) + 0.35 * smoothstep(damp, soaked, rainfall[i]);
    if (down[i] >= 0) flow[down[i]] += flow[i];
  }

  // Lakes are the bowls deep enough to hold one; rivers widen as they gather.
  const water = new Uint8Array(size), stream = new Float32Array(size), core = new Uint8Array(size);  // 1 a river, 2 a lake; how great it is, and where its midst
  const bowl = shares(level.map((l, i) => isSea[i] ? 0 : l - height[i]))(0.965);
  each(i => { if (!isSea[i] && level[i] - height[i] > Math.max(bowl, 0.02)) water[i] = 2; });
  each((i, x, y) => {
    if (isSea[i] || flow[i] < 260) return;
    const r = flow[i] > 5200 ? 2 : flow[i] > 1500 ? 1 : 0;
    for (let v = -r; v <= r; v++) for (let u = -r; u <= r; u++) {
      const j = (y + v) * WIDE + x + u;
      if (x + u >= 0 && x + u < WIDE && y + v >= 0 && y + v < DEEP && Math.abs(u) + Math.abs(v) <= r + 1 && !isSea[j] && water[j] !== 2) {
        // Water spreads out on a plain, not up the sides of a gorge.
        if (height[j] > level[i] + 0.055) continue;
        water[j] = 1;
        stream[j] = Math.max(stream[j], flow[i]);
        if (Math.abs(u) + Math.abs(v) < Math.max(r, 1)) core[j] = 1;
      }
    }
  });

  // How far each tile is from fresh water and from the sea, up to eight.
  const near = from => {
    const far = new Uint8Array(size).fill(9);
    let edge = [];
    each(i => { if (from(i)) (far[i] = 0, edge.push(i)); });
    for (let d = 1; d < 9; d++) {
      const next = [];
      for (const i of edge) beside(i, j => { if (far[j] === 9) (far[j] = d, next.push(j)); });
      edge = next;
    }
    return far;
  };
  // The lie of the land, small bumps smoothed away: how steep it is, and
  // whether it swells (more than 0) or sinks.
  const smooth = new Float32Array(size), steep = new Float32Array(size), swell = new Float32Array(size);
  // (Along the rows first, and then those sums down the columns.)
  const along = new Float32Array(size);
  each((i, x) => { for (let a = Math.max(-2, -x); a <= 2 && x + a < WIDE; a++) along[i] += height[i + a]; });
  each((i, x, y) => {
    let sum = 0;
    for (let b = Math.max(-2, -y); b <= 2 && y + b < DEEP; b++) sum += along[i + b * WIDE];
    smooth[i] = sum / ((Math.min(x, 2) + Math.min(WIDE - 1 - x, 2) + 1) * (Math.min(y, 2) + Math.min(DEEP - 1 - y, 2) + 1));
  });
  each((i, x, y) => {
    if (x < 3 || y < 3 || x > WIDE - 4 || y > DEEP - 4) return;
    steep[i] = Math.hypot(smooth[i + 1] - smooth[i - 1], smooth[i + WIDE] - smooth[i - WIDE]);
    swell[i] = 4 * smooth[i] - smooth[i - 3] - smooth[i + 3] - smooth[i - 3 * WIDE] - smooth[i + 3 * WIDE];
  });
  const lean = shares(steep), curve = shares(swell), sheer = lean(0.965), sloping = lean(0.8), swells = curve(0.9), crests = curve(0.96), sinks = curve(0.07);
  // Land that water has cut off from the rest: islands.
  const isle = new Uint8Array(size), been = new Uint8Array(size);
  each(i => {
    if (been[i] || isSea[i] || water[i]) return;
    const all = [i];
    been[i] = 1;
    for (const j of all) beside(j, k => { if (!been[k] && !isSea[k] && !water[k]) (been[k] = 1, all.push(k)); });
    if (all.length < 60) for (const j of all) isle[j] = 1;
  });
  const toWater = near(i => water[i]), toSea = near(i => isSea[i]), toLand = near(i => !isSea[i] && !water[i]);

  const loessy = rain(0.27), wonders = [];
  each((i, x, y) => {
    const h = height[i], c = chance(seed, 9, x, y), warm = warmth[i] - 0.5 * smoothstep(foot, top, h), wet = rainfall[i];
    const patch = isSea[i] ? 0 : noise(seed, 10, x / 26, y / 26, 3);
    const w = warm * 100, grows = (place, salt = 15) => flora(place, w, chance(seed, salt, x, y));
    let ground = 'grass', thing = null;
    // (What would grow is asked only where something does: `c` is below the last.)
    const pick = list => list.find(([p]) => c < p)?.[1] ?? null;
    if (isSea[i]) {
      ground = toLand[i] < 3 ? 'shallow' : 'deep';
      if (toLand[i] >= 3 && toLand[i] < 7) {
        // A bay has land on most sides of it.
        let n = 0;
        for (let k = 0; k < 16; k++) {
          const u = x + Math.round(9 * Math.cos(k * Math.PI / 8)), v = y + Math.round(9 * Math.sin(k * Math.PI / 8));
          if (u >= 0 && u < WIDE && v >= 0 && v < DEEP && !isSea[v * WIDE + u]) n++;
        }
        if (n >= 9) ground = 'bay';
      }
      // Coral, where the sea is warm.
      if (warm > 0.58 && toLand[i] > 2 && noise(seed, 17, x / 13, y / 13, 2) > 0.42) (ground = c < 0.6 ? 'reef' : 'shallow', thing = c < 0.42 ? '珊' : c > 0.9 ? '藻' : null);
    }
    else if (water[i] === 2) {
      ground = 'lake';
      if (c < 0.45 * smoothstep(5, 0, toLand[i]) * smoothstep(-0.35, 0.45, patch)) thing = flora('pond', w, grove(seed, 18, x, y, 7));
    } else if (water[i]) {
      const f = stream[i], drop = down[i] >= 0 ? smooth[i] - smooth[down[i]] : 0;
      ground = h > foot ? (steep[i] > sloping && drop > 0 && h > hill ? 'falls' : 'ravine') : !core[i] ? 'shallow' : f > 800 && toSea[i] < 9 ? 'estuary' : steep[i] > sloping && drop > 0 ? 'rapids' : f > 5200 ? 'great' : f > 800 ? 'water' : 'brook';
      if (['shallow', 'brook'].includes(ground) && c < 0.12) thing = flora('marsh', w, grove(seed, 19, x, y, 8));
    } else if (toSea[i] < 3 + 2 * patch && h < foot) {
      ground = toSea[i] < 3 && noise(seed, 20, x / 17, y / 17, 2) > 0.35 ? 'tidal' : 'beach';
      thing = ground === 'beach' ? pick([[toSea[i] > 1 ? 0.13 : 0, grows('beach')], [0.15, 'boulder']]) : pick([[0.03, 'reed']]);
    } else if (isle[i]) {
      ground = 'islet';
      thing = pick([[0.1, warm > 0.3 ? 'willow' : 'pine'], [0.25, grows('shore')], [0.3, 'nest']]);
    } else if (steep[i] > sheer && h > foot * 0.9 && h < top && chance(seed, 14, x >> 1, y >> 1) < 0.8) ground = 'cliff';
    else if (h > top) ground = warm < -0.16 && noise(seed, 21, x / 15, y / 15, 2) > -0.1 ? 'glacier' : 'peak';
    else if (h > hill) {
      ground = 'mountain';
      // Ore shows where the rock is broken.
      const vein = noise(seed, 12, x / 9, y / 9, 2);
      if (vein > 0.62) {
        ground = 'rock';
        if (c < 0.42) thing = surfaceOre(seed, x, y);
      }
    } else if (h > foot) {
      ground = warm < 0.12 ? 'snow' : patch > 0.12 ? 'alpine' : 'rock';
      // Bare fans of broken stone below the steepest faces.
      if (steep[i] > sloping && swell[i] < 0 && patch < 0.24) ground = 'scree';
      thing = c >= 0.33 ? null : ground === 'alpine' ? c < 0.26 && pick([[0.04, 'boulder'], [0.26, flora('alpine', w, grove(seed, 22, x, y, 9))]]) || null
        : pick([[0.12, 'boulder'], [0.27, warm < 0.45 ? 'pine' : 'cypress'], [0.31, grows('rock')], [0.33, 'dead']]);
    } else {
      // Damp bottomland follows a stream even through a dry country.
      const bank = smoothstep(8, 1, toWater[i]) * smoothstep(sloping, 0, steep[i]);
      const soil = wet + 0.22 * bank;
      const cold = warm < 0.24, dry = soil < dryish;
      if (dry) ground = flow[i] > 60 && flow[i] < 260 ? 'gully' : soil < arid ? 'desert' : 'steppe';
      else if (cold) ground = 'snow';
      else if (soil > soaked && bank > 0.08 && patch > -0.2) ground = 'marsh';
      else if (soil > damp && patch > 0) ground = 'moss';
      else if (swell[i] > crests) ground = 'ridgeway';
      else if (swell[i] > swells) ground = 'hill';
      else if (swell[i] < sinks) ground = 'valley';
      else if (steep[i] > sloping) ground = 'slope';
      else if (patch < -0.55) ground = 'soil';
      const canopy = patch + 0.22 * bank + 0.2 * smoothstep(dryish, soaked, soil) - 0.12 * smoothstep(swells, crests, swell[i]);
      const forest = !dry && canopy > (cold ? 0.12 : 0.22);
      if (!dry && soil < loessy && !cold && warm < 0.56) ground = steep[i] > sloping ? 'gully' : 'loess';
      if (cold && !dry && warm < 0.07 && patch < 0.05) ground = 'tundra';
      // Green peaks that stand alone out of the plain, where it is warm and wet.
      if (warm > 0.5 && wet > loessy && noise(seed, 23, x / 50, y / 50, 2) > 0.3) {
        const gx = Math.floor(x / 8), gy = Math.floor(y / 8);
        for (let v = gy - 1; v <= gy + 1; v++) for (let u = gx - 1; u <= gx + 1; u++) {
          const n = hash(seed, 24, u, v);
          if ((n & 7) < 6 && Math.hypot((u + (n >> 3 & 31) / 32) * 8 - x, ((v + (n >> 8 & 31) / 32) * 8 - y) * 1.25) < 1.5 + (n >>> 13 & 15) / 9 && toWater[i] > 1) ground = 'karst';
        }
      }
      if (ground === 'karst') thing = null;
      else if (toWater[i] < 3 && !cold && ground !== 'marsh') {
        if (dry && toWater[i] < 2 && patch < 0.1) ground = 'alkali';
        else if (patch < -0.1 && toWater[i] < 2) ground = noise(seed, 11, x / 44, y / 44, 2) < -0.3 ? 'clay' : 'sand';
        if (ground !== 'alkali' && c < 0.25) thing = pick([[0.2, flora('shore', w, grove(seed, 25, x, y, 9))], [0.25, grows('open')]]);
      } else if (ground === 'marsh') thing = c >= 0.5 ? null : pick([[0.42, flora('marsh', w, grove(seed, 26, x, y, 8))], [0.45, 'dead'], [0.5, grows('pond')]]);
      else if (ground === 'desert') {
        // The wind builds parallel crests across the sand. Plants shelter in the troughs.
        const ridge = Math.cos((x + tilt * y) * 0.58 + 3 * noise(seed, 50, x / 30, y / 18, 2));
        if (ridge > 0.55 && steep[i] < sloping) ground = 'dune';
        else thing = pick([[0.045, grows('desert')], [0.053, 'boulder'], [0.056, 'bones']]);
      }
      else if (ground === 'tundra') thing = c >= 0.18 ? null : pick([[0.16, flora('tundra', w, grove(seed, 27, x, y, 9))], [0.18, 'boulder']]);
      else if (ground === 'steppe') thing = c >= 0.04 + 0.08 * Math.max(patch, 0) ? null : pick([[0.04 + 0.08 * Math.max(patch, 0), flora('steppe', w, grove(seed, 28, x, y, 10))]]);
      else if (ground === 'loess' || ground === 'gully') thing = c >= 0.09 ? null : pick([[0.08, flora('loess', w, grove(seed, 29, x, y, 9))], [0.09, grows('wood')]]);
      else if (forest) {
        // A grove has a tree that leads it, one or two that follow, and what
        // grows in their shade.
        if (ground === 'grass' && canopy > 0.46 && soil < damp) ground = 'litter';
        const thick = 0.16 + 0.27 * smoothstep(0.15, 0.85, canopy), id = c < thick ? grove(seed, 30, x, y, 21) : 0, other = k => (id * k) % 1;
        if (c < thick + 0.06) thing = pick([[thick * 0.7, flora('wood', w, id)], [thick * 0.88, flora('wood', w, other(7.3))], [thick, flora('wood', w, other(13.7))],
          [thick + 0.06, flora('under', w, (grove(seed, 31, x, y, 7) + 0.3 * chance(seed, 32, x, y)) % 1)]]);
      } else {
        // Out of the woods lone trees stand, and flowers grow in drifts.
        const drift = c < 0.35 ? grove(seed, 33, x, y, 12) : 0;
        if (c < 0.35) thing = pick([[0.012, cold ? 'pine' : grows('wood')], [0.02, 'boulder'], [cold ? 0.03 : 0.05 + 0.3 * smoothstep(0.55, 1, drift), flora('open', w, (drift * 5.7) % 1)]]);
      }
    }
    put(x, y, ground, thing);
  });
  // Where a river begins there is a spring, and under a waterfall a pool.
  each((i, x, y) => {
    if (water[i] !== 1 || flow[i] < 260) return;
    let first = true;
    beside(i, j => { if (down[j] === i && flow[j] >= 260) first = false; });
    if (first && height[i] < top) put(x, y, 'spring', null);
    const below = down[i];
    if (below >= 0 && height[i] > hill && height[below] <= hill && !isSea[below]) {
      const deepen = j => {
        if (!isSea[j] && height[j] <= hill) put(j % WIDE, Math.floor(j / WIDE), 'pool', null);
      };
      deepen(below);
      beside(below, deepen);
    }
  });
  // ---- wonders: single things that a land has one or a few of.
  const lowland = (x, y) => { const i = y * WIDE + x; return !isSea[i] && !water[i] && height[i] < foot; };
  const best = (score, away = 0) => {
    let at = null, top_ = 0.5;
    for (let y = 22; y < DEEP - 22; y += 4) for (let x = 22; x < WIDE - 22; x += 4) {
      // (What comes to nothing much is not looked at any further.)
      const base = score(y * WIDE + x, x, y);
      if (base + 0.12 <= top_) continue;
      const good = base + 0.12 * chance(seed, 34, x, y);
      if (good > top_ && wonders.every(w => Math.hypot(w.at[0] - x, w.at[1] - y) > away)) [at, top_] = [[x, y], good];
    }
    return at;
  };
  const disc = ([cx, cy], r, f) => { for (let y = cy - r; y <= cy + r; y++) for (let x = cx - r; x <= cx + r; x++) { const i = y * WIDE + x; if (x >= 0 && y >= 0 && x < WIDE && y < DEEP) f(i, x, y, Math.hypot(x - cx, y - cy) + 1.6 * noise(seed, 35, x / 5, y / 5, 2)); } };
  // A mountain of fire, and what has run down from it.
  const fire = best(i => height[i] > hill && toWater[i] > 6 && toSea[i] > 6
    ? 0.7 + 0.3 * smoothstep(hill, top, height[i]) + 0.25 * smoothstep(swells, crests, swell[i]) : 0);
  if (fire) {
    // A dark rim around the vent; ash falls farther downwind, to the west.
    disc(fire, 17, (i, x, y, d) => {
      if (water[i] || isSea[i]) return;
      const c = chance(seed, 37, x, y), drift = d + 0.3 * (x - fire[0]);
      if (d < 2.3) put(x, y, 'crater');
      else if (d < 4.5) put(x, y, 'char', c < 0.18 ? 'embers' : null);
      else if (drift < 9) put(x, y, 'ash', c < 0.06 ? 'embers' : null);
      else if (drift < 12 + 2 * noise(seed, 36, x / 6, y / 6, 2)) put(x, y, 'rubble', c < 0.12 ? 'dead' : null);
    });
    const summit = fire[1] * WIDE + fire[0];
    for (const [dx, dy] of WAYS) {
      let i = summit + 2 * (dx + dy * WIDE);
      const length = 11 + (hash(seed, 38, dx, dy) & 7);
      for (let n = 0; n < length && i >= 0 && i !== summit && !water[i] && !isSea[i]; n++, i = down[i]) {
        put(i % WIDE, Math.floor(i / WIDE), 'lava');
      }
    }
    wonders.push({ name: 'volcano', at: fire });
  }
  for (let n = 0; n < Math.round(4 * SPAN); n++) {
    const at = best((i, x, y) => height[i] > foot * 0.96 && height[i] < hill && toWater[i] > 4 && toSea[i] > 4 ? 0.8 + (fire ? 0.3 * smoothstep(130, 30, Math.hypot(x - fire[0], y - fire[1])) : 0) : 0, 45);
    if (!at) break;
    disc(at, 5, (i, x, y, d) => {
      if (water[i] || isSea[i]) return;
      if (d < 1.7) put(x, y, 'hotspring');
      else if (d < 3.4) put(x, y, 'rock', chance(seed, 39, x, y) < 0.2 ? 'boulder' : null);
    });
    wonders.push({ name: 'hot', at });
  }
  // Water and palms in the desert.
  for (let n = 0; n < Math.round(3 * SPAN); n++) {
    const at = best((i, x, y) => rainfall[i] < arid && lowland(x, y) && toWater[i] > 7 && toSea[i] > 7
      ? 0.7 + 0.2 * smoothstep(0.1, 0.6, warmth[i]) + 0.2 * smoothstep(0, sinks, swell[i]) : 0, 40);
    if (!at) break;
    disc(at, 8, (i, x, y, d) => {
      if (isSea[i] || water[i]) return;
      const trees = warmth[i] < 0.4 ? ['poplar', 'jujube', '柽', 'willow'] : ['poplar', 'jujube', 'palm', '柽', 'willow'];
      if (d < 2.6) put(x, y, 'pond', chance(seed, 40, x, y) < 0.12 ? 'reed' : null);
      else if (d < 6) put(x, y, 'grass', chance(seed, 40, x, y) < 0.34 ? trees[Math.floor(chance(seed, 41, x >> 1, y >> 1) * trees.length)] : null);
    });
    wonders.push({ name: 'oasis', at });
  }
  // Peach trees on both banks, an open strip between blossom and water.
  const peach = best(i => water[i] === 1 && flow[i] >= 260 && flow[i] < 800 && height[i] < foot && toSea[i] > 7
    && warmth[i] > 0.34 && warmth[i] < 0.68 ? 1 + 0.4 * smoothstep(0, sinks, swell[i]) - steep[i] : 0, 42);
  if (peach) {
    disc(peach, 18, (i, x, y, d) => {
      if (d > 16 || !lowland(x, y) || toWater[i] > 7 || warmth[i] < 0.3 || warmth[i] > 0.72) return;
      const density = smoothstep(8, 3, toWater[i]) * smoothstep(16, 9, d);
      const c = chance(seed, 46, x, y);
      put(x, y, toWater[i] === 1 ? 'sand' : 'grass', toWater[i] > 1 && c < density * 0.44 ? 'peach' : c > 0.83 ? 'flower' : null);
    });
    wonders.push({ name: 'blossom', label: ['桃花溪', 'Peach Blossom Brook'], at: peach, radius: 14 });
  }
  // A chain of mineral pools. The lips follow contours of the same inclined
  // basin, so each descending terrace has a shallow rim and a deep side.
  const pools = best(i => height[i] > foot && height[i] < hill && toWater[i] > 6 && toSea[i] > 6
    ? 1 + smoothstep(sloping, 0, steep[i]) : 0, 38);
  if (pools) {
    const angle = chance(seed, 47, 0) * Math.PI, a = Math.cos(angle), b = Math.sin(angle);
    disc(pools, 16, (i, x, y, d) => {
      if (isSea[i] || water[i] || d > 14) return;
      const dx = x - pools[0], dy = y - pools[1], along = dx * a + dy * b, across = dy * a - dx * b;
      const bend = across + 2 * Math.sin(along / 4), edge = Math.hypot(along, bend * 1.65) + d * 0.25;
      if (edge > 15) return;
      const t = (along + 0.1 * bend ** 2 + noise(seed, 48, x / 4, y / 4, 2)) / 4.5;
      const depth = t - Math.floor(t);
      if (edge > 12 || depth < 0.24) put(x, y, 'rock', edge > 13 && chance(seed, 49, x, y) < 0.28 ? 'pine' : null);
      else put(x, y, depth < 0.52 ? 'shallow' : depth < 0.84 ? 'pond' : 'pool');
    });
    wonders.push({ name: 'pools', label: ['彩池', 'Terraced Pools'], at: pools, radius: 12 });
  }
  return { height, warmth, rainfall, flow, wonders, foot, top, sea, toWater, toSea };
}
