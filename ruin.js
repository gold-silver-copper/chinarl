// What time, war and fire do to a place, and the places that are left: it is
// built whole first, and then undone.

const Ruins = {
  // Unmakes what stands in a rectangle. `burnt` leaves ash, else green comes
  // back; the worst of it is in the middle or on one side, never even.
  undo({ x, y, w, h }, burnt) {
    const { world } = this, seed = world.seed + 7 * x + y, fallen = new Set();
    const harm = (u, v) => 0.5 + 0.5 * noise(seed, 91, u / 9, v / 9, 2) + 0.12 * (chance(seed, 92, u, v) - 0.5);
    // A house that has lost a wall has lost its roof.
    for (let v = y; v < y + h; v++) for (let u = x; u < x + w; u++) { const t = world.tile(u, v); if (t.house && harm(u, v) > 0.42) fallen.add(t.house); }
    for (let v = y; v < y + h; v++) for (let u = x; u < x + w; u++) {
      const i = v * WIDE + u, t = world.tile(u, v), much = harm(u, v), c = chance(seed, 93, u, v);
      if (t.house && !fallen.has(t.house)) continue;
      if (t.house) (world.house[i] = 0, world.slope[i] = 0, world.tall[i] = 0);
      const built = ['wall', 'palace', 'rampart', 'earth', 'palisade', 'frieze', 'logs', 'masonry', 'wattle'].includes(t.ground), floor = ['floor', 'plaza', 'slab', 'mosaic', 'brocade', 'terrace', 'stairs', 'array', 'street', 'gallery', 'road', 'field', 'paddy'].includes(t.ground);
      if (built && much > 0.5) this.world.put(u, v, burnt ? (c < 0.5 ? 'char' : 'rubble') : 'rubble', c < 0.1 ? 'shards' : null, world.house[i]);
      else if (floor && much > 0.4 + 0.2 * c) this.world.put(u, v, burnt ? (c < 0.55 ? 'ash' : 'char') : c < 0.7 ? 'waste' : 'moss', null, world.house[i]);
      else if (floor && t.thing && THING[t.thing].blocks && c < 0.5) world.put(u, v, undefined, null);
      else continue;
      const d = chance(seed, 94, u, v);
      if (burnt) { if (d < 0.1) this.set(u, v, d < 0.02 ? 'embers' : d < 0.05 ? 'shards' : d < 0.075 ? 'rusted' : 'bones'); }
      else if (d < 0.34) this.set(u, v, d < 0.09 ? 'vine' : d < 0.15 ? 'wormwood' : d < 0.2 ? 'fern' : d < 0.24 ? 'shards' : d < 0.26 ? 'rusted' : this.pick(['paulownia', 'elm', 'pine', 'dead']));
    }
    // Nobody lives here any more, but for what likes it so.
    world.actors = world.actors.filter(a => a.x < x || a.y < y || a.x >= x + w || a.y >= y + h || !(world.at.delete(a.y * WIDE + a.x), true));
    for (let i = 0; i < 3; i++) this.live(this.among('ruin'), x + this.upto(w), y + this.upto(h));
    for (const who of burnt ? ['crow', 'crow', 'crow', 'rat', 'beggar'] : ['fox', 'snake', 'owl', 'crow', 'ghost', 'toad', 'hedgehog', 'butterfly']) this.live(who, x + this.upto(w), y + this.upto(h));
  },

  // A place that was: a village, a shrine or a monastery, long since.
  ruins(site) {
    const was = this.pick(['village', 'monastery', 'village', 'fortress']), burnt = this.random() < 0.4;
    if (was === 'fortress') {
      const form = FORMS[this.pick(['star', 'octagon', 'square'])];
      this.each(site, (x, y, dx, dy, u, v) => { const r = form(u, v); if (r <= 1) this.put(x, y, r > 0.84 && !(Math.abs(dx) < 2 && dy > 0) ? 'rampart' : 'plaza'); });
      this.pack(site, (x, y) => form((x - site.mx) / (site.w / 2), (y - site.my) / (site.h / 2)) < 0.8, () => false, [[9, 6, 'hall'], [7, 6, 'hall']], () => 'barracks', 6);
    } else this[was](site);
    this.paint = 0;
    this.stream = false;
    site.plan = burnt ? 'burnt' : 'overgrown';
    // (What it lived by, another may.)
    this.trades.delete(site.trade);
    delete site.trade;
    this.undo(site, burnt);
  },

  // Two hosts met here. Their dead lie thickest along two lines.
  battlefield(site) {
    const { mx, my, w } = site, a = this.random() * Math.PI, [cos, sin] = [Math.cos(a), Math.sin(a)];
    site.plan = 'battlefield';
    this.each(site, (x, y, dx, dy) => {
      const across = dx * cos + dy * sin, along = dy * cos - dx * sin, thick = Math.exp(-((Math.abs(across) - 5) ** 2) / 9) * (Math.abs(along) < w * 0.45 ? 1 : 0.2), c = chance(this.world.seed, 95, x, y);
      if (c < thick * 0.5) this.put(x, y, c < thick * 0.2 ? 'char' : 'waste');
      const d = chance(this.world.seed, 96, x, y);
      if (d < thick * 0.42) this.set(x, y, ['bones', 'skull', 'halberd', 'spear', 'shield', 'armour', 'helmet', 'rusted', 'bones', 'sword', 'banner'][Math.floor(d / (thick * 0.42) * 11)]);
    });
    this.set(mx, my, 'stele');
    for (let i = 0; i < 9; i++) this.live(this.pick(['crow', 'crow', 'crow', 'ghost', 'wolf']), mx - 9 + this.upto(19), my - 7 + this.upto(15));
  },
};
Object.assign(Places.prototype, Ruins);
