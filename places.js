// What people have made of the land, and what lies under it: a walled
// capital, villages with their fields, monasteries, a fortress, bandits'
// camps, tombs, caves, and the roads between them.

const NAMES = [
  ['青云', 'Azure Cloud'], ['白鹤', 'White Crane'], ['卧龙', 'Sleeping Dragon'], ['黑风', 'Black Wind'], ['落霞', 'Sunset Glow'],
  ['寒山', 'Cold Mountain'], ['桃花', 'Peach Blossom'], ['黄沙', 'Yellow Sand'], ['清水', 'Clear Water'], ['古柳', 'Old Willow'],
  ['石门', 'Stone Gate'], ['金鸡', 'Golden Rooster'], ['白石', 'White Stone'], ['双溪', 'Twin Streams'], ['月牙', 'Crescent Moon'],
  ['飞雪', 'Flying Snow'], ['紫竹', 'Purple Bamboo'], ['铁马', 'Iron Horse'], ['凤凰', 'Phoenix'], ['孤松', 'Lone Pine'],
  ['玉泉', 'Jade Spring'], ['红叶', 'Red Leaf'], ['天龙', 'Heavenly Dragon'], ['明月', 'Bright Moon'], ['虎跳', 'Leaping Tiger'],
  ['长风', 'Long Wind'], ['碧波', 'Emerald Wave'], ['鹿鸣', 'Calling Deer'], ['云海', 'Sea of Clouds'], ['听雨', 'Listening Rain'],
];
const KINDS = {
  capital: ['京城', 'Capital'], village: ['村', 'Village'], monastery: ['寺', 'Monastery'], shrine: ['观', 'Daoist Temple'],
  fortress: ['关', 'Fortress'], camp: ['寨', 'Stronghold'], tombs: ['陵', 'Tombs'], cave: ['洞', 'Cavern'],
};

// What is in a house of each kind, who lives there, and what is over it.
const HOUSES = {
  home: { has: ['bed', 'table', 'stove', 'jar', 'chest', 'bench'], who: ['farmer', 'woman', 'child', 'elder'], roof: ['tiles', 'thatch', 'thatch'] },
  manor: { has: ['bed', 'screen', 'table', 'bench', 'book', 'chest', 'shelf'], who: ['scholar', 'woman', 'child'], roof: ['tiles'] },
  inn: { has: ['table', 'bench', 'wine', 'table', 'bench', 'wine', 'stove', 'bed'], who: ['merchant', 'swordsman', 'beggar'], roof: ['tiles'] },
  smithy: { has: ['forge', 'anvil', 'sword', 'chest', 'jar'], who: ['smith'], roof: ['tiles'] },
  shop: { has: ['shelf', 'shelf', 'cloth', 'table', 'jar'], who: ['merchant', 'woman'], roof: ['tiles'] },
  healer: { has: ['medicine', 'medicine', 'shelf', 'table', 'bed'], who: ['healer'], roof: ['tiles'] },
  school: { has: ['book', 'book', 'table', 'bench', 'mat', 'mat'], who: ['scholar', 'child', 'child'], roof: ['tiles'] },
  weaver: { has: ['loom', 'loom', 'cloth', 'cloth'], who: ['woman', 'woman'], roof: ['thatch'] },
  barn: { has: ['hay', 'hay', 'hay', 'mill'], who: ['cat', 'farmer'], roof: ['thatch'] },
  barracks: { has: ['bed', 'bed', 'bed', 'bed', 'sword', 'chest'], who: ['soldier', 'soldier'], roof: ['tiles'] },
  cells: { has: ['bed', 'bed', 'mat', 'mat', 'book'], who: ['monk'], roof: ['gilded'] },
  library: { has: ['scripture', 'scripture', 'scripture', 'book', 'table'], who: ['monk'], roof: ['gilded'] },
  den: { has: ['bed', 'wine', 'wine', 'chest', 'table'], who: ['bandit', 'bandit'], roof: ['thatch'] },
};

class Places {
  constructor(world, land) {
    Object.assign(this, { world, land, sites: [], houses: [null], links: new Map(), drawn: 0, below: 0 });
    this.names = this.shuffled(NAMES);
    // Counts over any rectangle at once, of what cannot be built on and of
    // what a place wants near it.
    const damp = GROUNDS.filter(g => GROUND[g].wet && g !== 'marsh').map(g => GROUNDS.indexOf(g));
    const kinds = { damp, high: this.of('mountain', 'peak'), water: this.of('water', 'lake', 'shallow'), sea: this.of('deep'), snow: this.of('snow'), dry: this.of('desert', 'steppe') };
    this.sums = Object.fromEntries(Object.entries(kinds).map(([name, list]) => [name, this.summed(i => list.includes(world.ground[i]))]));
    this.sums.wood = this.summed(i => THING[THINGS[world.thing[i] - 1]]?.tree);

    const s = (name, more = 14) => (x, y, w, h) => this.sum(name, x - more, y - more, w + 2 * more, h + 2 * more) / ((w + 2 * more) * (h + 2 * more));
    const [high, water, sea, snow, dry, wood] = ['high', 'water', 'sea', 'snow', 'dry', 'wood'].map(n => s(n));
    // (How much of the ground may be water and how much mountain: a town has
    // its stream, the city's moat drinks its river, and a monastery is cut
    // into the hillside.)
    this.site('capital', 1, [[66, 54], [58, 48]], 0, [0.09, 0.05], (...r) => 3 * Math.min(water(...r), 0.12) - 2 * snow(...r) - 2 * high(...r) - sea(...r) - dry(...r));
    this.site('village', 1, [[42, 34], [38, 34]], 18, [0.12, 0.02], (...r) => 3 * Math.min(sea(...r), 0.25) + 0.4 * wood(...r));
    this.site('village', 1, [[42, 34], [38, 34]], 18, [0.12, 0.02], (...r) => 2 * Math.min(dry(...r), 0.5) + 2 * Math.min(water(...r), 0.05));
    this.site('village', 1, [[42, 34], [38, 34]], 18, [0.12, 0.02], (...r) => snow(...r) + Math.min(water(...r), 0.1));
    this.site('monastery', 2, [[34, 32]], 16, [0.03, 0.85], (...r) => 2 * Math.min(high(...r), 0.5) - sea(...r) - 0.4 * snow(...r) - dry(...r));
    this.site('fortress', 1, [[40, 32]], 14, [0.04, 0.7], (...r) => snow(...r) + 0.8 * Math.min(high(...r), 0.4));
    this.site('shrine', 2, [[26, 24]], 12, [0.02, 0.8], (...r) => 1.5 * Math.min(high(...r), 0.4) + wood(...r) - snow(...r));
    this.site('camp', 2, [[28, 24]], 12, [0.04, 0.3], (...r) => 2 * wood(...r) + Math.min(high(...r), 0.2));
    this.site('tombs', 2, [[28, 22]], 10, [0.02, 0.3], (...r) => 0.6 * dry(...r) + 0.4 * wood(...r) + Math.min(high(...r), 0.1));
    this.site('village', 5, [[42, 34], [38, 34]], 18, [0.12, 0.02], (...r) => 3 * Math.min(water(...r), 0.1) + 0.5 * wood(...r) - snow(...r) - dry(...r));
    this.caves(5);
    this.roads();
  }

  of(...names) { return names.map(n => GROUNDS.indexOf(n)); }
  random() { return chance(this.world.seed, 71, this.drawn++); }
  upto(n) { return Math.floor(this.random() * n); }
  pick(list) { return list[this.upto(list.length)]; }
  shuffled(list) {
    const out = [...list];
    for (let i = out.length - 1; i > 0; i--) { const j = this.upto(i + 1); [out[i], out[j]] = [out[j], out[i]]; }
    return out;
  }

  summed(is) {
    const all = new Int32Array((WIDE + 1) * (DEEP + 1));
    for (let y = 0; y < DEEP; y++) for (let x = 0, row = 0; x < WIDE; x++) {
      row += is(y * WIDE + x) ? 1 : 0;
      all[(y + 1) * (WIDE + 1) + x + 1] = all[y * (WIDE + 1) + x + 1] + row;
    }
    return all;
  }
  sum(name, x, y, w, h) {
    const x0 = clamp(x, 0, WIDE), x1 = clamp(x + w, 0, WIDE), y0 = clamp(y, 0, DEEP), y1 = clamp(y + h, 0, DEEP);
    const all = this.sums[name], at = (u, v) => all[v * (WIDE + 1) + u];
    return at(x1, y1) - at(x0, y1) - at(x1, y0) + at(x0, y0);
  }

  // The best places for `count` of a kind, of the first of `sizes` that fits,
  // no more of the ground water and mountain than the shares given.
  site(kind, count, sizes, gap, [wet, steep], score) {
    for (let n = 0; n < count; n++) for (const [w, h] of sizes) {
      let best = null, top = -Infinity;
      for (let y = 4; y < DEEP - h - 4; y += 3) for (let x = 4; x < WIDE - w - 4; x += 3) {
        if (this.sum('damp', x, y, w, h) > wet * w * h || this.sum('high', x, y, w, h) > steep * w * h || this.sum('sea', x, y, w, h)) continue;
        if (this.sites.some(s => x < s.x + s.w + gap && s.x < x + w + gap && y < s.y + s.h + gap && s.y < y + h + gap)) continue;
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
    const site = { kind, x, y, w, h, zh: name + zh, en: `${called} ${en}`, gate: [x + (w >> 1), y + h - 1] };
    this.sites.push(site);
    this[kind]?.(site);
    return site;
  }

  // ------------------------------------------------------- drawing it

  // (Where `stream` is set, water stays and roads go over it.)
  put(x, y, ground, thing = null, house) {
    if (this.stream && GROUND[this.world.tile(x, y)?.ground]?.wet) {
      if (ground === 'road') this.world.put(x, y, 'bridge');
      return;
    }
    this.world.put(x, y, ground, thing, house);
  }
  dry(x, y, w, h) {
    for (let v = y; v < y + h; v++) for (let u = x; u < x + w; u++) if (GROUND[this.world.tile(u, v)?.ground]?.wet) return false;
    return true;
  }
  stand(x, y, thing) { this.world.put(x, y, undefined, thing); }
  fill(x, y, w, h, ground, thing = null) { for (let v = y; v < y + h; v++) for (let u = x; u < x + w; u++) this.put(u, v, ground, thing); }
  ring(x, y, w, h, ground, thing = null) {
    for (let u = x; u < x + w; u++) (this.put(u, y, ground, thing), this.put(u, y + h - 1, ground, thing));
    for (let v = y; v < y + h; v++) (this.put(x, v, ground, thing), this.put(x + w - 1, v, ground, thing));
  }
  live(who, x, y) { this.world.arrive(who, x, y); }

  // A house of a kind, its door in the middle of the south wall (or north).
  house(kind, x, y, w, h, north = false, roof) {
    const what = HOUSES[kind], id = this.houses.push({ kind, x, y, w, h, roof: roof ?? this.pick(what.roof) }) - 1;
    const door = x + (w >> 1), way = north ? y : y + h - 1;
    for (let v = y; v < y + h; v++) for (let u = x; u < x + w; u++) {
      const edge = u === x || v === y || u === x + w - 1 || v === y + h - 1;
      this.put(u, v, edge ? 'wall' : 'floor', null, id);
    }
    this.put(door, way, 'floor', 'door', id);
    // Things stand along the walls, clear of the door; people anywhere else.
    const inside = [], spots = [];
    for (let v = y + 1; v < y + h - 1; v++) for (let u = x + 1; u < x + w - 1; u++) {
      if (u === door) inside.push([u, v]);
      else if (v === y + 1 || v === y + h - 2 || u === x + 1 || u === x + w - 2) spots.push([u, v]);
      else inside.push([u, v]);
    }
    const free = this.shuffled(spots);
    // (Every other place along the walls is left, so that all can be reached.)
    what.has.slice(0, Math.ceil(free.length * 0.6)).forEach(thing => this.stand(...free.pop(), thing));
    const people = this.shuffled(what.who).slice(0, 1 + this.upto(2));
    const room = this.shuffled(inside);
    for (const who of people) if (room.length) this.live(who, ...room.pop());
    return { door: [door, north ? way - 1 : way + 1], id };
  }

  // A great hall: pillars down it, `back` in the middle of its north wall.
  hall(x, y, w, h, roof, back, around = [], wall = 'palace') {
    const id = this.houses.push({ kind: 'hall', x, y, w, h, roof }) - 1, mid = x + (w >> 1);
    for (let v = y; v < y + h; v++) for (let u = x; u < x + w; u++) {
      const edge = u === x || v === y || u === x + w - 1 || v === y + h - 1;
      this.put(u, v, edge ? wall : 'floor', null, id);
    }
    for (const u of [mid - 1, mid, mid + 1]) this.put(u, y + h - 1, 'floor', 'door', id);
    for (let v = y + 2; v < y + h - 1; v += 2) for (let u = x + 2; u < x + w - 2; u += 3) if (Math.abs(u - mid) > 1) this.stand(u, v, 'pillar');
    this.stand(mid, y + 1, back);
    around.forEach((thing, i) => this.stand(mid + (i % 2 ? 1 : -1) * (1 + (i >> 1)), y + 1, thing));
    return { mid, id };
  }

  field(x, y, w, h, crop) {
    const wet = crop === 'rice', trees = ['mulberry', 'tea', 'peach', 'apricot', 'plum'].includes(crop);
    for (let v = y; v < y + h; v++) for (let u = x; u < x + w; u++) {
      const bank = (u - x) % 7 === 6 || (wet && (v - y) % 4 === 3);
      const grows = !bank && (trees ? (u - x) % 2 === 0 && (v - y) % 2 === 0 : wet ? (u + v) % 2 === 0 : (v - y) % 2 === 0);
      this.put(u, v, bank ? 'soil' : wet ? 'paddy' : 'field', grows ? crop : null);
    }
  }

  pen(x, y, w, h, who, count) {
    this.fill(x, y, w, h, 'grass');
    this.ring(x, y, w, h, 'soil', 'fence');
    this.put(x + (w >> 1), y + h - 1, 'soil', 'gate');
    this.stand(x + 1, y + 1, 'hay');
    for (let i = 0; i < count; i++) this.live(who, x + 1 + this.upto(w - 2), y + 2 + this.upto(h - 3));
  }

  // Men in rows.
  ranks(who, x, y, across, down) { for (let v = 0; v < down; v++) for (let u = 0; u < across; u++) this.live(who, x + u * 2, y + v * 2); }

  // ------------------------------------------------------- the places

  village({ x, y, w, h, gate }) {
    this.stream = true;
    const { land, world } = this, middle = (y + (h >> 1)) * WIDE + x + (w >> 1);
    const warm = land.warmth[middle], dry = ['desert', 'steppe'].includes(GROUNDS[world.ground[middle]]), cold = GROUNDS[world.ground[middle]] === 'snow';
    // Trees are left standing about, but not where anything is to be.
    const street = y + (h >> 1), kinds = this.shuffled(['inn', 'smithy', 'shop', 'healer', 'school', 'weaver', 'barn']);
    const base = cold ? 'snow' : dry ? 'steppe' : 'grass';
    for (let v = y; v < y + h; v++) for (let u = x; u < x + w; u++) this.put(u, v, base, world.tile(u, v).thing);
    this.fill(x, street, w, 2, 'road');
    gate[0] = x; gate[1] = street;
    const crops = cold ? ['wheat', 'greens'] : dry ? ['melon', 'hemp', 'wheat'] : warm > 0.55 ? ['rice', 'rice', 'tea', 'mulberry', 'greens'] : ['wheat', 'greens', 'rice', 'peach', 'apricot', 'melon'];
    const stock = cold ? ['sheep', 'horse', 'pig'] : dry ? ['camel', 'sheep', 'horse'] : ['ox', 'pig', 'sheep', 'horse'];
    for (const north of [false, true]) {
      let at = x + 1;
      while (at + 7 < x + w) {
        const bw = 7 + 2 * this.upto(2), bh = 5 + this.upto(2), back = this.upto(2);
        if (at + bw > x + w) break;
        const top = north ? street + 3 + back : street - 1 - back - bh;
        // Nobody builds in the stream: willows stand there.
        if (!this.dry(at - 1, top, bw + 2, bh)) {
          for (let v = top; v < top + bh; v += 2) this.free(at + (v % 3), v, 'willow');
          at += 3;
          continue;
        }
        this.fill(at - 1, top - 1, bw + 2, bh + 2, base);
        const { door } = this.house(kinds.pop() ?? this.pick(['home', 'home', 'home', 'manor']), at, top, bw, bh, north);
        for (let v = door[1]; north ? v > street + 1 : v < street; v += north ? -1 : 1) this.put(door[0], v, 'road');
        at += bw + 1 + this.upto(2);
      }
    }
    for (let u = x + 4; u < x + w - 2; u += 8) (this.free(u, street - 1, 'lantern'), this.free(u + 4, street + 2, 'lantern'));
    this.free(x + (w >> 1) + 1, street - 1, 'well');
    // Fields to the north and the south, and the beasts' pens among them.
    for (const top of [y, street + 11]) {
      for (let u = x; u + 11 < x + w;) {
        const high = Math.min(6, y + h - top);
        if (high < 5) break;
        if (this.random() < 0.34 && this.dry(u, top, 9, high)) (this.pen(u, top, 9, high, this.pick(stock), 3), u += 10);
        else { const wide = 13; this.field(u, top, Math.min(wide, x + w - u), high, this.pick(crops)); u += wide + 1; }
      }
    }
    this.stream = false;
    for (const who of ['farmer', 'farmer', 'woman', 'child', 'child', 'elder', 'dog', 'cat', 'hen', 'hen', 'hen', 'merchant', 'duck']) {
      this.live(who, x + 2 + this.upto(w - 4), street + this.upto(2));
    }
    // Boats, where there is water by.
    let boats = 4;
    for (let tries = 0; tries < 900 && boats; tries++) {
      const u = x - 12 + this.upto(w + 24), v = y - 12 + this.upto(h + 24), t = world.tile(u, v);
      if (!t || !['shallow', 'lake', 'water'].includes(t.ground)) continue;
      this.stand(u, v, 'boat');
      const shore = WAYS.map(([dx, dy]) => [u + dx, v + dy]).find(([a, b]) => world.open('me', a, b) && !GROUND[world.tile(a, b).ground].wet);
      if (shore) (this.live('fisher', ...shore), boats--);
    }
  }

  // Sets a thing down if nothing is there.
  free(x, y, thing) {
    const t = this.world.tile(x, y);
    if (t && !t.thing && !t.house && !GROUND[t.ground].blocks && (!GROUND[t.ground].wet || thing === 'willow') && !['road', 'street'].includes(t.ground)) this.stand(x, y, thing);
  }

  capital({ x, y, w, h, gate }) {
    // A moat, the wall with its towers, and inside it brick from side to side.
    this.ring(x, y, w, h, 'water');
    this.ring(x + 1, y + 1, w - 2, h - 2, 'water');
    this.fill(x + 2, y + 2, w - 4, h - 4, 'grass');
    const [l, t, r, b] = [x + 4, y + 4, x + w - 5, y + h - 5], mid = x + (w >> 1), cross = y + Math.floor(h * 0.6);
    this.fill(l, t, r - l + 1, b - t + 1, 'plaza');
    this.ring(l, t, r - l + 1, b - t + 1, 'rampart');
    for (const u of [l, r]) for (const v of [t, b]) this.fill(u - 1, v - 1, 3, 3, 'rampart');
    // Two streets cross; each ends in a gate and a bridge.
    this.fill(mid - 1, y + 26, 3, h - 26, 'street');
    this.fill(x, cross, w, 2, 'street');
    for (const v of [cross, cross + 1]) for (const u of [x, x + 1, x + w - 2, x + w - 1]) this.put(u, v, 'bridge');
    for (const u of [mid - 1, mid, mid + 1]) for (const v of [y + h - 2, y + h - 1]) this.put(u, v, 'bridge');
    for (const v of [cross, cross + 1]) for (const u of [l, r]) this.put(u, v, 'street', 'gate');
    for (const u of [mid - 1, mid, mid + 1]) this.put(u, b, 'street', 'gate');
    gate[0] = mid; gate[1] = y + h - 1;
    for (const [u, v] of [[mid - 3, b + 1], [mid + 3, b + 1], [l - 1, cross - 1], [l - 1, cross + 2], [r + 1, cross - 1], [r + 1, cross + 2]]) (this.stand(u, v, 'banner'), this.live('soldier', u + Math.sign(mid - u) * (v > b ? 1 : 0), v + (v > b ? 0 : v < cross ? 1 : -1)));

    // The palace, behind its own red wall.
    const pw = 31, px = mid - 15, py = t + 2, ph = 19;
    this.fill(px, py, pw, ph, 'plaza');
    this.ring(px, py, pw, ph, 'palace');
    for (const u of [mid - 1, mid, mid + 1]) this.put(u, py + ph - 1, 'plaza', 'gate');
    this.hall(px + 6, py + 2, 19, 8, 'gilded', 'throne', ['screen', 'screen', 'lantern', 'lantern']);
    this.live('king', mid, py + 4);
    this.live('queen', mid - 1, py + 4);
    for (let v = py + 5; v < py + 9; v += 2) for (const u of [mid - 2, mid + 2]) this.live('minister', u, v);
    for (const u of [px + 1, px + pw - 6]) this.house('manor', u, py + 11, 5, 6, false, 'gilded');
    for (const [thing, u, v] of [['censer', mid - 3, py + 12], ['censer', mid + 3, py + 12], ['lantern', mid - 4, py + 15], ['lantern', mid + 4, py + 15]]) this.stand(u, v, thing);
    for (const u of [px + 2, px + 4, px + pw - 3, px + pw - 5]) for (const v of [py + 2, py + 5, py + 8]) this.stand(u, v, v === py + 5 ? 'cherry' : 'plum');
    this.ranks('soldier', mid - 8, py + 12, 2, 2);
    this.ranks('soldier', mid + 6, py + 12, 2, 2);

    // The wards: houses in rows, facing south, with trees between.
    const kinds = this.shuffled(['inn', 'inn', 'smithy', 'shop', 'shop', 'healer', 'school', 'weaver', 'barracks', 'manor', 'manor', 'barn']);
    const ward = (x0, y0, x1, y1) => {
      for (let v = y0; v + 6 <= y1; v += 8) for (let u = x0; u + 7 <= x1; u += 9) this.house(kinds.pop() ?? this.pick(['home', 'manor', 'shop']), u, v, 7, 6, false, 'tiles');
      for (let v = y0 - 1; v <= y1; v += 8) for (let u = x0 - 1; u <= x1; u += 9) this.free(u, v, this.pick(['pagodaTree', 'willow', 'osmanthus', 'maple']));
    };
    ward(l + 2, t + 2, px - 1, cross - 1);
    ward(px + pw + 1, t + 2, r - 1, cross - 1);
    ward(l + 2, cross + 3, mid - 3, b - 1);
    // One quarter is the market.
    for (let v = cross + 4; v < b - 1; v += 3) for (let u = mid + 5; u < r - 2; u += 4) {
      this.stand(u, v, 'stall');
      this.stand(u + 1, v, this.pick(['cloth', 'jar', 'wine', 'medicine', 'stall', 'book']));
      if (this.random() < 0.7) this.live('merchant', u, v - 1);
    }
    for (let v = py + ph + 1; v < b; v += 5) for (const u of [mid - 3, mid + 3]) this.free(u, v, 'lantern');
    for (let u = l + 4; u < r; u += 7) this.free(u, cross - 1, 'lantern');
    const crowd = ['woman', 'child', 'elder', 'scholar', 'beggar', 'swordsman', 'monk', 'soldier', 'farmer', 'dog', 'cat', 'merchant'];
    for (let i = 0; i < 44; i++) this.live(this.pick(crowd), i % 2 ? mid - 1 + this.upto(3) : l + 2 + this.upto(r - l - 3), i % 2 ? py + ph + 1 + this.upto(b - py - ph - 2) : cross + this.upto(2));
  }

  monastery({ x, y, w, h, gate }) {
    this.fill(x, y, w, h, 'plaza');
    this.ring(x, y, w, h, 'wall');
    const mid = x + (w >> 1);
    gate[0] = mid;
    for (const u of [mid - 1, mid, mid + 1]) this.put(u, y + h - 1, 'plaza', 'gate');
    this.fill(mid - 1, y + 11, 3, h - 12, 'road');
    this.hall(mid - 8, y + 2, 17, 9, 'gilded', 'buddha', ['incense', 'incense', 'candle', 'candle'], 'palace');
    for (let v = y + 5; v < y + 9; v += 2) for (const u of [mid - 1, mid + 1]) this.stand(u, v, 'mat');
    this.live('monk', mid, y + 4);
    // The bell to the east and the drum to the west, as is right.
    this.stand(mid + 5, y + h - 5, 'bell');
    this.stand(mid - 5, y + h - 5, 'drum');
    this.stand(mid, y + 14, 'censer');
    this.house('cells', x + 2, y + 13, 8, 7);
    this.house('library', x + w - 10, y + 13, 8, 7);
    // The pagoda, and the old trees.
    this.fill(x + w - 7, y + 3, 3, 3, 'gilded', 'pagoda');
    this.fill(x + 3, y + 3, 3, 3, 'gilded', 'pagoda');
    for (let v = y + 22; v < y + h - 2; v += 3) for (const u of [x + 3, x + 6, x + w - 4, x + w - 7]) this.stand(u, v, this.pick(['cypress', 'pine', 'plum']));
    for (const u of [mid - 3, mid + 3]) for (let v = y + 13; v < y + h - 2; v += 5) this.stand(u, v, 'lantern');
    this.ranks('monk', mid - 7, y + 21, 2, 2);
    this.ranks('monk', mid + 5, y + 21, 2, 2);
    this.live('nun', mid - 2, y + 17);
    this.live('swordsman', mid + 2, y + 24);
  }

  shrine({ x, y, w, h, gate }) {
    const mid = x + (w >> 1);
    this.fill(x + 3, y + 1, w - 6, h - 2, 'grass');
    gate[0] = mid; gate[1] = y + h - 1;
    this.fill(mid, y + 9, 1, h - 9, 'road');
    this.hall(mid - 6, y + 2, 13, 7, 'tiles', 'censer', ['incense', 'incense', 'scripture', 'scripture'], 'wall');
    for (const [u, v] of [[mid - 4, y + 12], [mid + 4, y + 12], [mid, y + 11]]) this.stand(u, v, 'censer');
    // A pond on either side: the still and the moving.
    for (const s of [-1, 1]) for (let v = -2; v <= 2; v++) for (let u = -3; u <= 3; u++) {
      if (u * u / 9 + v * v / 4 <= 1.1) this.put(mid + s * 7 + u, y + 17 + v, 'lake', this.random() < 0.35 ? 'lotus' : null);
    }
    for (let u = x + 1; u < x + w - 1; u += 2) (this.free(u, y + 1, 'bamboo'), this.free(u, y + h - 1, this.pick(['osmanthus', 'plum', 'pine'])));
    for (const u of [mid - 2, mid + 2]) for (const v of [y + 10, y + 20]) this.stand(u, v, 'lantern');
    for (const [who, u, v] of [['daoist', mid - 1, y + 5], ['daoist', mid + 2, y + 13], ['daoist', mid - 2, y + 14], ['crane', mid - 3, y + 20], ['crane', mid + 4, y + 13], ['crane', mid + 3, y + 21], ['turtle', mid - 3, y + 15]]) this.live(who, u, v);
  }

  fortress({ x, y, w, h, gate }) {
    this.fill(x, y, w, h, 'plaza');
    for (const d of [0, 1]) this.ring(x + d, y + d, w - 2 * d, h - 2 * d, 'rampart');
    for (const u of [x, x + w - 4]) for (const v of [y, y + h - 4]) this.fill(u, v, 4, 4, 'rampart');
    const mid = x + (w >> 1);
    gate[0] = mid;
    for (const u of [mid - 1, mid, mid + 1]) for (const v of [y + h - 2, y + h - 1]) this.put(u, v, 'street', 'gate');
    this.fill(mid - 1, y + 12, 3, h - 14, 'street');
    this.hall(mid - 7, y + 3, 15, 8, 'tiles', 'throne', ['banner', 'banner', 'sword', 'sword'], 'rampart');
    this.live('general', mid, y + 5);
    // The way down to the cells is in the general's own hall.
    this.dungeon(mid + 5, y + 4);
    for (const u of [x + 4, x + w - 11]) for (const v of [y + 5, y + 13]) this.house('barracks', u, v, 7, 6);
    this.pen(x + 4, y + 21, 9, 6, 'horse', 4);
    this.stand(x + w - 9, y + 22, 'forge');
    this.stand(x + w - 7, y + 22, 'anvil');
    this.live('smith', x + w - 8, y + 23);
    this.ranks('soldier', mid - 6, y + 14, 2, 4);
    this.ranks('soldier', mid + 3, y + 14, 2, 4);
    for (const u of [mid - 3, mid + 3]) for (const [v, thing] of [[y + 12, 'banner'], [y + h - 4, 'fire'], [y + 22, 'banner']]) this.stand(u, v, thing);
  }

  camp({ x, y, w, h, gate }) {
    const mid = x + (w >> 1);
    gate[0] = mid;
    this.fill(x + 1, y + 1, w - 2, h - 2, 'soil');
    this.ring(x, y, w, h, 'palisade');
    for (const u of [mid, mid + 1]) this.put(u, y + h - 1, 'soil', 'gate');
    this.house('den', mid - 4, y + 2, 9, 6);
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
      if (t.ground !== 'mountain' || !world.open('me', x, y + 1) || GROUND[under.ground].wet || !world.open('me', x, y + 2)) continue;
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
    for (let i = 0; i < 16; i++) { const [u, v] = this.pick(dry); this.live(this.pick(['bat', 'bat', 'bat', 'spider', 'rat', 'snake']), x + u, y + v); }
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
    for (const s of [-1, 1]) for (let i = 0; i < 9; i += 2) this.stand(mid + s * 20 - 4 + i, top + 13, this.pick(['chest', 'jar', 'gold', 'jade', 'sword', 'bones']));
    for (const [who, u, v] of [['corpse', 0, 34], ['corpse', -4, 38], ['ghost', 20, 18], ['ghost', -20, 18], ['rat', 1, 13], ['rat', -1, 22]]) this.live(who, mid + u, top + v);
    this.link(x, y, 'steps', mid, top);
    const above = this.sites.at(-1);
    this.sites.push({ ...above, ...area, under: true, see: [mid, top + 18] });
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
    const dear = { mountain: 15, peak: 60, water: 9, lake: 14, shallow: 6, deep: 40, falls: 25, marsh: 3, paddy: 9, field: 9, rock: 2, snow: 1.4, desert: 1.3 };
    for (let i = 0; i < size; i++) {
      const g = GROUNDS[world.ground[i]], t = THING[THINGS[world.thing[i] - 1]];
      const shut = world.house[i] || (GROUND[g].blocks && !(g in dear)) || (t?.blocks && !t.tree && world.thing[i] !== THINGS.indexOf('boulder') + 1);
      cost[i] = shut ? Infinity : (dear[g] ?? 1) + (t ? 0.5 : 0) + 0.7 * chance(world.seed, 74, i);
    }
    // Nobody drives a road through a garden: it goes round, and in by the gate.
    for (const s of this.sites) if (!s.under && s.kind !== 'cave') for (let y = s.y; y < s.y + s.h; y++) for (let x = s.x; x < s.x + s.w; x++) {
      if (!['road', 'street', 'bridge'].includes(GROUNDS[world.ground[y * WIDE + x]])) cost[y * WIDE + x] += 30;
    }
    const from = this.sites.find(s => s.kind === 'capital') ?? this.sites[0];
    if (!from) return;
    const start = from.gate[1] * WIDE + from.gate[0], far = new Float32Array(size).fill(Infinity), back = new Int32Array(size).fill(-1), next = new Heap();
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
    const lay = (x, y) => {
      const t = world.tile(x, y);
      if (!t || t.house || ['road', 'street', 'bridge', 'plaza'].includes(t.ground) || (THING[t.thing] && THING[t.thing].blocks && !THING[t.thing].tree && t.thing !== 'boulder')) return;
      if (GROUND[t.ground].blocks && !GROUND[t.ground].wet && !['mountain', 'peak'].includes(t.ground)) return;
      this.put(x, y, GROUND[t.ground].wet && !['paddy', 'marsh'].includes(t.ground) ? 'bridge' : 'road');
    };
    for (const site of this.sites) {
      if (site.under || site === from) continue;
      const way = [];
      for (let i = site.gate[1] * WIDE + site.gate[0]; i >= 0; i = back[i]) way.push(i);
      // (No road goes over the open sea: an island is an island.)
      if (way.length < 2 || way.filter(i => GROUNDS[world.ground[i]] === 'deep').length > 6) continue;
      for (const i of way) (lay(i % WIDE, Math.floor(i / WIDE)), lay(i % WIDE + 1, Math.floor(i / WIDE)));
    }
  }
}
