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
const KINDS = {
  capital: ['京城', 'Capital'], village: ['村', 'Village'], monastery: ['寺', 'Monastery'], shrine: ['观', 'Daoist Temple'], sect: ['宗', 'Sect'], cult: ['教', 'Cult'],
  fortress: ['关', 'Fortress'], camp: ['寨', 'Stronghold'], tombs: ['陵', 'Tombs'], cave: ['洞', 'Cavern'],
  mine: ['矿山', 'Mine'], academy: ['书院', 'Academy'], altar: ['天坛', 'Altar of Heaven'], hermitage: ['庐', 'Hermitage'], mill: ['磨坊', 'Mill'], post: ['驿', 'Post House'], market: ['集', 'Market'], ruins: ['废墟', 'Ruins'], battlefield: ['古战场', 'Battlefield'],
  garden: ['园', 'Garden'], harbour: ['港', 'Harbour'], grotto: ['石窟', 'Grottoes'], observatory: ['观星台', 'Observatory'], caravanserai: ['客栈', 'Caravanserai'], lodge: ['猎屋', 'Hunting Lodge'], bath: ['汤泉', 'Hot Baths'],
  town: ['镇', 'Town'], stud: ['马场', 'Horse Farm'], orchard: ['果园', 'Orchard'], steles: ['碑林', 'Forest of Steles'], teahill: ['茶山', 'Tea Hill'], waterfort: ['水寨', 'Water Fortress'],
};

// ------------------------------------------------------------ landmarks
// Small scenes that stand by themselves in the wild: the country, how common,
// the name in both languages, a plan, and what its letters are (a thing, or
// a ground after \`_\`).
const LANDMARKS = [
  ['steppe', 4, '敖包', 'Cairn', ['. o .', 'o B o', 'ooooo'], { o: 'boulder', B: '幡' }],
  ['steppe', 2, '石人', 'Stone Men', ['s . s', '. f .', 's . s'], { s: 'statue', f: '_alpine' }],
  ['steppe', 2, '马圈', 'Horse Corral', ['fffffff', 'f     f', 'f h t f', 'fff fff'], { f: 'fence', h: 'hay', t: 'trough' }],
  ['desert', 3, '枯井', 'Dry Well', ['b . .', '. w .', '. . b'], { b: 'bones', w: 'well' }],
  ['desert', 2, '沙中破车', 'Wreck of a Caravan', ['b 辐 .', '辕 筐 b', '. 袋 骨'], { b: 'bones', 骨: 'skull' }],
  ['desert', 2, '烽燧', 'Beacon Tower', ['EEEE', 'E  E', 'E fE', 'EE E'], { E: '_earth', f: 'fire' }],
  ['grass', 3, '古树', 'Ancient Tree', ['. t .', 'tTTTt', '.TTT.', 't T t'], { t: 'pagodaTree', T: 'banyan' }],
  ['grass', 3, '土地庙', 'Shrine of the Earth God', [' W W ', ' WnW ', ' i c '], { W: '_wall', n: 'niche', i: 'incense', c: 'candle' }],
  ['grass', 2, '蜂场', 'Bee Yard', ['h h h', ' f f ', 'h h h'], { h: 'hive', f: 'flower' }],
  ['grass', 2, '柴堆', 'Woodpile', ['柴柴柴', ' s a'], { s: 'stump', a: 'axe' }],
  ['grass', 2, '野冢', 'Nameless Graves', ['g s g', '. . .', 'g . g'], { g: 'grave', s: 'stele' }],
  ['trees', 3, '猎人陷阱', "Hunter's Trap", ['. 夹 .', '夹 肉 夹', '. 罝 .'], {}],
  ['trees', 2, '炭窑', "Charcoal Burner's Kiln", [' 柴柴 ', ' k c ', ' a s '], { k: 'kiln', c: 'charcoal', a: 'axe', s: 'stump' }],
  ['trees', 2, '倒树', 'Fallen Giant', ['m TTTT f', ' f TTTTT'], { T: 'timber', m: 'mushroom', f: 'fern' }],
  ['trees', 2, '仙人圈', 'Fairy Ring', [' m m ', 'm   m', 'm l m', 'm   m', ' m m '], { m: 'mushroom', l: 'lingzhi' }],
  ['taiga', 3, '雪屋', "Trapper's Shelter", ['LLLL', 'L bL', 'L  L', 'LL L'], { L: '_logs', b: 'hide' }],
  ['taiga', 2, '狼窝', 'Wolf Den', ['oboo', 'o  b', 'oo o'], { o: 'boulder', b: 'bones' }],
  ['bamboo', 3, '竹亭', 'Bamboo Arbour', ['b b b', ' p t ', 'b b b'], { b: 'bamboo', p: 'pavilion', t: 'teapot' }],
  ['jungle', 3, '藤蔓古像', 'Idol in the Vines', ['v o v', 'o B o', 'v i v'], { v: 'vine', o: 'boulder', B: 'buddha', i: 'incense' }],
  ['alpine', 3, '经幡', 'Prayer Flags', ['幡 幡 幡', ' o o ', '幡 幡 幡'], { o: 'boulder' }],
  ['rock', 3, '石阵', 'Ring of Stones', [' s s ', 's   s', '  c  ', 's   s', ' s s '], { s: 'stele', c: 'censer' }],
  ['loess', 3, '窑洞', 'Cave Dwelling', ['EEEEE', 'E bsE', 'E   E', 'EE EE'], { E: '_earth', b: '炕', s: 'stove' }],
  ['loess', 2, '打谷场', 'Threshing Floor', ['h . h', '. 碾 .', '箕 . w'], { h: 'hay', w: 'wheat' }],
  ['beach', 4, '搁浅的船', 'Beached Boat', [' 桅 ', ' b b', ' 缆 锚'], { b: 'boat' }],
  ['beach', 2, '晒鱼架', 'Drying Racks', ['d d d', ' c n ', 'd d d'], { d: 'driedfish', c: 'creel', n: 'net' }],
  ['beach', 1, '鲸骨', 'Whale Bones', ['b b b b', ' s    b', 'b b b b'], { b: 'bones', s: 'skull' }],
  ['tundra', 3, '鹿角堆', 'Pile of Antlers', [' 犄 ', '犄 犄 犄', ' b '], { b: 'bones' }],
  ['marsh', 3, '渔梁', 'Fish Weir', ['笱 r 笱', ' r 罾 r', '笱 r 笱'], { r: 'reed' }],
];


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

    const s = (name, more = 14) => (x, y, w, h) => this.sum(name, x - more, y - more, w + 2 * more, h + 2 * more) / ((w + 2 * more) * (h + 2 * more));
    const [high, water, sea, snow, dry, wood] = ['high', 'water', 'sea', 'snow', 'dry', 'wood'].map(n => s(n));
    // (How much of the ground may be water and how much mountain: a town has
    // its stream, the city's moat drinks its river, and a monastery is cut
    // into the hillside.)
    const towns = [[43, 41], [39, 37]];
    this.site('capital', 1, [[75, 69], [67, 61], [59, 55]], 0, [0.12, 0.1], (...r) => 3 * Math.min(water(...r), 0.12) - 2 * snow(...r) - 2 * high(...r) - sea(...r) - dry(...r));
    this.site('sect', 2, [[47, 47], [41, 41]], 14, [0.03, 0.9], (...r) => 2 * Math.min(high(...r), 0.6) - sea(...r) - 0.5 * dry(...r));
    this.site('monastery', 2, [[43, 43], [37, 37]], 14, [0.03, 0.85], (...r) => 2 * Math.min(high(...r), 0.5) - sea(...r) - 0.4 * snow(...r) - dry(...r));
    this.site('village', 1, towns, 16, [0.12, 0.02], (...r) => 3 * Math.min(sea(...r), 0.25) + 0.4 * wood(...r));
    this.site('village', 1, towns, 16, [0.12, 0.02], (...r) => 2 * Math.min(dry(...r), 0.5) + 2 * Math.min(water(...r), 0.05));
    this.site('village', 1, towns, 16, [0.12, 0.02], (...r) => snow(...r) + Math.min(water(...r), 0.1));
    this.site('fortress', 1, [[43, 43], [37, 37]], 12, [0.04, 0.7], (...r) => snow(...r) + 0.8 * Math.min(high(...r), 0.4));
    this.site('shrine', 2, [[37, 43]], 12, [0.03, 0.85], (...r) => 1.5 * Math.min(high(...r), 0.4) + wood(...r) - snow(...r));
    this.site('monastery', 1, [[43, 43], [37, 37]], 14, [0.03, 0.5], (...r) => wood(...r) - snow(...r) - dry(...r));
    this.site('cult', 1, [[41, 41], [37, 37]], 12, [0.04, 0.8], (...r) => wood(...r) + 0.5 * dry(...r) + Math.min(high(...r), 0.3));
    this.site('camp', 2, [[28, 24]], 10, [0.04, 0.3], (...r) => 2 * wood(...r) + Math.min(high(...r), 0.2));
    this.site('tombs', 2, [[28, 22]], 10, [0.02, 0.3], (...r) => 0.6 * dry(...r) + 0.4 * wood(...r) + Math.min(high(...r), 0.1));
    this.site('village', 5, towns, 16, [0.12, 0.02], (...r) => 3 * Math.min(water(...r), 0.1) + 0.5 * wood(...r) - snow(...r) - dry(...r));
    this.site('town', 3, [[39, 31], [35, 27]], 20, [0.1, 0.02], (...r) => 2 * Math.min(water(...r), 0.1) - 0.6 * snow(...r) - 0.5 * dry(...r) - 0.5 * sea(...r));
    this.site('harbour', 1, [[33, 25], [29, 21]], 8, [0.12, 0.02], (...r) => 3 * Math.min(sea(...r), 0.3) - snow(...r));
    this.site('garden', 1, [[41, 33], [35, 29]], 8, [0.2, 0.05], (...r) => Math.min(water(...r), 0.1) * 4 - snow(...r) - dry(...r));
    this.site('grotto', 1, [[31, 15]], 8, [0.02, 0.95], (x, y, w, h) => Math.min(this.sum('high', x, y - 6, w, h) / (w * h), 0.9) - this.sum('high', x, y + h, w, 8) / (w * 8));
    this.site('observatory', 1, [[23, 23]], 8, [0.02, 0.6], (...r) => 1.5 * Math.min(high(...r), 0.4) - snow(...r));
    this.site('lodge', 4, [[17, 12]], 12, [0.03, 0.05], (...r) => wood(...r) + 0.7 * snow(...r) - dry(...r));
    this.site('stud', 1, [[33, 23]], 8, [0.04, 0.02], (...r) => 2 * dry(...r) - high(...r));
    this.site('orchard', 2, [[25, 21]], 8, [0.05, 0.02], (...r) => wood(...r) - snow(...r) - dry(...r));
    this.site('steles', 1, [[23, 21]], 8, [0.03, 0.4], (...r) => wood(...r) + Math.min(high(...r), 0.2) - snow(...r));
    this.site('teahill', 2, [[27, 23]], 8, [0.02, 0.2], (...r) => 2 * Math.min(high(...r), 0.3) + wood(...r) - 2 * snow(...r) - dry(...r));
    this.site('waterfort', 1, [[29, 23]], 6, [1, 0], (x, y, w, h) => this.sum('lake', x, y, w, h) / (w * h));
    this.site('mine', 2, [[25, 23]], 8, [0.04, 0.5], (...r) => 2 * Math.min(high(...r), 0.5) - snow(...r));
    this.site('academy', 1, [[35, 39]], 6, [0.05, 0.7], (...r) => wood(...r) + Math.min(water(...r), 0.1) - snow(...r) - dry(...r));
    this.site('altar', 1, [[31, 31], [27, 27]], 8, [0.02, 0.4], (...r) => 0.3 * wood(...r) - snow(...r));
    this.site('ruins', 3, [[39, 37], [33, 31]], 8, [0.08, 0.3], (...r) => wood(...r) + 0.4 * dry(...r));
    this.site('battlefield', 1, [[37, 29]], 6, [0.06, 0.1], (...r) => dry(...r) + 0.2 - wood(...r));
    this.site('mill', 4, [[15, 13]], 6, [0.45, 0.1], (x, y, w, h) => { const n = this.sum('damp', x, y, w, h); return this.sum('brook', x + 2, y + 2, w - 4, h - 4) > 5 ? 1 - Math.abs(n - 26) * 0.02 : -1; });
    this.site('hermitage', 4, [[13, 11]], 14, [0.02, 0.8], (...r) => 1.5 * Math.min(high(...r), 0.6) + 0.3 * wood(...r));
    for (const [kind, { count, sizes, gap = 7, limits, suits }] of Object.entries(NOOKS)) {
      this.site(kind, count, sizes, gap, limits, (...r) => suits({ high: high(...r), water: water(...r), sea: sea(...r), snow: snow(...r), dry: dry(...r), wood: wood(...r), lake: this.sum('lake', ...r) / (r[2] * r[3]) }));
    }
    for (const { name, at: [x, y] } of land.wonders) {
      const [kind, w, h, down] = { hot: ['bath', 19, 15, -7], oasis: ['caravanserai', 23, 17, 7] }[name] ?? [];
      const box = [x - (w >> 1), y + down, w, h];
      if (!kind || box[1] < 4 || box[1] + h > DEEP - 4 || box[0] < 4 || box[0] + w > WIDE - 4 || this.sites.some(s => box[0] < s.x + s.w + 3 && s.x < box[0] + w + 3 && box[1] < s.y + s.h + 3 && s.y < box[1] + h + 3)) continue;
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

  // The best places for `count` of a kind, of the first of `sizes` that fits,
  // no more of the ground water and mountain than the shares given.
  site(kind, count, sizes, gap, [wet, steep], score) {
    for (let n = 0; n < count; n++) for (const [w, h] of sizes) {
      let best = null, top = -Infinity;
      for (let y = 4; y < DEEP - h - 4; y += 3) for (let x = 4; x < WIDE - w - 4; x += 3) {
        if (this.sum('damp', x, y, w, h) > wet * w * h || this.sum('high', x, y, w, h) > steep * w * h || this.sum('sea', x, y, w, h)) continue;
        if (this.sites.some(s => x < s.x + s.w + gap && s.x < x + w + gap && y < s.y + s.h + gap && s.y < y + h + gap)) continue;
        // (Nobody builds on a mountain of fire, or over a spring.)
        if (this.land.wonders.some(({ name, at: [a, b] }) => { const far = name === 'volcano' ? 17 : 9; return a > x - far && a < x + w + far && b > y - far && b < y + h + far; })) continue;
        const good = score(x, y, w, h) + 0.08 * chance(this.world.seed, 72 + n, x, y);
        if (good > top) [best, top] = [[x, y], good];
      }
      if (!best) continue;
      this.found(kind, ...best, w, h);
      break;
    }
  }

  found(kind, x, y, w, h) {
    const [zh, en] = KINDS[kind], [name, called] = this.names.pop() ?? ['无名', 'Nameless'];
    const site = { kind, x, y, w, h, mx: x + (w >> 1), my: y + (h >> 1), zh: name + zh, en: `${called} ${en}`, gate: [x + (w >> 1), y + h - 1], plan: null };
    this.sites.push(site);
    (kind === 'garden' ? this.park : this[kind])?.call(this, site);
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

  capital(site) {
    const { mx, my, w, h } = site, style = this.manner('crown'), plan = site.plan = this.pick(['chess', 'octagon', 'rings', 'canals']);
    const form = FORMS[{ chess: 'square', octagon: 'octagon', rings: 'round', canals: 'square' }[plan]], R = Math.min(w, h) / 2;
    const centred = plan === 'octagon' || plan === 'rings';
    const grid = d => Math.abs(d) <= 1 || (Math.abs(d) % 12 < 2 && Math.abs(d) > 2);
    // Where the streets run, and the canals.
    const street = (dx, dy) => {
      const r = form(dx / (w / 2), dy / (h / 2)), a = Math.abs(dx), b = Math.abs(dy);
      if (a <= 1 || b <= 1) return true;
      if (plan === 'chess') return grid(dx) || grid(dy);
      if (plan === 'canals') return grid(dy);
      if (plan === 'octagon') return Math.abs(a - b) <= 1 || Math.abs(r - 0.58) < 0.03;
      return Math.abs(r - 0.6) < 0.028 || Math.abs(a - b) <= 1;
    };
    const canal = dx => plan === 'canals' && Math.abs(dx) > 2 && Math.abs(dx) % 12 < 2;
    this.each(site, (x, y, dx, dy, u, v) => {
      const r = form(u, v), axis = Math.abs(dx) <= 1 || Math.abs(dy) <= 1;
      if (r > 1) return;
      if (r > 0.93) this.put(x, y, axis ? 'bridge' : 'water');
      else if (r > 0.885) this.put(x, y, axis ? 'street' : 'grass');
      else if (r > 0.82) this.put(x, y, axis ? 'street' : 'rampart', axis && r < 0.85 ? 'gate' : null);
      else this.put(x, y, canal(dx) && r < 0.79 ? (street(dx, dy) ? 'bridge' : 'water') : street(dx, dy) ? 'street' : 'plaza');
    });

    // The palace: at the heart of a round city, at the head of a square one.
    const inPalace = centred ? (dx, dy) => form(dx, dy) < R * 0.42 : (dx, dy) => Math.abs(dx) <= 16 && dy < -R * 0.2 + 2;
    const top = -Math.floor(h / 2 * 0.82) + 2, foot = Math.floor(-R * 0.2);
    this.each(site, (x, y, dx, dy) => {
      if (!inPalace(dx, dy)) return;
      const r = form(dx, dy), gate = Math.abs(dx) <= 1 || (centred && Math.abs(dy) <= 1);
      const edge = centred ? r > R * 0.42 - 1.5 : Math.abs(dx) === 16 || dy === foot || dy === top;
      if (!centred && dy < top) return;
      this.put(x, y, edge ? (gate && dy !== top ? 'plaza' : 'palace') : this.inlay(style, dx, centred ? dy : dy - (foot + top >> 1)), edge && gate && dy !== top ? 'gate' : null);
    });
    if (centred) {
      // The hall of heaven: round, three roofs one over another.
      this.raise({ kind: 'court', x: mx - 7, y: my - 7, w: 15, h: 15, plan: plan === 'rings' ? 'round' : 'octagon', ways: 4, wide: 3, roof: 'gilded', wall: 'palace', tiers: true, floor: (a, b) => this.inlay(style, a, b), has: ['lantern', 'lantern', 'screen', 'screen'], who: ['king', 'queen', 'minister', 'minister', 'minister', 'minister'] });
      this.set(mx, my - 3, 'throne');
    } else {
      const deep = foot - top, first = Math.min(13, Math.floor(deep * 0.55));
      this.raise({ kind: 'court', x: mx - 9, y: my + top + 2, w: 19, h: first, plan: first >= 11 ? 'gong' : 'hall', wide: 3, roof: 'gilded', wall: 'palace', back: 'throne', floor: (a, b) => this.inlay(style, a, b), has: ['screen', 'screen', 'lantern', 'lantern', 'lantern'], who: [] });
      const [kx, ky] = this.heart ?? [mx, my + top + 3];
      for (const [who, a, b] of [['king', 0, 1], ['queen', -1, 1], ['minister', -2, 3], ['minister', 2, 3], ['minister', -2, 5], ['minister', 2, 5]]) this.live(who, kx + a, ky + b);
      for (const s of [-1, 1]) this.raise({ kind: 'manor', x: mx + s * 12 - 2, y: my + top + first - 2, w: 5, h: 7, roof: 'gilded', wall: 'palace', side: s < 0 ? 'e' : 'w' });
      for (const s of [-1, 1]) for (const [thing, a, b] of [['censer', 3, 4], ['lantern', 5, 2], ['plum', 14, first + 7], ['cherry', 12, 3], ['plum', 14, 3]]) this.set(mx + s * a, my + top + 1 + (b > 6 ? b : first + b), thing);
      this.ranks('soldier', mx - 8, my + foot - 4, 2, 2);
      this.ranks('soldier', mx + 6, my + foot - 4, 2, 2);
    }

    this.each(site, (x, y, dx, dy) => { if (inPalace(dx, dy) && this.random() < 0.03 && !this.world.tile(x, y).ground.startsWith('pal')) this.live(this.among('palace'), x, y); });
    this.throne = this.world.actors.filter(p => p.who === 'king').map(p => [p.x, p.y])[0] ?? [mx, my];
    // The wards: the ground between the streets, divided among its houses.
    const inside = (x, y) => {
      const dx = x - mx, dy = y - my;
      return form(dx / (w / 2), dy / (h / 2)) < 0.79 && !street(dx, dy) && !canal(dx) && !inPalace(dx + Math.sign(-dx), dy) && !inPalace(dx, dy - 1) && !inPalace(dx, dy);
    };
    // One corner of the crossing is the market.
    const market = (x, y) => x - mx > 2 && x - mx < 12 && y - my > (centred ? R * 0.44 : 1) && y - my < (centred ? R * 0.44 : 1) + 11;
    const kinds = this.shuffled(['inn', 'inn', 'smithy', 'shop', 'shop', 'healer', 'school', 'weaver', 'barracks', 'barracks', 'manor', 'manor', 'theatre', 'theatre', 'teahouse', 'teahouse', 'inkshop', 'chinashop', 'armoury', 'kitchen', 'granary', 'study', 'dyeworks', 'brewery', 'carpenter', 'tailor', 'butcher', 'bakery', 'noodles', 'oilshop', 'hatter', 'umbrellas', 'jeweller', 'bank', 'pawnshop', 'instruments', 'brothel', 'gambling', 'bathhouse', 'boxing', 'yamen', 'gaol', 'guild', 'godhouse', 'fortune', 'alchemist', 'stables', 'birdshop', 'cookhouse', 'ancestors', 'grocer', 'armourer', 'saddler', 'cartwright', 'drapers', 'embroidery', 'goldsmith', 'furrier', 'printer', 'musichall', 'dicehouse', 'apothecary', 'bower', 'treasury', 'cellar']);
    const sizes = [[13, 12, 'court'], [13, 8, 'fan'], [13, 7, 'links'], [11, 11, 'blossom'], [11, 9, 'zigzag'], [11, 9, 'wings'], [9, 7, 'hall'], [9, 6, 'hall'], [9, 9, 'ell'], [9, 9, 'tee'], [9, 9, 'petals'], [9, 7, 'hexagon'], [7, 7, 'octagon'], [7, 6, 'hall'], [6, 5, 'hall'], [5, 5, 'octagon']];
    this.pack(site, (x, y) => inside(x, y) && !market(x, y), (x, y) => street(x - mx, y - my), sizes, () => kinds.pop() ?? this.pick(['home', 'home', 'manor', 'shop']), 60, { roof: 'tiles' });
    this.each(site, (x, y, dx, dy) => {
      const t = this.world.tile(x, y);
      if (t.thing || t.house) return;
      const c = chance(this.world.seed, 60, x, y);
      if (t.ground === 'plaza' && market(x, y)) {
        if (dx % 3 === 0 && dy % 3 === 0) { this.set(x, y, this.pick(['stall', 'stall', 'cloth', 'satin', 'medicine', 'book', 'porcelain', 'creel', 'tea', 'scales', 'painting', 'pottery', '伞', '扇', '帽', '鞋', '筐', '面', '饼', '珠', '笼', '肉', '袋', '瓶', '镜', ...STOCK.market, ...STOCK.cloths])); if (c < 0.8) this.live(this.among('market'), x, y - 1); }
      } else if (t.ground === 'plaza' && c < 0.13) this.set(x, y, this.pick(['pagodaTree', 'willow', 'osmanthus', 'cherry', 'maple']));
      else if (t.ground === 'street' && (Math.abs(dx) === 1) !== (Math.abs(dy) === 1) && (dx + dy) % 9 === 0) this.set(x, y, 'lantern');
      else if (t.ground === 'water' && c < 0.05) this.stand(x, y, 'boat');
    });
    // Between two walls there is only a lane; and over the great streets stand
    // archways.
    this.each(site, (x, y) => {
      if (this.world.tile(x, y).ground !== 'plaza') return;
      const house = (dx, dy) => [1, 2].some(k => this.world.tile(x + dx * k, y + dy * k)?.house);
      if ((house(1, 0) && house(-1, 0)) || (house(0, 1) && house(0, -1))) this.put(x, y, 'lane', this.world.tile(x, y).thing);
    });
    for (const [a, b] of [[0, 1], [1, 0], [-1, 0]]) for (const k of [-1, 0, 1]) this.set(mx + a * Math.round(R * 0.68) + b * k, my + b * Math.round(R * 0.68) + a * k, 'arch');
    for (const [a, b] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) for (const s of [-2, 2]) {
      const [x, y] = [mx + Math.round(a * w * 0.455) + b * s, my + Math.round(b * h * 0.455) + a * s];
      (this.set(x, y, 'banner'), this.live('soldier', x - a + (b ? -Math.sign(s) : 0), y - b + (a ? -Math.sign(s) : 0)));
    }
    for (let i = 0; i < 900 && this.world.actors.length < 210; i++) {
      const x = site.x + this.upto(w), y = site.y + this.upto(h);
      if (this.world.tile(x, y).ground === 'street') this.live(this.random() < 0.08 ? this.pick(['dog', 'cat', 'donkey', 'mule']) : this.among('street'), x, y);
    }
  }

  // ------------------------------------------------------- the villages

  village(site) {
    const { x, y, w, h, mx, my, gate } = site, { land, world } = this, here = my * WIDE + mx;
    const warm = land.warmth[here], dry = ['desert', 'steppe'].includes(world.groundAt(here).key), cold = world.groundAt(here).key === 'snow';
    let wet = 0;
    this.each(site, (u, v) => { if (world.tile(u, v).is.wet) wet++; });
    const by = (name, more) => this.sum(name, x - more, y - more, w + 2 * more, h + 2 * more), bamboo = [...Array(200)].filter(() => world.tile(x - 10 + this.upto(w + 20), y - 10 + this.upto(h + 20))?.thing === 'bamboo').length;
    const facts = { warm, dry, cold, wet: by('water', 6) > 20, sea: by('sea', 12) > 90, high: by('high', 16) > 250, water: by('water', 10), wood: by('wood', 8), clay: by('clay', 8), bamboo };
    // It lives by what its country suits best, that no other village lives by yet.
    const name = Object.keys(TRADES).filter(t => !this.trades.has(t)).sort((a, b) => TRADES[b].suits(facts) - TRADES[a].suits(facts))[0] ?? 'orchard', trade = TRADES[name];
    this.trades.add(name);
    site.trade = name;
    const style = cold && facts.wood > 200 ? BUILT.forest : by('alpine', 14) > 60 || (facts.high && cold) ? BUILT.heights : by('loess', 6) > 300 ? BUILT.loess : warm > 0.68 ? BUILT.south : null, built = style ? { wall: style[0] } : {};
    const plan = site.plan = dry ? 'yurts' : this.turn(wet < 70 ? 'onDry' : 'byWater'), base = cold ? 'snow' : dry ? 'steppe' : 'grass';
    this.stream = true;
    // The land is cleared only about the houses, and unevenly: beyond, it stays
    // as it was.
    const cleared = (u, v, reach) => Math.hypot(u - mx, v - my) < reach * (0.8 + 0.42 * noise(world.seed, 63, u / 11, v / 11, 2));
    this.each(site, (u, v) => { const t = world.tile(u, v); if (cleared(u, v, w * 0.5) && !['steppe', 'desert', 'moss', 'grass', 'snow', 'sand', 'slope', 'hill', 'valley', 'ridgeway'].includes(t.ground)) this.put(u, v, base, t.thing); });
    const south = (dx, dy) => (dx === 0 || dx === 1) && dy > 3;
    const street = {
      street: (dx, dy) => dy === 0 || dy === 1,
      terraces: (dx, dy) => dy === 0 || dy === 1 || ((dx === 0 || dx === 1) && Math.abs(dy) < 9),
      // One road that winds in to the middle, its turns eleven tiles apart.
      spiral: (dx, dy) => { const r = Math.hypot(dx, dy), t = r / 11 - Math.atan2(dy, dx) / TURN; return south(dx, dy) && r > 15 || (r > 4 && r < 20 && t - Math.floor(t) < 0.17); },
      wheel: (dx, dy) => { const r = Math.hypot(dx, dy); return south(dx, dy) || (r > 5 && r < 20 && Math.min(Math.abs(dx), Math.abs(dy), Math.abs(Math.abs(dx) - Math.abs(dy)) * 0.7) < 0.8) || Math.abs(r - 9) < 0.7; },
      tulou: (dx, dy) => south(dx, dy) || dy === 0 || dy === 1,
      yurts: (dx, dy) => south(dx, dy) && dy > 5,
    }[plan];
    this.each(site, (u, v, dx, dy) => { if (street(dx, dy)) this.put(u, v, 'road'); });
    if (plan === 'street' || plan === 'terraces') [gate[0], gate[1]] = [x, my];

    const kinds = [...this.shuffled(['inn', 'smithy', 'shop', 'healer', 'school', 'barn', 'granary', 'teahouse', 'study', 'noodles', 'toolshed', 'henhouse', 'butcher', 'bakery', 'godhouse', 'fortune', 'boxing', 'ancestors', 'cellar', 'grocer', 'saddler', 'cartwright', 'apothecary', 'tithe', 'dicehouse', ...(facts.sea ? ['tacklehouse'] : [])]).slice(0, 5), ...trade.works], kind = () => kinds.pop() ?? this.pick(['home', 'home', 'home', 'manor']);
    const other = [1, 2, 3, 4].map(() => flora('farm', warm * 100, this.random()) ?? 'greens');
    const crops = [...trade.crops.filter(c => !(cold || dry) || !(THING[c].tree || ['rice', 'tea'].includes(c))), ...other];
    const stock = cold ? ['sheep', 'yak', 'pig'] : dry ? ['camel', 'sheep', 'horse', 'yak'] : ['ox', 'pig', 'sheep', 'donkey', 'mule', 'horse'];
    const mine = new Set(), on = (u, v) => world.tile(u, v)?.house || ['road', 'bridge'].includes(world.tile(u, v)?.ground);

    if (plan === 'tulou') {
      // Round houses about their own wells, each a village in itself.
      const has = ['bed', 'stove', 'table', 'bed', 'jar', 'chest', 'bed', 'stove', 'table', 'loom', 'bench', 'bed', 'jar', 'stove'], who = ['farmer', 'woman', 'elder', 'child', 'woman', 'farmer', 'child'], first = this.houses.length;
      this.pack({ x: x + 1, y: y + 1, w: w - 2, h: h - 2 }, (u, v) => !street(u - mx, v - my), (u, v) => street(u - mx, v - my), [[17, 17, 'ring'], [17, 17, 'ring'], [13, 13, 'ring']], () => 'home', 5, { wall: 'earth', roof: 'tiles', has, who });
      for (const house of this.houses.slice(first)) {
        const [cx, cy] = [house.x + (house.w >> 1), house.y + (house.h >> 1)];
        this.each(house, (p, q, dx, dy) => { if (Math.hypot(dx, dy) < house.w / 2 - 4 && !world.tile(p, q).house) this.put(p, q, 'plaza'); });
        this.set(cx, cy, 'well');
        for (const s of [-1, 1]) this.set(cx + s, cy + s, 'lantern');
        for (let i = 0; i < 3; i++) this.live(this.pick(['hen', 'child', 'dog', 'hen']), cx - 1 + this.upto(3), cy - 1 + this.upto(3));
      }
    } else if (plan === 'yurts') {
      const n = 7;
      for (let i = 0; i < n; i++) {
        const a = Math.PI / 2 + (i + 0.5) * TURN / n, u = Math.round(mx + 12 * Math.cos(a)) - 2, v = Math.round(my + 11 * Math.sin(a)) - 2;
        if (!this.dry(u, v, 5, 5)) continue;
        const cos = Math.cos(a), sin = Math.sin(a);
        this.raise({ kind: 'home', x: u, y: v, w: 5, h: 5, plan: 'octagon', roof: 'felt', wall: 'felt', side: Math.abs(cos) > Math.abs(sin) ? (cos > 0 ? 'w' : 'e') : sin > 0 ? 'n' : 's', has: ['mat', 'stove'], who: [this.pick(['farmer', 'woman', 'elder', 'child'])] });
      }
      this.set(mx, my, 'fire');
      for (const s of [-1, 1]) this.set(mx + 3 * s, my - 2, 'banner');
      for (let i = 0; i < 26; i++) { const a = i * GOLDEN, r = 13 + 1.3 * Math.sqrt(i * 3); this.live(this.pick(stock), mx + r * Math.cos(a), my + r * Math.sin(a)); }
    } else {
      if (plan === 'spiral') (this.set(mx, my, 'banyan'), this.set(mx + 2, my + 1, 'well'));
      if (plan === 'wheel') this.each(site, (u, v, dx, dy) => { if (Math.hypot(dx, dy) < 4.6) (this.stream = false, taiji(dx / 4.6, dy / 4.6) ? this.put(u, v, 'moss', this.random() < 0.2 ? 'flower' : null) : this.put(u, v, 'lake', this.random() < 0.2 ? 'lotus' : null), this.stream = true); });
      const roofs = style?.[1] ?? [];
      let turn_ = 0;
      const far = plan === 'street' || plan === 'terraces' ? (dx, dy) => Math.abs(dy) < 10 && Math.abs(dx) < w / 2 - 1 : (dx, dy) => Math.hypot(dx, dy) < 19.5 && Math.hypot(dx, dy) > 4.5;
      // (Trees give way to houses.)
      this.pack({ x: x + 1, y: y + 1, w: w - 2, h: h - 2 }, (u, v) => far(u - mx, v - my) && !street(u - mx, v - my), (u, v) => street(u - mx, v - my),
        [[9, 6, 'hall'], [7, 6, 'hall'], [7, 5, 'hall'], [9, 8, 'wings'], [7, 7, 'octagon'], [9, 8, 'ell'], [9, 8, 'tee'], [6, 7, 'hall'], [6, 5, 'hall'], [5, 5, 'octagon']], kind, plan === 'terraces' ? 8 : 15, style ? { ...built, get roof() { return roofs[(turn_++) % roofs.length]; } } : {});
      this.set(mx + 3, my - 1, 'well');
    }

    // (The lie of the land, with its small bumps smoothed away.)
    const slope = i => {
      let sum = 0;
      for (let b = -4; b <= 4; b += 2) for (let a = -4; a <= 4; a += 2) sum += land.height[clamp(i + b * WIDE + a, 0, WIDE * DEEP - 1)];
      return sum / 25 * 17 + 2.4 * noise(world.seed, 61, (i % WIDE) / 22, Math.floor(i / WIDE) / 22, 1);
    };
    // The fields. On a hillside each step of them follows the slope.
    let laid = false;
    if (plan === 'terraces') for (const s of [-1, 1]) if (this.dry(mx + s * 14 - 5, my + 11, 11, 6)) (laid = true, this.stream = false, this.fill(mx + s * 14 - 6, my + 10, 13, 8, base), this.yard(mx + s * 14 - 5, my + 11, 11, 6, trade), this.stream = true);
    // The trade is found its ground first, wherever there is room for it.
    let yards = 0;
    if (!laid) for (const [wide, high] of [[11, 6], [9, 5], [7, 3]]) {
      const spots = [];
      for (let v = y - 8; v < y + h + 8 - high; v++) for (let u = x - 8; u < x + w + 8 - wide; u++) {
        let ok = true;
        for (let b = v - 1; ok && b <= v + high; b++) for (let a = u - 1; ok && a <= u + wide; a++) {
          const t = world.tile(a, b);
          if (!t || on(a, b) || t.is.wet || t.is.blocks || Math.hypot(a - mx, b - my) < 6) ok = false;
        }
        if (ok) spots.push([Math.hypot(u + wide / 2 - mx, v + high / 2 - my), u, v]);
      }
      if (!spots.length) continue;
      const [, u, v] = spots.sort((a, b) => a[0] - b[0])[0];
      this.yard(u, v, wide, high, trade);
      for (let b = v; b < v + high; b++) for (let a = u; a < u + wide; a++) mine.add(b * WIDE + a);
      yards = 1;
      break;
    }
    if (plan === 'terraces') this.each({ x: x - 14, y: y - 14, w: w + 28, h: h + 28 }, (u, v) => {
      const t = world.tile(u, v);
      if (!t || t.house || on(u, v) || mine.has(v * WIDE + u) || t.is.blocks || t.is.wet || (Math.abs(v - my) < 10 && Math.abs(u - mx) < w / 2) || !cleared(u, v, w * 0.82) || (v > my + 9 && v < my + 18 && Math.abs(Math.abs(u - mx) - 14) < 7)) return;
      const step = i => Math.floor(slope(i)), i = v * WIDE + u;
      const bank = step(i) !== step(i + 1) || step(i) !== step(i + WIDE);
      // Some of the steps grow what the village lives by.
      const own = ((step(i) % 5) + 5) % 5 < 2 && !['rice', 'greens'].includes(trade.crops[0]) && !(cold && THING[trade.crops[0]].tree) ? trade.crops[0] : null;
      if (own) this.put(u, v, bank ? 'soil' : 'field', bank || (THING[own].tree && (u + v) % 2) || this.random() > 0.7 ? null : own);
      else this.put(u, v, bank ? 'soil' : cold ? 'field' : 'paddy', bank || this.random() > 0.5 ? null : cold ? 'wheat' : 'rice');
    });
    if (plan !== 'terraces') for (let v = y; v < y + h; v += 7) for (let u = x; u < x + w; u++) {
      const [wide, high] = [11, 6];
      let ok = u + wide <= x + w && v + high <= y + h;
      for (let b = v - 1; ok && b <= v + high; b++) for (let a = u - 1; ok && a <= u + wide; a++) if (on(a, b) || mine.has(b * WIDE + a) || world.tile(a, b)?.is.wet || (Math.hypot(a - mx, b - my) < (plan === 'yurts' ? 17 : 8))) ok = false;
      if (!ok) continue;
      if (yards < 3 && this.random() < 0.3) (this.yard(u, v, wide, high, trade), yards++);
      else if (this.random() < 0.3) (this.pen(u, v, 9, high, this.pick(stock), 3), this.set(u + 2, v + high - 2, 'trough'));
      else this.field(u, v, wide, high, this.pick(crops));
      u += wide;
    }
    this.stream = false;
    this.each(site, (u, v, dx, dy) => {
      if (!['road', 'bridge'].includes(world.tile(u, v).ground)) return;
      if ((dx * 3 + dy * 5) % 17 === 0) for (const [a, b] of this.shuffled(WAYS)) if (!on(u + a, v + b) && this.set(u + a, v + b, 'lantern')) break;
    });
    const folk = ['dog', 'cat', 'hen', 'hen', 'hen', 'duck', '雏', '雏', ...Array.from({ length: 11 }, () => this.among(facts.sea && this.random() < 0.3 ? 'coast' : 'village'))];
    for (let i = 0; i < 400 && folk.length; i++) { const u = x + this.upto(w), v = y + this.upto(h); if (on(u, v) && !world.tile(u, v).house && this.live(folk.at(-1), u, v)) folk.pop(); }
    // Boats, where there is water by.
    let boats = 4;
    for (let tries = 0; tries < 900 && boats; tries++) {
      const u = x - 12 + this.upto(w + 24), v = y - 12 + this.upto(h + 24), t = world.tile(u, v);
      if (!t || t.thing || !['shallow', 'lake', 'water', 'great', 'bay', 'estuary'].includes(t.ground)) continue;
      const shore = WAYS.map(([dx, dy]) => [u + dx, v + dy]).find(([a, b]) => world.open('me', a, b) && !world.tile(a, b).is.wet);
      if (shore) (this.stand(u, v, 'boat'), this.live('fisher', ...shore), boats--);
    }
  }

  // ------------------------------------------------------- the holy places

  // A garden that is the same whichever way it is turned: what grows at a
  // tile is what grows at all its images in the square.
  garden(x, y, dx, dy, thick, ...trees) {
    const a = Math.max(Math.abs(dx), Math.abs(dy)), b = Math.min(Math.abs(dx), Math.abs(dy));
    if (b > 1 && chance(this.world.seed, 62 + this.paint, a, b) < thick) this.set(x, y, trees[(a + b) % trees.length]);
  }

  monastery(site) {
    const { mx, my, w, h } = site, style = this.manner('dharma'), plan = site.plan = this.turn('monastery');
    const form = FORMS[plan === 'mandala' ? (style.form === 'round' ? 'redented' : style.form) : plan === 'stupa' ? (style.form === 'octagon' ? 'octagon' : 'round') : 'square'], R = w / 2;
    this.each(site, (x, y, dx, dy, u, v) => {
      const r = form(u, v), axis = Math.abs(dx) <= 1 || Math.abs(dy) <= 1;
      if (r > 1) return;
      if (r > 0.94) this.put(x, y, axis ? 'plaza' : 'palace', axis ? 'gate' : null);
      else this.put(x, y, axis ? 'slab' : r > 0.8 ? 'grass' : plan === 'axis' && r > 0.72 ? 'gallery' : this.inlay(style, dx, dy));
    });
    // A screen inside the gate, for spirits walk only in straight lines.
    for (const k of [-1, 0, 1]) this.put(mx + k, my + Math.round(R * 0.87), 'frieze');
    if (plan === 'axis') {
      // Three halls on one line, each greater than the last.
      const halls = [[9, 5, h - 12], [13, 7, Math.floor(h * 0.42)], [19, 9, 4]];
      halls.forEach(([bw, bh, down], i) => this.raise({ kind: 'worship', x: mx - (bw >> 1), y: site.y + down, w: bw, h: bh, wide: 3, roof: 'gilded', wall: 'palace', back: i ? 'buddha' : 'bell', has: i ? ['incense', 'incense', 'candle', 'candle', 'mat', 'mat', 'mat'] : ['drum'], who: ['monk'], doors: i < 2 ? [[bw >> 1, bh - 1], [bw >> 1, 0]] : undefined }));
      for (const s of [-1, 1]) {
        for (const [kind, down] of [['cells', 9], ['library', Math.min(Math.floor(h * 0.6), h - 19)]]) this.raise({ kind, x: mx + s * Math.floor(R * 0.72) - 3, y: site.y + down, w: 7, h: 8, side: s < 0 ? 'e' : 'w', roof: 'gilded', wall: 'palace' });
        this.raise({ kind: 'pagoda', x: mx + s * Math.floor(R * 0.72) - 3, y: site.y + h - 10, w: 7, h: 7, plan: 'octagon', roof: 'gilded', wall: 'palace', tiers: true, back: 'buddha', has: ['candle'], who: [] });
      }
    } else {
      // The tower in the middle, open to the four quarters.
      const size = plan === 'stupa' ? 15 : 13;
      this.raise({ kind: 'worship', x: mx - (size >> 1), y: my - (size >> 1), w: size, h: size, plan: plan === 'stupa' ? 'round' : this.pick(['cross', 'octagon']), ways: 4, wide: 3, roof: 'gilded', wall: 'palace', tiers: true, back: 'buddha', floor: (a, b) => this.inlay(style, a, b), has: ['incense', 'candle', 'candle', 'incense'], who: ['monk', 'monk', 'nun'] });
      if (plan === 'stupa') for (let i = 0; i < 8; i++) {
        const a = i * TURN / 8, u = Math.round(mx + R * 0.7 * Math.cos(a)), v = Math.round(my + R * 0.7 * Math.sin(a));
        const [cos, sin] = [Math.cos(a), Math.sin(a)];
        this.raise({ kind: 'cells', x: u - 2, y: v - 2, w: 5, h: 5, plan: 'octagon', side: Math.abs(cos) > Math.abs(sin) + 0.1 ? (cos > 0 ? 'w' : 'e') : sin > 0 ? 'n' : 's', roof: 'gilded', wall: 'palace', tiers: true, back: i % 2 ? 'buddha' : 'scripture', has: ['mat'], who: i % 2 ? [] : ['monk'] });
      } else {
        // A cloister round it, broken where the ways go through.
        const inner = 0.57, outer = 0.82, doors = [];
        const round = (u, v) => { const r = form((u - (w >> 1)) / R, (v - (h >> 1)) / R); return r > inner && r <= outer && Math.min(Math.abs(u - (w >> 1)), Math.abs(v - (h >> 1))) > 2; };
        for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) for (const s of [-6, 6]) for (let k = 3; k < R; k++) {
          const [u, v] = [(w >> 1) + a * k + b * s, (h >> 1) + b * k + a * s];
          if (round(u, v)) { doors.push([u, v, a, b]); break; }
        }
        this.raise({ kind: 'cloister', x: site.x, y: site.y, w, h, plan: round, doors, roof: 'gilded', wall: 'palace', has: Array.from({ length: 22 }, (_, i) => ['bed', 'mat', 'scripture', 'bed', 'candle', 'book'][i % 6]), who: ['monk', 'monk', 'monk', 'monk', 'nun', 'nun'] });
      }
    }
    this.each(site, (x, y, dx, dy, u, v) => {
      const r = form(u, v), t = this.world.tile(x, y);
      if (r > 0.92 || t.thing || t.house) return;
      if (t.ground === 'grass') this.garden(x, y, dx, dy, 0.5, 'cypress', 'plum', 'pine', 'osmanthus', 'maple');
      else if (Math.abs(Math.abs(dx) - Math.abs(dy)) < 1 && Math.abs(dx) % 4 === 2) this.set(x, y, 'lantern');
    });
    for (const [a, b] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) this.set(mx + a * Math.round(R * 0.5) + (a ? 0 : 2), my + b * Math.round(R * 0.5) + (b ? 0 : 2), 'censer');
    for (const [a, b] of [[-7, 9], [4, 9]]) this.ranks('monk', mx + a, my + b, 2, 2);
    this.live('swordsman', mx + 1, my + Math.round(R * 0.85));
    for (let i = 0; i < 12; i++) this.live(this.among('temple'), mx + (this.random() - 0.5) * R * 1.5, my + (this.random() - 0.5) * R * 1.5);
  }

  shrine(site) {
    const { x, y, w, mx } = site, style = this.manner('dao'), my = y + 25, R = w / 2;
    site.plan = 'taiji';
    site.see = [mx, my - 3];
    this.each(site, (u, v, dx, dy) => {
      const r = Math.hypot(dx, dy), t = Math.abs(dx) <= 6 && dy < 0;
      if (r < R - 0.5 || (dy < -10 && Math.abs(dx) < 13)) this.put(u, v, r < 14 ? 'plaza' : 'grass');
      if (r < 14.4 && r > 7.2) this.put(u, v, 'slab');
      if (r <= 7.2) taiji(dx / 7.2, dy / 7.2) ? this.put(u, v, 'moss') : this.put(u, v, 'lake');
      if (r > 7.2 && r < 8.3) this.put(u, v, 'mosaic');
      if (t && dy < -14) this.put(u, v, 'slab');
    }, mx, my);
    // The eight trigrams round it, three lines each, whole or broken.
    TRIGRAMS.forEach((lines, i) => {
      const a = Math.PI / 2 + i * TURN / 8, [cos, sin] = [Math.cos(a), Math.sin(a)];
      this.each({ x: mx - 15, y: my - 15, w: 31, h: 31 }, (u, v, dx, dy) => {
        const out = dx * cos + dy * sin, along = dx * -sin + dy * cos;
        lines.forEach((whole, k) => { if (Math.abs(out - (9.6 + k * 1.75)) < 0.56 && Math.abs(along) < 3.3 && (whole || Math.abs(along) > 0.8)) this.put(u, v, 'array'); });
      }, mx, my);
    });
    this.each(site, (u, v, dx, dy) => {
      const r = Math.hypot(dx, dy), t = this.world.tile(u, v);
      if (t.ground === 'moss' && r < 6) this.garden(u, v, dx, dy, 0.35, 'orchid', 'flower', 'chrysanthemum');
      if (t.ground === 'lake' && this.random() < 0.3) this.stand(u, v, 'lotus');
      if (t.ground === 'grass') this.garden(u, v, dx, dy, 0.42, 'bamboo', 'plum', 'pine', 'osmanthus');
    }, mx, my);
    this.raise({ kind: 'elixirs', x: mx - 8, y: y + 1, w: 17, h: 8, wide: 3, roof: 'gilded', wall: 'palace', back: 'censer', has: ['incense', 'incense', 'scripture', 'scripture', 'medicine', 'mat', 'mat'], who: ['daoist', 'daoist'], floor: (a, b) => this.inlay(style, a, b) });
    for (const s of [-1, 1]) this.raise({ kind: 'library', x: mx + s * 13 - 3, y: y + 3, w: 6, h: 6, plan: 'octagon', roof: 'gilded', wall: 'palace', tiers: true, side: 's' });
    for (const [who, a, b] of [['daoist', 2, 9], ['daoist', -9, 0], ['crane', 9, 3], ['crane', -4, 10], ['crane', 6, -10], ['turtle', 3, 2], ['disciple', 0, 12], ['disciple', 9, -5]]) this.live(who, mx + a, my + b);
  }

  sect(site) {
    const { mx, my, w, h } = site, style = this.manner('sword'), plan = site.plan = this.turn('sect'), form = FORMS[style.form], R = w / 2;
    this.each(site, (x, y, dx, dy, u, v) => {
      const r = form(u, v), axis = Math.abs(dx) <= 1 || Math.abs(dy) <= 1;
      if (r > 1) return;
      this.put(x, y, r > 0.945 ? (axis ? 'plaza' : 'palace') : r > 0.86 ? 'grass' : ['slab', 'slab', 'plaza', 'mosaic'][FLOORS[style.floor](dx, dy)], r > 0.945 && axis ? 'gate' : null);
      if (plan === 'blades' && r < 0.8 && !axis) this.put(x, y, Math.hypot(dx, dy) < R * 0.62 ? 'soil' : 'slab');
    });
    const n = plan === 'array' ? 5 + this.upto(8) : 8;
    if (plan === 'array') {
      let k = 2 + this.upto(Math.max(1, Math.ceil(n / 2) - 2));
      while (gcd(n, k) !== 1) k--;
      const lines = starLines(n, Math.max(k, 1), R * 0.56);
      this.each(site, (x, y, dx, dy) => {
        const r = Math.hypot(dx, dy);
        if (Math.abs(r - R * 0.58) < 0.62 || Math.abs(r - 4) < 0.6 || (r > 4 && lines.some(([a, b]) => toLine(dx, dy, a, b) < 0.52))) this.put(x, y, 'array');
      });
      this.stand(mx, my, 'crystal');
      this.live('master', mx, my + 2);
    } else {
      // A field of swords, set as a sunflower sets its seeds.
      for (let i = 4; i < 420; i++) {
        const r = 1.02 * Math.sqrt(i) , a = i * GOLDEN;
        if (r > R * 0.6) break;
        const [x, y] = [Math.round(mx + r * Math.cos(a)), Math.round(my + r * Math.sin(a))];
        if (Math.abs(x - mx) > 1 || y < my) this.world.tile(x, y).thing || this.stand(x, y, 'sword');
      }
      this.stand(mx, my, 'stele');
      this.live('master', mx + 1, my + 2);
    }
    // Halls at the points of the figure.
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + i * TURN / n, size = i === 0 ? 9 : n > 8 ? 5 : 7, r = R * 0.75;
      const x = Math.round(mx + r * Math.cos(a)) - (size >> 1), y = Math.round(my + r * Math.sin(a)) - (size >> 1), [cos, sin] = [Math.cos(a), Math.sin(a)];
      if (sin > 0.9) continue;
      this.raise({ kind: i ? this.pick(['cells', 'library', 'armory']) : 'hall', x, y, w: size, h: size, plan: this.pick(['octagon', 'round', 'cross']), side: i === 0 ? 's' : Math.abs(cos) > Math.abs(sin) ? (cos > 0 ? 'w' : 'e') : sin > 0 ? 'n' : 's', roof: 'gilded', wall: 'palace', tiers: i % 2 === 0, back: i ? 'mat' : 'throne', who: ['disciple'] });
    }
    this.each(site, (x, y, dx, dy) => { if (this.world.tile(x, y).ground === 'grass') this.garden(x, y, dx, dy, 0.45, 'pine', 'plum', 'bamboo', 'cherry'); });
    for (let i = 0; i < 12; i++) this.live('disciple', mx + (R * 0.45) * Math.cos(i * TURN / 12), my + (R * 0.45) * Math.sin(i * TURN / 12));
  }

  cult(site) {
    const { mx, my, w } = site, style = this.manner('cult'), form = FORMS[style.form], R = w / 2;
    site.plan = 'tree';
    const lines = branches(0, 0, R * 0.42, 7);
    this.each(site, (x, y, dx, dy, u, v) => {
      const r = form(u, v), axis = Math.abs(dx) <= 1;
      if (r > 1) return;
      this.put(x, y, r > 0.93 ? (axis && dy > 0 ? 'crypt' : 'palace') : lines.some(([a, b]) => toLine(dx, dy, a, b) < 0.5) ? 'array' : FLOORS[style.floor](dx, dy) > 1 ? 'crypt' : 'cavern', r > 0.93 && axis && dy > 0 ? 'gate' : null);
    });
    for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
      const [x, y] = [Math.round(mx + a * R * 0.46), Math.round(my + b * R * 0.46)];
      if (form((x - mx + a * 4) / R, (y - my + b * 4) / R) < 0.9) this.raise({ kind: 'den', x: x - 3, y: y - 3, w: 7, h: 7, plan: this.pick(['cross', 'octagon']), side: b < 0 ? 's' : 'n', roof: 'gilded', wall: 'palace', tiers: true, who: ['cultist'], has: ['coffin', 'candle', 'candle', 'bones'] });
    }
    this.set(mx, my, 'fire');
    this.each(site, (x, y, dx, dy, u, v) => { if (form(u, v) < 0.88 && this.world.tile(x, y).ground !== 'array') this.garden(x, y, dx, dy, 0.07, 'dead', 'stele', 'bones', 'candle'); });
    for (let i = 0; i < 8; i++) this.live('cultist', mx + 3 * Math.cos(i * TURN / 8), my + 3 * Math.sin(i * TURN / 8));
  }

  // ------------------------------------------------------- the smaller places

  // Where scholars live: a half-moon pool before the lecture hall, as every
  // academy has, and a tower of books behind it.
  academy(site) {
    const { x, y, w, h, mx } = site, style = this.manner('letters');
    site.plan = 'academy';
    this.each(site, (u, v, dx, dy) => {
      const edge = Math.abs(dx) === w >> 1 || Math.abs(dy) === h >> 1, gate = Math.abs(dx) <= 1 && dy > 0;
      this.put(u, v, edge ? (gate ? 'plaza' : 'palace') : Math.abs(dx) <= 1 ? 'slab' : Math.abs(dx) > (w >> 1) - 3 ? 'gallery' : (dx + dy) % 7 && Math.abs(dy) < 14 ? 'plaza' : 'grass', edge && gate ? 'gate' : null);
    });
    this.each({ x: mx - 6, y: y + h - 14, w: 13, h: 7 }, (u, v, dx, dy) => { if (Math.hypot(dx, dy + 3) < 6.2) this.put(u, v, Math.abs(dx) < 1 ? 'bridge' : 'pond', Math.abs(dx) > 1 && this.random() < 0.25 ? 'lotus' : null); });
    this.raise({ kind: 'school', x: mx - 7, y: y + 14, w: 15, h: 9, wide: 3, roof: 'gilded', wall: 'palace', back: 'painting', has: ['table', 'mat', 'mat', 'table', 'mat', 'mat', 'book', 'book', 'drum'], who: ['scholar', 'scholar', 'elder', 'child', 'child'], doors: [[7, 8], [7, 0]] });
    this.raise({ kind: 'library', x: mx - 4, y: y + 2, w: 9, h: 9, plan: 'octagon', wide: 3, roof: 'gilded', wall: 'palace', tiers: true, back: 'scripture', has: ['book', 'book', 'book', 'inkstone', 'scripture'], who: ['scholar'], floor: (a, b) => this.inlay(style, a, b) });
    for (const s of [-1, 1]) for (const v of [3, 13, 23]) this.raise({ kind: 'study', x: mx + s * 12 - 3, y: y + v, w: 6, h: 7, side: s < 0 ? 'e' : 'w', roof: 'gilded', wall: 'palace', grand: false });
    this.each(site, (u, v, dx, dy) => { if (['plaza', 'grass'].includes(this.world.tile(u, v).ground)) this.garden(u, v, dx, dy, 0.09, 'bamboo', 'plum', 'orchid', 'chrysanthemum', 'pine'); });
    for (const [u, v, thing] of [[mx - 4, y + h - 5, 'chessboard'], [mx + 4, y + h - 5, 'zither'], [mx - 3, y + 24, 'inkstone']]) this.set(u, v, thing);
  }

  // Three round terraces under the open sky, their stones laid in nines.
  altar(site) {
    const { mx, my, w } = site, R = w / 2;
    this.manner('crown');
    site.plan = 'altar';
    this.each(site, (x, y, dx, dy) => {
      const r = Math.hypot(dx, dy), axis = Math.abs(dx) <= 1 || Math.abs(dy) <= 1;
      if (r > R) return;
      const stone = Math.floor((Math.atan2(dy, dx) / TURN + 0.5) * 9 * Math.max(Math.round(r), 1)) % 2;
      if (r > R - 1.2) this.put(x, y, axis ? 'slab' : 'palace', axis ? 'gate' : null);
      else if (r > R * 0.72) this.put(x, y, axis ? 'slab' : 'grass');
      else this.put(x, y, axis && r > 3 ? 'stairs' : [R * 0.7, R * 0.48, R * 0.28].some(e => Math.abs(r - e) < 0.6) ? 'terrace' : stone ? 'slab' : 'mosaic');
    });
    this.set(mx, my, 'censer');
    this.each(site, (x, y, dx, dy) => { if (this.world.tile(x, y).ground === 'grass') this.garden(x, y, dx, dy, 0.55, 'cypress', 'pine'); });
    for (let i = 0; i < 8; i++) this.set(mx + R * 0.6 * Math.cos((i + 0.5) * TURN / 8), my + R * 0.6 * Math.sin((i + 0.5) * TURN / 8), i % 2 ? 'lantern' : 'drum');
    this.live('minister', mx + 2, my + 2);
    this.live('daoist', mx - 2, my + 1);
  }

  // Huts and heaps before the mouth of a cavern full of ore.
  mine(site) {
    const { x, y, w, h, mx } = site, { world } = this;
    site.plan = 'mine';
    this.each(site, (u, v, dx, dy) => { if (Math.hypot(dx / (w / 2), dy / (h / 2)) < 0.8 + 0.25 * noise(world.seed, 64, u / 5, v / 5, 2) && !world.tile(u, v).is.wet) this.put(u, v, this.random() < 0.6 ? 'soil' : 'rubble'); });
    this.pack({ x: x + 2, y: y + 7, w: w - 4, h: h - 9 }, (u, v) => Math.abs(u - mx) > 2 && ['soil', 'rubble'].includes(world.tile(u, v).ground), u => u === mx, [[7, 5, 'hall'], [6, 5, 'hall']], () => this.pick(['minehouse', 'smithy', 'minehouse']), 4, { roof: 'thatch' });
    for (let i = 0; i < 60; i++) { const u = x + 3 + this.upto(w - 6), v = y + 6 + this.upto(h - 8); if (Math.abs(u - mx) > 1 && ['soil', 'rubble'].includes(world.tile(u, v).ground)) this.set(u, v, this.pick(['orecart', 'orecart', 'iron', 'stump', 'copper', ...STOCK.mine])); }
    for (let v = y + 5; v < y + h; v++) this.put(mx, v, 'road');
    for (let i = 0; i < 6; i++) this.live('miner', mx - 5 + this.upto(11), y + 7 + this.upto(h - 9));
    const area = this.deep();
    if (!area) return;
    const [u, v] = this.cavern(area);
    this.fill(mx - 3, y + 1, 7, 3, 'mountain');
    this.put(mx, y + 4, 'rock');
    this.put(mx, y + 3, 'rock');
    this.link(mx, y + 3, 'cave', u, v);
    for (const s of [-1, 1]) this.set(mx + s, y + 4, 'lantern');
    this.sites.push({ ...site, ...area, kind: 'cave', under: true, see: this.heart, plan: null });
  }

  hermitage(site) {
    const { x, y, w, h, mx, my } = site;
    site.plan = 'hermitage';
    this.each(site, (u, v, dx, dy) => { if (Math.hypot(dx / (w / 2), dy / (h / 2)) < 0.95) this.put(u, v, 'moss'); });
    this.raise({ kind: 'hut', x: mx - 3, y: y + 1, w: 6, h: 5 });
    for (const [thing, a, b] of [['pine', 4, -2], ['chessboard', 2, 2], ['ginseng', -4, 1], ['mugwort', -4, 2], ['orchid', -3, 3], ['ginger', -5, 1], ['lingzhi', 4, 1], ['bamboo', -5, -2], ['bamboo', 5, 0], ['plum', 3, 4], ['zither', -1, 3]]) this.set(mx + a, my + b, thing);
    this.live('hermit', mx + 1, my + 2);
    this.live(this.pick(['crane', 'deer', 'monkey', 'cat']), mx - 2, my + 2);
  }

  mill(site) {
    const { x, y, w, h } = site, { world } = this;
    site.plan = 'mill';
    // The house stands wherever its wheel can be in the brook.
    for (let v = y + 1; v < y + h - 6; v++) for (let u = x + 1; u < x + w - 8; u++) {
      if (!this.dry(u, v, 7, 6)) continue;
      const [a, b] = [1, 2, 3, 4].flatMap(k => [[u + 7, v + k], [u - 1, v + k]]).find(([a, b]) => ['brook', 'shallow', 'water', 'rapids'].includes(world.tile(a, b)?.ground)) ?? [];
      if (a === undefined) continue;
      this.raise({ kind: 'mill', x: u, y: v, w: 7, h: 6 });
      this.stand(a, b, 'wheel');
      site.gate = [u + 3, v + 6];
      for (const [thing, p, q] of [['granary', 1, 7], ['hay', 5, 7], ['willow', -1, 6]]) this.set(u + p, v + q, thing);
      this.live('donkey', u + 2, v + 7);
      return;
    }
    this.sites.pop();
  }

  // A garden of the south: a lake that nobody would think was dug, a walk
  // round it under a roof, and at every turn something to stop for.
  park(site) {
    const { x, y, w, h, mx, my } = site, { world } = this, style = this.manner('letters');
    site.plan = 'garden';
    const deep = (u, v) => Math.hypot((u - mx) / (w * 0.36), (v - my - 1) / (h * 0.34)) + 0.42 * noise(world.seed, 65, u / 8, v / 8, 2);
    this.each(site, (u, v, dx, dy) => {
      const edge = Math.abs(dx) === w >> 1 || Math.abs(dy) === h >> 1, d = deep(u, v), isle = Math.hypot(dx - 4, dy - 1) < 2.6;
      this.put(u, v, edge ? (Math.abs(dx) <= 1 && dy > 0 ? 'slab' : 'palace') : isle ? 'moss' : d < 0.86 ? 'pond' : d < 1.02 ? 'gallery' : 'grass', edge && Math.abs(dx) <= 1 && dy > 0 ? 'gate' : null);
    });
    // The bridge has nine turns, for ghosts and for the view.
    let [u, v] = [mx - Math.round(w * 0.36), my + 3];
    for (let k = 0; u < mx + 4; k++) for (let n = 0; n < (k % 2 ? 2 : 4); n++) { this.put(u, v, 'bridge'); k % 2 ? v += k % 4 === 1 ? -1 : 1 : u++; }
    this.set(mx + 4, my + 1, 'pavilion');
    this.raise({ kind: 'study', x: mx - 5, y: y + 1, w: 11, h: 7, plan: 'hall', wide: 3, roof: 'gilded', wall: 'palace', back: 'painting' });
    for (const [a, b, plan, kind] of [[2, h - 9, this.pick(['hexagon', 'zigzag']), 'teahouse'], [w - 11, h - 9, 'petals', 'instruments'], [w - 10, 2, 'octagon', 'library'], [2, 2, 'ell', 'manor']]) this.raise({ kind, x: x + a, y: y + b, w: 9, h: 7, plan, roof: 'gilded', wall: 'palace', side: b > 9 ? 'n' : 's' });
    this.each(site, (u, v, dx, dy) => {
      const t = world.tile(u, v), c = this.random();
      if (t.ground === 'pond' && c < 0.12) this.stand(u, v, this.pick(['lotus', '荷', '荇']));
      else if (t.ground === 'pond' && c > 0.96) this.live(this.pick(['carp', 'mandarin']), u, v);
      else if (t.ground === 'grass' && c < 0.2) this.set(u, v, this.pick(['bamboo', 'plum', 'rockery', 'rockery', 'peony', '棠', '芙', 'willow', 'pine', 'maple', 'orchid']));
      else if (t.ground === 'gallery' && c < 0.03) this.set(u, v, 'lantern');
    });
    for (const who of ['scholar', '乐', 'woman', '婢', 'crane', 'child', '孔']) this.live(who, mx - 9 + this.upto(19), my + 8 + this.upto(3));
  }

  // Storehouses along a quay, and piers out to where the water is deep.
  harbour(site) {
    const { x, y, w, h, mx, my } = site, { world } = this;
    site.plan = 'harbour';
    this.stream = true;
    this.each(site, (u, v) => this.put(u, v, 'plaza'));
    const lanes = (u, v) => Math.abs(u - mx) <= 1 || Math.abs(v - my) <= 1, kinds = this.shuffled(['warehouse', 'warehouse', 'warehouse', 'sailmaker', 'shipwright', 'fishhouse', 'inn', 'gambling', 'guild', 'noodles', 'godhouse', 'boatyard']);
    this.pack(site, (u, v) => u > x && v > y && u < x + w - 1 && v < y + h - 1 && !lanes(u, v) && world.tile(u, v).ground === 'plaza', lanes, [[7, 5, 'hall'], [6, 5, 'hall'], [6, 4, 'hall'], [7, 4, 'hall'], [13, 5, 'hall']], () => kinds.pop() ?? 'warehouse', 16);
    this.stream = false;
    // Which way the sea is nearest, from each side.
    const sides = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([dx, dy]) => {
      for (let k = 0; k < 60; k++) { const u = mx + dx * k, v = my + dy * k; if (['deep', 'bay'].includes(world.tile(u, v)?.ground)) return [k, dx, dy]; }
      return [99, dx, dy];
    }).sort((a, b) => a[0] - b[0]);
    const [far, dx, dy] = sides[0];
    if (far < 99) for (const s of [-9, 0, 9]) for (let k = 0; k < far + 7; k++) for (const e of [0, 1]) {
      const u = mx + dx * k + (s + e) * Math.abs(dy), v = my + dy * k + (s + e) * Math.abs(dx), t = world.tile(u, v);
      if (!t || t.house || (s && k < (dx ? w : h) >> 1) || (t.is.blocks && !t.is.wet)) continue;
      if (t.is.wet) {
        this.put(u, v, 'pier');
        const [a, b] = [u + (e ? 1 : -1) * Math.abs(dy), v + (e ? 1 : -1) * Math.abs(dx)];
        if (k % 5 === 2 && ['deep', 'bay', 'shallow'].includes(world.tile(a, b)?.ground)) this.stand(a, b, this.pick(['boat', '帆', '舟', '筏', '艇', '舶', '舶']));
      } else if (t.ground !== 'plaza') this.put(u, v, 'road');
    }
    for (let i = 0; i < 24; i++) this.set(x + this.upto(w), y + this.upto(h), this.pick(['筐', '袋', '锚', '缆', 'net', 'driedfish', '桶', 'lantern']));
    for (let i = 0; i < 22; i++) this.live(this.pick([this.among('coast'), this.among('market'), '挑', '纤']), x + this.upto(w), y + this.upto(h));
  }

  // Buddhas cut in the living rock, a chamber each, along one face of it.
  grotto(site) {
    const { x, y, w, h, mx } = site;
    this.manner('dharma');
    site.plan = 'grotto';
    this.fill(x, y, w, h - 5, 'cliff');
    this.fill(x, y + h - 5, w, 5, 'slab');
    for (let u = x + 2, k = 0; u + 3 < x + w; u += 4, k++) {
      const great = Math.abs(u + 1 - mx) < 3, deep = great ? 7 : 3 + (k * 5) % 3;
      this.fill(u, y + h - 5 - deep, 3, deep, 'mosaic');
      this.stand(u + 1, y + h - 5 - deep, 'buddha');
      if (great) this.fill(u, y + h - 5 - deep, 3, 1, 'brocade', 'buddha');
      for (const s of [0, 2]) this.set(u + s, y + h - 6, s ? 'candle' : 'incense');
    }
    for (let u = x + 1; u < x + w; u += 6) this.set(u, y + h - 2, '幡');
    for (let i = 0; i < 9; i++) this.live(this.among('temple'), x + this.upto(w), y + h - 4 + this.upto(3));
  }

  // A round tower to watch the stars from, and the year laid out about it in
  // twelve stones.
  observatory(site) {
    const { mx, my, w } = site, style = this.manner('dao'), R = w / 2;
    site.plan = 'observatory';
    this.each(site, (u, v, dx, dy) => { const r = Math.hypot(dx, dy); if (r < R) this.put(u, v, r > R - 3 ? 'grass' : Math.abs(r - R * 0.62) < 0.6 ? 'array' : 'slab'); });
    this.raise({ kind: 'starroom', x: mx - 4, y: my - 4, w: 9, h: 9, plan: 'round', ways: 4, roof: 'gilded', wall: 'palace', tiers: true, back: '仪', floor: (a, b) => this.inlay(style, a, b) });
    for (let k = 0; k < 12; k++) this.set(mx + (R - 2.6) * Math.cos(k * TURN / 12), my + (R - 2.6) * Math.sin(k * TURN / 12), k % 3 ? 'stele' : '仪');
    for (const who of ['daoist', 'scholar', 'disciple']) this.live(who, mx - 6 + this.upto(13), my + 6);
  }

  // Four walls against the sand, rooms inside them, and camels in the court.
  caravanserai(site) {
    const { x, y, w, h, mx, my } = site;
    site.plan = 'caravanserai';
    site.gate = [mx, y + h];
    this.fill(x, y, w, h, 'soil');
    this.raise({ kind: 'inn', x, y, w, h, plan: 'court', wall: 'earth', roof: 'sod', side: 's', has: ['bed', '毯', 'table', 'teapot', 'wine', 'bed', '毯', 'stove', '袋', '筐', 'bed', '毯', '饼', 'jar', 'bed'], who: ['胡', '胡', 'cook', 'courier', 'swordsman', '舞', 'merchant'] });
    this.set(mx, my, 'well');
    for (const [thing, a, b] of [['trough', 3, 0], ['hay', -4, 1], ['筐', 5, -2], ['袋', -5, -2], ['fire', -2, -2]]) this.set(mx + a, my + b, thing);
    for (let i = 0; i < 6; i++) this.live('camel', mx - 5 + this.upto(11), my - 2 + this.upto(5));
  }

  // Baths about a hot spring, where the monkeys come too.
  bath(site) {
    const { x, y, w, h, mx, my } = site, { world } = this;
    site.plan = 'bath';
    this.each(site, (u, v, dx, dy) => {
      const edge = Math.abs(dx) === w >> 1 || Math.abs(dy) === h >> 1;
      if (world.tile(u, v).ground === 'hotspring') return;
      this.put(u, v, edge ? (Math.abs(dx) < 1 && dy > 0 ? 'slab' : 'palisade') : 'slab', edge && Math.abs(dx) < 1 && dy > 0 ? 'gate' : null);
    });
    for (const s of [-1, 1]) for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) this.put(mx + s * 6 + a, my + 3 + b, 'hotspring');
    for (const s of [-1, 1]) this.raise({ kind: 'bathhouse', x: mx + s * 5 - 3, y: y + 1, w: 7, h: 5, roof: 'shingle', wall: 'logs' });
    for (const [thing, a, b] of [['lantern', -3, 5], ['lantern', 3, 5], ['pine', -8, 0], ['maple', 8, 0], ['桶', -4, 2], ['盆', 4, 2], ['boulder', 3, -2], ['bamboo', -8, 5]]) this.set(mx + a, my + b, thing);
    for (const who of ['elder', 'nurse', '客', '母', '猕', '猕', '猕', '婢']) this.live(who, mx - 6 + this.upto(13), my + this.upto(6));
  }

  // Cabins of whole logs in the deep wood.
  lodge(site) {
    const { x, y, w, h, mx, my } = site;
    site.plan = 'lodge';
    this.each(site, (u, v, dx, dy) => { if (Math.hypot(dx / (w / 2), dy / (h / 2)) < 0.95) this.put(u, v, 'soil'); });
    for (const [a, b, wide] of [[2, 1, 7], [10, 4, 6]]) this.raise({ kind: 'cabin', x: x + a, y: y + b, w: wide, h: 5, wall: 'logs', roof: 'shingle' });
    for (const [thing, a, b] of [['fire', -1, 3], ['hide', -4, 3], ['hide', -5, 1], ['timber', 3, 4], ['stump', -3, 4], ['肉', 1, 4], ['axe', 4, 5]]) this.set(mx + a, my + b, thing);
    for (const who of ['hunter', 'woodcutter', 'dog', 'dog', '采']) this.live(who, mx - 3 + this.upto(7), my + 2 + this.upto(3));
  }

  // A market town: four roads into a square, shops about it, houses behind.
  town(site) {
    const { x, y, w, h, mx, my } = site, { world } = this, round = this.random() < 0.5;
    site.plan = round ? 'roundtown' : 'town';
    this.stream = true;
    const form = (dx, dy) => round ? Math.hypot(dx / (w / 2), dy / (h / 2)) : Math.max(Math.abs(dx) / (w / 2), Math.abs(dy) / (h / 2));
    const square = (dx, dy) => round ? Math.hypot(dx, dy) < 5.6 : Math.abs(dx) < 6 && Math.abs(dy) < 4;
    const lanes = (dx, dy) => Math.abs(dx) < 1 || Math.abs(dy) < 1 || Math.abs(form(dx, dy) - 0.66) < 0.05;
    this.each(site, (u, v, dx, dy) => {
      if (form(dx, dy) > 1) return;
      this.put(u, v, square(dx, dy) ? 'plaza' : lanes(dx, dy) ? 'street' : 'soil');
    });
    const kinds = this.shuffled(['inn', 'grocer', 'butcher', 'bakery', 'noodles', 'tailor', 'drapers', 'apothecary', 'smithy', 'saddler', 'cartwright', 'dicehouse', 'teahouse', 'ancestors', 'school', 'furrier', 'oilshop', 'hatter', 'umbrellas', 'pawnshop', 'printer', 'musichall', 'godhouse', 'goldsmith', 'yamen', 'stables', 'brewery', 'carpenter']);
    this.pack(site, (u, v) => form(u - mx, v - my) < 0.98 && !square(u - mx, v - my) && !lanes(u - mx, v - my) && world.tile(u, v).ground === 'soil', (u, v) => lanes(u - mx, v - my) || square(u - mx, v - my),
      [[7, 5, 'hall'], [7, 6, 'hall'], [6, 5, 'hall'], [9, 5, 'hall'], [5, 5, 'octagon'], [7, 7, 'octagon'], [9, 8, 'ell']], () => kinds.pop() ?? this.pick(['home', 'manor', 'home']), 26);
    this.stream = false;
    this.each(site, (u, v, dx, dy) => {
      const t = world.tile(u, v), c = this.random();
      if (t.house || t.thing) return;
      if (t.ground === 'plaza' && dx % 2 && dy % 2 && c < 0.75) (this.set(u, v, this.pick(['stall', 'stall', ...STOCK.market, ...STOCK.kitchen])), c < 0.5 && this.live(this.among('market'), u, v - 1));
      else if (t.ground === 'soil' && !lanes(dx, dy) && chance(world.seed, 71, u >> 2, v >> 2) < 0.45) {
        // A household's kitchen garden, one crop to a bed.
        this.put(u, v, 'field', (u + v * 3) % 4 ? flora('farm', this.land.warmth[v * WIDE + u] * 100, chance(world.seed, 72, u >> 2, v >> 2)) : null);
      } else if (t.ground === 'soil' && c < 0.12) this.set(u, v, this.pick(['willow', 'pagodaTree', 'jar', '柴', 'hay', 'well', 'plum', 'lantern']));
      else if (t.ground === 'street' && c < 0.13) this.live(this.among(c < 0.05 ? 'market' : 'street'), u, v);
    });
    this.set(mx, my, round ? 'banyan' : 'arch');
    for (let i = 0; i < 6; i++) this.live(this.pick(['dog', 'cat', 'hen', 'donkey', '犬', 'mule', 'gander', '獒']), x + this.upto(w), y + this.upto(h));
  }

  // Where horses are bred: long paddocks, a colour of coat to each.
  stud(site) {
    const { x, y, w, h, mx } = site;
    site.plan = 'stud';
    this.raise({ kind: 'stables', x: mx - 6, y: y + 1, w: 13, h: 6 });
    this.raise({ kind: 'saddler', x: x + 1, y: y + 1, w: 7, h: 5 });
    this.raise({ kind: 'home', x: x + w - 8, y: y + 1, w: 7, h: 5 });
    const coats = this.shuffled(['骊', '骢', '骝', '骠', '骅', '骐', '骓', '骏', 'horse', 'mule']);
    for (let k = 0; k < 6; k++) {
      const wide = 9, u = x + 1 + (k % 3) * 11, v = y + 9 + (k > 2 ? 7 : 0);
      this.pen(u, v, wide, 6, coats[k], 3);
      const foal = this.live('驹', u + 3, v + 3);
      if (foal) foal.kept = true;
      for (const a of this.world.actors.slice(-8)) if (coats.includes(a.who)) a.kept = true;
    }
    for (const who of ['shepherd', '骑', '仆', 'child']) this.live(who, mx - 5 + this.upto(11), y + 8);
  }

  // Fruit trees, a kind to each quarter, and paths between.
  orchard(site) {
    const { mx, my } = site, warm = this.land.warmth[my * WIDE + mx] * 100;
    const fruit = this.shuffled(['peach', 'plum', 'apricot', 'pear', 'persimmon', 'jujube', '李', '楂', '榴', 'tangerine', '柑', '橙', 'lychee', '枇', 'pomelo'].filter(k => [...(FLORA.wood ?? [])].some(e => e.key === k && e.lo - 8 <= warm && warm <= e.hi + 8)));
    site.plan = 'orchard';
    this.each(site, (u, v, dx, dy) => {
      const path = dx === 0 || dy === 0, hut = dx > 1 && dx < 9 && dy > 1 && dy < 8;
      this.put(u, v, path ? 'path' : 'grass', !path && !hut && dx % 2 === 0 && dy % 2 === 0 ? fruit[((dx > 0) + 2 * (dy > 0)) % Math.max(fruit.length, 1)] ?? 'peach' : null);
    });
    this.raise({ kind: 'tithe', x: mx + 2, y: my + 2, w: 7, h: 5 });
    for (const [thing, a, b] of [['hive', -3, 1], ['hive', -5, 1], ['果', 1, 1], ['篮', -1, 1], ['筐', 1, -1], ['ladder', -1, -3]]) if (thing !== 'ladder') this.set(mx + a, my + b, thing);
    for (const who of ['farmer', '佣', '妞', 'child', '养', 'bee', 'bee']) this.live(who, mx - 4 + this.upto(9), my);
  }

  // Stones that emperors and poets had cut, in rows like an army.
  steles(site) {
    const { mx, my } = site;
    this.manner('letters');
    site.plan = 'steles';
    this.each(site, (u, v, dx, dy) => {
      const edge = Math.abs(dx) === site.w >> 1 || Math.abs(dy) === site.h >> 1, gate = Math.abs(dx) <= 1 && dy > 0;
      this.put(u, v, edge ? (gate ? 'slab' : 'palace') : Math.abs(dx) <= 1 ? 'slab' : 'moss', edge && gate ? 'gate' : !edge && Math.abs(dx) > 1 && dx % 2 === 0 && dy % 2 === 0 && Math.hypot(dx, dy) > 4 ? 'stele' : null);
    });
    this.set(mx, my, 'pavilion');
    for (const [a, b] of [[-3, 0], [3, 0], [0, -3]]) this.set(mx + a, my + b, 'cypress');
    for (const who of ['scholar', '史', '客', 'elder', '僮']) this.live(who, mx - 1 + this.upto(3), my + 1 + this.upto(6));
  }

  // Tea in rows that follow the hill round, and the house where it is dried.
  teahill(site) {
    const { mx, my } = site, { world } = this;
    site.plan = 'teahill';
    this.each(site, (u, v, dx, dy) => {
      const r = Math.hypot(dx, dy * 1.15) + 1.8 * noise(world.seed, 66, u / 7, v / 7, 2), out = Math.hypot(dx / (site.w / 2), dy / (site.h / 2));
      if (out > 1) return;
      const way = dx === 0 || dy === 0, row = Math.floor(r) % 3;
      this.put(u, v, way ? 'steps' : row ? 'slope' : 'balk', !way && row === 1 ? 'tea' : null);
    });
    this.raise({ kind: 'teahouse', x: mx - 4, y: my - 4, w: 9, h: 6 });
    for (const [thing, a, b] of [['篮', -2, 3], ['箩', 2, 3], ['筛', 3, 2], ['茗', -3, 2]]) this.set(mx + a, my + b, thing);
    for (const who of ['farmer', '妞', 'woman', '佣', 'child', '挑', '贩']) this.live(who, mx - 6 + this.upto(13), my + 3 + this.upto(5));
  }

  // A stronghold on piles in the middle of a lake, its boats inside the wall.
  waterfort(site) {
    const { x, y, w, h, mx, my } = site, { world } = this;
    if (this.sum('lake', x, y, w, h) < 0.4 * w * h) return void this.sites.pop();
    site.plan = 'waterfort';
    this.each(site, (u, v, dx, dy) => {
      const edge = Math.abs(dx) === w >> 1 || Math.abs(dy) === h >> 1, gate = dx === 0 && dy > 0, dock = Math.abs(dx) > 1 && Math.abs(dx) < 5 && Math.abs(dy) > 1 && Math.abs(dy) < 10;
      this.put(u, v, edge ? (gate ? 'road' : 'palisade') : dock ? 'pond' : 'pier', edge && gate ? 'gate' : null);
      if (dock && Math.abs(dx) === 3 && dy % 3 === 0) this.stand(u, v, this.pick(['艇', '舟', 'boat', '筏']));
    });
    const kinds = this.shuffled(['den', 'arsenal', 'fishhouse', 'cookhouse']);
    for (const a of [-12, 6]) for (const b of [-9, 4]) this.raise({ kind: kinds.pop(), x: mx + a, y: my + b, w: 7, h: 6, roof: 'thatch', wall: 'logs' });
    this.set(mx, my, '纛');
    for (const [a, b] of [[-1, 9], [1, 9], [-1, -9], [1, -9]]) this.set(mx + a, my + b, 'lantern');
    for (const who of ['bandit', 'bandit', 'bandit', 'bandit', 'fisher', 'fisher', 'boatman']) this.live(who, mx - 1 + this.upto(3), my - 9 + this.upto(19));
  }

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
    // runs straight for as long as the land lets it.
    let best = null;
    const REACH = 4, BEND = 14;
    for (const [x0, y0] of [[city.x - 4, city.my], [city.x + city.w + 3, city.my], [city.mx, city.y - 4]]) {
      if (x0 < 4 || y0 < 4 || x0 >= WIDE - 4 || cost[y0 * WIDE + x0] === Infinity) continue;
      const far = new Map([[(y0 * WIDE + x0) * 5 + 4, 0]]), back = new Map(), next = new Heap();
      next.push(0, (y0 * WIDE + x0) * 5 + 4);
      while (next.size) {
        const state = next.pop(), i = Math.floor(state / 5), from = state % 5, x = i % WIDE, y = (i - x) / WIDE, so = far.get(state);
        if (best && so >= best.far) break;
        for (let d = 0; d < 4; d++) {
          const [dx, dy] = WAYS[d], [bx, by] = from < 4 ? WAYS[from] : [0, 0];
          if (dx === -bx && dy === -by) continue;
          let sum = so + (from < 4 && from !== d ? BEND : 0), end = null;
          for (let k = 1; k <= REACH && sum < Infinity && !end; k++) {
            const u = x + dx * k, v = y + dy * k;
            if (u < 0 || v < 0 || u >= WIDE || v >= DEEP) { sum = Infinity; break; }
            sum += cost[v * WIDE + u];
            if (ends.has(world.groundAt(v * WIDE + u).key)) end = [u, v];
          }
          if (sum === Infinity) continue;
          if (end) {
            if (Math.abs(end[0] - x0) + Math.abs(end[1] - y0) >= 40 && (!best || sum < best.far)) best = { far: sum, back, state, end };
            continue;
          }
          const j = ((y + dy * REACH) * WIDE + x + dx * REACH) * 5 + d;
          if (sum < (far.get(j) ?? Infinity)) (far.set(j, sum), back.set(j, state), next.push(sum, j));
        }
      }
    }
    if (!best) return;
    const nodes = [best.end], way = [];
    for (let j = best.state; j !== undefined; j = best.back.get(j)) nodes.push([Math.floor(j / 5) % WIDE, Math.floor(j / 5 / WIDE)]);
    nodes.reverse().forEach(([x, y], n) => {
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
      let free = !this.sites.some(o => !o.under && x < o.x + o.w + 1 && o.x < x + w + 1 && y < o.y + o.h + 1 && o.y < y + h + 1);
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

  // ------------------------------------------------------- the strong places

  fortress(site) {
    const { mx, my, w, h } = site, plan = this.pick(['star', 'octagon', 'square']), form = FORMS[plan], R = w / 2;
    site.plan = plan === 'star' ? 'star' : null;
    this.each(site, (x, y, dx, dy, u, v) => {
      const r = form(u, v), gate = Math.abs(dx) <= 1 && dy > 0;
      if (r > 1) return;
      this.put(x, y, r > 0.86 ? (gate ? 'street' : 'rampart') : gate ? 'street' : 'plaza', gate && r > 0.94 ? 'gate' : null);
    });
    this.raise({ kind: 'command', x: mx - 7, y: my - 9, w: 15, h: 9, wide: 3, roof: 'tiles', wall: 'rampart', back: 'throne', has: ['banner', 'banner', 'sword', 'sword', 'table'], who: ['general'] });
    // The way down to the cells is in the general's own hall.
    const [gx, gy] = this.heart;
    this.dungeon(gx + 5, gy);
    const street = (x, y) => Math.abs(x - mx) <= 1 && y > my, kinds = this.shuffled(['smithy', 'arsenal', 'arsenal', 'stables', 'cookhouse', 'healer', 'gaol']);
    const free = (x, y) => form((x - mx) / R, (y - my) / R) < 0.83 && !street(x, y) && !(Math.abs(x - mx) < 10 && y > my - 11 && y < my + 9);
    this.pack(site, free, street, [[9, 6, 'hall'], [7, 6, 'hall'], [7, 7, 'octagon'], [5, 5, 'octagon']], () => kinds.pop() ?? 'barracks', 14);
    this.ranks('soldier', mx - 8, my + 2, 3, 3);
    this.ranks('soldier', mx + 4, my + 2, 3, 3);
    for (let i = 0; i < 14; i++) this.live(this.among('fort'), mx + (this.random() - 0.5) * R * 1.5, my + 4 + this.random() * R * 0.6);
    for (const s of [-1, 1]) for (const [thing, a, b] of [['banner', 3, 1], ['banner', 3, 8], ['fire', 9, 8], ['炮', 12, 4], ['弩', 12, 6]]) this.set(mx + s * a, my + b, thing);
  }

  camp({ x, y, w, h, gate }) {
    const mid = x + (w >> 1);
    gate[0] = mid;
    this.fill(x + 1, y + 1, w - 2, h - 2, 'soil');
    this.ring(x, y, w, h, 'palisade');
    for (const u of [mid, mid + 1]) this.put(u, y + h - 1, 'soil', 'gate');
    this.raise({ kind: 'den', x: mid - 4, y: y + 2, w: 9, h: 6 });
    this.stand(mid, y + 13, 'fire');
    for (const [u, v] of [[x + 3, y + 4], [x + 4, y + 10], [x + 3, y + 16], [x + w - 5, y + 4], [x + w - 4, y + 11], [x + w - 6, y + 17]]) {
      this.fill(u, v, 2, 2, 'soil', 'tent');
      this.live('bandit', u + (u < mid ? 3 : -1), v + 1);
    }
    for (const [u, v, thing] of [[mid - 3, y + 12, 'wine'], [mid + 3, y + 13, 'chest'], [mid + 2, y + 15, 'chest'], [mid - 2, y + 20, 'banner'], [mid + 3, y + 20, 'banner'], [mid - 3, y + 15, 'bones']]) this.stand(u, v, thing);
    for (const [u, v] of [[mid - 1, y + 14], [mid + 1, y + 12], [mid - 2, y + 11]]) this.live('bandit', u, v);
  }

  tombs({ x, y, w, h, gate }) {
    const mid = x + (w >> 1);
    gate[0] = mid; gate[1] = y + h - 1;
    this.fill(mid, y + 6, 1, h - 6, 'road');
    for (let v = y + 9; v < y + h - 1; v += 3) for (let u = x + 1; u < x + w - 1; u += 3) {
      if (Math.abs(u - mid) < 2) continue;
      this.put(u, v, 'soil', this.random() < 0.85 ? 'grave' : 'stele');
      if (this.random() < 0.5) this.stand(u, v - 1, 'stele');
    }
    for (let u = x; u < x + w; u += 4) this.put(u, y + 7, 'soil', this.random() < 0.5 ? 'dead' : 'cypress');
    // The great mound, and the way into it.
    this.fill(mid - 4, y + 1, 9, 5, 'rock', 'boulder');
    this.fill(mid - 3, y, 7, 1, 'rock', 'boulder');
    for (const u of [mid - 2, mid + 2]) (this.stand(u, y + 7, 'candle'), this.stand(u, y + 9, 'stele'));
    this.put(mid, y + 6, 'crypt', null);
    this.live('ghost', mid - 5, y + 11);
    this.live('ghost', mid + 6, y + 14);
    this.crypt(mid, y + 5);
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
    const { back } = this.spread(from.gate[1] * WIDE + from.gate[0], cost);
    // Each place's way to the city; and how many ways go over each tile.
    const ways = [], use = this.use = new Uint8Array(size);
    for (const site of this.sites) {
      if (site.under || site === from) continue;
      const way = [];
      for (let i = site.gate[1] * WIDE + site.gate[0]; i >= 0; i = back[i]) way.push(i);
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
          const [zh, en] = KINDS.post, [name, called] = this.names.pop();
          this.fill(u, v, 11, 7, 'soil');
          this.raise({ kind: 'post', x: u, y: v, w: 11, h: 6, side: b < 0 ? 's' : 'n' });
          for (let k = 0; k < 2; k++) this.live('horse', u + 3 * k + 1, v + 6);
          this.set(u + 9, v + 6, 'trough');
          this.sites.push({ kind: 'post', x: u, y: v, w: 11, h: 7, mx: u + 5, my: v + 3, zh: name + zh, en: `${called} ${en}`, gate: [u + 5, v + 6], plan: null });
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
        const far = new Map(), back = new Map(), next = new Heap();
        for (let y = h.y; y < h.y + h.h; y++) for (let x = h.x; x < h.x + h.w; x++) {
          const i = y * WIDE + x;
          if (world.house[i] !== id || !world.open('me', x, y)) continue;
          if (been[i]) return;
          (far.set(i, 0), next.push(0, i));
        }
        while (next.size) {
          const i = next.pop(), x = i % WIDE, y = (i - x) / WIDE;
          if (been[i]) {
            for (let j = i; j !== undefined; j = back.get(j)) {
              const u = j % WIDE, v = (j - u) / WIDE, g = world.groundAt(j).key;
              if (world.open('me', u, v)) continue;
              if (world.house[j]) GROUND[g].blocks ? this.put(u, v, 'floor', 'door', world.house[j]) : this.stand(u, v, null);
              else if (walls.has(g)) this.put(u, v, 'slab', 'gate');
              else if (rock.has(g)) this.put(u, v, 'steps');
              else if (GROUND[g].wet && GROUND[g].blocks) this.put(u, v, 'bridge');
              else this.stand(u, v, null);
            }
            return;
          }
          if (far.get(i) > 160) return;
          for (const [dx, dy] of WAYS) {
            const u = x + dx, v = y + dy, j = v * WIDE + u, g = world.groundAt(j).key;
            if (u < 1 || v < 1 || u >= WIDE - 1 || v >= DEEP - 1 || (world.house[j] === id && !world.open('me', u, v))) continue;
            const cost = world.open('me', u, v) ? 1 : world.house[j] ? 24 : walls.has(g) ? 14 : rock.has(g) ? 5 : GROUND[g].blocks ? (GROUND[g].wet ? 4 : Infinity) : 2, d = far.get(i) + cost;
            if (d < (far.get(j) ?? Infinity)) (far.set(j, d), back.set(j, i), next.push(d, j));
          }
        }
      });
    }
  }

  // The cheapest ways from one tile to all others: back[i] is the step before i.
  spread(start, cost) {
    const far = new Float32Array(cost.length).fill(Infinity), back = new Int32Array(cost.length).fill(-1), next = new Heap();
    far[start] = 0;
    next.push(0, start);
    while (next.size) {
      const i = next.pop(), x = i % WIDE, y = (i - x) / WIDE;
      for (const [dx, dy] of WAYS) {
        const u = x + dx, v = y + dy, j = v * WIDE + u;
        if (u < 0 || v < 0 || u >= WIDE || v >= DEEP || cost[j] === Infinity) continue;
        const d = far[i] + cost[j];
        if (d < far[j]) (far[j] = d, back[j] = i, next.push(d, j));
      }
    }
    return { far, back };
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
    const { back } = this.spread(start, cost), way = [];
    for (let i = end; i >= 0; i = back[i]) way.push(i);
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
