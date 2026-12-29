// The land shows itself until it is played: a drift over one place after
// another, each at the hour and in the weather that suit it.

const STEP = 0.2;   // seconds a step takes
const STAY = 8;     // seconds at each place

// The sky: `night` is 0 at noon, 0.5 at dusk, 1 at midnight; `rain` and `snow`
// fall, and `fog` lies, from 0 to 1; `under` the ground there is none: it is
// 'cave' or 'tomb' there.
const FAIR = { night: 0, rain: 0, snow: 0, fog: 0, under: null };

const beneath = (world, x, y) => ({ ...FAIR, night: 1, under: world.site(x, y)?.kind === 'cave' ? 'cave' : 'tomb' });

// The sky of a game being played: a day is six hundred turns.
function turning(world) {
  const day = world.turn / 600, wet = Math.sin(day * 11) * Math.sin(day * 4.7 + 1);
  if (world.under(world.me.y)) return beneath(world, world.me.x, world.me.y);
  // Fog comes up at daybreak, more by the water.
  const time = day % 1, i = world.me.y * WIDE + world.me.x, fog = smoothstep(0.7, 0.78, time) * (1 - smoothstep(0.84, 0.92, time)) * (world.land.toWater[i] < 9 ? 1 : 0.45);
  const fall = clamp((wet - 0.45) * 5, 0, 1), cold = world.land.warmth[world.me.y * WIDE + world.me.x] < 0.24;
  return { ...FAIR, night: 0.5 - 0.5 * Math.cos(day * 2 * Math.PI), rain: cold ? 0 : fall, snow: cold ? fall : 0, fog: fog * (1 - fall) };
}

const hour = ({ night, rain, snow, fog, under }) => {
  if (under) return ['地下', 'Underground'];
  const [zh, en] = night < 0.25 ? ['午时', 'Noon'] : night < 0.75 ? ['酉时', 'Dusk'] : ['子时', 'Midnight'];
  const [falls, what] = rain > 0.3 ? ['雨', 'rain'] : snow > 0.3 ? ['雪', 'snow'] : fog > 0.3 ? ['雾', 'fog'] : ['晴', 'clear'];
  return [`${zh} · ${falls}`, `${en}, ${what}`];
};

// Where to look: the built places, and between them the finest of each kind
// of country.
function sights(world) {
  const size = [24, 16], best = {};
  const kinds = {
    maple: [t => t.thing === 'maple', 'dusk'], bamboo: [t => t.thing === 'bamboo', 'rain'], blossom: [t => ['cherry', 'peach', 'plum'].includes(t.thing), 'noon'],
    desert: [t => t.ground === 'desert', 'dusk'], taiga: [t => t.ground === 'snow' && THING[t.thing]?.tree, 'snow'], falls: [t => t.ground === 'falls' ? 6 : 0, 'noon'],
    lake: [t => t.thing === 'lotus' ? 2 : ['lake', 'grass'].includes(t.ground) ? 0.4 : 0, 'mist'], coast: [t => t.thing === 'coconut' ? 5 : t.ground === 'beach' ? 1 : 0, 'noon'],
    karst: [t => t.ground === 'karst', 'mist'], reef: [t => t.thing === '珊' ? 2 : t.ground === 'reef', 'noon'], alpine: [t => t.ground === 'alpine', 'noon'], tundra: [t => t.ground === 'tundra', 'snow'], loess: [t => ['loess', 'gully'].includes(t.ground), 'dusk'], glacier: [t => t.ground === 'glacier', 'noon'],
    steppe: [t => t.ground === 'steppe', 'noon'], jungle: [t => ['banyan', 'lychee', 'banana', '桫', '槟', 'palm'].includes(t.thing), 'rain'], tidal: [t => t.ground === 'tidal' ? 2 : 0, 'dusk'],
    ore: [t => THING[t.thing]?.ore ? 3 : 0, 'noon'],
  };
  for (let y = 0; y + size[1] < DEEP; y += 8) for (let x = 0; x + size[0] < WIDE; x += 8) {
    const sum = {};
    for (let v = 0; v < size[1]; v += 1) for (let u = 0; u < size[0]; u += 2) {
      const t = world.tile(x + u, y + v);
      for (const k in kinds) sum[k] = (sum[k] ?? 0) + Number(kinds[k][0](t));
    }
    for (const k in kinds) if (!best[k] || sum[k] > best[k].good) best[k] = { good: sum[k], at: [x + 12, y + 8], when: kinds[k][1] };
  }
  const wild = Object.values(best).filter(b => b.good > 20);
  const hours = { sect: 'night', cult: 'night', academy: 'noon', altar: 'dusk', mine: 'noon', ruins: 'dusk', battlefield: 'dusk', hermitage: 'rain', mill: 'mist', town: 'noon', stud: 'noon', orchard: 'noon', steles: 'mist', teahill: 'noon', waterfort: 'dusk', garden: 'mist', harbour: 'noon', grotto: 'dusk', observatory: 'night', caravanserai: 'dusk', lodge: 'snow', bath: 'night', post: 'dusk', capital: 'noon', village: 'noon', monastery: 'night', shrine: 'dusk', fortress: 'dusk', camp: 'night', tombs: 'night', cave: 'under' };
  const built = [];
  for (const kind of ['sect', 'capital', 'village', 'monastery', 'shrine', 'cult', 'academy', 'fortress', 'ruins', 'altar', 'mine', 'mill', 'camp', 'hermitage', 'battlefield', 'town', 'stud', 'orchard', 'steles', 'teahill', 'waterfort', ...Object.keys(NOOKS), 'garden', 'harbour', 'grotto', 'observatory', 'caravanserai', 'bath', 'lodge', 'tombs', 'post']) {
    for (const s of world.places.sites.filter(s => s.kind === kind)) {
      const at = s.see ?? [s.mx, s.my];
      // (What is built to a figure is first seen from far enough to see it.)
      built.push({ at, when: s.under ? 'under' : hours[kind] ?? NOOKS[kind].hour, far: !s.under && !(kind in NOOKS) && !['camp', 'tombs', 'mill', 'hermitage', 'post', 'mine', 'lodge', 'bath', 'grotto', 'caravanserai', 'stud', 'orchard', 'steles', 'teahill', 'waterfort'].includes(kind) });
    }
  }
  for (const s of world.places.sites.filter(s => s.kind === 'cave' && s.under)) built.push({ at: s.see, when: 'under' });
  // The great city is seen twice: by day, and with its lamps lit.
  const city = built.find(b => world.site(...b.at)?.kind === 'capital');
  if (city) built.splice(4, 0, { at: city.at, when: 'night' }, { at: world.places.throne, when: 'dusk', inside: true });
  for (const { name, at } of world.land.wonders) if (name !== 'hot') built.splice(name === 'volcano' ? 2 : 12, 0, { at, when: name === 'volcano' ? 'night' : 'noon', far: name === 'volcano' });
  world.places.marks.slice(0, 14).forEach((m, k) => built.splice(3 + k * 4, 0, { at: [m.x + (m.w >> 1), m.y + (m.h >> 1)], when: ['noon', 'dusk', 'mist', 'night'][k % 4] }));
  // And some with their roofs lifted off.
  for (const [kind, down] of [['village', 0], ['monastery', 0]]) {
    const n = built.findIndex(b => world.site(...b.at)?.kind === kind);
    if (n >= 0) built.splice(n + 1, 0, { at: [built[n].at[0], built[n].at[1] + down], when: 'dusk', inside: true });
  }
  if (world.places.canalAt) built.splice(5, 0, { at: world.places.canalAt, when: 'noon' });
  if (world.places.weirs?.[0]) wild.push({ at: world.places.weirs[0], when: 'noon' });
  if (world.places.tower) wild.unshift({ at: world.places.tower, when: 'dusk', far: true, plan: 'wall' });
  const out = [];
  while (built.length || wild.length) (built.length && out.push(built.shift()), built.length && out.length % 3 && out.push(built.shift()), wild.length && out.push(wild.shift()));
  return out;
}

const SKIES = {
  noon: FAIR, dusk: { ...FAIR, night: 0.5 }, night: { ...FAIR, night: 1 }, rain: { ...FAIR, night: 0.2, rain: 1 },
  snow: { ...FAIR, night: 0.1, snow: 1 }, mist: { ...FAIR, night: 0.3, fog: 1 },
};

class Tour {
  constructor(world) {
    Object.assign(this, { world, list: sights(world), n: -1, since: 0, lived: 0 });
    world.open_ = true;
    world.log = [];
    this.next(0);
  }

  next(now, spot) {
    if (!spot) this.n = (this.n + 1) % this.list.length;
    this.spot = spot ?? this.list[this.n];
    this.since = now;
    this.world.lifted = !!this.spot.inside;
    const [zh, en] = this.world.place(...this.spot.at);
    this.world.say(now, { zh: [[zh, 'place'], ['。', 'plain']], en: [[en, 'place'], ['.', 'plain']] });
    const praise = !this.spot.stay && !this.world.under(this.spot.at[1]) && PRAISE[this.spot.plan ?? this.world.site(...this.spot.at)?.plan];
    if (praise) this.world.say(now, plain(...praise));
    const trade = TRADES[this.world.site(...this.spot.at)?.trade];
    if (trade && !this.spot.stay) this.world.say(now, plain(...trade.praise));
  }

  play(now) {
    if (now - this.since >= STAY && !this.spot.stay) this.next(now);
    for (; this.lived <= now; this.lived += STEP * 1.6) this.world.live(this.lived, ...this.eye(now).map(Math.round));
  }

  // The tile in the middle of the picture: a slow drift over the place.
  eye(now) {
    const t = this.spot.stay ? 0 : (now - this.since) / STAY - 0.5, [x, y] = this.spot.at, way = this.n % 2 ? 1 : -1;
    return [x + t * 9 * way, y + t * 3];
  }

  sky() { return SKIES[this.spot.when] ?? beneath(this.world, ...this.spot.at); }
}
