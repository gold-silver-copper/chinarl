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

// What the country about a rectangle is like, wherever that is moved to: `count`
// is of tiles of a sort in any rectangle, the rest are shares of the ground
// about it.
class About {
  constructor(p, w, h) { Object.assign(this, { p, w, h, x: 0, y: 0, wide: (w + 28) * (h + 28), count: (...r) => p.sum(...r) }); }
  share(name) { return this.p.sum(name, this.x - 14, this.y - 14, this.w + 28, this.h + 28) / this.wide; }
  get lake() { return this.p.sum('lake', this.x, this.y, this.w, this.h) / (this.w * this.h); }
  get high() { return this.share('high'); }
  get water() { return this.share('water'); }
  get sea() { return this.share('sea'); }
  get snow() { return this.share('snow'); }
  get dry() { return this.share('dry'); }
  get wood() { return this.share('wood'); }
}

class Places extends Builder {
  constructor(world, land) {
    super(world, land);
    Object.assign(this, { sites: [], marks: [], links: new Map(), below: 0, mazes: this.upto(2) });
    this.names = [...this.shuffled(HOW.flatMap(([a, b]) => WHAT.map(([c, d]) => [a + c, `${b} ${d}`]))), ...this.shuffled(NAMES)];
    // The plans go round, so that no two neighbours are built alike.
    this.plans = Object.fromEntries(Object.entries({
      // (Great figures want dry ground; by the water there are streets and steps.)
      onDry: ['spiral', 'wheel', 'tulou'], byWater: ['terraces', 'street', 'spiral', 'street', 'spiral'], monastery: ['mandala', 'stupa', 'axis'], sect: ['array', 'blades'],
    }).map(([kind, list]) => [kind, this.shuffled(list)]));
    // Counts over any rectangle at once, of what cannot be built on and of
    // what a place wants near it.
    const of = (...names) => names.map(n => GROUND[n].n);
    const damp = GROUNDS.filter(g => g.wet && g.key !== 'marsh').map(g => g.n), high = GROUNDS.filter(g => g.rock || g.shines).map(g => g.n);
    const kinds = { damp, high, lake: of('lake'), water: of('water', 'lake', 'shallow', 'brook', 'great', 'rapids', 'estuary'), sea: of('deep', 'bay'), brook: of('brook', 'rapids'), clay: of('clay'), snow: of('snow', 'tundra'), loess: of('loess'), alpine: of('alpine'), dry: of('desert', 'dune', 'steppe') };
    this.sums = Object.fromEntries(Object.entries(kinds).map(([name, list]) => [name, this.summed(Uint8Array.from(GROUNDS, g => list.includes(g.n) ? 1 : 0), world.ground)]));
    this.sums.wood = this.summed(Uint8Array.from(THINGS, t => t?.tree ? 1 : 0), world.thing);

    // Reserve the villages first. Their trades depend on one another.
    const lastVillage = SURVEY.findLastIndex(([kind]) => kind === 'village');
    for (const [i, rule] of SURVEY.entries()) {
      this.site(...rule);
      if (i === lastVillage) {
        const villages = this.sites.filter(s => s.kind === 'village');
        const facts = villages.map(s => farmland(this, s));
        const trades = matchTrades(facts);
        villages.forEach((site, j) => SITES.village.build(this, site, facts[j], trades[j]));
        this.callings = null;
      }
    }
    for (const { name, at: [x, y] } of land.wonders) {
      const [kind, w, h, down] = { hot: ['bath', 19, 15, -7], oasis: ['caravanserai', 23, 17, 7] }[name] ?? [];
      const box = [x - (w >> 1), y + down, w, h];
      if (!kind || box[1] < 4 || box[1] + h > DEEP - 4 || box[0] < 4 || box[0] + w > WIDE - 4 || this.sites.some(s => touches(s, box, 3))) continue;
      if (this.sum('sea', ...box) || this.sum('high', ...box) > w * h * 0.75) continue;
      this.found(kind, ...box);
    }
    this.caves(Math.round(5 * SPAN));
    this.canal();
    this.roads();
    this.waterworks();
    this.wayside();
    this.landmarks();
    this.wall();
    // (They were only for the choosing.)
    this.sums = null;
  }

  // Everywhere that something so large could be built, and how well each place
  // suits it: [x, y, how well].
  fair(w, h, wet, steep, suits) {
    const { damp, high, sea } = this.sums, all = [], row = WIDE + 1, down = h * row, about = new About(this, w, h);
    // (Nobody builds on a mountain of fire, or over a spring.)
    const shun = this.land.wonders.map(({ name, radius, at: [a, b] }) => { const far = radius ?? (name === 'volcano' ? 17 : 9); return [a - w - far, a + far, b - h - far, b + far]; });
    for (let y = 4; y < DEEP - h - 4; y += 4) next: for (let x = 4; x < WIDE - w - 4; x += 4) {
      const i = y * row + x, j = i + w, k = i + down, l = k + w;
      if (sea[i] - sea[j] - sea[k] + sea[l] || damp[i] - damp[j] - damp[k] + damp[l] > wet * w * h || high[i] - high[j] - high[k] + high[l] > steep * w * h) continue;
      for (const s of shun) if (x > s[0] && x < s[1] && y > s[2] && y < s[3]) continue next;
      about.x = x;
      about.y = y;
      all.push([x, y, suits(about)]);
    }
    return all;
  }

  // The country that a tile is in, told once for each sixteen tiles by sixteen.
  landOf(x, y) {
    const u = x >> 4, v = y >> 4;
    return (this.lands ??= new Map()).get(v * WIDE + u) ?? this.lands.set(v * WIDE + u, regionAt(this.world.seed, u * 16 + 8, v * 16 + 8)).get(v * WIDE + u);
  }

  // The best sites for `many` of a kind, of the first of its sizes that fits. (The
  // larger the land the more there are, and one goes by preference where there is
  // no other of its kind.)
  site(kind, many, gap, [wet, steep], suits) {
    const { sizes, craft } = SITES[kind], fair = [], lone = 0.3 * WIDE;
    for (let n = 0; n < Math.round(many * SPAN); n++) for (const [k, [w, h]] of sizes.entries()) {
      const kin = this.sites.filter(s => s.kind === kind), theirs = new Set(craft && kin.map(s => this.landOf(s.mx, s.my)));
      let best = null, top = -Infinity;
      for (const [x, y, well] of fair[k] ??= this.fair(w, h, wet, steep, suits)) {
        if (well + 0.08 <= top) continue;
        let good = well + 0.08 * chance(this.world.seed, 72 + n, x, y);
        for (const s of kin) good -= 0.3 * Math.max(0, 1 - Math.hypot(s.x - x, s.y - y) / lone);
        if (good <= top) continue;
        // (Where a whole craft lives there is one to a country, if there is room.)
        if (theirs.size && theirs.has(this.landOf(x + (w >> 1), y + (h >> 1)))) good -= 2;
        if (good <= top || this.sites.some(s => touches(s, [x, y, w, h], gap))) continue;
        [best, top] = [[x, y, w, h], good];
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
    if (kind !== 'village') build?.(this, site);
    this.paint = 0;
    this.stream = false;
    this.callings = null;
    return site;
  }

  // The style of whoever builds here, from now on.
  manner(school) {
    const style = makeStyle(this.world.seed, school, this.world.styles.length);
    this.paint = this.world.styles.push(style) - 1;
    return style;
  }
  turn(kind) { const plan = this.plans[kind].shift(); this.plans[kind].push(plan); return plan; }

  // ------------------------------------------------------- the waters

  // The great canal: from the moat of the capital to a great river or the sea,
  // three wide between dykes, with willows, wharves, and gates that hold it.
  canal() {
    const { world } = this, size = WIDE * DEEP, cost = new Float32Array(size), city = this.sites.find(s => s.kind === 'capital');
    if (!city) return;
    const barred = new Set(['rock', 'ash', 'falls', 'ravine', 'hotspring', 'spring']), hard = { hill: 3, slope: 3, ridgeway: 4, alpine: 5, shallow: 9, brook: 9, water: 9, rapids: 20, lake: 12, desert: 2, dune: 2, scree: 3 };
    const ends = new Set(['great', 'estuary', 'bay', 'deep']);
    // (Told once of every kind of ground and thing, and then only looked up.)
    const { ground, thing, house } = world, by = GROUNDS.map(g => g.rock || g.shines || barred.has(g.key) ? Infinity : hard[g.key] ?? 1), stops = THINGS.map(t => !!t?.blocks && !t.tree && t.key !== 'boulder');
    for (let i = 0; i < size; i++) cost[i] = house[i] || stops[thing[i]] ? Infinity : by[ground[i]];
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
    // (It is begun from every side of the city at once, and ends well away from it.)
    const starts = [[city.x - 4, city.my], [city.x + city.w + 3, city.my], [city.mx, city.y - 4]].map(([x, y]) => y * WIDE + x).filter(i => cost[i] < Infinity);
    if (!starts.length) return;
    const best = cheapest(size * 5, starts.map(i => i * 5 + STOP), (state, to) => {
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
          if (Math.max(Math.abs(j % WIDE - city.mx) - city.w / 2, Math.abs(Math.floor(j / WIDE) - city.my) - city.h / 2) >= 30) to(j * 5 + STOP, sum);
          sum = Infinity;
        }
        to(j * 5 + d, sum);
      }
    }, state => state % 5 === STOP && !starts.includes((state - STOP) / 5));
    if (best.end < 0) return;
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
          // (Two stacks of what has been landed.)
          for (const m of [-2, 1]) this.pile([[u + m * across[1], v + m * across[0]], [u + (m + 1) * across[1], v + (m + 1) * across[0]]], this.pick(['筐', '?paddy', '?crock.winejar', '?salt', '桶']), at(k > 0 ? 2 : -2));
          for (const who of ['纤', '挑', 'merchant', 'boatman']) this.live(who, ...at(k));
          break;
        }
        this.canalAt ??= [x, y];
      } else if (n % 6 === 3) this.stand(x, y, this.pick(['画舫', '渔船', 'boat', '楼船', '筏']));
      if (n % 5 === 1) for (const k of [-3, 3]) this.set(...at(k), 'willow');
    });
    this.canalAt ??= way[way.length >> 1];
  }

  // Weirs over the rivers, and ponds held behind a dam, near where people live.
  waterworks() {
    const { world } = this, done = [], lone = (x, y, far) => !this.site_(x, y) && done.every(([a, b]) => Math.hypot(a - x, b - y) > far);
    const wet = (x, y) => ['water', 'brook', 'shallow', 'rapids'].includes(world.tile(x, y)?.ground), dry = (x, y) => { const t = world.tile(x, y); return t && !t.house && !t.is.wet && !t.is.blocks; };
    for (let tries = 0; tries < 6000 * SPAN && done.length < 12 * SPAN; tries++) {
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
      if (this.sites.some(o => touches(o, [x, y, w, h], 1)) || !this.all(x, y, w, h, (t, u, v) => vacant(t) && !fixed(t) && !this.links.has(v * WIDE + u))) continue;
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

  // The small scenes of the wild (sites.js), wherever their country is.
  landmarks() {
    // (Only where feet have come, for somebody left it there.)
    const { world } = this, by = {}, city = this.sites.find(s => s.kind === 'capital') ?? this.sites[0], been = world.joined(...world.near(...city.gate), false, this);
    for (const mark of LANDMARKS) (by[mark[0]] ??= []).push({ often: mark[1], mark });
    for (let tries = 0; tries < 5200 * SPAN ** 2 && this.marks.length < 110 * SPAN; tries++) {
      const x = 6 + this.upto(WIDE - 20), y = 6 + this.upto(DEEP - 16), country = world.country(x, y);
      if (!been[y * WIDE + x]) continue;
      // (First an old foundry, where what is in the tombs was cast, and a kiln, for
      // every jar was fired somewhere.)
      const first = tries < 2600 && ['古冶', '炭窑'].filter(zh => !this.marks.some(m => m.zh === zh)), all = first?.length ? by[country]?.filter(({ mark }) => first.includes(mark[2])) : by[country];
      if (!all?.length) continue;
      const [, , zh, en, plan, legend] = drawn_(all, this.random()).mark, h = plan.length, w = Math.max(...plan.map(l => [...l].length));
      if (this.marks.some(m => Math.hypot(m.x - x, m.y - y) < 26) || this.site_(x, y) || this.site_(x + w, y + h)) continue;
      if (!this.all(x - 1, y - 1, w + 2, h + 2, t => vacant(t) || (country === 'marsh' && t && !t.house && !t.is.blocks && !t.is.road))) continue;
      const mirror = chance(world.seed, 91, x, y) < 0.5;
      plan.forEach((line, v) => [...line].forEach((c, column) => {
        const u = mirror ? w - column - 1 : column;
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
    const n = this.below++, [wide, high] = PLOT, across = Math.floor(WIDE / wide);
    const area = { x: (n % across) * wide + 1, y: DEEP + Math.floor(n / across) * high + 1, w: wide - 2, h: high - 2 };
    if (n >= across * PLOTS) return null;
    this.fill(area.x - 1, area.y - 1, wide, high, 'stone');
    return area;
  }

  // A way down from a site: `thing` above at (x, y) and a ladder below at
  // (u, v), each of which lets out a step south of the other. What is there is a
  // site too, best seen from `see`.
  descend(site, [x, y], thing, [u, v], area, see) {
    this.put(x, y, undefined, thing);
    this.put(u, v, undefined, 'ladder');
    this.links.set(y * WIDE + x, [u, v + 1]);
    this.links.set(v * WIDE + u, [x, y + 1]);
    this.sites.push({ ...site, ...area, under: true, see });
  }

  caves(count) {
    const { world } = this, good = [];
    for (let y = 10; y < DEEP - 10; y++) for (let x = 10; x < WIDE - 10; x++) {
      if (world.ground[y * WIDE + x] !== GROUND.mountain.n || !world.open('me', x, y + 1) || world.groundAt((y + 1) * WIDE + x).wet || !world.open('me', x, y + 2)) continue;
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
      const down = this.cavern(area, x, y);
      this.put(x, y, 'rock');
      this.descend(site, [x, y], 'cave', down, area, this.heart);
    }
  }

  // A ring round a mass of bedrock, a winding gorge, or the branches of
  // an underground river. Each chamber wears into the one before it.
  cavern({ x, y, w, h }, mouthX, mouthY) {
    const { world } = this, seed = hash(world.seed, 80, mouthX, mouthY), form = seed % 3;
    const open = new Uint8Array(w * h), stream = new Uint8Array(w * h), hollow = [];
    const wear = (a, b, r) => {
      if (!hollow.length) hollow.push([a, b]);
      // Water follows the passage that it wore. The winding gorge has
      // a broad channel; the ring holds only separate pools.
      if (form) {
        stream[b * w + a] = 1;
        if (form === 1 || r > 4) for (const [dx, dy] of WAYS) stream[(b + dy) * w + a + dx] = 1;
      }
      const reach = Math.ceil(r * 1.4);
      for (let v = Math.max(2, b - reach); v <= Math.min(h - 3, b + reach); v++) for (let u = Math.max(2, a - reach); u <= Math.min(w - 3, a + reach); u++) {
        if (open[v * w + u]) continue;
        const edge = r * (1 + 0.24 * noise(seed, 81, u / 5, v / 5, 2));
        if ((u - a) ** 2 + (v - b) ** 2 <= edge * edge) open[v * w + u] = 1;
      }
    };
    const channel = points => points.forEach(([u, v], i) => {
      const [a, b] = points[i - 1] ?? points[0], steps = Math.max(Math.abs(u - a), Math.abs(v - b));
      for (let k = 1; k < steps; k++) wear(Math.round(lerp(a, u, k / steps)), Math.round(lerp(b, v, k / steps)), form === 1 ? 4 : 2.5);
      wear(u, v, 6 + 6 * chance(seed, 86, u, v));
    });
    if (!form) {
      const ring = Array.from({ length: 12 }, (_, i) => {
        const angle = i * Math.PI / 6, r = 0.8 + 0.4 * chance(seed, 87, i);
        return [Math.round(w * (0.5 + 0.34 * r * Math.cos(angle))), Math.round(h * (0.5 + 0.31 * r * Math.sin(angle)))];
      });
      channel([...ring, ring[0]]);
    } else {
      const spine = Array.from({ length: 7 }, (_, i) => [10 + i * 13, 32 + Math.round((form === 1 ? 19 : 7) * Math.sin(i * 1.6 + seed % 6))]);
      channel(spine);
      if (form === 2) for (let i = 1; i < 6; i++) channel([spine[i], [spine[i][0] + 8, i % 2 ? 10 : h - 11]]);
    }
    // Only the connected hollow, not any isolated pockets on a ragged edge.
    open[hollow[0][1] * w + hollow[0][0]] = 2;
    for (const [a, b] of hollow) for (const [da, db] of WAYS) {
      const i = (b + db) * w + a + da;
      if (open[i] === 1) (open[i] = 2, hollow.push([a + da, b + db]));
    }
    // Leave the landing dry. Deep water and fallen rocks must not cut a way off.
    const [u, v] = hollow.reduce((top, p) => p[1] < top[1] && open[(p[1] + 1) * w + p[0]] === 2 ? p : top, [0, h]);
    const dry = [], pools = [], walls = new Set();
    for (const [a, b] of hollow) {
      const damp = noise(seed, 82, a / 11, b / 9, 2), c = chance(seed, 83, a, b);
      if (Math.abs(a - u) <= 1 && b <= v + 2) this.put(x + a, y + b, 'cavern');
      else if (stream[b * w + a] || damp > 0.46) {
        this.put(x + a, y + b, 'shallow');
        if (damp > 0.68) pools.push([a, b]);
      } else {
        const thing = c < 0.008 ? 'bones' : c < (damp > 0.25 ? 0.14 : 0.023) ? 'mushroom' : null;
        this.put(x + a, y + b, 'cavern', thing);
        dry.push([a, b]);
      }
      for (const [da, db] of WAYS) if (!open[(b + db) * w + a + da]) walls.add((b + db) * w + a + da);
    }
    for (const [a, b] of pools) if (this.spare(x + a, y + b)) this.put(x + a, y + b, 'lake');
    for (const [a, b] of dry) if (chance(seed, 88, a, b) < 0.016) this.set(x + a, y + b, 'boulder');
    // Crystals edge the pools in small outcrops, leaving the shore passable.
    for (const [a, b] of dry) {
      if (chance(seed, 89, a, b) < 0.32 && WAYS.some(([dx, dy]) => world.tile(x + a + dx, y + b + dy).is.wet)) {
        this.set(x + a, y + b, 'crystal');
      }
    }
    // Seams follow the rock above the cave, crystals grow in pockets.
    let best = -Infinity;
    this.heart = [x + u, y + v + 1];
    for (const i of walls) {
      const a = i % w, b = (i - a) / w, seam = noise(seed, 84, a / 12, b / 4, 2);
      const shine = noise(seed, 85, a / 8, b / 8, 2);
      if (seam < 0.36 && shine < 0.52) continue;
      const ore = surfaceOre(world.seed, mouthX + Math.round((a - u) / 3), mouthY + Math.round((b - v) / 3));
      this.stand(x + a, y + b, shine > 0.32 ? 'crystal' : ore);
      // Prefer a lit alcove with a view into the middle of the cavern.
      const view = shine - Math.hypot(a / w - 0.5, b / h - 0.5);
      if (view > best) {
        const step = WAYS.find(([da, db]) => open[(b + db) * w + a + da] && world.open('me', x + a + da, y + b + db));
        if (step) (best = view, this.heart = [x + a + step[0], y + b + step[1]]);
      }
    }
    for (let i = 0; i < 16 && dry.length; i++) { const [a, b] = this.pick(dry); world.settle(drawn_(FAUNA.cave, this.random()), x + a, y + b); }
    for (const a of [u - 1, u + 1]) if (open[v * w + a] === 2) this.stand(x + a, y + v, 'candle');
    return [x + u, y + v];
  }

  // A room cut in the rock, and its walls.
  room(x, y, w, h) {
    this.each({ x: x - 1, y: y - 1, w: w + 2, h: h + 2 }, (u, v) => { if (this.world.tile(u, v)?.ground === 'stone') this.put(u, v, 'slabs'); });
    this.fill(x, y, w, h, 'crypt');
  }

  crypt(x, y) {
    const area = this.deep();
    if (!area) return;
    if (this.mazes++ % 2) return this.maze(x, y, area);
    const mid = area.x + (area.w >> 1), top = area.y + 3;
    // A shaft, the hall of clay soldiers, and the chamber beyond it.
    this.room(mid - 2, top, 5, 5);
    this.room(mid, top + 5, 1, 4);
    this.room(mid - 15, top + 9, 31, 18);
    this.room(mid, top + 27, 1, 4);
    this.room(mid - 8, top + 31, 17, 12);
    for (const s of [-1, 1]) (this.room(mid + s * 20 - 4, top + 13, 9, 9), this.room(Math.min(mid + s * 15, mid + s * 17), top + 17, 3, 1));
    for (let v = top + 11; v < top + 25; v += 2) for (let u = mid - 13; u <= mid + 13; u += 2) if (Math.abs(u - mid) > 1) this.stand(u, v, 'warrior');
    for (let v = top + 10; v < top + 27; v += 5) for (const u of [mid - 1, mid + 1]) this.stand(u, v, 'candle');
    this.fill(mid - 1, top + 36, 3, 2, 'crypt', 'coffin');
    for (const [u, v] of [[-6, 33], [6, 33], [-6, 40], [6, 40]]) (this.stand(mid + u, top + v, 'pillar'), this.stand(mid + u + 1, top + v, 'candle'));
    // What he was given stands about him along the walls, no two alike, and more
    // of it in the side chambers.
    const given = tiles => {
      const n = 1 + this.upto(tiles.length);
      this.pile(tiles.slice(0, n), '?~old', null, true);
      for (const at of tiles.slice(n)) this.pile([at], '?~old', null, true);
    };
    for (const v of [31, 42]) (given([3, 5, 7].map(u => [mid - u, top + v])), given([3, 5, 7].map(u => [mid + u, top + v])));
    for (const s of [-1, 1]) for (const v of [13, 21]) given([0, 2, 4, 6, 8].map(i => [mid + s * 20 - 4 + i, top + v]));
    for (const [who, u, v] of [['corpse', 0, 34], ['corpse', -4, 38], ['ghost', 20, 18], ['ghost', -20, 18], ['rat', 1, 13], ['rat', -1, 22]]) this.live(who, mid + u, top + v);
    this.descend(this.sites.at(-1), [x, y], 'steps', [mid, top], area, [mid, top + 18]);
  }

  // A labyrinth, the same on both sides of its middle: a tree that reaches
  // every cell of one half, and its image.
  maze(x, y, area) {
    const mid = area.x + (area.w >> 1), top = area.y + 3, across = Math.floor((area.w - 6) / 4), down = Math.floor((area.h - 10) / 2);
    const cell = (i, j) => [i * 2 + 1, top + 6 + j * 2], dig = (dx, v) => (this.room(mid + dx, v, 1, 1), this.room(mid - dx, v, 1, 1));
    this.room(mid - 2, top, 5, 5);
    for (let v = top + 5; v < top + 7; v++) this.room(mid, v, 1, 1);
    const been = new Set(['0,0']), stack = [[0, 0]];
    dig(...cell(0, 0));
    this.room(mid, top + 6, 1, 1);
    while (stack.length) {
      const [i, j] = stack.at(-1), next = this.shuffled(WAYS).map(([a, b]) => [i + a, j + b]).find(([a, b]) => a >= 0 && b >= 0 && a < across && b < down && !been.has(`${a},${b}`));
      if (!next) { stack.pop(); continue; }
      been.add(`${next}`);
      const [u, v] = cell(i, j), [a, b] = cell(...next);
      dig((u + a) / 2, (v + b) / 2);
      dig(a, b);
      stack.push(next);
    }
    // The dead lie at its heart, and what was theirs beside them.
    const heart = top + 6 + 2 * Math.floor(down / 2);
    this.room(mid - 4, heart - 3, 9, 7);
    this.stand(mid, heart, 'coffin');
    for (const [a, b] of [[-3, -2], [3, -2], [-3, 2], [3, 2]]) this.stand(mid + a, heart + b, 'candle');
    this.pile([-2, -1, 1, 2].map(u => [mid + u, heart]), '?~old', [mid, heart], true);
    this.pile([[mid - 2, heart - 3], [mid + 2, heart - 3]], '?~old', [mid, heart], true);
    for (let v = top + 6; v < top + 6 + 2 * down; v++) for (let u = mid - 2 * across; u <= mid + 2 * across; u++) {
      if (!this.world.open('me', u, v) || WAYS.filter(([a, b]) => this.world.open('me', u + a, v + b)).length !== 1) continue;
      const c = this.random();
      if (c < 0.6) this.stand(u, v, c < 0.2 ? 'bones' : 'candle');
      else if (c < 0.7) this.live(this.pick(['corpse', 'rat', 'spider', '蠹', '虱', '蚤']), u, v);
    }
    this.live('ghost', mid - 2, heart + 1);
    this.live('corpse', mid + 2, heart - 1);
    this.descend(this.sites.at(-1), [x, y], 'steps', [mid, top], area, [mid, heart]);
  }

  dungeon(x, y) {
    const area = this.deep();
    if (!area) return;
    const left = area.x + 6, top = area.y + 8;
    this.room(left, top, 5, 5);
    this.room(left + 5, top + 2, 44, 2);
    for (let i = 0; i < 8; i++) for (const north of [true, false]) {
      const u = left + 8 + i * 5, v = north ? top - 3 : top + 5;
      this.room(u, v, 4, 4);
      for (let k = 0; k < 4; k++) this.put(u + k, north ? top + 1 : top + 4, 'crypt', k === 1 ? 'gate' : 'bars');
      for (const [thing, a, b] of [['chain', 0, 0], ['mat', 3, 0], ['bones', 2, 3]]) if (this.random() < 0.6) this.stand(u + a, v + b, thing);
      if (this.random() < 0.6) this.live('prisoner', u + 2, v + 1);
      if (i % 2) this.stand(u - 1, top + (north ? 2 : 3), 'candle');
    }
    this.live('soldier', left + 6, top + 2);
    this.live('rat', left + 20, top + 3);
    this.descend(this.sites.at(-1), [x, y], 'steps', [left + 2, top], area, [left + 24, top + 3]);
  }

  // ------------------------------------------------------- the roads

  // The cheapest way from the capital to every place at once, so that the
  // roads run together as they near it.
  roads() {
    const { world } = this, size = WIDE * DEEP, cost = new Float32Array(size);
    const dear = { mountain: 15, peak: 60, cliff: 24, glacier: 30, karst: 24, water: 9, great: 12, brook: 4, ravine: 7, pool: 30, pond: 40, spring: 5, lake: 14, shallow: 6, deep: 40, bay: 30, falls: 25, saltpan: 9, canal: 9, waterway: 9, reservoir: 40, rapids: 6, estuary: 14, marsh: 3, paddy: 9, field: 9, rock: 2, snow: 1.4, desert: 1.3, dune: 1.8, scree: 3 };
    const { ground, thing, house } = world, by = GROUNDS.map(g => g.blocks && !(g.key in dear) ? Infinity : dear[g.key] ?? 1), more = THINGS.map(t => !t ? 0 : t.ore ? 12 : t.blocks && !t.tree && t.key !== 'boulder' ? Infinity : 0.5);
    for (let i = 0; i < size; i++) cost[i] = house[i] ? Infinity : by[ground[i]] + more[thing[i]] + 0.7 * chance(world.seed, 74, i);
    for (const i of this.links.keys()) if (i < size) cost[i] = Infinity;
    // Nobody drives a road through a garden: it goes round, and in by the gate.
    for (const s of this.sites) if (!s.under && s.kind !== 'cave') for (let y = s.y; y < s.y + s.h; y++) for (let x = s.x; x < s.x + s.w; x++) {
      if (!world.groundAt(y * WIDE + x).road) cost[y * WIDE + x] += 30;
    }
    const from = this.sites.find(s => s.kind === 'capital') ?? this.sites[0];
    if (!from) return;
    const start = from.gate[1] * WIDE + from.gate[0], step = over(cost), { back } = cheapest(size, [start], step);
    const sea = i => world.groundAt(i).key === 'deep' || world.groundAt(i).key === 'bay';
    // Each place's way to the city; and how many ways go over each tile.
    const ways = [], use = this.use = new Uint8Array(size), beyond = new Set();
    const add = way => {
      ways.push(way);
      for (const i of way) use[i]++;
    };
    for (const site of this.sites) {
      if (site.under || site === from) continue;
      const way = wayBack(back, site.gate[1] * WIDE + site.gate[0]);
      if (way.length < 2) continue;
      if (way.filter(sea).length > 6) beyond.add(way[0]);
      else add(way);
    }
    // Where the cheapest road goes over open sea, try the long way round.
    // Keep a costlier arrival only if it has spent less of its six spans.
    if (beyond.size) {
      const reached = new Uint8Array(size).fill(7), ends = [];
      const retry = cheapest(size * 7, [sea(start) ? start + size : start], (state, to) => {
        const i = state % size, spent = (state - i) / size;
        if (spent >= reached[i]) return;
        reached[i] = spent;
        step(i, (j, price) => {
          const n = spent + (sea(j) ? 1 : 0);
          if (n < reached[j]) to(j + size * n, price);
        });
      }, state => {
        if (beyond.delete(state % size)) ends.push(state);
        return !beyond.size;
      });
      for (const end of ends) add(wayBack(retry.back, end).map(i => i % size));
    }
    // Neighbours on different branches would rather meet halfway than go
    // round by the city. Try the worst detours first, one link per gate.
    const pairs = [], linked = new Set();
    const inland = (i, to) => step(i, (j, price) => { if (!sea(j)) to(j, price); });
    for (const a of ways) for (const b of ways) {
      if (a[0] >= b[0]) continue;
      const distance = Math.abs(a[0] % WIDE - b[0] % WIDE) + Math.abs(Math.floor(a[0] / WIDE) - Math.floor(b[0] / WIDE));
      if (distance > 110) continue;
      let common = 0;
      while (common < Math.min(a.length, b.length) && a.at(-1 - common) === b.at(-1 - common)) common++;
      const detour = a.length + b.length - 2 * common;
      if (detour > 2 * distance) pairs.push({ i: a[0], j: b[0], distance, saving: detour - distance });
    }
    let tries = 0;
    for (const { i, j, distance } of pairs.sort((a, b) => b.saving - a.saving)) {
      if (linked.has(i) || linked.has(j)) continue;
      if (++tries > 8 * SPAN) break;
      const link = cheapest(size, [i], inland, (k, far) => k === j || far > 3 * distance);
      if (link.end !== j || link.far[j] > 3 * distance) continue;
      const way = wayBack(link.back, j);
      if (way.length > 2 * distance || way.filter(k => !use[k]).length < distance / 3) continue;
      add(way);
      linked.add(i);
      linked.add(j);
    }
    this.trunks = this.join(use, ways, inland);
    // What a way is depends on what it crosses, and on how many go by it.
    const span = (run, much) => {
      const over = new Set(run.map(i => world.groundAt(i).key)), any = (...list) => list.some(g => over.has(g));
      return any('deep', 'bay') ? 'bridge' : any('waterway') ? 'archbridge' : any('great', 'lake', 'estuary') ? 'pontoon' : any('ravine', 'falls') ? 'ropebridge' : much > 5 ? 'archbridge' : any('water', 'pond', 'pool', 'reservoir') ? 'bridge' : 'ford';
    };
    const small = (x, y, g) => {
      if (['paddy', 'field'].includes(g)) return 'balk';
      if (['desert', 'dune', 'steppe', 'loess', 'alkali'].includes(g)) return 'track';
      if (['rock', 'scree', 'slope', 'alpine'].includes(g)) return 'steps';
      let trees = 0;
      for (let v = -2; v <= 2; v++) for (let u = -2; u <= 2; u++) if (world.tile(x + u, y + v)?.on?.tree) trees++;
      return trees > 3 ? 'trail' : 'path';
    };
    const lay = (x, y, much, crossing) => {
      const t = world.tile(x, y), { ground, is, on } = t ?? {};
      if (!t || t.house || is.road || this.links.has(y * WIDE + x) || ground === 'plaza' || (fixed(t) && !on.ore && t.thing !== 'boulder') || (is.blocks && !is.wet && !is.rock)) return;
      this.put(x, y, is.rock ? 'cliffway' : ground === 'marsh' ? 'causeway' : is.wet && !['paddy', 'canal', 'saltpan'].includes(ground) ? crossing : much > 5 ? 'highway' : much > 1 ? 'road' : small(x, y, ground));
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
  // A great road between every two countries that lie side by side, from the two
  // places nearest to each other, by such roads as there are: { way, ends }.
  join(use, ways, inland) {
    const { world } = this, region = (x, y) => regionAt(world.seed, x, y), beside = new Map(), out = [];
    const places = this.sites.filter(s => ['capital', 'town', 'harbour', 'village'].includes(s.kind) && use[s.gate[1] * WIDE + s.gate[0]]).map(s => ({ s, land: region(...s.gate) }));
    let above = [];
    for (let y = 6; y < DEEP; y += 12) {
      const row = [];
      for (let x = 6; x < WIDE; x += 12) row.push(['deep', 'bay'].includes(world.groundAt(y * WIDE + x).key) ? null : region(x, y));
      row.forEach((a, k) => { for (const b of [row[k - 1], above[k]]) if (a !== null && b != null && a !== b) { const id = [a, b].sort().join(); beside.set(id, (beside.get(id) ?? 0) + 1); } });
      above = row;
    }
    for (const [id, long] of beside) {
      if (long < 4) continue;
      const [a, b] = id.split(',').map(land => places.filter(p => p.land === +land));
      let best = null, near = 300;
      for (const { s } of a) for (const { s: t } of b) { const far = Math.hypot(s.gate[0] - t.gate[0], s.gate[1] - t.gate[1]); if (far < near) [best, near] = [[s, t], far]; }
      if (!best) continue;
      const [from, to] = best.map(s => s.gate[1] * WIDE + s.gate[0]);
      const link = cheapest(use.length, [from], (i, go) => inland(i, (j, price) => go(j, use[j] ? price * 0.4 : price)), (i, far) => i === to || far > 4 * near);
      if (link.end !== to) continue;
      const way = wayBack(link.back, to);
      ways.push(way);
      out.push({ way, ends: [best[1], best[0]] });
    }
    for (const { way } of out) for (const i of way) use[i] = Math.max(use[i], 6);
    return out;
  }

  // Builds one by the road at a tile, if there is room for it.
  beside(kind, x, y, w, h, more) {
    for (const [a, b] of [[-(w >> 1), -h - 2], [-(w >> 1), 4], [4, -((h + 1) >> 1)], [-w - 4, -((h + 1) >> 1)], [-(w >> 1), -h - 4], [-(w >> 1), 6]]) {
      const box = [x + a, y + b, w, h];
      if (this.all(...box, vacant) && !this.sites.some(s => !s.under && touches(s, box, 1))) return this.found(kind, ...box, { side: b < 0 ? 's' : 'n', ...more });
    }
    return null;
  }

  // An inn on every such road, as near as may be to where it goes from one
  // country into the other.
  borders() {
    for (const { way, ends } of this.trunks ?? []) {
      const land = i => regionAt(this.world.seed, i % WIDE, Math.floor(i / WIDE)), first = land(way[0]), at = way.findIndex(i => land(i) !== first);
      if (at < 0) continue;
      let inn = null;
      for (const [w, h] of [[15, 9], [11, 8]]) for (let d = 0; d < 80 && !inn; d++) for (const n of d ? [at + d, at - d] : [at]) if (!inn && way[n] !== undefined) inn = this.beside('post', way[n] % WIDE, Math.floor(way[n] / WIDE), w, h, { ends });
    }
  }

  wayside() {
    const { world, use } = this, done = [];
    this.borders();
    const lone = (x, y, far) => !this.site_(x, y) && done.every(([a, b]) => Math.hypot(a - x, b - y) > far);
    for (const way of this.ways) way.forEach((i, n) => {
      const x = i % WIDE, y = Math.floor(i / WIDE), much = use[i];
      if (this.random() < 0.07 / Math.sqrt(much) && !this.site_(x, y)) this.live(this.among(this.random() < 0.5 ? 'wise' : 'road'), x, y);
      if (n && use[way[n - 1]] !== much && much > 1 && lone(x, y, 9) && WAYS.some(([a, b]) => this.set(x + 2 * a, y + 2 * b, 'signpost'))) done.push([x, y]);
      else if (world.groundAt(i).span && n && !world.groundAt(way[n - 1]).span && lone(x, y, 8) && [...WAYS, [2, 0], [-1, 1], [2, 1], [-1, -1], [0, 2]].some(([a, b]) => this.set(x + a, y + b, 'ferry'))) done.push([x, y]);
      else if (much > 1 && n % 12 === 5 && lone(x, y, 12) && this.sites.every(s => s.kind !== 'post' || Math.hypot(s.mx - x, s.my - y) > 70)) {
        // A post house, wherever there is room for one.
        if (this.beside('post', x, y, 11, 7)) done.push([x, y]);
      } else if (n % 26 === 13 && lone(x, y, 18) && this.shuffled(WAYS).some(([a, b]) => this.set(x + 2 * a, y + 2 * b, this.random() < 0.5 ? this.pick(['stele', '石墩', '石幢', '碉']) : much > 1 ? 'pavilion' : 'niche'))) done.push([x, y]);
    });
  }
  site_(x, y) { return this.sites.some(s => touches(s, [x, y, 0, 0], 2)); }

  // Whoever is shut in digs a way out: from every house and every gate that no
  // road comes to, the cheapest way to where one does, through trees, rock, water
  // and walls.
  doorsteps(start) {
    const { world } = this;
    for (let round = 0; round < 2; round++) {
      const been = world.joined(...start);
      const dig = (rooms, id, most) => {
        if (!rooms.length || rooms.some(i => been[i])) return;
        const { end, back } = cheapest(WIDE * DEEP, rooms, (i, to) => {
          for (const [dx, dy] of WAYS) {
            const j = i + dy * WIDE + dx, u = j % WIDE, v = (j - u) / WIDE, open = world.open('me', u, v), { wall, rock, blocks, wet } = world.groundAt(j);
            if (u < 1 || v < 1 || u >= WIDE - 1 || v >= DEEP - 1 || (world.house[j] === id && !open)) continue;
            to(j, open ? 1 : world.house[j] ? 24 : wall ? 14 : rock ? 5 : !blocks ? 2 : wet ? 4 : Infinity);
          }
        }, (i, far) => been[i] || far > most);
        if (!been[end]) return;
        for (const j of wayBack(back, end)) {
          const u = j % WIDE, v = (j - u) / WIDE, { wall, rock, blocks, wet } = world.groundAt(j);
          if (world.open('me', u, v)) continue;
          if (world.house[j]) blocks ? this.put(u, v, 'floor', 'door', world.house[j]) : this.stand(u, v, null);
          else if (wall) this.put(u, v, 'slab', 'gate');
          else if (rock) this.put(u, v, 'steps');
          else if (wet && blocks) this.put(u, v, 'bridge');
          else this.stand(u, v, null);
        }
      };
      this.houses.forEach((h, id) => {
        if (!h || h.y + h.h >= DEEP) return;
        const rooms = [];
        for (let y = h.y; y < h.y + h.h; y++) for (let x = h.x; x < h.x + h.w; x++) if (world.house[y * WIDE + x] === id && world.open('me', x, y)) rooms.push(y * WIDE + x);
        dig(rooms, id, 500);
      });
      for (const { under, gate } of this.sites) {
        const [x, y] = under ? gate : world.near(...gate);
        if (!under && Math.hypot(x - gate[0], y - gate[1]) < 3) dig([y * WIDE + x], -1, 1200);
      }
    }
  }

  // The long wall: along the ridges of the north from the western mountains
  // to the sea, a tower at every beacon's distance and a gate on every road.
  wall() {
    const { world, land } = this, size = WIDE * DEEP, cost = new Float32Array(size);
    const { ground, house } = world, by = GROUNDS.map(g => 10 + (g.wet ? (g.key === 'deep' ? 90 : 7) : 0) + (g.road ? 28 : 0));
    for (let y = 0, i = 0; y < DEEP; y++) for (let x = 0, off = 0.12 * Math.abs(y - DEEP * 0.3); x < WIDE; x++, i++) cost[i] = by[ground[i]] + off - 9 * smoothstep(land.sea, land.top, land.height[i]) + (house[i] ? 90 : 0);
    for (const s of this.sites) if (!s.under) for (let y = Math.max(s.y - 2, 0); y < Math.min(s.y + s.h + 2, DEEP); y++) for (let x = Math.max(s.x - 2, 0); x < Math.min(s.x + s.w + 2, WIDE); x++) cost[y * WIDE + x] = 400;
    const start = Math.floor(DEEP * 0.3) * WIDE + 3;
    let end = Math.floor(DEEP * 0.3) * WIDE + WIDE - 4;
    while (world.groundAt(end).wet && end % WIDE > WIDE / 2) end--;
    this.paint = this.world.styles.push({ colors: { rampart: [0xa8946c, 0xd0bc90], tiles: [0x7c6448, 0xa48860] } }) - 1;
    const way = wayBack(cheapest(size, [start], over(cost), i => i === end).back, end);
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
      if (this.all(x - 2, y - 2, 5, 5, t => t && !t.house && !t.is.wet && !t.is.road)) this.raise({ kind: 'tower', x: x - 2, y: y - 2, w: 5, h: 5, wall: 'rampart', has: ['banner', 'chest'], who: ['soldier'], roof: 'tiles', tiers: true });
    });
    this.paint = 0;
    // (Where it is seen best: a tower of it among the mountains.)
    const towers = this.houses.filter(t => t?.kind === 'tower').sort((a, b) => this.sum('high', b.x - 12, b.y - 8, 29, 21) - this.sum('high', a.x - 12, a.y - 8, 29, 21));
    if (towers[0]) this.tower = [towers[0].x + 2, towers[0].y + 2];
  }
}
