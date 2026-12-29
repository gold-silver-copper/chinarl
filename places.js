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
const KINDS = {
  capital: ['京城', 'Capital'], village: ['村', 'Village'], monastery: ['寺', 'Monastery'], shrine: ['观', 'Daoist Temple'], sect: ['宗', 'Sect'], cult: ['教', 'Cult'],
  fortress: ['关', 'Fortress'], camp: ['寨', 'Stronghold'], tombs: ['陵', 'Tombs'], cave: ['洞', 'Cavern'],
};

class Places extends Builder {
  constructor(world, land) {
    super(world, land);
    Object.assign(this, { sites: [], links: new Map(), below: 0, mazes: this.upto(2) });
    this.names = this.shuffled(NAMES);
    // The plans go round, so that no two neighbours are built alike.
    this.plans = Object.fromEntries(Object.entries({
      // (Great figures want dry ground; by the water there are streets and steps.)
      onDry: ['spiral', 'wheel', 'tulou'], byWater: ['terraces', 'street', 'spiral', 'street', 'spiral'], monastery: ['mandala', 'stupa', 'axis'], sect: ['array', 'blades'],
    }).map(([kind, list]) => [kind, this.shuffled(list)]));
    // Counts over any rectangle at once, of what cannot be built on and of
    // what a place wants near it.
    const of = (...names) => names.map(n => GROUNDS.indexOf(n));
    const damp = GROUNDS.filter(g => GROUND[g].wet && g !== 'marsh').map(g => GROUNDS.indexOf(g));
    const kinds = { damp, high: of('mountain', 'peak'), water: of('water', 'lake', 'shallow'), sea: of('deep'), snow: of('snow'), dry: of('desert', 'steppe') };
    this.sums = Object.fromEntries(Object.entries(kinds).map(([name, list]) => [name, this.summed(i => list.includes(world.ground[i]))]));
    this.sums.wood = this.summed(i => THING[THINGS[world.thing[i] - 1]]?.tree);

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
    this.caves(5);
    this.roads();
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
    this[kind]?.(site);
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
      this.raise({ kind: 'hall', x: mx - 7, y: my - 7, w: 15, h: 15, plan: plan === 'rings' ? 'round' : 'octagon', ways: 4, wide: 3, roof: 'gilded', wall: 'palace', tiers: true, floor: (a, b) => this.inlay(style, a, b), has: ['lantern', 'lantern', 'screen', 'screen'], who: ['king', 'queen', 'minister', 'minister', 'minister', 'minister'] });
      this.set(mx, my - 3, 'throne');
    } else {
      const deep = foot - top, first = Math.min(13, Math.floor(deep * 0.55));
      this.raise({ kind: 'hall', x: mx - 9, y: my + top + 2, w: 19, h: first, plan: first >= 11 ? 'gong' : 'hall', wide: 3, roof: 'gilded', wall: 'palace', back: 'throne', floor: (a, b) => this.inlay(style, a, b), has: ['screen', 'screen', 'lantern', 'lantern', 'lantern'], who: [] });
      const [kx, ky] = this.heart ?? [mx, my + top + 3];
      for (const [who, a, b] of [['king', 0, 1], ['queen', -1, 1], ['minister', -2, 3], ['minister', 2, 3], ['minister', -2, 5], ['minister', 2, 5]]) this.live(who, kx + a, ky + b);
      for (const s of [-1, 1]) this.raise({ kind: 'manor', x: mx + s * 12 - 2, y: my + top + first - 2, w: 5, h: 7, roof: 'gilded', wall: 'palace', side: s < 0 ? 'e' : 'w' });
      for (const s of [-1, 1]) for (const [thing, a, b] of [['censer', 3, 4], ['lantern', 5, 2], ['plum', 14, first + 7], ['cherry', 12, 3], ['plum', 14, 3]]) this.set(mx + s * a, my + top + 1 + (b > 6 ? b : first + b), thing);
      this.ranks('soldier', mx - 8, my + foot - 4, 2, 2);
      this.ranks('soldier', mx + 6, my + foot - 4, 2, 2);
    }

    this.throne = this.world.actors.filter(p => p.who === 'king').map(p => [p.x, p.y])[0] ?? [mx, my];
    // The wards: the ground between the streets, divided among its houses.
    const inside = (x, y) => {
      const dx = x - mx, dy = y - my;
      return form(dx / (w / 2), dy / (h / 2)) < 0.79 && !street(dx, dy) && !canal(dx) && !inPalace(dx + Math.sign(-dx), dy) && !inPalace(dx, dy - 1) && !inPalace(dx, dy);
    };
    // One corner of the crossing is the market.
    const market = (x, y) => x - mx > 2 && x - mx < 12 && y - my > (centred ? R * 0.44 : 1) && y - my < (centred ? R * 0.44 : 1) + 11;
    const kinds = this.shuffled(['inn', 'inn', 'smithy', 'shop', 'shop', 'healer', 'school', 'weaver', 'barracks', 'barracks', 'manor', 'manor', 'barn', 'shop']);
    const sizes = [[13, 12, 'court'], [11, 9, 'wings'], [9, 7, 'hall'], [9, 6, 'hall'], [7, 7, 'octagon'], [7, 6, 'hall'], [6, 5, 'hall'], [5, 5, 'octagon']];
    this.pack(site, (x, y) => inside(x, y) && !market(x, y), (x, y) => street(x - mx, y - my), sizes, () => kinds.pop() ?? this.pick(['home', 'home', 'manor', 'shop']), 60, { roof: 'tiles' });
    this.each(site, (x, y, dx, dy) => {
      const t = this.world.tile(x, y);
      if (t.thing || t.house) return;
      const c = chance(this.world.seed, 60, x, y);
      if (t.ground === 'plaza' && market(x, y)) {
        if (dx % 3 === 0 && dy % 3 === 0) { this.set(x, y, this.pick(['stall', 'stall', 'cloth', 'jar', 'medicine', 'book'])); if (c < 0.7) this.live('merchant', x, y - 1); }
      } else if (t.ground === 'plaza' && c < 0.13) this.set(x, y, this.pick(['pagodaTree', 'willow', 'osmanthus', 'cherry', 'maple']));
      else if (t.ground === 'street' && (Math.abs(dx) === 1) !== (Math.abs(dy) === 1) && (dx + dy) % 9 === 0) this.set(x, y, 'lantern');
      else if (t.ground === 'water' && c < 0.05) this.stand(x, y, 'boat');
    });
    for (const [a, b] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) for (const s of [-2, 2]) {
      const [x, y] = [mx + Math.round(a * w * 0.455) + b * s, my + Math.round(b * h * 0.455) + a * s];
      (this.set(x, y, 'banner'), this.live('soldier', x - a + (b ? -Math.sign(s) : 0), y - b + (a ? -Math.sign(s) : 0)));
    }
    const crowd = ['woman', 'child', 'elder', 'scholar', 'beggar', 'swordsman', 'monk', 'soldier', 'farmer', 'dog', 'cat', 'merchant', 'daoist'];
    for (let i = 0; i < 900 && crowd.length && this.world.actors.length < 160; i++) {
      const x = site.x + this.upto(w), y = site.y + this.upto(h);
      if (this.world.tile(x, y).ground === 'street') this.live(this.pick(crowd), x, y);
    }
  }

  // ------------------------------------------------------- the villages

  village(site) {
    const { x, y, w, h, mx, my, gate } = site, { land, world } = this, here = my * WIDE + mx;
    const warm = land.warmth[here], dry = ['desert', 'steppe'].includes(GROUNDS[world.ground[here]]), cold = GROUNDS[world.ground[here]] === 'snow';
    let wet = 0;
    this.each(site, (u, v) => { if (GROUND[world.tile(u, v).ground].wet) wet++; });
    const plan = site.plan = dry ? 'yurts' : this.turn(wet < 70 ? 'onDry' : 'byWater'), base = cold ? 'snow' : dry ? 'steppe' : 'grass';
    this.stream = true;
    // The land is cleared only about the houses, and unevenly: beyond, it stays
    // as it was.
    const cleared = (u, v, reach) => Math.hypot(u - mx, v - my) < reach * (0.8 + 0.42 * noise(world.seed, 63, u / 11, v / 11, 2));
    this.each(site, (u, v) => { const t = world.tile(u, v); if (cleared(u, v, w * 0.5) && !['steppe', 'desert', 'moss', 'grass', 'snow', 'sand'].includes(t.ground)) this.put(u, v, base, t.thing); });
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

    const kinds = this.shuffled(['inn', 'smithy', 'shop', 'healer', 'school', 'weaver', 'barn']), kind = () => kinds.pop() ?? this.pick(['home', 'home', 'home', 'manor']);
    const crops = cold ? ['wheat', 'greens'] : dry ? ['melon', 'hemp', 'wheat'] : warm > 0.55 ? ['rice', 'rice', 'tea', 'mulberry', 'greens'] : ['wheat', 'greens', 'rice', 'peach', 'apricot', 'melon'];
    const stock = cold ? ['sheep', 'horse', 'pig'] : dry ? ['camel', 'sheep', 'horse'] : ['ox', 'pig', 'sheep', 'horse'];
    const on = (u, v) => world.tile(u, v)?.house || ['road', 'bridge'].includes(world.tile(u, v)?.ground);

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
      const far = plan === 'street' || plan === 'terraces' ? (dx, dy) => Math.abs(dy) < 10 && Math.abs(dx) < w / 2 - 1 : (dx, dy) => Math.hypot(dx, dy) < 19.5 && Math.hypot(dx, dy) > 4.5;
      // (Trees give way to houses.)
      this.pack({ x: x + 1, y: y + 1, w: w - 2, h: h - 2 }, (u, v) => far(u - mx, v - my) && !street(u - mx, v - my), (u, v) => street(u - mx, v - my),
        [[9, 6, 'hall'], [7, 6, 'hall'], [7, 5, 'hall'], [9, 8, 'wings'], [7, 7, 'octagon'], [6, 7, 'hall'], [6, 5, 'hall'], [5, 5, 'octagon']], kind, plan === 'terraces' ? 8 : 15);
      this.set(mx + 3, my - 1, 'well');
    }

    // (The lie of the land, with its small bumps smoothed away.)
    const slope = i => {
      let sum = 0;
      for (let b = -4; b <= 4; b += 2) for (let a = -4; a <= 4; a += 2) sum += land.height[clamp(i + b * WIDE + a, 0, WIDE * DEEP - 1)];
      return sum / 25 * 17 + 2.4 * noise(world.seed, 61, (i % WIDE) / 22, Math.floor(i / WIDE) / 22, 1);
    };
    // The fields. On a hillside each step of them follows the slope.
    if (plan === 'terraces') this.each({ x: x - 14, y: y - 14, w: w + 28, h: h + 28 }, (u, v) => {
      const t = world.tile(u, v);
      if (!t || t.house || on(u, v) || GROUND[t.ground].blocks || GROUND[t.ground].wet || (Math.abs(v - my) < 10 && Math.abs(u - mx) < w / 2) || !cleared(u, v, w * 0.82)) return;
      const step = i => Math.floor(slope(i)), i = v * WIDE + u;
      const bank = step(i) !== step(i + 1) || step(i) !== step(i + WIDE);
      this.put(u, v, bank ? 'soil' : cold ? 'field' : 'paddy', bank || this.random() > 0.5 ? null : cold ? 'wheat' : 'rice');
    });
    else for (let v = y; v < y + h; v += 7) for (let u = x; u < x + w; u++) {
      const [wide, high] = [11, 6];
      let ok = u + wide <= x + w && v + high <= y + h;
      for (let b = v - 1; ok && b <= v + high; b++) for (let a = u - 1; ok && a <= u + wide; a++) if (on(a, b) || GROUND[world.tile(a, b)?.ground]?.wet || (Math.hypot(a - mx, b - my) < (plan === 'yurts' ? 17 : 8))) ok = false;
      if (!ok) continue;
      if (this.random() < 0.35) this.pen(u, v, 9, high, this.pick(stock), 3);
      else this.field(u, v, wide, high, this.pick(crops));
      u += wide;
    }
    this.stream = false;
    this.each(site, (u, v, dx, dy) => {
      if (!['road', 'bridge'].includes(world.tile(u, v).ground)) return;
      if ((dx * 3 + dy * 5) % 17 === 0) for (const [a, b] of this.shuffled(WAYS)) if (!on(u + a, v + b) && this.set(u + a, v + b, 'lantern')) break;
    });
    const folk = ['farmer', 'farmer', 'woman', 'woman', 'child', 'child', 'elder', 'dog', 'cat', 'hen', 'hen', 'hen', 'merchant', 'duck', 'scholar'];
    for (let i = 0; i < 400 && folk.length; i++) { const u = x + this.upto(w), v = y + this.upto(h); if (on(u, v) && !world.tile(u, v).house && this.live(folk.at(-1), u, v)) folk.pop(); }
    // Boats, where there is water by.
    let boats = 4;
    for (let tries = 0; tries < 900 && boats; tries++) {
      const u = x - 12 + this.upto(w + 24), v = y - 12 + this.upto(h + 24), t = world.tile(u, v);
      if (!t || t.thing || !['shallow', 'lake', 'water'].includes(t.ground)) continue;
      const shore = WAYS.map(([dx, dy]) => [u + dx, v + dy]).find(([a, b]) => world.open('me', a, b) && !GROUND[world.tile(a, b).ground].wet);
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
      else this.put(x, y, axis ? 'slab' : r > 0.8 ? 'grass' : this.inlay(style, dx, dy));
    });
    if (plan === 'axis') {
      // Three halls on one line, each greater than the last.
      const halls = [[9, 5, h - 12], [13, 7, Math.floor(h * 0.42)], [19, 9, 4]];
      halls.forEach(([bw, bh, down], i) => this.raise({ kind: 'hall', x: mx - (bw >> 1), y: site.y + down, w: bw, h: bh, wide: 3, roof: 'gilded', wall: 'palace', back: i ? 'buddha' : 'bell', has: i ? ['incense', 'incense', 'candle', 'candle', 'mat', 'mat', 'mat'] : ['drum'], who: ['monk'], doors: i < 2 ? [[bw >> 1, bh - 1], [bw >> 1, 0]] : undefined }));
      for (const s of [-1, 1]) {
        for (const [kind, down] of [['cells', 9], ['library', Math.floor(h * 0.6)]]) this.raise({ kind, x: mx + s * Math.floor(R * 0.72) - 3, y: site.y + down, w: 7, h: 9, side: s < 0 ? 'e' : 'w', roof: 'gilded', wall: 'palace' });
        this.raise({ kind: 'pagoda', x: mx + s * Math.floor(R * 0.72) - 3, y: site.y + h - 10, w: 7, h: 7, plan: 'octagon', roof: 'gilded', wall: 'palace', tiers: true, back: 'buddha', has: ['candle'], who: [] });
      }
    } else {
      // The tower in the middle, open to the four quarters.
      const size = plan === 'stupa' ? 15 : 13;
      this.raise({ kind: 'hall', x: mx - (size >> 1), y: my - (size >> 1), w: size, h: size, plan: plan === 'stupa' ? 'round' : this.pick(['cross', 'octagon']), ways: 4, wide: 3, roof: 'gilded', wall: 'palace', tiers: true, back: 'buddha', floor: (a, b) => this.inlay(style, a, b), has: ['incense', 'candle', 'candle', 'incense'], who: ['monk', 'monk', 'nun'] });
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
    this.raise({ kind: 'hall', x: mx - 8, y: y + 1, w: 17, h: 8, wide: 3, roof: 'gilded', wall: 'palace', back: 'censer', has: ['incense', 'incense', 'scripture', 'scripture', 'medicine', 'mat', 'mat'], who: ['daoist', 'daoist'], floor: (a, b) => this.inlay(style, a, b) });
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

  // ------------------------------------------------------- the strong places

  fortress(site) {
    const { mx, my, w, h } = site, plan = this.pick(['star', 'octagon', 'square']), form = FORMS[plan], R = w / 2;
    site.plan = plan === 'star' ? 'star' : null;
    this.each(site, (x, y, dx, dy, u, v) => {
      const r = form(u, v), gate = Math.abs(dx) <= 1 && dy > 0;
      if (r > 1) return;
      this.put(x, y, r > 0.86 ? (gate ? 'street' : 'rampart') : gate ? 'street' : 'plaza', gate && r > 0.94 ? 'gate' : null);
    });
    this.raise({ kind: 'hall', x: mx - 7, y: my - 9, w: 15, h: 9, wide: 3, roof: 'tiles', wall: 'rampart', back: 'throne', has: ['banner', 'banner', 'sword', 'sword', 'table'], who: ['general'] });
    // The way down to the cells is in the general's own hall.
    const [gx, gy] = this.heart;
    this.dungeon(gx + 5, gy);
    const street = (x, y) => Math.abs(x - mx) <= 1 && y > my, kinds = this.shuffled(['smithy', 'inn', 'barn', 'healer']);
    const free = (x, y) => form((x - mx) / R, (y - my) / R) < 0.83 && !street(x, y) && !(Math.abs(x - mx) < 10 && y > my - 11 && y < my + 9);
    this.pack(site, free, street, [[9, 6, 'hall'], [7, 6, 'hall'], [7, 7, 'octagon'], [5, 5, 'octagon']], () => kinds.pop() ?? 'barracks', 14);
    this.ranks('soldier', mx - 8, my + 2, 3, 3);
    this.ranks('soldier', mx + 4, my + 2, 3, 3);
    for (const s of [-1, 1]) for (const [thing, a, b] of [['banner', 3, 1], ['banner', 3, 8], ['fire', 9, 8]]) this.set(mx + s * a, my + b, thing);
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
    for (const s of [-1, 1]) for (let i = 0; i < 9; i += 2) this.stand(mid + s * 20 - 4 + i, top + 13, this.pick(['chest', 'jar', 'gold', 'jade', 'sword', 'bones']));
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
      if (c < 0.6) this.stand(u, v, c < 0.12 ? 'gold' : c < 0.22 ? 'chest' : c < 0.32 ? 'jade' : c < 0.45 ? 'bones' : 'candle');
      else if (c < 0.7) this.live(this.pick(['corpse', 'rat', 'spider']), u, v);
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
    const { back } = this.spread(from.gate[1] * WIDE + from.gate[0], cost);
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
      const g = GROUNDS[world.ground[i]], y = Math.floor(i / WIDE);
      cost[i] = 1 + 9 * (1 - smoothstep(land.sea, land.top, land.height[i])) + 0.12 * Math.abs(y - DEEP * 0.3) + (GROUND[g].wet ? (g === 'deep' ? 90 : 7) : 0) + (world.house[i] ? 90 : 0) + (['road', 'street', 'bridge'].includes(g) ? 28 : 0);
    }
    for (const s of this.sites) if (!s.under) for (let y = Math.max(s.y - 2, 0); y < Math.min(s.y + s.h + 2, DEEP); y++) for (let x = Math.max(s.x - 2, 0); x < Math.min(s.x + s.w + 2, WIDE); x++) cost[y * WIDE + x] = 400;
    const start = Math.floor(DEEP * 0.3) * WIDE + 3;
    let end = Math.floor(DEEP * 0.3) * WIDE + WIDE - 4;
    while (GROUND[GROUNDS[world.ground[end]]].wet && end % WIDE > WIDE / 2) end--;
    this.paint = this.world.styles.push({ school: 'wall', colors: { rampart: [0xa8946c, 0xd0bc90], tiles: [0x7c6448, 0xa48860] } }) - 1;
    const { back } = this.spread(start, cost), way = [];
    for (let i = end; i >= 0; i = back[i]) way.push(i);
    const lay = (x, y) => {
      const t = world.tile(x, y);
      if (!t || t.house || GROUND[t.ground].wet || t.ground === 'bridge') return;
      if (['road', 'street'].includes(t.ground)) this.put(x, y, 'street', 'gate');
      else this.put(x, y, 'rampart');
    };
    way.forEach((i, n) => {
      const x = i % WIDE, y = Math.floor(i / WIDE);
      for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1]]) lay(x + a, y + b);
      if (n % 22 !== 11) return;
      const clear = [-2, -1, 0, 1, 2].every(b => [-2, -1, 0, 1, 2].every(a => { const t = world.tile(x + a, y + b); return t && !t.house && !GROUND[t.ground].wet && !['road', 'street', 'bridge'].includes(t.ground); }));
      if (clear) this.raise({ kind: 'tower', x: x - 2, y: y - 2, w: 5, h: 5, wall: 'rampart', has: ['banner', 'chest'], who: ['soldier'], roof: 'tiles', tiers: true });
    });
    this.paint = 0;
    // (Where it is seen best: a tower of it among the mountains.)
    const towers = this.houses.filter(t => t?.kind === 'tower').sort((a, b) => this.sum('high', b.x - 12, b.y - 8, 29, 21) - this.sum('high', a.x - 12, a.y - 8, 29, 21));
    if (towers[0]) this.tower = [towers[0].x + 2, towers[0].y + 2];
  }
}
