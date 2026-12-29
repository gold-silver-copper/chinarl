// What people have made of the land, and what lies under it: a walled
// capital, villages with their fields, monasteries and temples, the seats of
// the sects, a fortress, bandits' camps, tombs, caves, the roads between them
// and the long wall. Every plan is a figure of geometry (shapes.js) in the
// manner of whoever built it (styles.js).

const NAMES = [
  ['青云', 'Azure Cloud'], ['白鹤', 'White Crane'], ['卧龙', 'Sleeping Dragon'], ['黑风', 'Black Wind'], ['落霞', 'Sunset Glow'],
  ['寒山', 'Cold Mountain'], ['桃花', 'Peach Blossom'], ['黄沙', 'Yellow Sand'], ['清水', 'Clear Water'], ['古柳', 'Old Willow'],
  ['石门', 'Stone Gate'], ['金鸡', 'Golden Rooster'], ['白石', 'White Stone'], ['双溪', 'Twin Streams'], ['月牙', 'Crescent Moon'],
  ['飞雪', 'Flying Snow'], ['紫竹', 'Purple Bamboo'], ['铁马', 'Iron Horse'], ['凤凰', 'Phoenix'], ['孤松', 'Lone Pine'],
  ['玉泉', 'Jade Spring'], ['红叶', 'Red Leaf'], ['天龙', 'Heavenly Dragon'], ['明月', 'Bright Moon'], ['虎跳', 'Leaping Tiger'],
  ['长风', 'Long Wind'], ['碧波', 'Emerald Wave'], ['鹿鸣', 'Calling Deer'], ['云海', 'Sea of Clouds'], ['听雨', 'Listening Rain'],
];
// And made ones: a word for how, and one for what.
const HOW = [['青', 'Green'], ['白', 'White'], ['黑', 'Black'], ['红', 'Red'], ['金', 'Golden'], ['银', 'Silver'], ['玉', 'Jade'], ['寒', 'Cold'], ['古', 'Ancient'], ['孤', 'Lonely'], ['清', 'Clear'], ['紫', 'Purple'], ['灵', 'Spirit'], ['幽', 'Hidden'], ['碧', 'Emerald'], ['双', 'Twin']];
const WHAT = [['云', 'Clouds'], ['鹤', 'Crane'], ['风', 'Wind'], ['泉', 'Spring'], ['石', 'Stone'], ['松', 'Pine'], ['竹', 'Bamboo'], ['梅', 'Plum'], ['月', 'Moon'], ['霞', 'Dawn'], ['溪', 'Brook'], ['虎', 'Tiger'], ['鹿', 'Deer'], ['沙', 'Sands'], ['桑', 'Mulberry'], ['雁', 'Goose'], ['枫', 'Maple'], ['井', 'Well']];


// Whether a site comes within `gap` of a rectangle.
const touches = (s, [x, y, w, h], gap) => x < s.x + s.w + gap && s.x < x + w + gap && y < s.y + s.h + gap && s.y < y + h + gap;

class Places extends Builder {
  constructor(world, land) {
    super(world, land);
    Object.assign(this, { sites: [], marks: [], links: new Map(), below: 0, mazes: this.upto(2) });
    this.names = [...this.shuffled(HOW.flatMap(([a, b]) => WHAT.map(([c, d]) => [a + c, `${b} ${d}`]))), ...this.shuffled(NAMES)];
    this.trades = new Set();
    // The plans go round, so that no two neighbours are built alike.
    this.plans = Object.fromEntries(Object.entries({
      // (Great figures want dry ground; by the water there are streets and steps.)
      onDry: ['spiral', 'wheel', 'tulou'], byWater: ['terraces', 'street', 'spiral', 'street', 'spiral'], monastery: ['mandala', 'stupa', 'axis'], sect: ['array', 'blades'],
    }).map(([kind, list]) => [kind, this.shuffled(list)]));
    // Counts over any rectangle at once, of what cannot be built on and of
    // what a place wants near it.
    const of = (...names) => names.map(n => GROUND[n].n);
    const damp = GROUNDS.filter(g => g.wet && g.key !== 'marsh').map(g => g.n);
    const kinds = { damp, high: of('mountain', 'peak', 'cliff', 'karst', 'glacier', 'lava', 'crater'), lake: of('lake'), water: of('water', 'lake', 'shallow', 'brook', 'great', 'rapids', 'estuary'), sea: of('deep', 'bay'), brook: of('brook', 'rapids'), clay: of('clay'), snow: of('snow', 'tundra'), loess: of('loess'), alpine: of('alpine'), dry: of('desert', 'steppe') };
    this.sums = Object.fromEntries(Object.entries(kinds).map(([name, list]) => [name, this.summed(i => list.includes(world.ground[i]))]));
    this.sums.wood = this.summed(i => world.thingAt(i)?.tree);

    for (const [kind, many, gap, limits, suits] of SURVEY) this.site(kind, many, gap, limits, suits);
    for (const { name, at: [x, y] } of land.wonders) {
      const [kind, w, h, down] = { hot: ['bath', 19, 15, -7], oasis: ['caravanserai', 23, 17, 7] }[name] ?? [];
      const box = [x - (w >> 1), y + down, w, h];
      if (!kind || box[1] < 4 || box[1] + h > DEEP - 4 || box[0] < 4 || box[0] + w > WIDE - 4 || this.sites.some(s => touches(s, box, 3))) continue;
      if (this.sum('sea', ...box) || this.sum('high', ...box) > w * h * 0.75) continue;
      this.found(kind, ...box);
    }
    this.caves(5);
    this.canal();
    this.roads();
    this.waterworks();
    this.wayside();
    this.landmarks();
    this.wall();
  }

  // What the country about a rectangle is like.
  about([x, y, w, h]) {
    const count = (...r) => this.sum(...r), wide = (w + 28) * (h + 28), share = name => count(name, x - 14, y - 14, w + 28, h + 28) / wide;
    return {
      count, x, y, w, h, get lake() { return count('lake', x, y, w, h) / (w * h); },
      get high() { return share('high'); }, get water() { return share('water'); }, get sea() { return share('sea'); }, get snow() { return share('snow'); }, get dry() { return share('dry'); }, get wood() { return share('wood'); },
    };
  }

  // The best sites for `many` of a kind, of the first of its sizes that fits.
  site(kind, many, gap, [wet, steep], suits) {
    for (let n = 0; n < many; n++) for (const [w, h] of SITES[kind].sizes) {
      let best = null, top = -Infinity;
      for (let y = 4; y < DEEP - h - 4; y += 3) for (let x = 4; x < WIDE - w - 4; x += 3) {
        const at = [x, y, w, h];
        if (this.sum('damp', ...at) > wet * w * h || this.sum('high', ...at) > steep * w * h || this.sum('sea', ...at) || this.sites.some(s => touches(s, at, gap))) continue;
        // (Nobody builds on a mountain of fire, or over a spring.)
        if (this.land.wonders.some(({ name, at: [a, b] }) => { const far = name === 'volcano' ? 17 : 9; return a > x - far && a < x + w + far && b > y - far && b < y + h + far; })) continue;
        const good = suits(this.about(at)) + 0.08 * chance(this.world.seed, 72 + n, x, y);
        if (good > top) [best, top] = [at, good];
      }
      if (!best) continue;
      this.found(kind, ...best);
      break;
    }
  }

  found(kind, x, y, w, h, more) {
    const { name: [zh, en], build } = SITES[kind], [name, called] = this.names.pop();
    const site = { kind, x, y, w, h, mx: x + (w >> 1), my: y + (h >> 1), zh: name + zh, en: `${called} ${en}`, gate: [x + (w >> 1), y + h - 1], plan: kind, ...more };
    this.sites.push(site);
    build?.(this, site);
    this.paint = 0;
    this.stream = false;
    return site;
  }

  // The style of whoever builds here, from now on.
  manner(school) {
    const style = makeStyle(this.world.seed, school, this.world.styles.length);
    this.paint = this.world.styles.push(style) - 1;
    return style;
  }
  turn(kind) { const plan = this.plans[kind].shift(); this.plans[kind].push(plan); return plan; }

  // ------------------------------------------------------- the city

  // ------------------------------------------------------- the villages


  // ------------------------------------------------------- the smaller places

  // The great canal: from the moat of the capital to a great river or the sea,
  // three wide between dykes, with willows, wharves, and gates that hold it.
  canal() {
    const { world } = this, size = WIDE * DEEP, cost = new Float32Array(size), city = this.sites.find(s => s.kind === 'capital');
    if (!city) return;
    const steep = new Set(['mountain', 'peak', 'cliff', 'karst', 'glacier', 'lava', 'crater', 'rock', 'ash', 'falls', 'ravine', 'hotspring', 'spring']), hard = { hill: 3, slope: 3, ridgeway: 4, alpine: 5, shallow: 9, brook: 9, water: 9, rapids: 20, lake: 12, desert: 2 };
    const ends = new Set(['great', 'estuary', 'bay', 'deep']);
    for (let i = 0; i < size; i++) {
      const g = world.groundAt(i).key, t = world.thingAt(i);
      cost[i] = world.house[i] || steep.has(g) || (t?.blocks && !t.tree && world.thingAt(i)?.key !== 'boulder') ? Infinity : hard[g] ?? 1;
    }
    // (Not under the city's walls, but away from them.)
    for (let y = Math.max(city.y - 16, 0); y < Math.min(city.y + city.h + 16, DEEP); y++) for (let x = Math.max(city.x - 16, 0); x < Math.min(city.x + city.w + 16, WIDE); x++) cost[y * WIDE + x] += 6;
    const shut = (x, y, w, h) => { for (let v = Math.max(y, 0); v < Math.min(y + h, DEEP); v++) for (let u = Math.max(x, 0); u < Math.min(x + w, WIDE); u++) cost[v * WIDE + u] = Infinity; };
    for (const s of this.sites) if (!s.under) shut(s.x - 3, s.y - 3, s.w + 6, s.h + 6);
    for (const i of this.links.keys()) shut(i % WIDE - 4, Math.floor(i / WIDE) - 4, 9, 9);
    shut(0, 0, WIDE, 4); shut(0, DEEP - 4, WIDE, 4); shut(0, 0, 4, DEEP); shut(WIDE - 4, 0, 4, DEEP);
    // It is dug in reaches of four tiles, and every bend is dear, so that it
    // runs straight for as long as the land lets it: where it has come to is a
    // tile and the way it runs (4 at its start, and where it meets the water).
    const REACH = 4, BEND = 14, STOP = 4;
    const dig_ = start => {
      const x0 = start % WIDE, y0 = (start - x0) / WIDE;
      return cheapest(size * 5, [start * 5 + STOP], (state, to) => {
        const i = Math.floor(state / 5), from = state % 5;
        for (let d = 0; d < 4; d++) {
          const step = WAYS[d][0] + WAYS[d][1] * WIDE;
          if (from !== STOP && step === -(WAYS[from][0] + WAYS[from][1] * WIDE)) continue;
          let sum = from !== STOP && from !== d ? BEND : 0, j = i;
          // (The land is shut all round, so that no step leaves it.)
          for (let k = 0; k < REACH && sum < Infinity; k++) {
            j += step;
            sum += cost[j];
            if (!ends.has(world.groundAt(j).key)) continue;
            if (Math.abs(j % WIDE - x0) + Math.abs(Math.floor(j / WIDE) - y0) >= 40) to(j * 5 + STOP, sum);
            sum = Infinity;
          }
          to(j * 5 + d, sum);
        }
      }, state => state % 5 === STOP && state !== start * 5 + STOP);
    };
    const best = [[city.x - 4, city.my], [city.x + city.w + 3, city.my], [city.mx, city.y - 4]].filter(([x, y]) => cost[y * WIDE + x] < Infinity)
      .map(([x, y]) => dig_(y * WIDE + x)).filter(b => b.end >= 0).sort((a, b) => a.far[a.end] - b.far[b.end])[0];
    if (!best) return;
    const way = [];
    wayBack(best.back, best.end).reverse().map(state => [Math.floor(state / 5) % WIDE, Math.floor(state / 5 / WIDE)]).forEach(([x, y], n, nodes) => {
      for (let [u, v] = nodes[n - 1] ?? [x, y]; u !== x || v !== y;) way.push([u += Math.sign(x - u), v += Math.sign(y - v)]);
      if (!n) way.push([x, y]);
    });
    // (And over the last few steps to the moat.)
    const [ax, ay] = way[0], side = ay < city.y ? [0, 1] : ax < city.x ? [1, 0] : [-1, 0];
    for (let k = 1; k < 8 && !world.tile(ax + side[0] * k, ay + side[1] * k)?.is.wet; k++) way.unshift([ax + side[0] * k, ay + side[1] * k]);
    const keep = new Set([...ends, 'lake', 'waterway', 'lock']), dig = (x, y, ground) => {
      const t = world.tile(x, y);
      if (!t || t.house || keep.has(t.ground) || this.links.has(y * WIDE + x) || (ground === 'dyke' && (t.is.wet || t.is.blocks || (t.on?.blocks && !t.on.tree)))) return;
      this.put(x, y, ground);
    };
    for (const [x, y] of way) for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) dig(x + a, y + b, 'waterway');
    for (const [x, y] of way) for (let b = -2; b <= 2; b++) for (let a = -2; a <= 2; a++) dig(x + a, y + b, 'dyke');
    way.forEach(([x, y], n) => {
      const [px, py] = way[n - 2] ?? [], [qx, qy] = way[n + 2] ?? [], across = py === qy ? [0, 1] : px === qx ? [1, 0] : null;
      if (!across) return;
      const at = k => [x + across[0] * k, y + across[1] * k], is = (k, g) => world.tile(...at(k))?.ground === g;
      if (![-1, 0, 1].every(k => is(k, 'waterway'))) return;
      if (n % 22 === 11 && is(-2, 'dyke') && is(2, 'dyke')) for (const k of [-1, 0, 1]) this.put(...at(k), 'lock');
      else if (n % 31 === 20) {
        for (const k of [2, -2]) if (is(k, 'dyke')) {
          for (let m = -3; m <= 3; m++) { const [u, v] = at(k); if (world.tile(u + m * across[1], v + m * across[0])?.ground === 'dyke') this.put(u + m * across[1], v + m * across[0], 'wharf'); }
          const [u, v] = at(k > 0 ? 3 : -3);
          for (const m of [-2, 0, 2]) this.set(u + m * across[1], v + m * across[0], this.pick(['筐', '袋', '缆', '桶', ...STOCK.market]));
          for (const who of ['纤', '挑', 'merchant', 'boatman']) this.live(who, ...at(k));
          break;
        }
        this.canalAt ??= [x, y];
      } else if (n % 6 === 3) this.stand(x, y, this.pick(['艇', '舟', 'boat', '帆', '筏']));
      if (n % 5 === 1) for (const k of [-3, 3]) this.set(...at(k), 'willow');
    });
    this.canalAt ??= way[way.length >> 1];
  }

  // Weirs over the rivers, and ponds held behind a dam, near where people live.
  waterworks() {
    const { world } = this, done = [], lone = (x, y, far) => !this.site_(x, y) && done.every(([a, b]) => Math.hypot(a - x, b - y) > far);
    const wet = (x, y) => ['water', 'brook', 'shallow', 'rapids'].includes(world.tile(x, y)?.ground), dry = (x, y) => { const t = world.tile(x, y); return t && !t.house && !t.is.wet && !t.is.blocks; };
    for (let tries = 0; tries < 6000 && done.length < 12; tries++) {
      const x = 8 + this.upto(WIDE - 16), y = 8 + this.upto(DEEP - 16);
      if (!['water', 'brook'].includes(world.tile(x, y)?.ground) || !lone(x, y, 24)) continue;
      const run = (dx, dy) => { let a = 0, b = 0; while (a < 9 && wet(x - dx * (a + 1), y - dy * (a + 1))) a++; while (b < 9 && wet(x + dx * (b + 1), y + dy * (b + 1))) b++; return { dx, dy, a, b, long: a + b + 1 }; };
      const { dx, dy, a, b, long } = [run(1, 0), run(0, 1)].sort((p, q) => p.long - q.long)[0];
      if (long < 3 || long > 8 || !dry(x - dx * (a + 1), y - dy * (a + 1)) || !dry(x + dx * (b + 1), y + dy * (b + 1))) continue;
      for (let k = -a; k <= b; k++) this.put(x + dx * k, y + dy * k, 'weir');
      done.push([x, y]);
    }
    let held = 0;
    for (const s of this.sites) if (['village', 'town', 'orchard', 'teahill', 'monastery'].includes(s.kind)) for (let tries = 0; tries < 30; tries++) {
      const x = s.x - 14 + this.upto(s.w + 20), y = s.y - 12 + this.upto(s.h + 18), w = 11, h = 8;
      let free = !this.sites.some(o => touches(o, [x, y, w, h], 1));
      for (let v = 0; free && v < h; v++) for (let u = 0; u < w; u++) { const t = world.tile(x + u, y + v); if (!t || !dry(x + u, y + v) || t.is.road || (t.on?.blocks && !t.on.tree) || this.links.has((y + v) * WIDE + x + u)) free = false; }
      if (!free) continue;
      for (let v = 1; v < h - 1; v++) for (let u = 1; u < w - 1; u++) {
        const d = Math.hypot((u - 5) / 4.6, (v - 2) / 3.9);
        if (v === h - 2) this.put(x + u, y + v, 'dam');
        else if (d < 1) this.put(x + u, y + v, 'reservoir', this.random() < 0.12 ? this.pick(['lotus', 'reed']) : null);
      }
      if (this.random() < 0.6) this.live(this.pick(['fisher', 'child', 'duck']), x + 5, y + h - 1);
      held++;
      break;
    }
    this.weirs = done;
  }

  // The small scenes of the wild (life.js), wherever their country is.
  landmarks() {
    const { world } = this, by = {};
    for (const mark of LANDMARKS) (by[mark[0]] ??= []).push({ often: mark[1], mark });
    for (let tries = 0; tries < 5200 && this.marks.length < 110; tries++) {
      const x = 6 + this.upto(WIDE - 20), y = 6 + this.upto(DEEP - 16), country = world.country(x, y);
      if (!by[country]) continue;
      const [, , zh, en, plan, legend] = drawn_(by[country], this.random()).mark, h = plan.length, w = Math.max(...plan.map(l => [...l].length));
      if (this.marks.some(m => Math.hypot(m.x - x, m.y - y) < 26) || this.site_(x, y) || this.site_(x + w, y + h)) continue;
      let ok = true;
      for (let v = -1; ok && v <= h; v++) for (let u = -1; ok && u <= w; u++) { const t = world.tile(x + u, y + v); if (!t || t.house || t.is.blocks || (t.is.wet && country !== 'marsh') || t.is.road) ok = false; }
      if (!ok) continue;
      plan.forEach((line, v) => [...line].forEach((c, u) => {
        if (c === '.') return;
        const what = legend[c] ?? (THING[c] ? c : null);
        if (what?.startsWith('_')) this.put(x + u, y + v, what.slice(1));
        else this.stand(x + u, y + v, what);
      }));
      this.marks.push({ x, y, w, h, zh, en });
    }
  }

  // ------------------------------------------------------- under the land

  // A part of the map below the land for one place of its own, all rock.
  deep() {
    const n = this.below++, wide = Math.floor(WIDE / 6), high = Math.floor((HIGH - DEEP) / 2);
    const area = { x: (n % 6) * wide + 1, y: DEEP + Math.floor(n / 6) * high + 1, w: wide - 2, h: high - 2 };
    this.fill(area.x, area.y, area.w, area.h, 'stone');
    return n < 12 ? area : null;
  }

  // A way between two tiles: `thing` above at (x, y), a ladder below; each
  // lets out a step south of the other.
  link(x, y, thing, u, v) {
    this.put(x, y, undefined, thing);
    this.put(u, v, undefined, 'ladder');
    this.links.set(y * WIDE + x, [u, v + 1]);
    this.links.set(v * WIDE + u, [x, y + 1]);
  }

  caves(count) {
    const { world } = this, good = [];
    for (let y = 10; y < DEEP - 10; y++) for (let x = 10; x < WIDE - 10; x++) {
      const t = world.tile(x, y), under = world.tile(x, y + 1);
      if (t.ground !== 'mountain' || !world.open('me', x, y + 1) || under.is.wet || !world.open('me', x, y + 2)) continue;
      good.push([chance(world.seed, 73, x, y), x, y]);
    }
    good.sort(([a], [b]) => a - b);
    for (const [, x, y] of good) {
      if (!count) break;
      if (this.sites.some(s => Math.hypot(s.x + s.w / 2 - x, s.y + s.h / 2 - y) < 30)) continue;
      const area = this.deep();
      if (!area) break;
      count--;
      const site = this.found('cave', x - 8, y - 5, 17, 12);
      site.gate = [x, y + 1];
      const [u, v] = this.cavern(area);
      this.put(x, y, 'rock');
      this.link(x, y, 'cave', u, v);
      this.sites.push({ ...site, ...area, under: true, see: this.heart });
    }
  }

  // A cave worn by water: noise made smooth, and only the greatest hollow
  // of it kept. Its way out is where the answer says.
  cavern({ x, y, w, h }) {
    const { world } = this, seed = world.seed + this.below * 101;
    let open = Array.from({ length: h }, (_, v) => Array.from({ length: w }, (_, u) => u > 1 && v > 1 && u < w - 2 && v < h - 2 && chance(seed, 81, u, v) < 0.56));
    for (let round = 0; round < 5; round++) open = open.map((row, v) => row.map((_, u) => {
      let n = 0;
      for (let dv = -1; dv <= 1; dv++) for (let du = -1; du <= 1; du++) n += open[v + dv]?.[u + du] ? 1 : 0;
      return n >= 5;
    }));
    let hollow = [];
    const been = new Set();
    for (let v = 0; v < h; v++) for (let u = 0; u < w; u++) {
      if (!open[v][u] || been.has(v * w + u)) continue;
      const all = [[u, v]];
      been.add(v * w + u);
      for (const [a, b] of all) for (const [da, db] of WAYS) if (open[b + db]?.[a + da] && !been.has((b + db) * w + a + da)) (been.add((b + db) * w + a + da), all.push([a + da, b + db]));
      if (all.length > hollow.length) hollow = all;
    }
    for (const [u, v] of hollow) {
      const pool = noise(seed, 82, u / 9, v / 9, 2), c = chance(seed, 83, u, v);
      const thing = c < 0.03 ? 'mushroom' : c < 0.045 ? 'boulder' : c < 0.053 ? 'bones' : null;
      this.put(x + u, y + v, pool > 0.72 ? 'lake' : pool > 0.6 ? 'shallow' : 'cavern', pool > 0.6 ? null : thing);
      // The walls round it are full of what the mountain is made of.
      for (const [du, dv] of WAYS) if (!open[v + dv]?.[u + du]) {
        const d = chance(seed, 84, u + du, v + dv), vein = Math.floor((noise(seed, 85, u / 12, v / 12, 1) * 0.4 + 0.5) * 8);
        if (d < 0.2) this.stand(x + u + du, y + v + dv, d < 0.055 ? 'crystal' : ['iron', 'copper', 'gold', 'silver', 'jade', 'tin', 'coal', 'salt'][clamp(vein, 0, 7)]);
      }
    }
    const dry = hollow.filter(([u, v]) => world.tile(x + u, y + v).ground === 'cavern');
    for (let i = 0; i < 16; i++) { const [u, v] = this.pick(dry); this.world.settle(drawn_(FAUNA.cave, this.random()), x + u, y + v); }
    // In at the top, under an open tile's northern neighbour.
    const [u, v] = dry.filter(([a, b]) => open[b + 1]?.[a] && world.tile(x + a, y + b + 1).ground === 'cavern').sort((a, b) => a[1] - b[1])[0];
    this.stand(x + u, y + v + 1, null);
    for (const [a, b] of [[u - 1, v], [u + 1, v]]) if (open[b]?.[a]) this.stand(x + a, y + b, 'candle');
    const crystal = hollow.find(([a, b]) => Math.hypot(a - w / 2, b - h / 2) < 9) ?? [u, v + 8];
    this.heart = [x + crystal[0], y + crystal[1]];
    return [x + u, y + v];
  }

  room(x, y, w, h, floor, wall) {
    this.fill(x, y, w, h, floor);
    for (let v = y - 1; v <= y + h; v++) for (let u = x - 1; u <= x + w; u++) {
      const inside = u >= x && v >= y && u < x + w && v < y + h;
      if (!inside && this.world.tile(u, v)?.ground === 'stone') this.put(u, v, wall);
    }
  }

  crypt(x, y) {
    const area = this.deep();
    if (!area) return;
    if (this.mazes++ % 2) return this.maze(x, y, area);
    const mid = area.x + (area.w >> 1), top = area.y + 3, R = (...r) => this.room(...r, 'crypt', 'slabs');
    // A shaft, the hall of clay soldiers, and the chamber beyond it.
    R(mid - 2, top, 5, 5);
    R(mid, top + 5, 1, 4);
    R(mid - 15, top + 9, 31, 18);
    R(mid, top + 27, 1, 4);
    R(mid - 8, top + 31, 17, 12);
    for (const s of [-1, 1]) (R(mid + s * 20 - 4, top + 13, 9, 9), R(Math.min(mid + s * 15, mid + s * 17), top + 17, 3, 1));
    for (let v = top + 11; v < top + 25; v += 2) for (let u = mid - 13; u <= mid + 13; u += 2) if (Math.abs(u - mid) > 1) this.stand(u, v, 'warrior');
    for (let v = top + 10; v < top + 27; v += 5) for (const u of [mid - 1, mid + 1]) this.stand(u, v, 'candle');
    this.fill(mid - 1, top + 36, 3, 2, 'crypt', 'coffin');
    for (const [u, v] of [[-6, 33], [6, 33], [-6, 40], [6, 40]]) (this.stand(mid + u, top + v, 'pillar'), this.stand(mid + u + 1, top + v, 'candle'));
    for (let u = -7; u <= 7; u += 2) for (const v of [31, 42]) if (Math.abs(u) > 1) this.stand(mid + u, top + v, this.pick(STOCK.tomb));
    for (const s of [-1, 1]) for (let i = 0; i < 9; i += 2) for (const v of [13, 21]) this.stand(mid + s * 20 - 4 + i, top + v, this.random() < 0.8 ? this.pick(STOCK.tomb) : this.pick(['chest', 'gold', 'bones']));
    for (const [who, u, v] of [['corpse', 0, 34], ['corpse', -4, 38], ['ghost', 20, 18], ['ghost', -20, 18], ['rat', 1, 13], ['rat', -1, 22]]) this.live(who, mid + u, top + v);
    this.link(x, y, 'steps', mid, top);
    const above = this.sites.at(-1);
    this.sites.push({ ...above, ...area, under: true, see: [mid, top + 18] });
  }

  // A labyrinth, the same on both sides of its middle: a tree that reaches
  // every cell of one half, and its image.
  maze(x, y, area) {
    const mid = area.x + (area.w >> 1), top = area.y + 3, across = Math.floor((area.w - 6) / 4), down = Math.floor((area.h - 10) / 2);
    const cell = (i, j) => [i * 2 + 1, top + 6 + j * 2], dig = (dx, v) => (this.room(mid + dx, v, 1, 1, 'crypt', 'slabs'), this.room(mid - dx, v, 1, 1, 'crypt', 'slabs'));
    this.room(mid - 2, top, 5, 5, 'crypt', 'slabs');
    for (let v = top + 5; v < top + 7; v++) this.room(mid, v, 1, 1, 'crypt', 'slabs');
    const been = new Set(['0,0']), stack = [[0, 0]];
    dig(...cell(0, 0));
    this.room(mid, top + 6, 1, 1, 'crypt', 'slabs');
    while (stack.length) {
      const [i, j] = stack.at(-1), next = this.shuffled(WAYS).map(([a, b]) => [i + a, j + b]).find(([a, b]) => a >= 0 && b >= 0 && a < across && b < down && !been.has(`${a},${b}`));
      if (!next) { stack.pop(); continue; }
      been.add(`${next}`);
      const [u, v] = cell(i, j), [a, b] = cell(...next);
      dig((u + a) / 2, (v + b) / 2);
      dig(a, b);
      stack.push(next);
    }
    // The dead lie at its heart, and what was theirs at the ends of the ways.
    const heart = top + 6 + 2 * Math.floor(down / 2);
    this.room(mid - 4, heart - 3, 9, 7, 'crypt', 'slabs');
    this.stand(mid, heart, 'coffin');
    for (const [a, b] of [[-3, -2], [3, -2], [-3, 2], [3, 2]]) this.stand(mid + a, heart + b, 'candle');
    for (let v = top + 6; v < top + 6 + 2 * down; v++) for (let u = mid - 2 * across; u <= mid + 2 * across; u++) {
      if (!this.world.open('me', u, v) || WAYS.filter(([a, b]) => this.world.open('me', u + a, v + b)).length !== 1) continue;
      const c = this.random();
      if (c < 0.6) this.stand(u, v, c < 0.06 ? 'gold' : c < 0.12 ? 'chest' : c < 0.42 ? this.pick(STOCK.tomb) : c < 0.48 ? 'bones' : 'candle');
      else if (c < 0.7) this.live(this.pick(['corpse', 'rat', 'spider', '蠹', '虱', '蚤']), u, v);
    }
    this.live('ghost', mid - 2, heart + 1);
    this.live('corpse', mid + 2, heart - 1);
    this.link(x, y, 'steps', mid, top);
    this.sites.push({ ...this.sites.at(-1), ...area, under: true, see: [mid, heart] });
  }

  dungeon(x, y) {
    const area = this.deep();
    if (!area) return;
    const left = area.x + 6, top = area.y + 8, R = (...r) => this.room(...r, 'crypt', 'slabs');
    R(left, top, 5, 5);
    R(left + 5, top + 2, 44, 2);
    for (let i = 0; i < 8; i++) for (const north of [true, false]) {
      const u = left + 8 + i * 5, v = north ? top - 3 : top + 5;
      R(u, v, 4, 4);
      for (let k = 0; k < 4; k++) this.put(u + k, north ? top + 1 : top + 4, 'crypt', k === 1 ? 'gate' : 'bars');
      for (const [thing, a, b] of [['chain', 0, 0], ['mat', 3, 0], ['bones', 2, 3]]) if (this.random() < 0.6) this.stand(u + a, v + b, thing);
      if (this.random() < 0.6) this.live('prisoner', u + 2, v + 1);
      if (i % 2) this.stand(u - 1, top + (north ? 2 : 3), 'candle');
    }
    this.live('soldier', left + 6, top + 2);
    this.live('rat', left + 20, top + 3);
    this.link(x, y, 'steps', left + 2, top);
    const above = this.sites.at(-1);
    this.sites.push({ ...above, ...area, under: true, see: [left + 24, top + 3] });
  }

  // ------------------------------------------------------- the roads

  // The cheapest way from the capital to every place at once, so that the
  // roads run together as they near it.
  roads() {
    const { world } = this, size = WIDE * DEEP, cost = new Float32Array(size);
    const dear = { mountain: 15, peak: 60, cliff: 24, glacier: 30, karst: 24, water: 9, great: 12, brook: 4, ravine: 7, pool: 30, pond: 40, spring: 5, lake: 14, shallow: 6, deep: 40, bay: 30, falls: 25, saltpan: 9, canal: 9, waterway: 9, reservoir: 40, rapids: 6, estuary: 14, marsh: 3, paddy: 9, field: 9, rock: 2, snow: 1.4, desert: 1.3 };
    for (let i = 0; i < size; i++) {
      const g = world.groundAt(i).key, t = world.thingAt(i);
      const shut = world.house[i] || (GROUND[g].blocks && !(g in dear)) || (t?.blocks && !t.tree && !t.ore && world.thingAt(i)?.key !== 'boulder');
      cost[i] = shut ? Infinity : (dear[g] ?? 1) + (t?.ore ? 12 : t ? 0.5 : 0) + 0.7 * chance(world.seed, 74, i);
    }
    // Nobody drives a road through a garden: it goes round, and in by the gate.
    for (const s of this.sites) if (!s.under && s.kind !== 'cave') for (let y = s.y; y < s.y + s.h; y++) for (let x = s.x; x < s.x + s.w; x++) {
      if (!world.groundAt(y * WIDE + x).road) cost[y * WIDE + x] += 30;
    }
    const from = this.sites.find(s => s.kind === 'capital') ?? this.sites[0];
    if (!from) return;
    const { back } = cheapest(size, [from.gate[1] * WIDE + from.gate[0]], over(cost));
    // Each place's way to the city; and how many ways go over each tile.
    const ways = [], use = this.use = new Uint8Array(size);
    for (const site of this.sites) {
      if (site.under || site === from) continue;
      const way = wayBack(back, site.gate[1] * WIDE + site.gate[0]);
      // (No road goes over the open sea: an island is an island.)
      if (way.length < 2 || way.filter(i => ['deep', 'bay'].includes(world.groundAt(i).key)).length > 6) continue;
      ways.push(way);
      for (const i of way) use[i]++;
    }
    // What a way is depends on what it crosses, and on how many go by it.
    const span = (run, much) => {
      const over = new Set(run.map(i => world.groundAt(i).key)), any = (...list) => list.some(g => over.has(g));
      return any('deep', 'bay') ? 'bridge' : any('waterway') ? 'archbridge' : any('great', 'lake', 'estuary') ? 'pontoon' : any('ravine', 'falls') ? 'ropebridge' : much > 5 ? 'archbridge' : any('water', 'pond', 'pool', 'reservoir') ? 'bridge' : 'ford';
    };
    const small = (x, y, g) => {
      if (['paddy', 'field'].includes(g)) return 'balk';
      if (['desert', 'steppe', 'loess', 'alkali'].includes(g)) return 'track';
      if (['rock', 'slope', 'alpine'].includes(g)) return 'steps';
      let trees = 0;
      for (let v = -2; v <= 2; v++) for (let u = -2; u <= 2; u++) if (world.tile(x + u, y + v)?.on?.tree) trees++;
      return trees > 3 ? 'trail' : 'path';
    };
    const lay = (x, y, much, crossing) => {
      const t = world.tile(x, y), g = t?.ground;
      if (!t || t.house || GROUND[g].road || g === 'plaza' || (t.on?.blocks && !t.on.tree && !t.on.ore && t.thing !== 'boulder')) return;
      const rock = ['mountain', 'peak', 'cliff', 'glacier', 'karst'].includes(g);
      if (GROUND[g].blocks && !GROUND[g].wet && !rock) return;
      this.put(x, y, rock ? 'cliffway' : g === 'marsh' ? 'causeway' : GROUND[g].wet && !['paddy', 'canal', 'saltpan'].includes(g) ? crossing ?? 'bridge' : much > 5 ? 'highway' : much > 1 ? 'road' : small(x, y, g));
    };
    // (A bridge is of one kind from bank to bank, by the deepest it goes over.)
    const wet = i => world.groundAt(i).wet && world.groundAt(i).key !== 'marsh';
    for (const way of ways) {
      const crossing = new Map();
      for (let n = 0; n < way.length; n++) if (wet(way[n])) {
        const run = [];
        while (n < way.length && wet(way[n])) run.push(way[n++]);
        const kind = span(run, use[run[0]]);
        for (const i of run) crossing.set(i, kind);
      }
      for (let n = 0; n < way.length; n++) {
        const i = way[n], x = i % WIDE, y = Math.floor(i / WIDE), much = use[i], over = crossing.get(i) ?? crossing.get(way[n - 1]) ?? crossing.get(way[n + 1]);
        lay(x, y, much, over);
        // (It is widened over water only where it crosses.)
        const beside = (u, v) => { if (crossing.has(i) || !wet(v * WIDE + u)) lay(u, v, much, over); };
        if (much > 1) beside(x + 1, y);
        if (much > 5) beside(x, y + 1);
      }
    }
    this.ways = ways;
  }

  // What stands by the roads: an inn for the post on the great ones, a
  // pavilion to rest in every ten li, shrines, posts where ways part, and a
  // landing where a bridge begins over a great river.
  wayside() {
    const { world, use } = this, done = [];
    const lone = (x, y, far) => !this.site_(x, y) && done.every(([a, b]) => Math.hypot(a - x, b - y) > far);
    for (const way of this.ways) way.forEach((i, n) => {
      const x = i % WIDE, y = Math.floor(i / WIDE), much = use[i];
      if (this.random() < 0.035 / Math.sqrt(much) && !this.site_(x, y)) this.live(this.among('road'), x, y);
      if (n && use[way[n - 1]] !== much && much > 1 && lone(x, y, 9) && WAYS.some(([a, b]) => this.set(x + 2 * a, y + 2 * b, 'signpost'))) done.push([x, y]);
      else if (world.groundAt(i).span && n && !world.groundAt(way[n - 1]).span && lone(x, y, 8) && [...WAYS, [2, 0], [-1, 1], [2, 1], [-1, -1], [0, 2]].some(([a, b]) => this.set(x + a, y + b, 'ferry'))) done.push([x, y]);
      else if (much > 1 && n % 12 === 5 && lone(x, y, 12) && this.sites.every(s => s.kind !== 'post' || Math.hypot(s.mx - x, s.my - y) > 70)) {
        // A post house, wherever there is room for one.
        for (const [a, b] of [[-5, -9], [-5, 4], [4, -4], [-15, -4], [-5, -11], [-5, 6]]) {
          const [u, v] = [x + a, y + b];
          if (![0, 1, 2, 3, 4, 5, 6].every(q => Array.from({ length: 11 }, (_, p) => world.tile(u + p, v + q)).every(t => t && !t.house && !t.is.blocks && !t.is.wet && !t.is.road))) continue;
          this.found('post', u, v, 11, 7, { side: b < 0 ? 's' : 'n' });
          done.push([x, y]);
          break;
        }
      } else if (n % 26 === 13 && lone(x, y, 18) && this.shuffled(WAYS).some(([a, b]) => this.set(x + 2 * a, y + 2 * b, this.random() < 0.5 ? this.pick(STOCK.wayside) : much > 1 ? 'pavilion' : 'niche'))) done.push([x, y]);
    });
  }
  site_(x, y) { return this.sites.some(s => !s.under && x > s.x - 2 && y > s.y - 2 && x < s.x + s.w + 2 && y < s.y + s.h + 2); }

  // Whoever is shut in digs a way out: from every house that no road comes to,
  // the cheapest way to where one does, through trees, rock, water and walls.
  doorsteps(start) {
    const { world } = this, rock = new Set(['mountain', 'peak', 'cliff', 'karst', 'glacier', 'stone']), walls = new Set(['wall', 'palace', 'palisade', 'rampart', 'earth', 'logs', 'masonry', 'wattle', 'frieze']);
    for (let round = 0; round < 2; round++) {
      const been = world.joined(...start);
      this.houses.forEach((h, id) => {
        if (!h || h.y + h.h >= DEEP) return;
        const rooms = [];
        for (let y = h.y; y < h.y + h.h; y++) for (let x = h.x; x < h.x + h.w; x++) if (world.house[y * WIDE + x] === id && world.open('me', x, y)) rooms.push(y * WIDE + x);
        if (!rooms.length || rooms.some(i => been[i])) return;
        const { end, back } = cheapest(WIDE * DEEP, rooms, (i, to) => {
          for (const [dx, dy] of WAYS) {
            const j = i + dy * WIDE + dx, u = j % WIDE, v = (j - u) / WIDE, open = world.open('me', u, v), { key, blocks, wet } = world.groundAt(j);
            if (u < 1 || v < 1 || u >= WIDE - 1 || v >= DEEP - 1 || (world.house[j] === id && !open)) continue;
            to(j, open ? 1 : world.house[j] ? 24 : walls.has(key) ? 14 : rock.has(key) ? 5 : !blocks ? 2 : wet ? 4 : Infinity);
          }
        }, (i, far) => been[i] || far > 160);
        if (!been[end]) return;
        for (const j of wayBack(back, end)) {
          const u = j % WIDE, v = (j - u) / WIDE, { key, blocks, wet } = world.groundAt(j);
          if (world.open('me', u, v)) continue;
          if (world.house[j]) blocks ? this.put(u, v, 'floor', 'door', world.house[j]) : this.stand(u, v, null);
          else if (walls.has(key)) this.put(u, v, 'slab', 'gate');
          else if (rock.has(key)) this.put(u, v, 'steps');
          else if (wet && blocks) this.put(u, v, 'bridge');
          else this.stand(u, v, null);
        }
      });
    }
  }

  // The long wall: along the ridges of the north from the western mountains
  // to the sea, a tower at every beacon's distance and a gate on every road.
  wall() {
    const { world, land } = this, size = WIDE * DEEP, cost = new Float32Array(size);
    for (let i = 0; i < size; i++) {
      const g = world.groundAt(i).key, y = Math.floor(i / WIDE);
      cost[i] = 1 + 9 * (1 - smoothstep(land.sea, land.top, land.height[i])) + 0.12 * Math.abs(y - DEEP * 0.3) + (GROUND[g].wet ? (g === 'deep' ? 90 : 7) : 0) + (world.house[i] ? 90 : 0) + (GROUND[g].road ? 28 : 0);
    }
    for (const s of this.sites) if (!s.under) for (let y = Math.max(s.y - 2, 0); y < Math.min(s.y + s.h + 2, DEEP); y++) for (let x = Math.max(s.x - 2, 0); x < Math.min(s.x + s.w + 2, WIDE); x++) cost[y * WIDE + x] = 400;
    const start = Math.floor(DEEP * 0.3) * WIDE + 3;
    let end = Math.floor(DEEP * 0.3) * WIDE + WIDE - 4;
    while (world.groundAt(end).wet && end % WIDE > WIDE / 2) end--;
    this.paint = this.world.styles.push({ school: 'wall', colors: { rampart: [0xa8946c, 0xd0bc90], tiles: [0x7c6448, 0xa48860] } }) - 1;
    const way = wayBack(cheapest(size, [start], over(cost)).back, end);
    const lay = (x, y) => {
      const t = world.tile(x, y);
      if (!t || t.house || t.is.wet || t.is.span) return;
      if (t.is.road) this.put(x, y, 'street', 'gate');
      else this.put(x, y, 'rampart');
    };
    way.forEach((i, n) => {
      const x = i % WIDE, y = Math.floor(i / WIDE);
      for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1]]) lay(x + a, y + b);
      if (n % 22 !== 11) return;
      const clear = [-2, -1, 0, 1, 2].every(b => [-2, -1, 0, 1, 2].every(a => { const t = world.tile(x + a, y + b); return t && !t.house && !t.is.wet && !t.is.road; }));
      if (clear) this.raise({ kind: 'tower', x: x - 2, y: y - 2, w: 5, h: 5, wall: 'rampart', has: ['banner', 'chest'], who: ['soldier'], roof: 'tiles', tiers: true });
    });
    this.paint = 0;
    // (Where it is seen best: a tower of it among the mountains.)
    const towers = this.houses.filter(t => t?.kind === 'tower').sort((a, b) => this.sum('high', b.x - 12, b.y - 8, 29, 21) - this.sum('high', a.x - 12, a.y - 8, 29, 21));
    if (towers[0]) this.tower = [towers[0].x + 2, towers[0].y + 2];
  }
}
