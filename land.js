// The shape of the land: heights, where the rain goes, how warm it is, and so
// what the ground is and what grows. Mountains stand in the west and the sea
// lies in the east and south; every river is the rain of its own country
// finding the way down.

const WIDE = 520, DEEP = 360;  // the land; below it in the same map lies what is under it
const HIGH = DEEP + 132;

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
function noise(seed, salt, x, y, layers = 3) {
  let sum = 0, all = 0;
  for (let i = 0, fine = 1, weight = 1; i < layers; i++, fine *= 2, weight *= 0.5) {
    const u = x * fine, v = y * fine, i0 = Math.floor(u), j0 = Math.floor(v);
    const s = smoothstep(0, 1, u - i0), t = smoothstep(0, 1, v - j0);
    const a = chance(seed, salt * 16 + fine, i0, j0), b = chance(seed, salt * 16 + fine, i0 + 1, j0);
    const c = chance(seed, salt * 16 + fine, i0, j0 + 1), d = chance(seed, salt * 16 + fine, i0 + 1, j0 + 1);
    sum += weight * (2 * lerp(lerp(a, b, s), lerp(c, d, s), t) - 1);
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
      [keys[i], values[i]] = [keys[up], values[up]];
      i = up;
    }
    [keys[i], values[i]] = [key, value];
  }
  pop() {
    const { keys, values } = this, top = values[0], key = keys.pop(), value = values.pop();
    for (let i = 0; keys.length;) {
      let down = 2 * i + 1;
      if (down < keys.length - 1 && keys[down + 1] < keys[down]) down++;
      if (down >= keys.length || keys[down] >= key) {
        [keys[i], values[i]] = [key, value];
        break;
      }
      [keys[i], values[i]] = [keys[down], values[down]];
      i = down;
    }
    return top;
  }
}

const WAYS = [[1, 0], [-1, 0], [0, 1], [0, -1]];

// Forests, each of a few kinds of tree: the first makes most of it.
const FORESTS = {
  cold: [['pine', 'fir'], ['birch', 'pine'], ['fir', 'birch'], ['cypress', 'pine'], ['birch', 'poplar']],
  mild: [['maple', 'oak'], ['oak', 'elm'], ['pagodaTree', 'elm'], ['pine', 'maple'], ['poplar', 'elm'], ['bamboo', 'maple'], ['peach', 'apricot'], ['cherry', 'plum'], ['zelkova', 'oak'], ['chestnut', 'oak'], ['paulownia', 'toon'], ['persimmon', 'jujube'], ['pear', 'plum'], ['lacquer', 'maple']],
  warm: [['bamboo', 'camphor'], ['camphor', 'osmanthus'], ['banyan', 'bamboo'], ['bamboo', 'osmanthus'], ['peach', 'plum'], ['mulberry', 'camphor'], ['tea', 'osmanthus'], ['nanmu', 'camphor'], ['tangerine', 'pomelo'], ['lychee', 'banyan'], ['banana', 'palm'], ['sandalwood', 'bamboo']],
};
// What grows low in each, and in the open.
const UNDER = {
  cold: ['mushroom', 'fern', 'lingzhi'], mild: ['mushroom', 'fern', 'vine', 'ginseng', 'flower'], warm: ['fern', 'vine', 'orchid', 'lingzhi', 'ginger'],
};
const MEADOW = {
  cold: ['wormwood', 'flower'], mild: ['flower', 'chrysanthemum', 'peony', 'rose', 'mugwort', 'sunflower'], warm: ['orchid', 'flower', 'rose', 'peony', 'cotton'],
};

// Fills `put(x, y, ground, thing)` for the whole land, and tells what was
// found of it: { height, warmth, wet, flow }.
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

  each((i, x, y) => {
    const u = x / WIDE, v = y / DEEP;
    // (Pulled about, so that no coast or range runs straight.)
    const a = x + 26 * noise(seed, 1, x / 60, y / 60, 2), b = y + 26 * noise(seed, 2, x / 60, y / 60, 2);
    const slope = 0.62 - 1.05 * u ** 1.4 - 0.55 * smoothstep(0.62, 1.05, v) * smoothstep(0.1, 0.7, u);
    const swell = 0.55 * noise(seed, 3, a / 90, b / 90, 4);
    const crest = 1 - Math.abs(noise(seed, 4, a / 48, b / 48, 4)) * 1.7;
    const high = smoothstep(0.05, 0.75, slope + swell);
    height[i] = slope + swell + 0.75 * high * crest * crest + 0.04 * noise(seed, 5, x / 7, y / 7, 2);
    warmth[i] = v + 0.18 * noise(seed, 6, x / 80, y / 80, 2);
    rainfall[i] = 0.3 * u + 0.25 * v + 0.5 * noise(seed, 7, x / 62, y / 62, 3);
  });
  // Bounds are shares of the land, not heights: there is some of everything
  // in every world.
  const shares = values => { const ranks = Float32Array.from(values).sort(); return share => ranks[Math.floor(share * (size - 1))]; };
  const at = shares(height), rain = shares(rainfall);
  const sea = at(0.2), foot = at(0.79), hill = at(0.85), top = at(0.955);
  const arid = rain(0.07), dryish = rain(0.17), damp = rain(0.72), soaked = rain(0.93);

  // The sea is what is low and open to the edge; water rises from it over the
  // land, so every tile learns where it drains to and what stands in a bowl.
  const level = new Float32Array(size), down = new Int32Array(size).fill(-1), order = [], open = new Heap(), met = new Uint8Array(size);
  const isSea = new Uint8Array(size);
  each((i, x, y) => {
    if ((x === 0 || y === 0 || x === WIDE - 1 || y === DEEP - 1) && height[i] < sea) (isSea[i] = 1, met[i] = 1, open.push(height[i], i), level[i] = sea);
  });
  while (open.size) {
    const i = open.pop();
    order.push(i);
    beside(i, j => {
      if (met[j]) return;
      met[j] = 1;
      down[j] = i;
      isSea[j] = isSea[i] && height[j] < sea ? 1 : 0;
      level[j] = Math.max(height[j], level[i], sea);
      open.push(level[j] + 1e-5 * chance(seed, 8, j), j);
    });
  }
  const flow = new Float32Array(size);
  for (let k = order.length - 1; k >= 0; k--) {
    const i = order[k];
    if (isSea[i]) continue;
    flow[i] += rainfall[i] < arid ? 0.1 : rainfall[i] < dryish ? 0.4 : 1;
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
  each((i, x, y) => {
    let sum = 0, n = 0;
    for (let b = -2; b <= 2; b++) for (let a = -2; a <= 2; a++) if (x + a >= 0 && x + a < WIDE && y + b >= 0 && y + b < DEEP) (sum += height[i + b * WIDE + a], n++);
    smooth[i] = sum / n;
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
  const toWater = near(i => water[i]), toSea = near(i => isSea[i]), toLand = near(i => !isSea[i]);

  each((i, x, y) => {
    const h = height[i], c = chance(seed, 9, x, y), warm = warmth[i] - 0.5 * smoothstep(foot, top, h), wet = rainfall[i];
    const patch = noise(seed, 10, x / 26, y / 26, 3), kind = noise(seed, 11, x / 44, y / 44, 2) * 0.5 + 0.5;
    let ground = 'grass', thing = null;
    const pick = list => list.find(([p]) => c < p)?.[1] ?? null;
    if (isSea[i]) {
      ground = toLand[i] < 3 ? 'shallow' : 'deep';
      if (toLand[i] >= 3 && toLand[i] < 7) {
        // A bay has land on most sides of it.
        let n = 0;
        for (let k = 0; k < 16; k++) { const j = i + Math.round(9 * Math.cos(k * Math.PI / 8)) + WIDE * Math.round(9 * Math.sin(k * Math.PI / 8)); if (j >= 0 && j < size && !isSea[j]) n++; }
        if (n >= 9) ground = 'bay';
      }
    }
    else if (water[i] === 2) {
      ground = 'lake';
      if (c < 0.09 && patch > 0.1 && warm > 0.3) thing = c < 0.05 ? 'lotus' : c < 0.07 ? 'duckweed' : 'caltrop';
    } else if (water[i]) {
      const f = stream[i], drop = down[i] >= 0 ? smooth[i] - smooth[down[i]] : 0;
      ground = h > foot ? (steep[i] > sloping && drop > 0 && h > hill ? 'falls' : 'ravine') : !core[i] ? 'shallow' : f > 5200 ? 'great' : f > 800 ? 'water' : 'brook';
      if (['shallow', 'brook'].includes(ground) && c < 0.12) thing = c < 0.05 ? 'cattail' : 'reed';
    } else if (toSea[i] < 3 + 2 * patch && h < foot) {
      ground = 'beach';
      thing = pick([[warm > 0.6 && toSea[i] > 1 ? 0.13 : 0, 'coconut'], [0.02, 'boulder']]);
    } else if (isle[i]) {
      ground = 'islet';
      thing = pick([[0.1, warm > 0.3 ? 'willow' : 'pine'], [0.25, 'reed'], [0.3, 'nest']]);
    } else if (steep[i] > sheer && h > foot * 0.9 && h < top && chance(seed, 14, x >> 1, y >> 1) < 0.8) ground = 'cliff';
    else if (h > top) ground = 'peak';
    else if (h > hill) {
      ground = 'mountain';
      // Ore shows where the rock is broken.
      const vein = noise(seed, 12, x / 9, y / 9, 2);
      if (vein > 0.62) {
        ground = 'rock';
        const ores = ['iron', 'copper', 'coal', 'tin', 'silver', 'jade', 'salt', 'gold'];
        if (c < 0.42) thing = ores[Math.floor(ores.length * (noise(seed, 13, x / 30, y / 30, 1) * 0.4 + 0.5) ** 1.3) % ores.length] ?? 'iron';
      }
    } else if (h > foot) {
      ground = warm < 0.2 ? 'snow' : 'rock';
      thing = pick([[0.12, 'boulder'], [0.3, warm < 0.45 ? 'pine' : 'cypress'], [0.32, 'dead']]);
    } else {
      const cold = warm < 0.24, dry = wet < dryish;
      if (dry) ground = flow[i] > 60 && flow[i] < 260 ? 'gully' : wet < arid ? 'desert' : 'steppe';
      else if (cold) ground = 'snow';
      else if (wet > soaked && toWater[i] < 8 && patch > -0.2) ground = 'marsh';
      else if (wet > damp && patch > 0) ground = 'moss';
      else if (swell[i] > crests) ground = 'ridgeway';
      else if (swell[i] > swells) ground = 'hill';
      else if (swell[i] < sinks) ground = 'valley';
      else if (steep[i] > sloping) ground = 'slope';
      else if (patch < -0.55) ground = 'soil';
      const forest = !dry && patch > (cold ? 0.0 : 0.08) - 0.15 * smoothstep(dryish, soaked, wet) + 0.08;
      if (toWater[i] < 3 && !cold && ground !== 'marsh') {
        if (patch < -0.1 && toWater[i] < 2) ground = kind < 0.35 ? 'clay' : 'sand';
        thing = pick([[0.13, dry ? 'poplar' : 'willow'], [0.2, 'reed'], [0.22, 'cattail'], [0.25, 'flower']]);
      } else if (ground === 'marsh') thing = pick([[0.2, 'reed'], [0.3, 'cattail'], [0.36, 'lotus'], [0.4, 'dead'], [0.44, 'duckweed']]);
      else if (ground === 'desert') thing = pick([[0.012, 'thorn'], [0.02, 'boulder'], [0.024, 'bones']]);
      else if (forest) {
        const zone = cold ? 'cold' : warm < 0.58 ? 'mild' : 'warm', low = UNDER[zone];
        const list = FORESTS[zone], [first, second] = list[Math.floor(clamp(kind, 0, 0.999) * list.length)];
        const thick = 0.24 + 0.16 * smoothstep(0, 0.5, patch);
        thing = pick([[thick * 0.8, first], [thick, second], [thick + 0.05, low[Math.floor(chance(seed, 15, x, y) ** 1.6 * low.length)]]]);
      } else thing = pick([[0.012, cold ? 'pine' : 'pagodaTree'], [0.02, 'boulder'], ...(cold ? [] : [[0.05 + 0.1 * Math.max(patch + 0.3, 0), MEADOW[warm < 0.58 ? 'mild' : 'warm'][Math.floor(clamp(noise(seed, 16, x / 14, y / 14, 1) * 0.5 + 0.5, 0, 0.999) * MEADOW[warm < 0.58 ? 'mild' : 'warm'].length)]]])]);
      if (dry && !thing && ground === 'steppe' && c > 0.985) thing = c > 0.993 ? 'wormwood' : 'thorn';
    }
    put(x, y, ground, thing);
  });
  // Where a river begins there is a spring, and under a waterfall a pool.
  each((i, x, y) => {
    if (water[i] !== 1 || flow[i] < 260) return;
    let first = true;
    beside(i, j => { if (down[j] === i && flow[j] >= 260) first = false; });
    if (first && height[i] < top) put(x, y, 'spring', null);
    if (down[i] >= 0 && height[i] > hill && height[down[i]] <= hill) for (const [dx, dy] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const j = down[i] + dx + dy * WIDE;
      if (!isSea[j] && height[j] <= hill) put(j % WIDE, Math.floor(j / WIDE), 'pool', null);
    }
  });
  return { height, warmth, rainfall, flow, steep, foot, hill, top, sea, toWater, toSea };
}
