// The control: a small honest economy on main's land, after main.js. Goods are
// made where there is a workshop, of what is had from the nearest land, and
// carried on foot to the nearest places. How much is made is the land's doing:
// each place works what grows or lies near it. It keeps what it did.
const CONTROL = {
  // glyph word reading name domain craft material source, then step@fixture>product
  recipes: `
    丝 丝   sī      silk_thread   cloth silk    桑   桑 缫@蚕>丝
    绸 丝绸 sīchóu  silk_cloth    cloth silk    桑   桑 缫@蚕>丝 织@机>丝绸
    布 麻布 mábù    hemp_cloth    cloth weaving 麻   麻 织@机>麻布
    衣 衣服 yīfu    clothes       cloth weaving 麻   麻 织@机>麻布 缝@桌>衣服
    剑 剑   jiàn    sword         metal smith   铁矿 铁 锻@炉>剑
    锄 锄头 chútou  hoe           metal smith   铁矿 铁 锻@炉>锄头
    锅 铁锅 tiěguō  iron_pot      metal smith   铁矿 铁 铸@炉>铁锅
    镜 镜子 jìngzi  bronze_mirror metal smith   铜矿 铜 铸@炉>镜子
    簪 簪   zān     hairpin       metal smith   银   银 锻@炉>簪
    壶 酒壶 jiǔhú   tin_wine_pot  metal smith   锡矿 锡 铸@炉>酒壶
    面 面粉 miànfěn flour         food  bread   小麦 麦 磨@磨>面粉
    饼 烧饼 shāobing baked_cake   food  bread   小麦 麦 磨@磨>面粉 烤@灶>烧饼
    饭 米饭 mǐfàn   cooked_rice   food  rice    稻谷 稻 煮@灶>米饭
    粥 粥   zhōu    millet_gruel  food  millet  小米 粟 煮@灶>粥
    酒 米酒 mǐjiǔ   rice_wine     food  rice    稻谷 稻 酿@坛>米酒
    酱 酱   jiàng   bean_paste    food  beans   豆子 豆 酿@缸>酱
    腐 豆腐 dòufu   bean_curd     food  beans   豆子 豆 磨@磨>豆腐`,
  runs: 20, goods: 9, near: 5000, reach: 30000,
  buyers: ['capital', 'village', 'town', 'harbour', 'fair'],
  kept: new WeakMap(),

  // Reads the recipes, makes a thing of each product, and the rules of all.
  learn() {
    const yields = { ...GROWN }, steps = {};
    this.list = rows(this.recipes).map(([glyph, word, pinyin, en, domain, craft, material, source, ...how]) => {
      const chain = how.map(s => s.split(/[@>]/)), key = `made:${word}`;
      if (!THING[key]) { THING[key] = { key, n: THINGS.length }; THINGS.push(THING[key]); }
      Object.assign(THING[key], { zh: glyph, word, pinyin, en: spaced(en), domain, color: 0xe0c080 });
      yields[material] = [source];
      chain.forEach(([what, at, out], i) => {
        const rule = steps[what] ??= { at: [], makes: [] }, takes = [i ? chain[i - 1][2] : material];
        if (!rule.at.includes(at)) rule.at.push(at);
        if (!rule.makes.some(m => m.out === out && m.in[0] === takes[0])) rule.makes.push({ in: takes, out });
      });
      return { key, word, craft, material, source, chain };
    });
    LEDGER.rules = { yields, steps };
  },

  xy: i => [i % WIDE, Math.floor(i / WIDE)],
  shows: (world, i) => { const t = world.thingAt(i); return t && !t.key.startsWith('made:') ? t.zh : null; },
  // Outward on foot from a tile until `found(j)`: { end, order, back }.
  walk(world, from, found = () => false, reach = this.reach) {
    const back = this.back ??= new Int32Array(WIDE * HIGH), order = [from];
    back.fill(-2);
    back[from] = -1;
    for (const i of order) {
      if (found(i)) return { end: i, order, back };
      if (order.length > reach) break;
      const x = i % WIDE, y = (i - x) / WIDE;
      for (const [dx, dy] of WAYS) { const j = i + dy * WIDE + dx; if (x + dx >= 0 && x + dx < WIDE && y + dy >= 0 && y + dy < DEEP && back[j] === -2 && this.feet[j]) (back[j] = i, order.push(j)); }
    }
    return { end: -1, order, back };
  },
  // The corners of the way back from i to where the walk began.
  way(back, i) {
    const all = [];
    for (; i >= 0; i = back[i]) all.push(i);
    if (all.length > 1) all.pop();  // (what a walk starts from may be a workshop, that nobody stands on)
    return all.filter((j, k) => !k || k === all.length - 1 || all[k - 1] - j !== j - all[k + 1]).map(this.xy);
  },
  // The nearest thing of a word to walk to: [its tile, the way from it].
  nearest(world, from, word) {
    let at = -1;
    const { end, back } = this.walk(world, from, i => { for (const d of [0, 1, -1, WIDE, -WIDE]) if (i + d !== from && Math.abs((i + d) % WIDE - i % WIDE) < 2 && this.shows(world, i + d) === word) return (at = i + d, true); return false; }, this.near);
    return end < 0 ? null : [at, end === from ? [] : this.way(back, end)];
  },
  // How a recipe's thing comes to be at a workshop: a trace, but for its end.
  chain(world, r, shop) {
    const steps = [], routes = [];
    let here = shop;
    for (let k = r.chain.length - 1; k >= 0; k--) {
      const [what, , out] = r.chain[k];
      steps.unshift({ do: what, at: this.xy(here), in: [k ? r.chain[k - 1][2] : r.material], out });
      const from = this.nearest(world, here, k ? r.chain[k - 1][1] : r.source);
      if (!from) return null;
      if (from[1].length) routes.push({ by: 'foot', path: from[1] });
      here = from[0];
    }
    return { materials: [{ word: r.material, at: this.xy(here) }], steps, routes, maker: { at: this.xy(shop) } };
  },
  finish(world, chain, i, way) {
    const [x, y] = this.xy(i), s = world.site(x, y), h = world.places.houses[world.house[i]];
    return { ...chain, routes: [...chain.routes, { by: 'foot', path: way }], owner: h || s ? { at: [x, y], who: s?.zh ?? 'the house' } : null, condition: 'new' };
  },
  free(world, i) { const [x, y] = this.xy(i); return y < DEEP && world.open('me', x, y) && !world.thing[i] && !world.places.links.has(i) && !world.groundAt(i).wet; },
  lay(world, i, key, trace) { world.thing[i] = THING[key].n; this.kept.get(world).set(i, trace); },

  // Takes away what the stock lists set down, and leaves crops and ores.
  clear(world) {
    for (let i = 0; i < world.thing.length; i++) {
      const t = world.thingAt(i);
      if (t && domainOf(t.zh) !== 'other' && !GROWN[t.zh]?.includes(world.groundAt(i).zh)) world.thing[i] = 0;
    }
    // (Goods stop nobody, so that this stays true.)
    this.feet = world.thing.map((_, i) => +world.open('me', i % WIDE, Math.floor(i / WIDE)));
    this.sites = Array(WIDE * DEEP);
    for (const s of world.places.sites) if (!s.under) for (let y = s.y; y < s.y + s.h; y++) for (let x = s.x; x < s.x + s.w; x++) this.sites[y * WIDE + x] ??= s;
  },
  settle(world) {
    this.kept.set(world, new Map());
    this.clear(world);
    const { sites } = world.places, city = sites[0], all = world.joined(...city.gate), shops = {};
    for (let i = WIDE; i < WIDE * (DEEP - 1); i++) if (world.house[i] && world.thing[i] && [1, -1, WIDE, -WIDE].some(d => all[i + d])) (shops[world.thingAt(i).zh] ??= []).push(i);
    this.list.forEach((r, n) => {
      const fit = (shops[r.chain.at(-1)[1]] ?? []).map(i => [chance(world.seed, 900 + n, i), i]).sort((a, b) => a[0] - b[0]);
      const done = new Set();
      for (const [, shop] of fit) {
        const where = this.sites[shop] ?? world.house[shop];
        if (done.has(where) || done.size >= this.runs) continue;
        const chain = this.chain(world, r, shop);
        if (!chain) continue;
        done.add(where);
        this.carry(world, r, shop, chain, n);
      }
    });
  },
  // A third stays by the workshop, and the rest goes to the two nearest places.
  carry(world, r, shop, chain, n) {
    const { order, back } = this.walk(world, shop), near = [], home = this.sites[shop];
    const by = new Map();
    for (const i of order) {
      if (!this.free(world, i)) continue;
      if (near.length < 12) near.push(i);
      const s = this.sites[i];
      if (!s || s === home || !this.buyers.includes(s.kind)) continue;
      if (!by.has(s)) { if (by.size === 2) continue; by.set(s, []); }
      by.get(s).push(i);
      if (by.size === 2 && [...by.values()].every(tiles => tiles.length > 60)) break;
    }
    [near, ...by.values()].forEach((tiles, k) => {
      for (let m = 0; m < this.goods / 3 && tiles.length; m++) {
        const [i] = tiles.splice(Math.floor(chance(world.seed, 950 + n, shop, 10 * k + m) * Math.min(tiles.length, 200)), 1);
        this.lay(world, i, r.key, this.finish(world, chain, i, this.way(back, i)));
      }
    });
  },
};
LEDGER.trace = function (world, i) { return CONTROL.kept.get(world).get(i) ?? this.grown(world, i); };
// A place is known for what is most made there.
{
  const plain = LEDGER.places;
  LEDGER.places = function (world) {
    const places = plain.call(this, world), made = new Map();
    for (const [, t] of CONTROL.kept.get(world)) {
      const craft = CONTROL.list.find(r => r.word === t.steps?.at(-1)?.out)?.craft, site = t.maker && world.places.sites.indexOf(world.site(...t.maker.at));
      if (craft && site >= 0) { const n = made.get(site) ?? made.set(site, {}).get(site); n[craft] = (n[craft] ?? 0) + 1; }
    }
    for (const p of places) if (CONTROL.buyers.includes(p.kind.split(' ').at(-1))) p.kind = 'market';
    for (const [site, n] of made) places[site].kind = `${Object.entries(n).sort((a, b) => b[1] - a[1])[0][0]} place`;
    return places;
  };
  const wild = World.prototype.wild;
  World.prototype.wild = function () { wild.call(this); CONTROL.settle(this); };
}
CONTROL.learn();
