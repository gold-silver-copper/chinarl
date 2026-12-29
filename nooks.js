// The smaller places, one entry each: what it is called, its sizes and how
// many, how much of its ground may be water and how much mountain, what
// country suits it (each count is a share of the ground about it), the hour it
// is best seen at, what is said of it, and how it is built.

// A yard with a wall about it and its gate in the south.
function walled(places, site, wall, floor) {
  places.each(site, (u, v, dx, dy) => {
    const edge = Math.abs(dx) === site.w >> 1 || Math.abs(dy) === site.h >> 1, gate = Math.abs(dx) <= 1 && dy > 0;
    places.put(u, v, edge ? (gate ? 'slab' : wall) : Math.abs(dx) <= 1 ? 'slab' : floor, edge && gate ? 'gate' : null);
  });
}
// People and beasts, let loose somewhere within `far` of a place.
function gather(places, x, y, far, ...who) {
  for (const one of who) for (let tries = 0; tries < 8; tries++) if (places.live(one, x - far + places.upto(2 * far + 1), y - far + places.upto(2 * far + 1))) break;
}

const NOOKS = {
  estate: {
    name: ['庄', 'Manor'], count: 2, sizes: [[35, 31]], gap: 5, limits: [0.06, 0.06], hour: 'noon', suits: by => 2 * Math.min(by.water, 0.06) + 0.3 * by.wood - by.snow - by.dry - by.high,
    praise: ['深宅大院，一进又一进。', 'A great house, court behind court behind court.'],
    build(site) {
      const { x, y, w, h, mx } = site;
      walled(this, site, 'wall', 'plaza');
      // Three courts, one behind the other, the family's pond at the back.
      this.each(site, (u, v, dx) => { if (v > y && v < y + 8 && u > x && u < x + w - 1) this.put(u, v, Math.hypot(dx / 9, (v - y - 4) / 2.6) < 1 ? 'pond' : 'grass', null); });
      this.raise({ kind: 'manor', x: mx - 6, y: y + 8, w: 13, h: 7, wide: 3, roof: 'tiles' });
      this.raise({ kind: 'ancestors', x: mx - 5, y: y + 18, w: 11, h: 6, wide: 3, roof: 'tiles' });
      const wings = this.shuffled(['bower', 'study', 'kitchen', 'treasury', 'stables', 'granary', 'embroidery', 'library']);
      for (const s of [x + 2, x + w - 9]) for (const v of [y + 9, y + 16, y + 23]) this.raise({ kind: wings.pop(), x: s, y: v, w: 7, h: 6 });
      this.each(site, (u, v, dx, dy) => {
        const t = this.world.tile(u, v);
        if (t.ground === 'grass') this.garden(u, v, dx, dy, 0.3, 'willow', 'peony', 'rockery', 'osmanthus');
        else if (t.ground === 'pond' && this.random() < 0.16) this.stand(u, v, 'lotus');
        else if (t.ground === 'plaza' && !t.thing && this.random() < 0.03) this.set(u, v, this.pick(['lantern', 'plum', 'well', 'jar', '礅']));
      });
      gather(this, mx, y + h - 5, 4, '仆', '婢', 'dog', 'child', 'elder', '账', '婢');
    },
  },
  nunnery: {
    name: ['庵', 'Nunnery'], count: 1, sizes: [[25, 21]], limits: [0.02, 0.3], hour: 'dusk', suits: by => by.wood + Math.min(by.high, 0.2) - by.snow - by.dry,
    praise: ['小庵清净，梅花满院。', 'A small quiet nunnery, its yard full of plum blossom.'],
    build(site) {
      const { x, y, w, mx, my } = site;
      walled(this, site, 'wall', 'moss');
      this.raise({ kind: 'worship', x: mx - 5, y: y + 2, w: 11, h: 7, wide: 3, roof: 'tiles', wall: 'palace', back: 'buddha', who: ['nun', 'nun'] });
      for (const s of [x + 2, x + w - 8]) this.raise({ kind: 'cells', x: s, y: my + 2, w: 6, h: 6, roof: 'tiles', who: ['nun'] });
      this.set(mx, my + 2, 'censer');
      this.each(site, (u, v, dx, dy) => { if (this.world.tile(u, v).ground === 'moss') this.garden(u, v, dx, dy, 0.3, 'plum', 'orchid', 'bamboo', 'chrysanthemum'); });
      gather(this, mx, my + 5, 4, 'nun', 'nun', 'cat', 'woman', 'crane');
    },
  },
  vineyard: {
    name: ['葡萄园', 'Vineyard'], count: 1, sizes: [[29, 22]], limits: [0.03, 0.05], hour: 'noon', suits: by => 1.5 * Math.min(by.dry, 0.6) - by.snow - by.high,
    praise: ['葡萄美酒，客人先醉。', 'Fine wine of the grape, and the guest is drunk before the host.'],
    build(site) {
      const { mx, y } = site;
      this.each(site, (u, v, dx, dy) => { const lane = dx === 0 || dy % 3 === 0; this.put(u, v, lane ? 'balk' : 'field', !lane && this.random() < 0.9 ? '葡' : null); });
      this.fill(mx - 7, y, 15, 8, 'soil');
      this.raise({ kind: 'brewery', x: mx - 5, y: y + 1, w: 11, h: 6, has: ['vat', 'vat', 'wine', '葡', 'vat', '桶', '桶'] });
      for (const [thing, a] of [['篮', -6], ['筐', 6], ['桶', -7]]) this.set(mx + a, y + 7, thing);
      gather(this, mx, y + 10, 5, 'farmer', '佣', '妞', 'child', 'merchant', 'donkey');
    },
  },
  saltworks: {
    name: ['盐场', 'Salt Works'], count: 1, sizes: [[31, 25], [25, 21]], limits: [0.15, 0.02], hour: 'noon', suits: by => 3 * Math.min(by.sea, 0.3) - by.snow,
    praise: ['方方盐田，照见青天。', 'Square upon square of brine, and the blue sky in every one.'],
    build(site) {
      const { x, y, w, mx } = site;
      this.each(site, (u, v) => {
        const pan = (u - x) % 6 && (v - y - 8) % 4 && v > y + 8;
        this.put(u, v, v < y + 8 ? 'clay' : pan ? 'saltpan' : 'dyke', pan && this.random() < 0.09 ? 'salt' : null);
      });
      for (const s of [x + 2, x + w - 11]) this.raise({ kind: 'saltern', x: s, y: y + 1, w: 9, h: 6 });
      for (const [thing, a] of [['筐', -2], ['袋', 0], ['戽', 1], ['扁', 2]]) this.set(mx + a, y + 6, thing);
      gather(this, mx, y + 11, 6, '挑', '挑', 'farmer', 'farmer', 'woman', 'egret');
    },
  },
  stilts: {
    name: ['水村', 'Water Village'], count: 2, sizes: [[31, 15]], gap: 6, limits: [1, 0], hour: 'dusk', suits: by => by.lake,
    praise: ['家在水上，出门就上船。', 'Homes upon the water: step out of the door and into a boat.'],
    build(site) {
      const { x, y, w, h, mx, my } = site;
      if (this.sum('lake', x, y, w, h) < 0.2 * w * h) return void this.sites.pop();
      this.each(site, (u, v, dx, dy) => {
        if (Math.abs(dy) <= 1 || (Math.abs(dx) <= 1 && dy > 0)) this.put(u, v, 'pier');
        else if (!GROUND[this.world.tile(u, v).ground].wet) this.put(u, v, 'pond');
      });
      const kinds = this.shuffled(['fishhouse', 'boatyard', 'home', 'home', 'teahouse', 'home']);
      for (const [a, b] of [[-14, -6], [-3, -6], [8, -6], [-14, 2], [8, 2]]) this.raise({ kind: kinds.pop(), x: mx + a, y: my + b, w: 7, h: 5, side: b < 0 ? 's' : 'n', wall: 'wattle', roof: 'thatch' });
      for (const [a, b] of [[-6, -4], [6, -4], [-6, 4], [5, 4], [-5, -6], [6, 6]]) this.stand(mx + a, my + b, this.pick(['舟', '艇', 'boat', '筏']));
      for (const a of [-12, -6, 5, 12]) this.set(mx + a, my + this.pick([-1, 1]), this.pick(['net', 'driedfish', '筌', 'lantern', 'creel']));
      for (const who of ['fisher', 'fisher', 'woman', 'child', 'boatman', 'cat']) this.live(who, mx - 13 + this.upto(27), my);
      gather(this, mx, my + 3, 7, 'duck', 'duck', 'duck');
    },
  },
  pagodas: {
    name: ['塔林', 'Pagoda Forest'], count: 1, sizes: [[23, 25]], limits: [0.02, 0.4], hour: 'mist', suits: by => by.wood + Math.min(by.high, 0.3) - by.snow - by.dry,
    praise: ['一塔一僧，百塔成林。', 'A tower for every monk, and the towers are a forest.'],
    build(site) {
      const { mx, my } = site;
      this.each(site, (u, v, dx, dy) => {
        const row = Math.floor(dy / 3), tower = dy % 3 === 0 && Math.abs(dx) > 1 && (dx + (row & 1 ? 2 : 0)) % 4 === 0;
        this.put(u, v, Math.abs(dx) <= 1 ? 'slab' : 'moss', tower ? 'pagoda' : null);
      });
      this.each(site, (u, v) => { if (this.world.tile(u, v).ground === 'moss' && this.random() < 0.14) this.set(u, v, this.pick(['cypress', 'pine', '碣', 'incense', 'candle'])); });
      gather(this, mx, my, 9, 'monk', 'monk', 'disciple', 'elder', 'monkey', 'crow', 'crow');
    },
  },
  fair: {
    name: ['庙会', 'Temple Fair'], count: 1, sizes: [[31, 25], [27, 23]], limits: [0.03, 0.05], hour: 'night', suits: by => 0.5 * by.wood - by.snow - by.dry - by.high,
    praise: ['锣鼓喧天，灯火通明。', 'Gongs and drums shake the sky, and the lamps are bright as day.'],
    build(site) {
      const { w, h, mx, my } = site;
      this.each(site, (u, v, dx, dy) => { if (Math.hypot(dx / (w / 2), dy / (h / 2)) < 1) this.put(u, v, Math.hypot(dx, dy * 1.2) < 7 ? 'plaza' : 'soil'); });
      // A stage in the middle, stalls in two rings, and lamps between them.
      this.fill(mx - 3, my - 3, 7, 4, 'terrace');
      this.fill(mx - 1, my + 1, 3, 1, 'stairs');
      for (const [a, thing] of [[-3, 'drum'], [3, 'drum'], [0, 'screen']]) this.set(mx + a, my - 3, thing);
      for (const who of ['actor', '舞', '耍', '乐']) this.live(who, mx - 2 + this.upto(5), my - 2 + this.upto(2));
      for (const [n, r] of [[14, 0.62], [20, 0.88]]) for (let k = 0; k < n; k++) {
        const a = (k + 0.5) * TURN / n, u = Math.round(mx + w / 2 * r * Math.cos(a)), v = Math.round(my + h / 2 * r * Math.sin(a));
        if (Math.abs(u - mx) > 1) this.set(u, v, k % 4 === 0 ? 'lantern' : this.pick(['stall', 'stall', ...STOCK.market]));
      }
      gather(this, mx, my, 10, ...Array.from({ length: 26 }, () => this.among(this.random() < 0.6 ? 'market' : 'village')), 'child', 'child', 'monkey', 'dog');
    },
  },
  quarry: {
    name: ['采石场', 'Quarry'], count: 1, sizes: [[25, 21]], limits: [0.02, 0.8], hour: 'noon', suits: by => 2 * Math.min(by.high, 0.5) - by.snow,
    praise: ['锤声叮当，半座山没了。', 'Hammers ring, and half the mountain is gone.'],
    build(site) {
      const { mx, my, y } = site;
      // Cut down in steps, each a little lower, and out by the south.
      this.each(site, (u, v, dx, dy) => {
        const r = Math.max(Math.abs(dx) / 12, Math.abs(dy) / 10) + 0.12 * noise(this.world.seed, 67, u / 5, v / 5, 1), out = Math.abs(dx) <= 1 && dy > 0;
        if (r > 1 && !out) return;
        this.put(u, v, out ? 'track' : ['rubble', 'rock', 'terrace', 'rock'][Math.floor(r * 7) % 4]);
      });
      this.raise({ kind: 'mason', x: mx - 9, y: y + 3, w: 7, h: 5 });
      this.each(site, (u, v) => { const t = this.world.tile(u, v); if (!t.house && ['rubble', 'rock', 'terrace'].includes(t.ground) && this.random() < 0.13) this.set(u, v, this.pick(['boulder', 'boulder', 'stele', 'statue', 'lion', 'chisel', 'hammer', '楔', 'ladder', '碣', '礅'])); });
      gather(this, mx, my, 7, 'miner', 'miner', 'miner', '工', '工', '挑', 'ox');
    },
  },
  duel: {
    name: ['擂台', 'Duelling Stage'], count: 1, sizes: [[25, 21]], limits: [0.03, 0.2], hour: 'noon', suits: by => 0.3 * by.wood - by.snow + 0.2 * Math.min(by.high, 0.3),
    praise: ['拳打南山虎，脚踢北海龙。', 'His fist fells the tiger of the south, his foot the dragon of the north.'],
    build(site) {
      const { mx, my, y } = site;
      this.each(site, (u, v, dx, dy) => { if (Math.hypot(dx / 12.4, dy / 10.4) < 1) this.put(u, v, Math.abs(dx) <= 5 && Math.abs(dy) <= 4 ? (Math.abs(dx) === 5 || Math.abs(dy) === 4 ? 'stairs' : Math.hypot(dx, dy) < 3.2 ? 'mosaic' : 'terrace') : 'soil'); });
      for (const a of [-4, 4]) for (const b of [-3, 3]) this.set(mx + a, my + b, 'banner');
      this.live('swordsman', mx - 1, my);
      this.live('拳', mx + 1, my);
      for (const [a, b] of [[-8, -4], [8, -4], [-8, 4], [8, 4], [-9, 0], [9, 0]]) this.set(mx + a, my + b, this.pick(STOCK.weapons));
      this.set(mx, y + 2, 'drum');
      for (let k = 0; k < 22; k++) { const a = k * TURN / 22; this.live(this.among(this.random() < 0.5 ? 'road' : 'village'), Math.round(mx + 7.5 * Math.cos(a)), Math.round(my + 6.4 * Math.sin(a))); }
    },
  },
  lotusfarm: {
    name: ['荷塘', 'Lotus Ponds'], count: 2, sizes: [[27, 21]], limits: [0.3, 0.02], hour: 'mist', suits: by => 3 * Math.min(by.water, 0.12) - 2 * by.snow - by.dry - by.sea,
    praise: ['十里荷塘，采莲人在歌声里。', 'Ten li of lotus, and the pickers are somewhere in the song.'],
    build(site) {
      const { x, y, mx, my } = site;
      this.each(site, (u, v) => {
        const bank = (u - x) % 9 === 4 || (v - y) % 7 === 3, c = this.random();
        this.put(u, v, bank ? 'dyke' : 'paddy', bank ? null : c < 0.3 ? 'lotus' : c < 0.5 ? '荷' : c < 0.58 ? '菡' : c < 0.66 ? '蕖' : c < 0.7 ? '藕' : null);
      });
      this.fill(mx - 4, my - 4, 9, 8, 'dyke');
      this.raise({ kind: 'home', x: mx - 3, y: my - 3, w: 7, h: 5, wall: 'wattle', roof: 'thatch' });
      gather(this, mx, my, 9, '妞', '妞', 'woman', 'frog', 'frog', 'frog', 'duck', 'duck', 'egret', 'egret', 'fisher');
    },
  },
};
for (const [kind, { name, praise, build }] of Object.entries(NOOKS)) {
  KINDS[kind] = name;
  PRAISE[kind] = praise;
  Places.prototype[kind] = function (site) { site.plan = kind; build.call(this, site); };
}
