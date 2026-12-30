// The places that people have made, each with all that is its own: what it is
// called, the hour it is best seen at, the sizes it is built in, whether it is
// so `vast` that it is first shown from afar, and how it is built. `build` is
// given the tools (build.js, places.js) and its site. They stand in the order
// that the land is shown in.

// How the great build: tiles of glass over palace walls.
const GRAND = { roof: 'gilded', wall: 'palace' };

// What leaves a village. At market the stalls facing a particular village
// tend to have its wares, with nearer villages taking more of the square.
function suppliers(p, { mx, my }) {
  const villages = p.sites.filter(s => s.trade).map(s => {
    const x = s.mx - mx, y = s.my - my, far = Math.hypot(x, y);
    return { x: x / far, y: y / far, far, goods: TRADES[s.trade].goods };
  });
  return (dx, dy) => {
    let best = 0, goods = 'stall';
    for (const v of villages) {
      const score = (dx * v.x + dy * v.y) / Math.sqrt(v.far);
      if (score > best) [best, goods] = [score, v.goods];
    }
    return goods;
  };
}

// A yard with a wall about it and its gate in the south.
function walled(p, site, wall, floor) {
  p.each(site, (u, v, dx, dy) => {
    const edge = Math.abs(dx) === site.w >> 1 || Math.abs(dy) === site.h >> 1, gate = Math.abs(dx) <= 1 && dy > 0;
    p.put(u, v, edge ? (gate ? 'slab' : wall) : Math.abs(dx) <= 1 ? 'slab' : floor, edge && gate ? 'gate' : null);
  });
}
// People and beasts, let loose somewhere within `far` of a place.
function gather(p, x, y, far, ...who) {
  for (const one of who) for (let tries = 0; tries < 8; tries++) if (p.live(one, x - far + p.upto(2 * far + 1), y - far + p.upto(2 * far + 1))) break;
}

// Unmakes what stands in a rectangle. `burnt` leaves ash, else green comes
// back; the worst of it is in the middle or on one side, never even.
function undo(p, { x, y, w, h }, burnt) {
  const { world } = p, seed = world.seed + 7 * x + y, fallen = new Set();
  const harm = (u, v) => 0.5 + 0.5 * noise(seed, 91, u / 9, v / 9, 2) + 0.12 * (chance(seed, 92, u, v) - 0.5);
  // A house that has lost a wall has lost its roof.
  for (let v = y; v < y + h; v++) for (let u = x; u < x + w; u++) { const t = world.tile(u, v); if (t.house && harm(u, v) > 0.42) fallen.add(t.house); }
  for (let v = y; v < y + h; v++) for (let u = x; u < x + w; u++) {
    const i = v * WIDE + u, t = world.tile(u, v), much = harm(u, v), c = chance(seed, 93, u, v);
    if (t.house && !fallen.has(t.house)) continue;
    if (t.house) (world.house[i] = 0, world.slope[i] = 0, world.tall[i] = 0);
    // (What could be carried off from it has been.)
    if (t.house && t.on && !t.on.blocks && t.thing !== 'door') world.put(u, v, undefined, null);
    const built = t.is.wall, floor = ['floor', 'plaza', 'slab', 'mosaic', 'brocade', 'terrace', 'stairs', 'array', 'street', 'gallery', 'road', 'field', 'paddy'].includes(t.ground);
    if (built && much > 0.5) p.world.put(u, v, burnt ? (c < 0.5 ? 'char' : 'rubble') : 'rubble', c < 0.1 ? 'shards' : c > 0.96 ? 'rusted' : null, world.house[i]);
    else if (floor && much > 0.4 + 0.2 * c) p.world.put(u, v, burnt ? (c < 0.55 ? 'ash' : 'char') : c < 0.7 ? 'waste' : 'moss', null, world.house[i]);
    else if (floor && t.thing && t.on.blocks && c < 0.5) world.put(u, v, undefined, null);
    else continue;
    const d = chance(seed, 94, u, v);
    // (Shards lie where a wall fell, and nowhere else.)
    if (burnt) { if (built && d < 0.08) p.set(u, v, 'embers'); }
    else if (d < 0.34) p.set(u, v, d < 0.09 ? 'vine' : d < 0.15 ? 'wormwood' : d < 0.26 ? 'fern' : p.pick(['paulownia', 'elm', 'pine', 'dead']));
  }
  // (What has fallen is no house any more, nor any corner of it.)
  for (const id of fallen) {
    const o = p.houses[id];
    for (let v = o.y; v < o.y + o.h; v++) for (let u = o.x; u < o.x + o.w; u++) { const i = v * WIDE + u; if (world.house[i] === id) (world.house[i] = 0, world.slope[i] = 0, world.tall[i] = 0); }
    p.houses[id] = null;
  }
  // Nobody lives here any more, but for what likes it so.
  world.leave(a => a.x >= x && a.y >= y && a.x < x + w && a.y < y + h);
  for (let i = 0; i < 3; i++) p.live(p.among('ruin'), x + p.upto(w), y + p.upto(h));
  for (const who of burnt ? ['crow', 'crow', 'crow', 'rat', 'beggar'] : ['fox', 'snake', 'owl', 'crow', 'ghost', 'toad', 'hedgehog', 'butterfly']) p.live(who, x + p.upto(w), y + p.upto(h));
}

const SITES = {
  sect: {
    name: ['宗', 'Sect'], hour: 'night', sizes: [[47, 47], [41, 41]], vast: true,
    build(p, site) {
      const { mx, my, w, h } = site, style = p.manner('sword'), plan = site.plan = p.turn('sect'), form = FORMS[style.form], R = w / 2;
      p.each(site, (x, y, dx, dy, u, v) => {
        const r = form(u, v), axis = Math.abs(dx) <= 1 || Math.abs(dy) <= 1;
        if (r > 1) return;
        p.put(x, y, r > 0.945 ? (axis ? 'plaza' : 'palace') : r > 0.86 ? 'grass' : ['slab', 'slab', 'plaza', 'mosaic'][style.floor(dx, dy)], r > 0.945 && axis ? 'gate' : null);
        if (plan === 'blades' && r < 0.8 && !axis) p.put(x, y, Math.hypot(dx, dy) < R * 0.62 ? 'soil' : 'slab');
      });
      const n = plan === 'array' ? 5 + p.upto(8) : 8;
      if (plan === 'array') {
        let k = 2 + p.upto(Math.max(1, Math.ceil(n / 2) - 2));
        while (gcd(n, k) !== 1) k--;
        const lines = starLines(n, Math.max(k, 1), R * 0.56);
        p.each(site, (x, y, dx, dy) => {
          const r = Math.hypot(dx, dy);
          if (Math.abs(r - R * 0.58) < 0.62 || Math.abs(r - 4) < 0.6 || (r > 4 && lines.some(([a, b]) => toLine(dx, dy, a, b) < 0.52))) p.put(x, y, 'array');
        });
        p.stand(mx, my, 'crystal');
        p.live('master', mx, my + 2);
      } else {
        // A field of swords, set as a sunflower sets its seeds.
        for (let i = 4; i < 420; i++) {
          const r = 1.02 * Math.sqrt(i) , a = i * GOLDEN;
          if (r > R * 0.6) break;
          const [x, y] = [Math.round(mx + r * Math.cos(a)), Math.round(my + r * Math.sin(a))];
          if (Math.abs(x - mx) > 1 || y < my) p.world.tile(x, y).thing || p.stand(x, y, 'sword');
        }
        p.stand(mx, my, 'stele');
        p.live('master', mx + 1, my + 2);
      }
      // Halls at the points of the figure.
      circle(n, R * 0.75, -n / 4).forEach(([dx, dy], i) => {
        const size = i === 0 ? 9 : 7;
        if (dy > 0.9 * R * 0.75) return;
        p.raise({ kind: i ? p.pick(['cells', 'library', 'armory']) : 'hall', x: Math.round(mx + dx) - (size >> 1), y: Math.round(my + dy) - (size >> 1), w: size, h: size, plan: p.pick(['octagon', 'round']), side: inward(dx, dy), ...GRAND, tiers: i % 2 === 0, back: i ? 'mat' : 'throne', who: ['disciple'] });
      });
      p.each(site, (x, y, dx, dy) => { if (p.world.tile(x, y).ground === 'grass') p.garden(x, y, dx, dy, 0.45, 'pine', 'plum', 'bamboo', 'cherry'); });
      for (const [dx, dy] of circle(12, R * 0.45)) p.live('disciple', mx + dx, my + dy);
    },
  },
  capital: {
    name: ['京城', 'Capital'], hour: 'noon', sizes: [[75, 69], [67, 61], [59, 55]], vast: true,
    build(p, site) {
      const { mx, my, w, h } = site, style = p.manner('crown'), plan = site.plan = p.pick(['chess', 'octagon', 'rings', 'canals']);
      const form = FORMS[{ chess: 'square', octagon: 'octagon', rings: 'round', canals: 'square' }[plan]], R = Math.min(w, h) / 2;
      const centred = plan === 'octagon' || plan === 'rings';
      const grid = d => Math.abs(d) <= 1 || (Math.abs(d) % 12 < 2 && Math.abs(d) > 2);
      // Where the streets run, and the canals.
      const street = (dx, dy) => {
        const r = form(dx / (w / 2), dy / (h / 2)), a = Math.abs(dx), b = Math.abs(dy);
        if (a <= 1 || b <= 1) return true;
        if (plan === 'chess') return grid(dx) || grid(dy);
        if (plan === 'canals') return grid(dy);
        // (A street round the palace; the wards lie between it and the city wall.)
        return Math.abs(r - 0.45) < 0.05;
      };
      const canal = dx => plan === 'canals' && Math.abs(dx) > 2 && Math.abs(dx) % 12 < 2;
      p.each(site, (x, y, dx, dy, u, v) => {
        const r = form(u, v), axis = Math.abs(dx) <= 1 || Math.abs(dy) <= 1;
        if (r > 1) return;
        if (r > 0.93) p.put(x, y, axis ? 'bridge' : 'water');
        else if (r > 0.885) p.put(x, y, axis ? 'street' : 'grass');
        else if (r > 0.82) p.put(x, y, axis ? 'street' : 'rampart', axis && r < 0.85 ? 'gate' : null);
        else p.put(x, y, canal(dx) && r < 0.79 ? (street(dx, dy) ? 'bridge' : 'water') : street(dx, dy) ? 'street' : 'plaza');
      });

      // The palace: at the heart of a round city, at the head of a square one.
      const inPalace = centred ? (dx, dy) => form(dx, dy) < R * 0.42 : (dx, dy) => Math.abs(dx) <= 16 && dy < -R * 0.2 + 2;
      const top = -Math.floor(h / 2 * 0.82) + 2, foot = Math.floor(-R * 0.2);
      p.each(site, (x, y, dx, dy) => {
        if (!inPalace(dx, dy)) return;
        const r = form(dx, dy), gate = Math.abs(dx) <= 1 || (centred && Math.abs(dy) <= 1);
        const edge = centred ? r > R * 0.42 - 1.5 : Math.abs(dx) === 16 || dy === foot || dy === top;
        if (!centred && dy < top) return;
        p.put(x, y, edge ? (gate && dy !== top ? 'plaza' : 'palace') : style.lay(dx, centred ? dy : dy - (foot + top >> 1)), edge && gate && dy !== top ? 'gate' : null);
      });
      if (centred) {
        // The hall of heaven: round, three roofs one over another.
        p.raise({ kind: 'court', x: mx - 7, y: my - 7, w: 15, h: 15, plan: plan === 'rings' ? 'round' : 'octagon', ways: 4, wide: 3, ...GRAND, tiers: true, floor: style.lay, has: ['screen', 'lantern', '柜', '柜'], who: ['king', 'queen', 'minister', 'minister', 'minister', 'minister'] });
        p.set(mx, my - 3, 'throne');
      } else {
        const deep = foot - top, first = Math.min(13, Math.floor(deep * 0.55));
        p.raise({ kind: 'court', x: mx - 9, y: my + top + 2, w: 19, h: first, plan: first >= 11 ? 'gong' : 'hall', wide: 3, ...GRAND, back: 'throne', floor: style.lay, has: ['screen', 'lantern', '柜', '柜', 'pillar'], who: [] });
        const [kx, ky] = p.heart ?? [mx, my + top + 3];
        for (const [who, a, b] of [['king', 0, 1], ['queen', -1, 1], ['minister', -2, 3], ['minister', 2, 3], ['minister', -2, 5], ['minister', 2, 5]]) p.live(who, kx + a, ky + b);
        for (const s of [-1, 1]) p.raise({ kind: 'manor', x: mx + s * 12 - 2, y: my + top + first - 2, w: 5, h: 7, ...GRAND, side: s < 0 ? 'e' : 'w' });
        for (const s of [-1, 1]) for (const [thing, a, b] of [['censer', 3, 4], ['lantern', 5, 2], ['plum', 14, first + 7], ['cherry', 12, 3], ['plum', 14, 3]]) p.set(mx + s * a, my + top + 1 + (b > 6 ? b : first + b), thing);
        p.ranks('soldier', mx - 8, my + foot - 4, 2, 2);
        p.ranks('soldier', mx + 6, my + foot - 4, 2, 2);
      }

      p.each(site, (x, y, dx, dy) => { if (inPalace(dx, dy) && p.random() < 0.03 && !p.world.tile(x, y).ground.startsWith('pal')) p.live(p.among('palace'), x, y); });
      p.throne = p.world.actors.filter(a => a.who === 'king').map(a => [a.x, a.y])[0] ?? [mx, my];
      // The wards: the ground between the streets, divided among its houses.
      const inside = (x, y) => {
        const dx = x - mx, dy = y - my;
        return form(dx / (w / 2), dy / (h / 2)) < 0.79 && !street(dx, dy) && !canal(dx) && !inPalace(dx + Math.sign(-dx), dy) && !inPalace(dx, dy - 1) && !inPalace(dx, dy);
      };
      // One corner of the crossing is the market.
      const market = (x, y) => x - mx > 2 && x - mx < 12 && y - my > (centred ? R * 0.44 : 1) && y - my < (centred ? R * 0.44 : 1) + 11;
      const kinds = p.shuffled(HOUSING.city);
      // Wall to wall: a square ward is ten tiles by ten, a great house or rows of
      // small ones back to back.
      const sizes = [[10, 10, 'court'], [10, 5, 'hall'], [10, 5, 'hall'], [5, 5, 'hall'], [5, 5, 'hall'], [5, 10, 'hall'], [7, 5, 'hall'], [7, 5, 'hall'], ...(centred ? [[9, 7, 'hexagon'], [9, 9, 'petals'], [7, 7, 'octagon'], [9, 6, 'hall'], [11, 9, 'zigzag'], [9, 9, 'ell']] : [])];
      p.pack(site, (x, y) => inside(x, y) && !market(x, y), (x, y) => street(x - mx, y - my), sizes, () => kinds.pop() ?? p.pick(['home', 'home', 'manor', 'shop']), 60, () => ({ roof: 'tiles' }), 0);
      p.each(site, (x, y, dx, dy) => {
        const t = p.world.tile(x, y);
        if (t.thing || t.house) return;
        const c = chance(p.world.seed, 60, x, y);
        if (t.ground === 'plaza' && market(x, y)) {
          // Stalls in rows, with lanes between them.
          if (dx % 4 === 3 && dy % 3 === 0) { p.stall(x, y, p.pick(['?drug', '?book', '?chinaware', 'creel', '?tea', '?writing', '?notepaper', '?crock', '?umbrella', '?fan', '?jadeware', '?lacquerware', '?music', '?basket', ...Array(14).fill('?ware')])); if (c < 0.8) p.live(p.among('market'), x, y - 1); }
        } else if (t.ground === 'plaza' && c < 0.13) p.set(x, y, p.pick(['pagodaTree', 'willow', 'osmanthus', 'cherry', 'maple']));
        else if (t.ground === 'street' && (Math.abs(dx) === 1) !== (Math.abs(dy) === 1) && (dx + dy) % 9 === 0) p.set(x, y, 'lantern');
        else if (t.ground === 'water' && c < 0.05) p.stand(x, y, 'boat');
      });
      // Between two walls there is only a lane; and over the great streets stand
      // archways.
      p.each(site, (x, y) => {
        if (p.world.tile(x, y).ground !== 'plaza' || p.world.tile(x, y).house) return;
        const house = (dx, dy) => [1, 2].some(k => p.world.tile(x + dx * k, y + dy * k)?.house);
        if ((house(1, 0) && house(-1, 0)) || (house(0, 1) && house(0, -1))) p.put(x, y, 'lane', p.world.tile(x, y).thing);
      });
      // (Each is one gateway: its name in the middle, and a pillar to either side.)
      for (const [a, b] of [[0, 1], [1, 0], [-1, 0]]) for (const k of [-1, 0, 1]) p.set(mx + a * Math.round(R * 0.68) + b * k, my + b * Math.round(R * 0.68) + a * k, k ? 'pillar' : 'arch');
      for (const [a, b] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) for (const s of [-2, 2]) {
        const [x, y] = [mx + Math.round(a * w * 0.455) + b * s, my + Math.round(b * h * 0.455) + a * s];
        (p.set(x, y, 'banner'), p.live('soldier', x - a + (b ? -Math.sign(s) : 0), y - b + (a ? -Math.sign(s) : 0)));
      }
      for (let i = 0; i < 900 && p.world.actors.length < 210; i++) {
        const x = site.x + p.upto(w), y = site.y + p.upto(h);
        if (p.world.tile(x, y).ground === 'street') p.live(p.random() < 0.08 ? p.pick(['dog', 'cat', 'donkey', 'mule']) : p.among('street'), x, y);
      }
    },
  },
  village: {
    name: ['村', 'Village'], hour: 'noon', sizes: [[43, 41], [39, 37]], vast: true,
    build(p, site, facts = farmland(p, site), name = matchTrades([facts])[0]) {
      const { x, y, w, h, mx, my, gate } = site, { land, world } = p;
      const { warm, dry, cold } = facts, wet = p.sum('damp', x, y, w, h);
      const trade = TRADES[name];
      site.trade = name;
      const style = villageStyle(p, site, facts), its = CALLING_OF[name];
      // (Most live by what the village lives by.)
      p.callings = [its, its, its, 'farmer', 'weaver', 'devout'];
      const tree = flora('wood', warm * 100, chance(world.seed, 98, mx, my)) ?? 'pine';
      const plan = site.plan = dry ? 'yurts' : p.turn(wet < 70 ? 'onDry' : 'byWater'), base = cold ? 'snow' : dry ? 'steppe' : 'grass';
      p.stream = true;
      // The land is cleared only about the houses, and unevenly: beyond, it stays
      // as it was.
      const cleared = (u, v, reach) => Math.hypot(u - mx, v - my) < reach * (0.8 + 0.42 * noise(world.seed, 63, u / 11, v / 11, 2));
      p.each(site, (u, v) => { const t = world.tile(u, v); if (cleared(u, v, w * 0.5) && !['steppe', 'desert', 'moss', 'grass', 'snow', 'sand', 'slope', 'hill', 'valley', 'ridgeway'].includes(t.ground)) p.put(u, v, base, t.thing); });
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
      p.each(site, (u, v, dx, dy) => { if (street(dx, dy)) p.put(u, v, 'road'); });
      if (plan === 'street' || plan === 'terraces') [gate[0], gate[1]] = [x, my];

      const local = facts.sea ? 'tacklehouse' : cold ? 'cabin' : facts.wet ? 'mill' : 'granary';
      const kinds = [...p.shuffled(HOUSING.village.filter(k => k !== local && !trade.works.includes(k))).slice(0, 3), 'home', local, ...trade.works];
      const kind = () => kinds.pop() ?? p.pick(['home', 'home', 'home', 'manor']);
      // (Neighbours sow alike, and one country not what another does.)
      const { crops, suited, grain } = planting(facts, trade, () => (regionAt(world.seed, mx, my) * 7 + 0.4 * p.random()) % 1);
      const stock = cold ? ['sheep', 'yak', 'pig'] : dry ? ['camel', 'sheep', 'horse', 'yak'] : ['ox', 'pig', 'sheep', 'donkey', 'mule', 'horse'];
      const mine = new Set(), on = (u, v) => world.tile(u, v)?.house || ['road', 'bridge'].includes(world.tile(u, v)?.ground);

      if (plan === 'tulou') {
        // Round houses about their own wells, each a village in itself.
        let own = 0;
        const has = ['stove', 'loom', 'bed', 'table', 'bed', 'jar', 'chest', 'bed', 'mill', 'stove', 'table', 'bench', 'bed', '纺车', '?cooked', '?garment', '?tool', '?kept'], who = ['farmer', 'woman', 'elder', 'child', 'woman', 'farmer', 'child'], first = p.houses.length;
        p.pack({ x: x + 1, y: y + 1, w: w - 2, h: h - 2 }, (u, v) => !street(u - mx, v - my), (u, v) => street(u - mx, v - my), [[17, 17, 'ring'], [17, 17, 'ring'], [13, 13, 'ring']], () => 'home', 5, () => ({ wall: 'earth', roof: 'tiles', has: [HOUSES[trade.works[own++ % trade.works.length]].has[0], ...has], who }));
        for (const [i, house] of p.houses.slice(first).entries()) {
          const [cx, cy] = [house.x + (house.w >> 1), house.y + (house.h >> 1)];
          p.each(house, (u, v, dx, dy) => { if (Math.hypot(dx, dy) < house.w / 2 - 4 && !world.tile(u, v).house) p.put(u, v, 'plaza'); });
          p.set(cx, cy, 'well');
          for (const s of [-1, 1]) p.set(cx + s, cy + s, 'lantern');
          const work = HOUSES[trade.works[i % trade.works.length]];
          p.live(work.who[0], cx, cy + 1);
          for (let i = 0; i < 3; i++) p.live(p.pick(['hen', 'child', 'dog', 'hen']), cx - 1 + p.upto(3), cy - 1 + p.upto(3));
        }
      } else if (plan === 'yurts') {
        const works = [...trade.works];
        // (Nearer or farther out where there is water in the way.)
        const free = (cx, cy) => p.all(cx - 4, cy - 4, 9, 9, (t, a, b) => !PLANS.round(a - cx + 4, b - cy + 4, 9, 9) || (t && !t.house && !t.is.wet));
        for (const [dx, dy] of circle(7, 14, 2.25, 13)) {
          const at = [1, 1.12, 0.8].map(far => [Math.round(mx + dx * far), Math.round(my + dy * far)]).find(c => free(...c));
          if (!at) continue;
          const work = HOUSES[works.pop()];
          p.raise({ kind: 'home', x: at[0] - 4, y: at[1] - 4, w: 9, h: 9, plan: 'round', roof: 'felt', wall: 'felt', side: inward(dx / 14, dy / 13), midst: 'stove', has: ['bed', work ? work.has[0] : 'saddle', 'chest', 'mat', 'bed', '?cooked', '?bedding', '?dairy', work ? '?wear' : '?tool.stirrup'], who: [p.pick(work ? trade.who : ['farmer', 'woman', 'elder', 'child'])] });
        }
        p.set(mx, my, 'fire');
        for (const s of [-1, 1]) {
          p.set(mx + 3 * s, my - 2, 'banner');
          if (!world.tile(mx + 9 * s, my + 16)?.house) p.set(mx + 9 * s, my + 16, s < 0 ? 'fold' : 'byre');
        }
        for (let i = 0; i < 26; i++) { const a = i * GOLDEN, r = 13 + 1.3 * Math.sqrt(i * 3); p.live(p.pick(stock), mx + r * Math.cos(a), my + r * Math.sin(a)); }
      } else {
        if (plan === 'spiral') (p.set(mx, my, tree), p.set(mx + 2, my + 1, 'well'));
        if (plan === 'wheel') p.each(site, (u, v, dx, dy) => { if (Math.hypot(dx, dy) < 4.6) (p.stream = false, taiji(dx / 4.6, dy / 4.6) ? p.put(u, v, 'moss', p.random() < 0.2 ? 'flower' : null) : p.put(u, v, 'lake', p.random() < 0.2 ? 'lotus' : null), p.stream = true); });
        const far = plan === 'street' || plan === 'terraces' ? (dx, dy) => Math.abs(dy) < 10 && Math.abs(dx) < w / 2 - 1 : (dx, dy) => Math.hypot(dx, dy) < 19.5 && Math.hypot(dx, dy) > 4.5;
        // (Trees give way to houses.)
        const box = { x: x + 1, y: y + 1, w: w - 2, h: h - 2 }, by = (u, v) => street(u - mx, v - my);
        const built = p.pack(box, (u, v) => far(u - mx, v - my) && !by(u, v), by, style.sizes, kind, plan === 'terraces' ? 8 : 15, style.house);
        // (Where water took the room by the street, some live farther from it.)
        const clear = (u, v) => Math.hypot(u - mx, v - my) > 5 && !by(u, v) && p.all(u - 1, v - 1, 3, 3, t => t && !t.house);
        if (built < 6) p.pack(box, clear, by, [[7, 6, 'hall'], [7, 5, 'hall'], [6, 5, 'hall']], kind, 6 - built, style.house);
        p.set(mx + 3, my - 1, 'well');
      }

      // (The lie of the land, with its small bumps smoothed away.)
      const slope = i => {
        let sum = 0;
        for (let b = -4; b <= 4; b += 2) for (let a = -4; a <= 4; a += 2) sum += land.height[clamp(i + b * WIDE + a, 0, WIDE * DEEP - 1)];
        return sum / 25 * 17 + 2.4 * noise(world.seed, 61, (i % WIDE) / 22, Math.floor(i / WIDE) / 22, 1);
      };
      // The fields. On a hillside each step of them follows the slope.
      let laid = false;
      if (plan === 'terraces') for (const s of [-1, 1]) if (p.dry(mx + s * 14 - 5, my + 11, 11, 6)) (laid = true, p.stream = false, p.fill(mx + s * 14 - 6, my + 10, 13, 8, base), p.yard(mx + s * 14 - 5, my + 11, 11, 6, trade), p.stream = true);
      // The trade is found its ground first, by the house where it is worked if there
      // is one, or else as near the middle as there is room for it.
      const shop = p.houses.find(o => o && trade.works.includes(o.kind) && o.x >= x && o.y >= y && o.x < x + w && o.y < y + h), [ax, ay] = shop ? [shop.x + shop.w / 2, shop.y + shop.h / 2] : [mx, my];
      let yards = 0;
      if (!laid) for (const [wide, high] of [[11, 6], [9, 5], [7, 3]]) {
        const spots = [];
        for (let v = y - 8; v < y + h + 8 - high; v++) for (let u = x - 8; u < x + w + 8 - wide; u++) {
          if (p.all(u - 1, v - 1, wide + 2, high + 2, (t, a, b) => t && !on(a, b) && !t.is.wet && !t.is.blocks && Math.hypot(a - mx, b - my) >= 6)) spots.push([Math.hypot(u + wide / 2 - ax, v + high / 2 - ay), u, v]);
        }
        if (!spots.length) continue;
        const [, u, v] = spots.sort((a, b) => a[0] - b[0])[0];
        p.yard(u, v, wide, high, trade);
        for (let b = v; b < v + high; b++) for (let a = u; a < u + wide; a++) mine.add(b * WIDE + a);
        yards = 1;
        break;
      }
      if (plan === 'terraces') p.each({ x: x - 14, y: y - 14, w: w + 28, h: h + 28 }, (u, v) => {
        const t = world.tile(u, v);
        if (!t || t.house || on(u, v) || mine.has(v * WIDE + u) || t.is.blocks || t.is.wet || (Math.abs(v - my) < 10 && Math.abs(u - mx) < w / 2) || !cleared(u, v, w * 0.82) || (v > my + 9 && v < my + 18 && Math.abs(Math.abs(u - mx) - 14) < 7)) return;
        const step = i => Math.floor(slope(i)), i = v * WIDE + u;
        const level = step(i), bank = level !== step(i + 1) || level !== step(i + WIDE);
        // Some of the steps grow what the village lives by.
        const crop = suited.length ? suited[Math.abs(level) % suited.length] : null;
        const own = ((level % 5) + 5) % 5 < 2 && crop !== 'rice' ? crop : null;
        if (own) p.put(u, v, bank ? 'soil' : 'field', bank || (THING[own].tree && (u + v) % 2) || p.random() > 0.7 ? null : own);
        else {
          p.put(u, v, bank ? 'soil' : grain === 'rice' ? 'paddy' : 'field', bank || p.random() > 0.5 ? null : grain);
        }
      });
      if (plan !== 'terraces') for (let v = y; v < y + h; v += 7) for (let u = x; u < x + w; u++) {
        const [wide, high] = [11, 6];
        if (u + wide > x + w || v + high > y + h || !p.all(u - 1, v - 1, wide + 2, high + 2, (t, a, b) => !on(a, b) && !mine.has(b * WIDE + a) && !t?.is.wet && Math.hypot(a - mx, b - my) >= (plan === 'yurts' ? 17 : 8))) continue;
        if (!yards) (p.yard(u, v, wide, high, trade), yards++);
        else if (p.random() < 0.3) (p.pen(u, v, 9, high, p.pick(stock), 3), p.set(u + 2, v + high - 2, 'trough'));
        else p.field(u, v, wide, high, p.pick(crops));
        u += wide;
      }
      p.stream = false;
      p.each(site, (u, v, dx, dy) => {
        if (!['road', 'bridge'].includes(world.tile(u, v).ground)) return;
        if ((dx * 3 + dy * 5) % 17 === 0) for (const [a, b] of p.shuffled(WAYS)) if (!on(u + a, v + b) && p.set(u + a, v + b, 'lantern')) break;
      });
      const folk = ['dog', 'cat', 'hen', 'hen', 'hen', 'duck', '雏', '雏', ...Array.from({ length: 11 }, () => p.among(facts.sea && p.random() < 0.3 ? 'coast' : 'village')), ...Array.from({ length: 5 }, () => p.among('wise'))];
      for (let i = 0; i < 400 && folk.length; i++) { const u = x + p.upto(w), v = y + p.upto(h); if (on(u, v) && !world.tile(u, v).house && p.live(folk.at(-1), u, v)) folk.pop(); }
      // Boats, where there is water by.
      let boats = 4;
      for (let tries = 0; tries < 900 && boats; tries++) {
        const u = x - 12 + p.upto(w + 24), v = y - 12 + p.upto(h + 24), t = world.tile(u, v);
        if (!t || t.thing || !['shallow', 'lake', 'water', 'great', 'bay', 'estuary'].includes(t.ground)) continue;
        const shore = WAYS.map(([dx, dy]) => [u + dx, v + dy]).find(([a, b]) => world.open('me', a, b) && !world.tile(a, b).is.wet);
        if (shore) (p.stand(u, v, 'boat'), p.live('fisher', ...shore), boats--);
      }
    },
  },
  monastery: {
    name: ['寺', 'Monastery'], hour: 'night', sizes: [[43, 43], [37, 37]], vast: true,
    build(p, site) {
      const { mx, my, w, h } = site, style = p.manner('dharma'), plan = site.plan = p.turn('monastery');
      const form = FORMS[plan === 'mandala' ? (style.form === 'round' ? 'redented' : style.form) : plan === 'stupa' ? (style.form === 'octagon' ? 'octagon' : 'round') : 'square'], R = w / 2;
      p.each(site, (x, y, dx, dy, u, v) => {
        const r = form(u, v), axis = Math.abs(dx) <= 1 || Math.abs(dy) <= 1;
        if (r > 1) return;
        if (r > 0.94) p.put(x, y, axis ? 'plaza' : 'palace', axis ? 'gate' : null);
        else p.put(x, y, axis ? 'slab' : r > 0.8 ? 'grass' : plan === 'axis' && r > 0.72 ? 'gallery' : style.lay(dx, dy));
      });
      // A screen inside the gate, for spirits walk only in straight lines.
      for (const k of [-1, 0, 1]) p.put(mx + k, my + Math.round(R * 0.87), 'frieze');
      if (plan === 'axis') {
        // Three halls on one line, each greater than the last.
        const halls = [[9, 5, h - 12], [13, 7, Math.floor(h * 0.42)], [19, 9, 4]];
        halls.forEach(([bw, bh, down], i) => p.raise({ kind: 'worship', x: mx - (bw >> 1), y: site.y + down, w: bw, h: bh, wide: 3, ...GRAND, back: i ? 'buddha' : 'bell', has: i ? ['incense', 'candle', '卷', 'mat', 'statue'] : ['drum', 'candle'], who: ['monk'], doors: i < 2 ? [[bw >> 1, bh - 1], [bw >> 1, 0]] : undefined }));
        for (const s of [-1, 1]) {
          for (const [kind, down] of [['cells', 9], ['library', Math.min(Math.floor(h * 0.6), h - 19)]]) p.raise({ kind, x: mx + s * Math.floor(R * 0.72) - 3, y: site.y + down, w: 7, h: 8, side: s < 0 ? 'e' : 'w', ...GRAND });
          p.raise({ kind: 'pagoda', x: mx + s * Math.floor(R * 0.72) - 3, y: site.y + h - 10, w: 7, h: 7, plan: 'octagon', ...GRAND, tiers: true, back: 'buddha', has: ['candle'], who: [] });
        }
      } else {
        // The tower in the middle, open to the four quarters.
        const size = plan === 'stupa' ? 15 : 13;
        p.raise({ kind: 'worship', x: mx - (size >> 1), y: my - (size >> 1), w: size, h: size, plan: plan === 'stupa' ? 'round' : p.pick(['cross', 'octagon']), ways: 4, wide: 3, ...GRAND, tiers: true, back: 'buddha', floor: style.lay, has: ['incense', 'candle', '卷', 'mat', 'statue'], who: ['monk', 'monk', 'nun'] });
        if (plan === 'stupa') circle(8, R * 0.7).forEach(([dx, dy], i) => p.raise({ kind: 'cells', x: Math.round(mx + dx) - 3, y: Math.round(my + dy) - 3, w: 7, h: 7, plan: 'octagon', side: inward(dx, dy), ...GRAND, tiers: true, back: i % 2 ? 'buddha' : 'scripture', has: ['mat'], who: i % 2 ? [] : ['monk'] }));
        else {
          // A cloister round it, broken where the ways go through.
          const inner = 0.57, outer = 0.82, doors = [];
          const round = (u, v) => { const r = form((u - (w >> 1)) / R, (v - (h >> 1)) / R); return r > inner && r <= outer && Math.min(Math.abs(u - (w >> 1)), Math.abs(v - (h >> 1))) > 2; };
          for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) for (const s of [-6, 6]) for (let k = 3; k < R; k++) {
            const [u, v] = [(w >> 1) + a * k + b * s, (h >> 1) + b * k + a * s];
            if (round(u, v)) { doors.push([u, v, a, b]); break; }
          }
          p.raise({ kind: 'cloister', x: site.x, y: site.y, w, h, plan: round, doors, ...GRAND, has: Array.from({ length: 22 }, (_, i) => ['bed', 'mat', 'scripture', 'bed', 'candle', 'book'][i % 6]), who: ['monk', 'monk', 'monk', 'monk', 'nun', 'nun'] });
        }
      }
      p.each(site, (x, y, dx, dy, u, v) => {
        const r = form(u, v), t = p.world.tile(x, y);
        if (r > 0.92 || t.thing || t.house) return;
        if (t.ground === 'grass') p.garden(x, y, dx, dy, 0.5, 'cypress', 'plum', 'pine', 'osmanthus', 'maple');
        else if (Math.abs(Math.abs(dx) - Math.abs(dy)) < 1 && Math.abs(dx) % 4 === 2) p.set(x, y, 'lantern');
      });
      for (const [a, b] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) p.set(mx + a * Math.round(R * 0.5) + (a ? 0 : 2), my + b * Math.round(R * 0.5) + (b ? 0 : 2), 'censer');
      for (const [a, b] of [[-7, 9], [4, 9]]) p.ranks('monk', mx + a, my + b, 2, 2);
      p.live('swordsman', mx + 1, my + Math.round(R * 0.85));
      for (let i = 0; i < 12; i++) p.live(p.among('temple'), mx + (p.random() - 0.5) * R * 1.5, my + (p.random() - 0.5) * R * 1.5);
    },
  },
  shrine: {
    name: ['观', 'Daoist Temple'], hour: 'dusk', sizes: [[37, 43]], vast: true,
    build(p, site) {
      const { x, y, w, mx } = site, style = p.manner('dao'), my = y + 25, R = w / 2;
      site.plan = 'taiji';
      site.see = [mx, my - 3];
      p.each(site, (u, v, dx, dy) => {
        const r = Math.hypot(dx, dy), t = Math.abs(dx) <= 6 && dy < 0;
        if (r < R - 0.5 || (dy < -10 && Math.abs(dx) < 13)) p.put(u, v, r < 14 ? 'plaza' : 'grass');
        if (r < 14.4 && r > 7.2) p.put(u, v, 'slab');
        if (r <= 7.2) taiji(dx / 7.2, dy / 7.2) ? p.put(u, v, 'moss') : p.put(u, v, 'lake');
        if (r > 7.2 && r < 8.3) p.put(u, v, 'mosaic');
        if (t && dy < -14) p.put(u, v, 'slab');
      }, mx, my);
      // The eight trigrams round it, three lines each, whole or broken.
      TRIGRAMS.forEach((lines, i) => {
        const a = Math.PI / 2 + i * TURN / 8, [cos, sin] = [Math.cos(a), Math.sin(a)];
        p.each({ x: mx - 15, y: my - 15, w: 31, h: 31 }, (u, v, dx, dy) => {
          const out = dx * cos + dy * sin, along = dx * -sin + dy * cos;
          lines.forEach((whole, k) => { if (Math.abs(out - (9.6 + k * 1.75)) < 0.56 && Math.abs(along) < 3.3 && (whole || Math.abs(along) > 0.8)) p.put(u, v, 'array'); });
        }, mx, my);
      });
      p.each(site, (u, v, dx, dy) => {
        const r = Math.hypot(dx, dy), t = p.world.tile(u, v);
        if (t.ground === 'moss' && r < 6) p.garden(u, v, dx, dy, 0.35, 'orchid', 'flower', 'chrysanthemum');
        if (t.ground === 'lake' && p.random() < 0.3) p.stand(u, v, 'lotus');
        if (t.ground === 'grass') p.garden(u, v, dx, dy, 0.42, 'bamboo', 'plum', 'pine', 'osmanthus');
      }, mx, my);
      p.raise({ kind: 'elixirs', x: mx - 8, y: y + 1, w: 17, h: 8, wide: 3, ...GRAND, back: 'censer', has: ['incense', 'candle', 'scripture', 'medicine', 'mat', 'pillar'], who: ['daoist', 'daoist'], floor: style.lay });
      for (const s of [-1, 1]) p.raise({ kind: 'library', x: mx + s * 13 - 3, y: y + 2, w: 7, h: 7, plan: 'octagon', ...GRAND, tiers: true, side: 's' });
      p.people(mx, my, 'daoist 2 9, daoist -9 0, crane 9 3, crane -4 10, crane 6 -10, turtle 3 2, disciple 0 12, disciple 9 -5');
    },
  },
  cult: {
    name: ['教', 'Cult'], hour: 'night', sizes: [[41, 41], [37, 37]], vast: true,
    build(p, site) {
      const { mx, my, w } = site, style = p.manner('cult'), form = FORMS[style.form], R = w / 2;
      site.plan = 'tree';
      const lines = branches(0, 0, R * 0.42, 7);
      p.each(site, (x, y, dx, dy, u, v) => {
        const r = form(u, v), axis = Math.abs(dx) <= 1;
        if (r > 1) return;
        p.put(x, y, r > 0.93 ? (axis && dy > 0 ? 'crypt' : 'palace') : lines.some(([a, b]) => toLine(dx, dy, a, b) < 0.5) ? 'array' : style.floor(dx, dy) > 1 ? 'crypt' : 'cavern', r > 0.93 && axis && dy > 0 ? 'gate' : null);
      });
      for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
        const [x, y] = [Math.round(mx + a * R * 0.46), Math.round(my + b * R * 0.46)];
        if (form((x - mx + a * 4) / R, (y - my + b * 4) / R) < 0.9) p.raise({ kind: 'den', x: x - 3, y: y - 3, w: 7, h: 7, plan: 'octagon', side: b < 0 ? 's' : 'n', ...GRAND, tiers: true, who: ['cultist'], has: ['coffin', 'candle', 'candle', 'bones'] });
      }
      p.set(mx, my, 'fire');
      p.each(site, (x, y, dx, dy, u, v) => { if (form(u, v) < 0.88 && p.world.tile(x, y).ground !== 'array') p.garden(x, y, dx, dy, 0.07, 'dead', 'stele', 'bones', 'candle'); });
      for (const [dx, dy] of circle(8, 3)) p.live('cultist', mx + dx, my + dy);
    },
  },
  // Where scholars live: a half-moon pool before the lecture hall, as every
  // academy has, and a tower of books behind it.
  academy: {
    name: ['书院', 'Academy'], hour: 'noon', sizes: [[35, 39]], vast: true,
    build(p, site) {
      const { x, y, w, h, mx } = site, style = p.manner('letters');
      p.each(site, (u, v, dx, dy) => {
        const edge = Math.abs(dx) === w >> 1 || Math.abs(dy) === h >> 1, gate = Math.abs(dx) <= 1 && dy > 0;
        p.put(u, v, edge ? (gate ? 'plaza' : 'palace') : Math.abs(dx) <= 1 ? 'slab' : Math.abs(dx) > (w >> 1) - 3 ? 'gallery' : (dx + dy) % 7 && Math.abs(dy) < 14 ? 'plaza' : 'grass', edge && gate ? 'gate' : null);
      });
      p.each({ x: mx - 6, y: y + h - 14, w: 13, h: 7 }, (u, v, dx, dy) => { if (Math.hypot(dx, dy + 3) < 6.2) p.put(u, v, Math.abs(dx) < 1 ? 'bridge' : 'pond', Math.abs(dx) > 1 && p.random() < 0.25 ? 'lotus' : null); });
      p.raise({ kind: 'school', x: mx - 7, y: y + 14, w: 15, h: 9, wide: 3, ...GRAND, back: 'painting', has: ['table', 'mat', 'mat', 'table', 'mat', 'mat', 'book', 'book', 'drum'], who: ['scholar', 'scholar', 'elder', 'child', 'child'], doors: [[7, 8], [7, 0]] });
      p.raise({ kind: 'library', x: mx - 4, y: y + 2, w: 9, h: 9, plan: 'octagon', wide: 3, ...GRAND, tiers: true, back: 'scripture', has: ['book', 'book', 'book', 'inkstone', 'scripture'], who: ['scholar'], floor: style.lay });
      for (const s of [-1, 1]) for (const v of [3, 13, 23]) p.raise({ kind: 'study', x: mx + s * 12 - 3, y: y + v, w: 6, h: 7, side: s < 0 ? 'e' : 'w', ...GRAND, grand: false });
      p.each(site, (u, v, dx, dy) => { if (['plaza', 'grass'].includes(p.world.tile(u, v).ground)) p.garden(u, v, dx, dy, 0.09, 'bamboo', 'plum', 'orchid', 'chrysanthemum', 'pine'); });
      for (const [u, v, thing] of [[mx - 4, y + h - 5, 'lantern'], [mx + 4, y + h - 5, 'lantern']]) p.set(u, v, thing);
    },
  },
  fortress: {
    name: ['关', 'Fortress'], hour: 'dusk', sizes: [[43, 43], [37, 37]], vast: true,
    build(p, site) {
      const { mx, my, w, h } = site, plan = p.pick(['star', 'octagon', 'square']), form = FORMS[plan], R = w / 2;
      if (plan === 'star') site.plan = plan;
      p.each(site, (x, y, dx, dy, u, v) => {
        const r = form(u, v), gate = Math.abs(dx) <= 1 && dy > 0;
        if (r > 1) return;
        p.put(x, y, r > 0.86 ? (gate ? 'street' : 'rampart') : gate ? 'street' : 'plaza', gate && r > 0.94 ? 'gate' : null);
      });
      p.raise({ kind: 'command', x: mx - 7, y: my - 9, w: 15, h: 9, wide: 3, roof: 'tiles', wall: 'rampart', back: 'throne', has: ['banner', 'banner', 'table'], who: ['general'] });
      // The way down to the cells is in the general's own hall.
      const [gx, gy] = p.heart;
      p.dungeon(gx + 5, gy);
      const street = (x, y) => Math.abs(x - mx) <= 1 && y > my, kinds = p.shuffled(HOUSING.fort);
      const free = (x, y) => form((x - mx) / R, (y - my) / R) < 0.83 && !street(x, y) && !(Math.abs(x - mx) < 10 && y > my - 11 && y < my + 9);
      p.pack(site, free, street, [[9, 6, 'hall'], [7, 6, 'hall'], [7, 7, 'octagon'], [6, 5, 'hall']], () => kinds.pop() ?? 'barracks', 14);
      p.ranks('soldier', mx - 8, my + 2, 3, 3);
      p.ranks('soldier', mx + 4, my + 2, 3, 3);
      for (let i = 0; i < 14; i++) p.live(p.among('fort'), mx + (p.random() - 0.5) * R * 1.5, my + 4 + p.random() * R * 0.6);
      for (const s of [-1, 1]) for (const [thing, a, b] of [['banner', 3, 1], ['banner', 3, 8], ['fire', 9, 8], ['炮', 12, 4], ['弩', 12, 6]]) p.set(mx + s * a, my + b, thing);
    },
  },
  // A place that was: a village, a shrine or a monastery, long since.
  ruins: {
    name: ['废墟', 'Ruins'], hour: 'dusk', sizes: [[39, 37], [33, 31]], vast: true,
    build(p, site) {
      const was = p.pick(['village', 'monastery', 'village', 'fortress']), burnt = p.random() < 0.4;
      if (was === 'fortress') {
        const form = FORMS[p.pick(['star', 'octagon', 'square'])];
        p.each(site, (x, y, dx, dy, u, v) => { const r = form(u, v); if (r <= 1) p.put(x, y, r > 0.84 && !(Math.abs(dx) < 2 && dy > 0) ? 'rampart' : 'plaza'); });
        p.pack(site, (x, y) => form((x - site.mx) / (site.w / 2), (y - site.my) / (site.h / 2)) < 0.8, () => false, [[9, 6, 'hall'], [7, 6, 'hall']], () => 'barracks', 6);
      } else SITES[was].build(p, site);
      p.paint = 0;
      p.stream = false;
      site.plan = burnt ? 'burnt' : 'overgrown';
      // (What it lived by, another may.)
      delete site.trade;
      undo(p, site, burnt);
    },
  },
  // Three round terraces under the open sky, their stones laid in nines.
  altar: {
    name: ['天坛', 'Altar of Heaven'], hour: 'dusk', sizes: [[31, 31], [27, 27]], vast: true,
    build(p, site) {
      const { mx, my, w } = site, R = w / 2;
      p.manner('crown');
      p.each(site, (x, y, dx, dy) => {
        const r = Math.hypot(dx, dy), axis = Math.abs(dx) <= 1 || Math.abs(dy) <= 1;
        if (r > R) return;
        const stone = Math.floor((Math.atan2(dy, dx) / TURN + 0.5) * 9 * Math.max(Math.round(r), 1)) % 2;
        if (r > R - 1.2) p.put(x, y, axis ? 'slab' : 'palace', axis ? 'gate' : null);
        else if (r > R * 0.72) p.put(x, y, axis ? 'slab' : 'grass');
        else p.put(x, y, axis && r > 3 ? 'stairs' : [R * 0.7, R * 0.48, R * 0.28].some(e => Math.abs(r - e) < 0.6) ? 'terrace' : stone ? 'slab' : 'mosaic');
      });
      p.set(mx, my, 'censer');
      p.each(site, (x, y, dx, dy) => { if (p.world.tile(x, y).ground === 'grass') p.garden(x, y, dx, dy, 0.55, 'cypress', 'pine'); });
      circle(8, R * 0.6, 0.5).forEach(([dx, dy], i) => p.set(mx + dx, my + dy, i % 2 ? 'lantern' : 'drum'));
      p.live('minister', mx + 2, my + 2);
      p.live('daoist', mx - 2, my + 1);
    },
  },
  // Huts and heaps before the mouth of a cavern full of ore.
  mine: {
    name: ['矿山', 'Mine'], hour: 'noon', sizes: [[25, 23]],
    build(p, site) {
      const { x, y, w, h, mx } = site, { world } = p;
      p.each(site, (u, v, dx, dy, ox, oy) => { if (Math.hypot(ox, oy) < 0.8 + 0.25 * noise(world.seed, 64, u / 5, v / 5, 2) && !world.tile(u, v).is.wet) p.put(u, v, p.random() < 0.6 ? 'soil' : 'rubble'); });
      p.pack({ x: x + 2, y: y + 7, w: w - 4, h: h - 9 }, (u, v) => Math.abs(u - mx) > 2 && ['soil', 'rubble'].includes(world.tile(u, v).ground), u => u === mx, [[7, 5, 'hall'], [6, 5, 'hall']], () => p.pick(['minehouse', 'smithy', 'minehouse']), 4, () => ({ roof: 'thatch' }));
      // Ore stands heaped on both sides of the way from the mouth.
      for (let v = y + 6; v < y + 12; v++) for (const u of [mx - 2, mx + 2]) if (v % 4 !== 3 && ['soil', 'rubble'].includes(world.tile(u, v).ground)) p.set(u, v, 'orecart');
      for (let v = y + 5; v < y + h; v++) p.put(mx, v, 'road');
      for (let i = 0; i < 6; i++) p.live('miner', mx - 5 + p.upto(11), y + 7 + p.upto(h - 9));
      const area = p.deep();
      if (!area) return;
      const [u, v] = p.cavern(area, mx, y + 3);
      p.fill(mx - 3, y + 1, 7, 3, 'mountain');
      p.put(mx, y + 4, 'rock');
      p.put(mx, y + 3, 'rock');
      for (const s of [-1, 1]) p.set(mx + s, y + 4, 'lantern');
      p.descend({ ...site, kind: 'cave', plan: 'cave' }, [mx, y + 3], 'cave', [u, v], area, p.heart);
    },
  },
  mill: {
    name: ['磨坊', 'Mill'], hour: 'mist', sizes: [[15, 13]],
    build(p, site) {
      const { x, y, w, h } = site, { world } = p;
      // The house stands wherever its wheel can be in the brook.
      for (let v = y + 1; v < y + h - 6; v++) for (let u = x + 1; u < x + w - 8; u++) {
        if (!p.dry(u, v, 7, 6)) continue;
        const [a, b] = [1, 2, 3, 4].flatMap(k => [[u + 7, v + k], [u - 1, v + k]]).find(([a, b]) => ['brook', 'shallow', 'water', 'rapids'].includes(world.tile(a, b)?.ground)) ?? [];
        if (a === undefined) continue;
        p.raise({ kind: 'mill', x: u, y: v, w: 7, h: 6 });
        p.stand(a, b, 'wheel');
        site.gate = [u + 3, v + 6];
        p.arrange(u, v, 'granary 1 7, hay 5 7, willow -1 6');
        p.live('donkey', u + 2, v + 7);
        return;
      }
      p.sites.pop();
    },
  },
  camp: {
    name: ['寨', 'Stronghold'], hour: 'night', sizes: [[28, 24]],
    build(p, { x, y, w, h, gate }) {
      const mid = x + (w >> 1);
      gate[0] = mid;
      p.fill(x + 1, y + 1, w - 2, h - 2, 'soil');
      p.ring(x, y, w, h, 'palisade');
      for (const u of [mid, mid + 1]) p.put(u, y + h - 1, 'soil', 'gate');
      p.raise({ kind: 'den', x: mid - 4, y: y + 2, w: 9, h: 6 });
      p.stand(mid, y + 13, 'fire');
      for (const [u, v] of [[x + 3, y + 4], [x + 4, y + 10], [x + 3, y + 16], [x + w - 5, y + 4], [x + w - 4, y + 11], [x + w - 6, y + 17]]) {
        p.fill(u, v, 2, 2, 'soil', 'tent');
        p.live('bandit', u + (u < mid ? 3 : -1), v + 1);
      }
      for (const [u, v, thing] of [[mid + 4, y + 9, 'chest'], [mid + 5, y + 9, 'chest'], [mid - 2, y + 20, 'banner'], [mid + 3, y + 20, 'banner']]) p.stand(u, v, thing);
      for (const [u, v] of [[mid - 1, y + 14], [mid + 1, y + 12], [mid - 2, y + 11]]) p.live('bandit', u, v);
    },
  },
  hermitage: {
    name: ['庐', 'Hermitage'], hour: 'rain', sizes: [[13, 11]],
    build(p, site) {
      const { x, y, w, h, mx, my } = site;
      p.each(site, (u, v, dx, dy, ox, oy) => { if (Math.hypot(ox, oy) < 0.95) p.put(u, v, 'moss'); });
      p.raise({ kind: 'hut', x: mx - 3, y: y + 1, w: 6, h: 5 });
      p.arrange(mx, my, 'pine 4 -2, chessboard 2 2, ginseng -4 1, mugwort -4 2, orchid -3 3, ginger -5 1, lingzhi 4 1, bamboo -5 -2, bamboo 5 0, plum 3 4, zither -1 3');
      p.live('hermit', mx + 1, my + 2);
      p.live(p.pick(['crane', 'deer', 'monkey', 'cat']), mx - 2, my + 2);
    },
  },
  // Two hosts met here.
  battlefield: {
    name: ['古战场', 'Battlefield'], hour: 'dusk', sizes: [[37, 29]], vast: true,
    build(p, site) {
      const { mx, my } = site, a = p.pick([0, Math.PI / 2]) + 0.3 * (p.random() - 0.5), [cos, sin] = [Math.cos(a), Math.sin(a)];
      // Two ragged fronts, thickest where they met, and open ground elsewhere.
      p.each(site, (x, y, dx, dy) => {
        const across = dx * cos + dy * sin, along = dy * cos - dx * sin, c = chance(p.world.seed, 95, x, y);
        if (c < 0.75 * Math.exp(-(across ** 2) / 14 - (along ** 2) / 70)) p.put(x, y, c < 0.18 ? 'char' : 'waste');
      });
      for (const side of [-1, 1]) for (let along = -10; along <= 10; along++) {
        // (Each lies where he stood, what he bore behind him.)
        const ragged = side * (2.4 + 1.6 * p.random()), at = far => [Math.round(mx + far * cos - along * sin), Math.round(my + far * sin + along * cos)], man = at(ragged), arms = at(ragged + side);
        if (Math.abs(along) === 10) { p.set(...man, 'banner'); continue; }
        if (p.random() > 1.05 - Math.abs(along) / 14 || !p.set(...man, p.random() < 0.85 ? 'bones' : 'skull')) continue;
        if (p.random() < 0.85) p.pile([arms], p.pick(['?arms', '?arms', '?weapon', '?weapon', 'shield']), man);
      }
      p.set(mx, my, 'stele');
      for (let i = 0; i < 9; i++) p.live(p.pick(['crow', 'crow', 'crow', 'ghost', 'wolf']), mx - 9 + p.upto(19), my - 7 + p.upto(15));
    },
  },
  // A market town: four roads into a square, shops about it, houses behind.
  town: {
    name: ['镇', 'Town'], hour: 'noon', sizes: [[39, 31], [35, 27]], vast: true,
    build(p, site) {
      const { x, y, w, h, mx, my } = site, { world } = p, round = p.random() < 0.5;
      site.plan = round ? 'roundtown' : 'town';
      p.stream = true;
      // (Round, but as a coin worn square: houses must fit in it.)
      const form = (dx, dy) => round ? Math.cbrt(Math.abs(dx / (w / 2)) ** 3 + Math.abs(dy / (h / 2)) ** 3) : Math.max(Math.abs(dx) / (w / 2), Math.abs(dy) / (h / 2));
      const square = (dx, dy) => round ? Math.hypot(dx, dy) < 5.6 : Math.abs(dx) < 6 && Math.abs(dy) < 4;
      const lanes = (dx, dy) => Math.abs(dx) < 1 || Math.abs(dy) < 1 || (!round && w > 36 && Math.abs(form(dx, dy) - 0.66) < 0.05);
      p.each(site, (u, v, dx, dy) => {
        if (form(dx, dy) > 1) return;
        p.put(u, v, square(dx, dy) ? 'plaza' : lanes(dx, dy) ? 'street' : 'soil');
      });
      const kinds = p.shuffled(HOUSING.town), wares = suppliers(p, site);
      p.pack(site, (u, v) => form(u - mx, v - my) < 0.98 && !square(u - mx, v - my) && !lanes(u - mx, v - my) && world.tile(u, v).ground === 'soil', (u, v) => lanes(u - mx, v - my) || square(u - mx, v - my),
        [[7, 5, 'hall'], [7, 6, 'hall'], [6, 5, 'hall'], [9, 5, 'hall'], [6, 5, 'hall'], [7, 7, 'octagon'], [5, 5, 'hall'], [9, 8, 'ell']], () => kinds.pop() ?? p.pick(['home', 'manor', 'home']), 26, undefined, 0);
      p.stream = false;
      p.each(site, (u, v, dx, dy) => {
        const t = world.tile(u, v), c = p.random();
        if (t.house || t.thing) return;
        if (t.ground === 'plaza') {
          // Stalls in rows, to both sides of the way through.
          if ((dx === -5 || dx === 2) && dy % 2 && square(dx + 2, dy)) (p.stall(u, v, c < 0.32 ? wares(dx, dy) : p.pick(['?ware', '?ware', '?ware', '?fruit', '?veg', '?crockery'])), p.live(p.among('market'), u, v - 1));
        }
        else if (t.ground === 'soil' && !lanes(dx, dy) && chance(world.seed, 71, u >> 2, v >> 2) < 0.45) {
          // A household's kitchen garden, one crop to a bed.
          p.put(u, v, 'field', (u + v * 3) % 4 ? flora('farm', p.land.warmth[v * WIDE + u] * 100, chance(world.seed, 72, u >> 2, v >> 2)) : null);
        } else if (t.ground === 'soil' && c < 0.12) p.set(u, v, p.pick(['willow', 'pagodaTree', 'plum', 'pagodaTree', 'lantern']));
        else if (t.ground === 'street' && c < 0.13) p.live(p.among(c < 0.05 ? 'market' : 'street'), u, v);
      });
      p.set(mx, my, round ? 'banyan' : 'arch');
      for (let i = 0; i < 6; i++) p.live(p.pick(['dog', 'cat', 'hen', 'donkey', '犬', 'mule', 'gander', '獒']), x + p.upto(w), y + p.upto(h));
    },
  },
  // Where horses are bred: long paddocks, a colour of coat to each.
  stud: {
    name: ['马场', 'Horse Farm'], hour: 'noon', sizes: [[33, 23]],
    build(p, site) {
      const { x, y, w, h, mx } = site;
      p.raise({ kind: 'stables', x: mx - 6, y: y + 1, w: 13, h: 6 });
      p.raise({ kind: 'saddler', x: x + 1, y: y + 1, w: 7, h: 5 });
      p.raise({ kind: 'home', x: x + w - 8, y: y + 1, w: 7, h: 5 });
      const coats = p.shuffled(['骊', '骢', '骝', '骠', '骅', '骐', '骓', '骏', 'horse', 'mule']);
      for (let k = 0; k < 6; k++) {
        const wide = 9, u = x + 1 + (k % 3) * 11, v = y + 9 + (k > 2 ? 7 : 0);
        p.pen(u, v, wide, 6, coats[k], 3);
        p.live('驹', u + 3, v + 3);
      }
      p.crowd(['shepherd', '骑', '仆', 'child'], mx - 5, y + 8, 11);
    },
  },
  // Fruit trees, a kind to each quarter, and paths between.
  orchard: {
    name: ['果园', 'Orchard'], hour: 'noon', sizes: [[25, 21]],
    build(p, site) {
      const { mx, my } = site, warm = p.land.warmth[my * WIDE + mx] * 100;
      const fruit = p.shuffled(['peach', 'plum', 'apricot', 'pear', 'persimmon', 'jujube', '李', '楂', '榴', 'tangerine', '柑', '橙', 'lychee', '枇', 'pomelo'].filter(k => [...(FLORA.wood ?? [])].some(e => e.key === k && e.lo - 8 <= warm && warm <= e.hi + 8)));
      p.each(site, (u, v, dx, dy) => {
        const path = dx === 0 || dy === 0, hut = dx > 1 && dx < 9 && dy > 1 && dy < 8;
        p.put(u, v, path ? 'path' : 'grass', !path && !hut && dx % 2 === 0 && dy % 2 === 0 ? fruit[((dx > 0) + 2 * (dy > 0)) % Math.max(fruit.length, 1)] ?? 'peach' : null);
      });
      p.raise({ kind: 'tithe', x: mx + 2, y: my + 2, w: 7, h: 5 });
      p.arrange(mx, my, 'hive -3 1, hive -5 1, 筐 3 1, 筐 4 1, 篮 5 1, 篮 6 1');
      p.crowd(['farmer', '佣', '妞', 'child', '养', 'bee', 'bee'], mx - 4, my, 9);
    },
  },
  // Stones that emperors and poets had cut, in rows like an army.
  steles: {
    name: ['碑林', 'Forest of Steles'], hour: 'mist', sizes: [[23, 21]],
    build(p, site) {
      const { mx, my } = site;
      p.manner('letters');
      walled(p, site, 'palace', 'moss');
      p.each(site, (u, v, dx, dy) => { if (p.world.tile(u, v).ground === 'moss' && dx % 2 === 0 && dy % 2 === 0 && Math.hypot(dx, dy) > 4) p.stand(u, v, 'stele'); });
      p.set(mx, my, 'pavilion');
      p.arrange(mx, my, 'cypress -3 0, cypress 3 0, cypress 0 -3');
      p.crowd(['scholar', '史', '客', 'elder', '僮'], mx - 1, my + 1, 3, 6);
    },
  },
  // Tea in rows that follow the hill round, and the house where it is dried.
  teahill: {
    name: ['茶园', 'Tea Garden'], hour: 'noon', sizes: [[27, 23]],
    build(p, site) {
      const { mx, my } = site, { world } = p;
      p.each(site, (u, v, dx, dy) => {
        const r = Math.hypot(dx, dy * 1.15) + 1.8 * noise(world.seed, 66, u / 7, v / 7, 2), out = Math.hypot(dx / (site.w / 2), dy / (site.h / 2));
        if (out > 1) return;
        const way = dx === 0 || dy === 0, row = Math.floor(r) % 3;
        p.put(u, v, way ? 'steps' : row ? 'slope' : 'balk', !way && row === 1 ? 'tea' : null);
      });
      p.raise({ kind: 'teahouse', x: mx - 4, y: my - 4, w: 9, h: 6 });
      p.arrange(mx, my, '篮 -3 2, 篮 -2 2, 篮 2 2, 篮 3 2');
      p.crowd(['farmer', '妞', 'woman', '佣', 'child', '挑', '贩'], mx - 6, my + 3, 13, 5);
    },
  },
  // A stronghold on piles in the middle of a lake, its boats inside the wall.
  waterfort: {
    name: ['水寨', 'Water Fortress'], hour: 'dusk', sizes: [[29, 23]],
    build(p, site) {
      const { x, y, w, h, mx, my } = site, { world } = p;
      if (p.sum('lake', x, y, w, h) < 0.4 * w * h) return void p.sites.pop();
      p.each(site, (u, v, dx, dy) => {
        const edge = Math.abs(dx) === w >> 1 || Math.abs(dy) === h >> 1, gate = dx === 0 && dy > 0, dock = Math.abs(dx) > 1 && Math.abs(dx) < 5 && Math.abs(dy) > 1 && Math.abs(dy) < 10;
        p.put(u, v, edge ? (gate ? 'road' : 'palisade') : dock ? 'pond' : 'pier', edge && gate ? 'gate' : null);
        if (dock && Math.abs(dx) === 3 && dy % 3 === 0) p.stand(u, v, p.pick(['画舫', '渔船', 'boat', '筏']));
      });
      const kinds = p.shuffled(['den', 'arsenal', 'fishhouse', 'cookhouse']);
      for (const a of [-12, 6]) for (const b of [-9, 4]) p.raise({ kind: kinds.pop(), x: mx + a, y: my + b, w: 7, h: 6, roof: 'thatch', wall: 'logs' });
      p.set(mx, my, 'banner');
      for (const [a, b] of [[-1, 9], [1, 9], [-1, -9], [1, -9]]) p.set(mx + a, my + b, 'lantern');
      p.crowd(['bandit', 'bandit', 'bandit', 'bandit', 'fisher', 'fisher', 'boatman'], mx - 1, my - 9, 3, 19);
    },
  },
  estate: {
    name: ['庄', 'Manor'], hour: 'noon', sizes: [[35, 31]],
    build(p, site) {
      const { x, y, w, h, mx } = site;
      walled(p, site, 'wall', 'plaza');
      // Three courts, one behind the other, the family's pond at the back.
      p.each(site, (u, v, dx) => { if (v > y && v < y + 8 && u > x && u < x + w - 1) p.put(u, v, Math.hypot(dx / 9, (v - y - 4) / 2.6) < 1 ? 'pond' : 'grass', null); });
      p.raise({ kind: 'manor', x: mx - 6, y: y + 8, w: 13, h: 7, wide: 3, roof: 'tiles' });
      p.raise({ kind: 'ancestors', x: mx - 5, y: y + 18, w: 11, h: 6, wide: 3, roof: 'tiles' });
      const wings = p.shuffled(['bower', 'study', 'kitchen', 'treasury', 'stables', 'granary', 'embroidery', 'library']);
      for (const s of [x + 2, x + w - 9]) for (const v of [y + 9, y + 16, y + 23]) p.raise({ kind: wings.pop(), x: s, y: v, w: 7, h: 6 });
      p.each(site, (u, v, dx, dy) => {
        const t = p.world.tile(u, v);
        if (t.ground === 'grass') p.garden(u, v, dx, dy, 0.3, 'willow', 'peony', 'rockery', 'osmanthus');
        else if (t.ground === 'pond' && p.random() < 0.16) p.stand(u, v, 'lotus');
        else if (t.ground === 'plaza' && !t.thing && p.random() < 0.03) p.set(u, v, p.pick(['lantern', 'plum', '石墩']));
      });
      gather(p, mx, y + h - 5, 4, '仆', '婢', 'dog', 'child', 'elder', '账', '婢');
    },
  },
  nunnery: {
    name: ['庵', 'Nunnery'], hour: 'dusk', sizes: [[25, 21]],
    build(p, site) {
      const { x, y, w, mx, my } = site;
      walled(p, site, 'wall', 'moss');
      p.raise({ kind: 'worship', x: mx - 5, y: y + 2, w: 11, h: 7, wide: 3, roof: 'tiles', wall: 'palace', back: 'buddha', who: ['nun', 'nun'] });
      for (const s of [x + 2, x + w - 8]) p.raise({ kind: 'cells', x: s, y: my + 2, w: 6, h: 6, plan: 'hall', roof: 'tiles', who: ['nun'] });
      p.set(mx, my + 2, 'censer');
      p.each(site, (u, v, dx, dy) => { if (p.world.tile(u, v).ground === 'moss') p.garden(u, v, dx, dy, 0.3, 'plum', 'orchid', 'bamboo', 'chrysanthemum'); });
      gather(p, mx, my + 5, 4, 'nun', 'nun', 'cat', 'woman', 'crane');
    },
  },
  vineyard: {
    name: ['葡萄园', 'Vineyard'], hour: 'noon', sizes: [[29, 22]],
    build(p, site) {
      const { mx, y } = site;
      p.each(site, (u, v, dx, dy) => { const lane = dx === 0 || dy % 3 === 0; p.put(u, v, lane ? 'balk' : 'field', !lane && p.random() < 0.9 ? '葡' : null); });
      p.fill(mx - 7, y, 15, 8, 'soil');
      p.raise({ kind: 'brewery', x: mx - 5, y: y + 1, w: 11, h: 6, has: ['瓮', 'vat', '瓮', '桶', '桶', '?fruit.grape', '?wine.grape', '?wine.grape', '?fruit.grape'] });
      for (const [thing, a] of [['篮', -5], ['篮', -4], ['筐', 4], ['筐', 5]]) p.set(mx + a, y + 7, thing);
      gather(p, mx, y + 10, 5, 'farmer', '佣', '妞', 'child', 'merchant', 'donkey');
    },
  },
  saltworks: {
    name: ['盐场', 'Salt Works'], hour: 'noon', sizes: [[31, 25], [25, 21]],
    build(p, site) {
      const { x, y, w, mx } = site;
      p.each(site, (u, v) => {
        const pan = (u - x) % 6 && (v - y - 8) % 4 && v > y + 8;
        p.put(u, v, v < y + 8 ? 'clay' : pan ? 'saltpan' : 'dyke', pan && p.random() < 0.09 ? '海盐' : null);
      });
      for (const s of [x + 2, x + w - 11]) p.raise({ kind: 'saltern', x: s, y: y + 1, w: 9, h: 6 });
      for (const [thing, a] of [['筐', -2], ['筐', -1], ['桶', 1], ['扁', 2]]) p.set(mx + a, y + 6, thing);
      gather(p, mx, y + 11, 6, '挑', '挑', 'farmer', 'farmer', 'woman', 'egret');
    },
  },
  stilts: {
    name: ['水村', 'Water Village'], hour: 'dusk', sizes: [[31, 15]],
    build(p, site) {
      const { x, y, w, h, mx, my } = site;
      if (p.sum('lake', x, y, w, h) < 0.2 * w * h) return void p.sites.pop();
      p.each(site, (u, v, dx, dy) => {
        if (Math.abs(dy) <= 1 || (Math.abs(dx) <= 1 && dy > 0)) p.put(u, v, 'pier');
        else if (!p.world.tile(u, v).is.wet) p.put(u, v, 'pond');
      });
      const kinds = p.shuffled(['fishhouse', 'boatyard', 'home', 'home', 'teahouse', 'home']);
      for (const [a, b] of [[-14, -6], [-3, -6], [8, -6], [-14, 2], [8, 2]]) p.raise({ kind: kinds.pop(), x: mx + a, y: my + b, w: 7, h: 5, side: b < 0 ? 's' : 'n', wall: 'wattle', roof: 'thatch' });
      for (const [a, b] of [[-6, -4], [6, -4], [-6, 4], [5, 4], [-5, -6], [6, 6]]) p.stand(mx + a, my + b, p.pick(['渔船', '画舫', 'boat', '筏']));
      for (const a of [-12, -6, 5, 12]) p.set(mx + a, my - 1, 'lantern');
      p.crowd(['fisher', 'fisher', 'woman', 'child', 'boatman', 'cat'], mx - 13, my, 27);
      gather(p, mx, my + 3, 7, 'duck', 'duck', 'duck');
    },
  },
  pagodas: {
    name: ['塔林', 'Pagoda Forest'], hour: 'mist', sizes: [[23, 25]],
    build(p, site) {
      const { mx, my } = site;
      p.each(site, (u, v, dx, dy) => {
        const row = Math.floor(dy / 3), tower = dy % 3 === 0 && Math.abs(dx) > 1 && (dx + (row & 1 ? 2 : 0)) % 4 === 0;
        p.put(u, v, Math.abs(dx) <= 1 ? 'slab' : 'moss', tower ? 'pagoda' : null);
      });
      p.each(site, (u, v) => { if (p.world.tile(u, v).ground === 'moss' && p.random() < 0.14) p.set(u, v, p.pick(['cypress', 'pine', 'stele', 'incense', 'candle'])); });
      gather(p, mx, my, 9, 'monk', 'monk', 'disciple', 'elder', 'monkey', 'crow', 'crow');
    },
  },
  fair: {
    name: ['庙会', 'Temple Fair'], hour: 'night', sizes: [[31, 25], [27, 23]],
    build(p, site) {
      const { w, h, mx, my } = site;
      p.each(site, (u, v, dx, dy, ox, oy) => { if (Math.hypot(ox, oy) < 1) p.put(u, v, Math.hypot(dx, dy * 1.2) < 7 ? 'plaza' : 'soil'); });
      const wares = suppliers(p, site);
      // A stage in the middle, stalls in two rings, and lamps between them.
      p.fill(mx - 3, my - 3, 7, 4, 'terrace');
      p.fill(mx - 1, my + 1, 3, 1, 'stairs');
      for (const [a, thing] of [[-3, 'drum'], [3, 'drum'], [0, 'lantern']]) p.set(mx + a, my - 3, thing);
      p.crowd(['actor', '舞', '耍', '乐'], mx - 2, my - 2, 5, 2);
      for (const [n, r] of [[14, 0.62], [20, 0.88]]) circle(n, w / 2 * r, 0.5, h / 2 * r).forEach(([dx, dy], k) => {
        if (Math.abs(Math.round(dx)) < 2) return;
        if (k % 4 === 0) p.set(mx + dx, my + dy, 'lantern');
        else p.stall(Math.round(mx + dx), Math.round(my + dy), r > 0.8 ? wares(dx, dy) : p.pick(['?ware', '?ware', '?snack', '?bread', '?wear', '?fruit', '玩', '伞']), r > 0.8 ? 2 : 1, Math.sign(dx));
      });
      gather(p, mx, my, 10, ...Array.from({ length: 26 }, () => p.among(p.random() < 0.6 ? 'market' : 'village')), 'child', 'child', 'monkey', 'dog');
    },
  },
  // Where the wares of a country are made. The land says which plans there can be: by
  // water the potters live along it, where they wash their clay; on a slope one long
  // kiln climbs it; and anywhere all may be about one great kiln. The nearer a town, the more
  // workshops there are.
  kilns: {
    name: ['窑场', 'Kilns'], hour: 'dusk', sizes: [[31, 23], [27, 21]], craft: '烧',
    build(p, site) {
      const { x, y, w, h, mx, my } = site, { world, land } = p, high = (u, v) => land.height[clamp(v, 0, DEEP - 1) * WIDE + clamp(u, 0, WIDE - 1)];
      const east = high(mx + 11, my) - high(mx - 11, my), south = high(mx, my + 9) - high(mx, my - 9), climbs = Math.abs(east) > Math.abs(south);
      const wet = new Set(), out = (dx, dy, from) => dx === 0 && dy > from, dry = (dx, dy) => { const t = world.tile(mx + dx, my + dy); return t && !t.is.wet; };
      p.each(site, (u, v) => { if (world.tile(u, v).is.wet) for (let b = -2; b <= 2; b++) for (let a = -2; a <= 2; a++) wet.add((v + b) * WIDE + u + a); });
      const washed = (dx, dy) => wet.has((my + dy) * WIDE + mx + dx);
      // (By the water the kiln is on the bank, as near the middle as there is room.)
      const [bx, by] = [...circle(1, 0), ...[3, 6, 9].flatMap(r => circle(8, r))].map(c => c.map(Math.round)).find(([a, b]) => [-1, 0, 1].every(k => dry(a, b + k) && !washed(a, b + k))) ?? [];
      const plans = {
        // (It is fired from its foot, and a path goes up beside it.)
        dragon: climbs ? [(dx, dy) => dy === 0 && Math.abs(dx) < 8, (dx, dy) => (dy === 2 && Math.abs(dx) < 11) || out(dx, dy, 2)] : [(dx, dy) => dx === -2 && dy > -9 && dy < 5, (dx, dy) => dx === 0 && dy > -10],
        washing: [(dx, dy) => dx === bx && Math.abs(dy - by) < 2, (dx, dy) => washed(dx, dy) || out(dx, dy, 2)],
        greatkiln: [(dx, dy) => Math.max(Math.abs(dx), Math.abs(dy)) < 2, (dx, dy) => Math.max(Math.abs(dx), Math.abs(dy)) === 3 || out(dx, dy, 3)],
      };
      // Of the plans that the land allows, the one that there are fewest of. A kiln
      // stands whole on dry ground, or is not built.
      const whole = ([burns]) => { let n = 0; for (let b = -10; b <= 10; b++) for (let a = -10; a <= 10; a++) if (burns(a, b)) { if (!dry(a, b)) return false; n++; } return n > 0; };
      const can = [Math.max(Math.abs(east), Math.abs(south)) > 0.07 * (land.foot - land.sea) && 'dragon', wet.size > 40 && 'washing', 'greatkiln'].filter(k => k && whole(plans[k]));
      const others = plan => p.sites.filter(s => s !== site && s.plan === plan).length;
      if (!can.length) return void p.sites.pop();
      const plan = site.plan = can.reduce((a, b) => others(b) < others(a) ? b : a), [burns, street] = plans[plan];
      p.stream = true;
      p.each(site, (u, v, dx, dy, a, b) => {
        const r = Math.hypot(a, b);
        if (street(dx, dy) && r < 1.1) p.put(u, v, plan === 'dragon' && dy < 5 ? 'steps' : 'track');
        else if (r < 0.72) p.put(u, v, 'soil');
        else if (r < 1 && noise(world.seed, 67, u / 5, v / 5, 1) > 0) p.put(u, v, 'clay');
      });
      const town = Math.min(...p.sites.filter(s => ['capital', 'town', 'harbour'].includes(s.kind)).map(s => Math.hypot(s.mx - mx, s.my - my))), shops = town < 130 ? 3 : town < 230 ? 2 : 1;
      const kinds = ['pottery', ...p.shuffled([...Array(shops - 1).fill('pottery'), ...Array(1 + shops).fill('home')])], many = kinds.length;
      const free = (u, v) => Math.hypot((u - mx) / (w / 2), (v - my) / (h / 2)) < 1.15 && !street(u - mx, v - my) && ![-1, 0, 1].some(a => [-1, 0, 1].some(b => burns(u - mx + a, v - my + b)));
      p.pack({ x: x + 1, y: y + 1, w: w - 2, h: h - 2 }, free, (u, v) => street(u - mx, v - my), [[10, 6, 'hall'], [9, 6, 'hall'], [7, 6, 'hall'], [7, 5, 'hall']], () => kinds.shift(), many);
      p.each(site, (u, v, dx, dy) => { if (burns(dx, dy)) (p.stand(u, v, null), p.set(u, v, 'kiln')); });
      // What waits for the fire, in rows not far from it.
      for (let tries = 0, rows = 0; tries < 90 && rows < 1 + shops; tries++) {
        const u = mx - 9 + p.upto(17), v = my - 7 + p.upto(15);
        if (![0, 1, 2].every(k => vacant(world.tile(u + k, v)) && !world.tile(u + k, v).thing && !street(u + k - mx, v - my))) continue;
        for (const k of [0, 1, 2]) p.set(u + k, v, 'clayware');
        rows++;
      }
      gather(p, mx, my, 8, ...Array(2 * shops).fill('potter'), 'woman', 'woodcutter', 'donkey', 'dog');
    },
  },
  quarry: {
    name: ['采石场', 'Quarry'], hour: 'noon', sizes: [[25, 21]],
    build(p, site) {
      const { mx, my, y } = site;
      // Cut down in steps, each a little lower, and out by the south.
      p.each(site, (u, v, dx, dy) => {
        const r = Math.max(Math.abs(dx) / 12, Math.abs(dy) / 10) + 0.12 * noise(p.world.seed, 67, u / 5, v / 5, 1), out = Math.abs(dx) <= 1 && dy > 0;
        if (r > 1 && !out) return;
        p.put(u, v, out ? 'track' : ['rubble', 'rock', 'terrace', 'rock'][Math.floor(r * 7) % 4]);
      });
      p.raise({ kind: 'mason', x: mx - 9, y: y + 3, w: 7, h: 5 });
      p.each(site, (u, v) => { const t = p.world.tile(u, v); if (!t.house && ['rubble', 'rock', 'terrace'].includes(t.ground) && p.random() < 0.06) p.set(u, v, 'boulder'); });
      gather(p, mx, my, 7, 'miner', 'miner', 'miner', '工', '工', '挑', 'ox');
    },
  },
  duel: {
    name: ['擂台', 'Duelling Stage'], hour: 'noon', sizes: [[25, 21]],
    build(p, site) {
      const { mx, my, y } = site;
      p.each(site, (u, v, dx, dy) => { if (Math.hypot(dx / 12.4, dy / 10.4) < 1) p.put(u, v, Math.abs(dx) <= 5 && Math.abs(dy) <= 4 ? (Math.abs(dx) === 5 || Math.abs(dy) === 4 ? 'stairs' : Math.hypot(dx, dy) < 3.2 ? 'mosaic' : 'terrace') : 'soil'); });
      for (const a of [-4, 4]) for (const b of [-3, 3]) p.set(mx + a, my + b, 'banner');
      p.live('swordsman', mx - 1, my);
      p.live('拳', mx + 1, my);
      // A rack of weapons to each side.
      for (const a of [-8, 8]) if (p.set(mx + a, my - 2, 'shelf')) p.pile([-1, 0, 1].map(b => [mx + a, my + b]), '?weapon', [mx + a, my - 2]);
      p.set(mx, y + 2, 'drum');
      for (const [dx, dy] of circle(22, 7.5, 0, 6.4)) p.live(p.among(p.random() < 0.5 ? 'road' : 'village'), mx + dx, my + dy);
    },
  },
  lotusfarm: {
    name: ['荷塘', 'Lotus Ponds'], hour: 'mist', sizes: [[27, 21]],
    build(p, site) {
      const { x, y, mx, my } = site;
      p.each(site, (u, v) => {
        const bank = (u - x) % 9 === 4 || (v - y) % 7 === 3, c = p.random();
        p.put(u, v, bank ? 'dyke' : 'paddy', bank ? null : c < 0.3 ? 'lotus' : c < 0.5 ? '荷' : c < 0.58 ? '菡' : c < 0.66 ? '蕖' : c < 0.7 ? '藕' : null);
      });
      p.fill(mx - 4, my - 4, 9, 8, 'dyke');
      p.raise({ kind: 'home', x: mx - 3, y: my - 3, w: 7, h: 5, wall: 'wattle', roof: 'thatch' });
      gather(p, mx, my, 9, '妞', '妞', 'woman', 'frog', 'frog', 'frog', 'duck', 'duck', 'egret', 'egret', 'fisher');
    },
  },
  // A garden of the south: a lake that nobody would think was dug, a walk
  // round it under a roof, and at every turn something to stop for.
  garden: {
    name: ['园', 'Garden'], hour: 'mist', sizes: [[41, 33], [35, 29]], vast: true,
    build(p, site) {
      const { x, y, w, h, mx, my } = site, { world } = p, style = p.manner('letters');
      const deep = (u, v) => Math.hypot((u - mx) / (w * 0.36), (v - my - 1) / (h * 0.34)) + 0.42 * noise(world.seed, 65, u / 8, v / 8, 2);
      p.each(site, (u, v, dx, dy) => {
        const edge = Math.abs(dx) === w >> 1 || Math.abs(dy) === h >> 1, d = deep(u, v), isle = Math.hypot(dx - 4, dy - 1) < 2.6;
        p.put(u, v, edge ? (Math.abs(dx) <= 1 && dy > 0 ? 'slab' : 'palace') : isle ? 'moss' : d < 0.86 ? 'pond' : d < 1.02 ? 'gallery' : 'grass', edge && Math.abs(dx) <= 1 && dy > 0 ? 'gate' : null);
      });
      // The bridge has nine turns, for ghosts and for the view.
      let [u, v] = [mx - Math.round(w * 0.36), my + 3];
      for (let k = 0; u < mx + 4; k++) for (let n = 0; n < (k % 2 ? 2 : 4); n++) { p.put(u, v, 'bridge'); k % 2 ? v += k % 4 === 1 ? -1 : 1 : u++; }
      p.set(mx + 4, my + 1, 'pavilion');
      p.raise({ kind: 'study', x: mx - 5, y: y + 1, w: 11, h: 7, plan: 'hall', wide: 3, ...GRAND, back: 'painting' });
      for (const [a, b, plan, kind] of [[2, h - 9, p.pick(['hexagon', 'zigzag']), 'teahouse'], [w - 11, h - 9, 'petals', 'instruments'], [w - 10, 2, 'octagon', 'library'], [2, 2, 'ell', 'manor']]) p.raise({ kind, x: x + a, y: y + b, w: 9, h: 7, plan, ...GRAND, side: b > 9 ? 'n' : 's' });
      p.each(site, (u, v, dx, dy) => {
        const t = world.tile(u, v), c = p.random();
        if (t.ground === 'pond' && c < 0.12) p.stand(u, v, p.pick(['lotus', '荷', '荇']));
        else if (t.ground === 'pond' && c > 0.96) p.live(p.pick(['carp', 'mandarin']), u, v);
        else if (t.ground === 'grass' && c < 0.2) p.set(u, v, p.pick(['bamboo', 'plum', 'rockery', 'rockery', 'peony', '棠', '芙', 'willow', 'pine', 'maple', 'orchid']));
        else if (t.ground === 'gallery' && c < 0.03) p.set(u, v, 'lantern');
      });
      p.crowd(['scholar', '乐', 'woman', '婢', 'crane', 'child', '孔'], mx - 9, my + 8, 19, 3);
    },
  },
  // Storehouses along a quay, and piers out to where the water is deep.
  harbour: {
    name: ['港', 'Harbour'], hour: 'noon', sizes: [[33, 27], [29, 23]], vast: true,
    build(p, site) {
      const { x, y, w, h, mx, my } = site, { world } = p;
      p.stream = true;
      p.each(site, (u, v) => p.put(u, v, 'plaza'));
      const lanes = (u, v) => Math.abs(u - mx) <= 1 || Math.abs(v - my) <= 1, kinds = p.shuffled(HOUSING.harbour);
      p.pack(site, (u, v) => u > x && v > y && u < x + w - 1 && v < y + h - 1 && !lanes(u, v) && world.tile(u, v).ground === 'plaza', lanes, [[7, 5, 'hall'], [6, 5, 'hall'], [13, 5, 'hall']], () => kinds.pop() ?? 'warehouse', 16);
      p.stream = false;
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
          p.put(u, v, 'pier');
          const [a, b] = [u + (e ? 1 : -1) * Math.abs(dy), v + (e ? 1 : -1) * Math.abs(dx)];
          if (k % 5 === 2 && ['deep', 'bay', 'shallow'].includes(world.tile(a, b)?.ground)) p.stand(a, b, p.pick(['boat', '渔船', '筏', '渔船', '楼船', '楼船']));
        } else if (t.ground !== 'plaza') p.put(u, v, 'road');
      }
      for (const [a, b] of [[-3, -3], [3, -3], [-3, 3], [3, 3]]) p.set(mx + a, my + b, 'lantern');
      for (let i = 0; i < 22; i++) p.live(p.pick([p.among('coast'), p.among('market'), '挑', '纤']), x + p.upto(w), y + p.upto(h));
    },
  },
  // Buddhas cut in the living rock, a chamber each, along one face of it.
  grotto: {
    name: ['石窟', 'Grottoes'], hour: 'dusk', sizes: [[31, 15]],
    build(p, site) {
      const { x, y, w, h, mx } = site;
      p.manner('dharma');
      p.fill(x, y, w, h - 5, 'cliff');
      p.fill(x, y + h - 5, w, 5, 'slab');
      for (let u = x + 2, k = 0; u + 3 < x + w; u += 4, k++) {
        const great = Math.abs(u + 1 - mx) < 3, deep = great ? 7 : 3 + (k * 5) % 3;
        p.fill(u, y + h - 5 - deep, 3, deep, 'mosaic');
        p.stand(u + 1, y + h - 5 - deep, 'buddha');
        if (great) p.fill(u, y + h - 5 - deep, 3, 1, 'brocade', 'buddha');
        for (const s of [0, 2]) p.set(u + s, y + h - 6, s ? 'candle' : 'incense');
      }
      for (let u = x + 1; u < x + w; u += 6) p.set(u, y + h - 2, '幡');
      for (let i = 0; i < 9; i++) p.live(p.among('temple'), x + p.upto(w), y + h - 4 + p.upto(3));
    },
  },
  // A round tower to watch the stars from, and the year laid out about it in
  // twelve stones.
  observatory: {
    name: ['观星台', 'Observatory'], hour: 'night', sizes: [[23, 23]], vast: true,
    build(p, site) {
      const { mx, my, w } = site, style = p.manner('dao'), R = w / 2;
      p.each(site, (u, v, dx, dy) => { const r = Math.hypot(dx, dy); if (r < R) p.put(u, v, r > R - 3 ? 'grass' : Math.abs(r - R * 0.62) < 0.6 ? 'array' : 'slab'); });
      p.raise({ kind: 'starroom', x: mx - 4, y: my - 4, w: 9, h: 9, plan: 'round', ways: 4, ...GRAND, tiers: true, back: '仪', floor: style.lay });
      circle(12, R - 2.6).forEach(([dx, dy], k) => p.set(mx + dx, my + dy, k % 3 ? 'stele' : '仪'));
      p.crowd(['daoist', 'scholar', 'disciple'], mx - 6, my + 6, 13);
    },
  },
  // Four walls against the sand, rooms inside them, and camels in the court.
  caravanserai: {
    name: ['客栈', 'Caravanserai'], hour: 'dusk',
    build(p, site) {
      const { x, y, w, h, mx, my } = site;
      site.gate = [mx, y + h];
      p.fill(x, y, w, h, 'soil');
      p.raise({ kind: 'inn', x, y, w, h, plan: 'court', wall: 'earth', roof: 'sod', side: 's', has: ['stove', 'bed', 'table', 'teapot', 'bed', '筐', 'bed', 'jar', 'bed', '鏊子', '?rug*3', '?ware*4', '?felt'], who: ['胡', '胡', 'cook', 'courier', 'swordsman', '舞', 'merchant'] });
      p.set(mx, my, 'well');
      p.arrange(mx, my, 'trough 3 0, hay 4 0, fire -2 -2');
      for (let i = 0; i < 6; i++) p.live('camel', mx - 5 + p.upto(11), my - 2 + p.upto(5));
    },
  },
  // Baths about a hot spring, where the monkeys come too.
  bath: {
    name: ['汤泉', 'Hot Baths'], hour: 'night',
    build(p, site) {
      const { x, y, w, h, mx, my } = site, { world } = p;
      p.each(site, (u, v, dx, dy) => {
        const edge = Math.abs(dx) === w >> 1 || Math.abs(dy) === h >> 1;
        if (world.tile(u, v).ground === 'hotspring') return;
        p.put(u, v, edge ? (Math.abs(dx) < 1 && dy > 0 ? 'slab' : 'palisade') : 'slab', edge && Math.abs(dx) < 1 && dy > 0 ? 'gate' : null);
      });
      for (const s of [-1, 1]) for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) p.put(mx + s * 6 + a, my + 3 + b, 'hotspring');
      for (const s of [-1, 1]) p.raise({ kind: 'bathhouse', x: mx + s * 5 - 3, y: y + 1, w: 7, h: 5, roof: 'shingle', wall: 'logs' });
      p.arrange(mx, my, 'lantern -3 5, lantern 3 5, pine -8 0, maple 8 0, 桶 -4 2, 盆 4 2, boulder 3 -2, bamboo -8 5');
      p.crowd(['elder', 'nurse', '客', '母', '猕', '猕', '猕', '婢'], mx - 6, my, 13, 6);
    },
  },
  // Cabins of whole logs in the deep wood.
  lodge: {
    name: ['猎屋', 'Hunting Lodge'], hour: 'snow', sizes: [[17, 12]],
    build(p, site) {
      const { x, y, w, h, mx, my } = site;
      p.each(site, (u, v, dx, dy, ox, oy) => { if (Math.hypot(ox, oy) < 0.95) p.put(u, v, 'soil'); });
      for (const [a, b, wide] of [[2, 1, 7], [10, 4, 6]]) p.raise({ kind: 'cabin', x: x + a, y: y + b, w: wide, h: 5, wall: 'logs', roof: 'shingle' });
      p.arrange(mx, my, 'fire -1 3, timber 3 4, timber 4 4, stump 2 5, axe 3 5');
      p.crowd(['hunter', 'woodcutter', 'dog', 'dog', '采'], mx - 3, my + 2, 7, 3);
    },
  },
  tombs: {
    name: ['陵', 'Tombs'], hour: 'night', sizes: [[28, 22]],
    build(p, { x, y, w, h, gate }) {
      const mid = x + (w >> 1);
      gate[0] = mid; gate[1] = y + h - 1;
      p.fill(mid, y + 6, 1, h - 6, 'road');
      for (let v = y + 9; v < y + h - 1; v += 3) for (let u = x + 1; u < x + w - 1; u += 3) {
        if (Math.abs(u - mid) < 2) continue;
        p.put(u, v, 'soil', p.random() < 0.85 ? 'grave' : 'stele');
        if (p.random() < 0.5) p.stand(u, v - 1, 'stele');
      }
      for (let u = x; u < x + w; u += 4) p.put(u, y + 7, 'soil', p.random() < 0.5 ? 'dead' : 'cypress');
      // The great mound, and the way into it.
      p.fill(mid - 4, y + 1, 9, 5, 'rock', 'boulder');
      p.fill(mid - 3, y, 7, 1, 'rock', 'boulder');
      for (const u of [mid - 2, mid + 2]) (p.stand(u, y + 7, 'candle'), p.stand(u, y + 9, 'stele'));
      p.put(mid, y + 6, 'crypt', null);
      p.live('ghost', mid - 5, y + 11);
      p.live('ghost', mid + 6, y + 14);
      p.crypt(mid, y + 5);
    },
  },
  // Where the couriers change horses.
  post: {
    name: ['驿', 'Post House'], hour: 'dusk',
    // (By a border it is an inn, between the two places at the `ends` of the road.)
    build(p, { x, y, w, h, side, ends }) {
      p.fill(x, y, w, h, 'soil');
      p.raise({ x, y, w, h: h - 1, side, ...(ends ? { kind: 'inn', has: ['stove', 'table', 'bed', 'shelf', 'chest', 'bench', 'table', 'bed', 'shelf', '?ware*6', '?drink', '?cake'] } : { kind: 'post' }) });
      for (let k = 0; k < 2; k++) p.live('horse', x + 3 * k + 1, y + h - 1);
      p.set(x + 9, y + h - 1, 'trough');
    },
  },
  cave: {
    name: ['洞', 'Cavern'], hour: 'under',
  },
};

// Who chooses a site when: how many of a kind on the first land (of a kind that is
// 1.4 there is one, and two on a larger land; of one that is 1 only ever one), how far from any other, how much
// of its ground may be water and how much mountain (a town has its stream, the
// city's moat drinks its river, and a monastery is cut into the hillside), and
// how well a country suits it. Those are shares of the ground about it;
// `count` counts tiles of a sort in any rectangle.
const SURVEY = [
  ['capital', 1, 0, [0.12, 0.1], by => 3 * Math.min(by.water, 0.12) - 2 * by.snow - 2 * by.high - by.sea - by.dry],
  ['sect', 2, 14, [0.03, 0.9], by => 2 * Math.min(by.high, 0.6) - by.sea - 0.5 * by.dry],
  ['monastery', 2, 14, [0.03, 0.85], by => 2 * Math.min(by.high, 0.5) - by.sea - 0.4 * by.snow - by.dry],
  ['village', 1.4, 16, [0.12, 0.02], by => 3 * Math.min(by.sea, 0.25) + 0.4 * by.wood],
  ['village', 1.4, 16, [0.12, 0.02], by => 2 * Math.min(by.dry, 0.5) + 2 * Math.min(by.water, 0.05)],
  ['village', 1.4, 16, [0.12, 0.02], by => by.snow + Math.min(by.water, 0.1)],
  ['fortress', 1.4, 12, [0.04, 0.7], by => by.snow + 0.8 * Math.min(by.high, 0.4)],
  ['shrine', 2, 12, [0.03, 0.85], by => 1.5 * Math.min(by.high, 0.4) + by.wood - by.snow],
  ['monastery', 1, 14, [0.03, 0.5], by => by.wood - by.snow - by.dry],
  ['cult', 1, 12, [0.04, 0.8], by => by.wood + 0.5 * by.dry + Math.min(by.high, 0.3)],
  ['camp', 2, 10, [0.04, 0.3], by => 2 * by.wood + Math.min(by.high, 0.2)],
  ['tombs', 2, 10, [0.02, 0.3], by => 0.6 * by.dry + 0.4 * by.wood + Math.min(by.high, 0.1)],
  ['village', 4.5, 16, [0.12, 0.02], by => 3 * Math.min(by.water, 0.1) + 0.5 * by.wood - by.snow - by.dry],
  ['town', 3, 20, [0.1, 0.02], by => 2 * Math.min(by.water, 0.1) - 0.6 * by.snow - 0.5 * by.dry - 0.5 * by.sea],
  ['harbour', 1.4, 8, [0.12, 0.02], by => 3 * Math.min(by.sea, 0.3) - by.snow],
  ['garden', 1, 8, [0.2, 0.05], by => Math.min(by.water, 0.1) * 4 - by.snow - by.dry],
  ['grotto', 1, 8, [0.02, 0.95], ({ count, x, y, w, h }) => Math.min(count('high', x, y - 6, w, h) / (w * h), 0.9) - count('high', x, y + h, w, 8) / (w * 8)],
  ['observatory', 1, 8, [0.02, 0.6], by => 1.5 * Math.min(by.high, 0.4) - by.snow],
  ['lodge', 4, 12, [0.03, 0.05], by => by.wood + 0.7 * by.snow - by.dry],
  ['stud', 1.4, 8, [0.04, 0.02], by => 2 * by.dry - by.high],
  ['orchard', 2, 8, [0.05, 0.02], by => by.wood - by.snow - by.dry],
  ['steles', 1, 8, [0.03, 0.4], by => by.wood + Math.min(by.high, 0.2) - by.snow],
  ['teahill', 2, 8, [0.02, 0.2], by => 2 * Math.min(by.high, 0.3) + by.wood - 2 * by.snow - by.dry],
  ['waterfort', 1, 6, [1, 0], by => by.lake],
  ['mine', 2, 8, [0.04, 0.5], by => 2 * Math.min(by.high, 0.5) - by.snow],
  ['academy', 1, 6, [0.05, 0.7], by => by.wood + Math.min(by.water, 0.1) - by.snow - by.dry],
  ['altar', 1, 8, [0.02, 0.4], by => 0.3 * by.wood - by.snow],
  ['ruins', 3, 8, [0.08, 0.3], by => by.wood + 0.4 * by.dry],
  ['battlefield', 1, 6, [0.06, 0.1], by => by.dry + 0.2 - by.wood],
  ['mill', 4, 6, [0.45, 0.1], ({ count, x, y, w, h }) => count('brook', x + 2, y + 2, w - 4, h - 4) > 5 ? 1 - Math.abs(count('damp', x, y, w, h) - 26) * 0.02 : -1],
  ['hermitage', 4, 14, [0.02, 0.8], by => 1.5 * Math.min(by.high, 0.6) + 0.3 * by.wood],
  ['estate', 2, 5, [0.06, 0.06], by => 2 * Math.min(by.water, 0.06) + 0.3 * by.wood - by.snow - by.dry - by.high],
  ['nunnery', 1, 7, [0.02, 0.3], by => by.wood + Math.min(by.high, 0.2) - by.snow - by.dry],
  ['vineyard', 1, 7, [0.03, 0.05], by => 1.5 * Math.min(by.dry, 0.6) - by.snow - by.high],
  ['saltworks', 1.4, 7, [0.15, 0.02], by => 3 * Math.min(by.sea, 0.3) - by.snow],
  ['stilts', 2, 6, [1, 0], by => by.lake],
  ['pagodas', 1, 7, [0.02, 0.4], by => by.wood + Math.min(by.high, 0.3) - by.snow - by.dry],
  ['fair', 1, 7, [0.03, 0.05], by => 0.5 * by.wood - by.snow - by.dry - by.high],
  ['kilns', 3, 10, [0.12, 0.25], by => 6 * Math.min(by.share('clay'), 0.12) + 0.4 * by.wood + 0.5 * Math.min(by.high, 0.2) - by.snow - by.sea],
  ['quarry', 1.4, 7, [0.02, 0.8], by => 2 * Math.min(by.high, 0.5) - by.snow],
  ['duel', 1, 7, [0.03, 0.2], by => 0.3 * by.wood - by.snow + 0.2 * Math.min(by.high, 0.3)],
  ['lotusfarm', 2, 7, [0.3, 0.02], by => 3 * Math.min(by.water, 0.12) - 2 * by.snow - by.dry - by.sea],
];

// ------------------------------------------------------------ landmarks
// Small scenes that stand by themselves in the wild: the country, how common,
// the name in both languages, a plan, and what its letters are (a thing, or
// a ground after \`_\`).
// A lost cargo is drawn from the same goods that reach the markets. Split
// the weight so a new trade does not make wrecks more common.
function wrecks(country, weight, zh, en, plan, legend) {
  const goods = Object.values(TRADES).map(t => t.goods);
  return goods.map(cargo => [country, weight / goods.length, zh, en, plan, { ...legend, c: cargo }]);
}

const LANDMARKS = [
  ['bamboo', 3, '竹林琴台', 'Zither Terrace', ['b...b', '.sss.', '.sqs.', '.sms.', 'b...b'], { b: 'bamboo', s: '_slab', q: 'zither', m: 'mat' }],
  ['trees', 2, '林间棋局', 'Unfinished Game', ['p . p', '.mcm.', '. t .'], { p: 'pine', m: 'mat', c: 'chessboard', t: 'teapot' }],
  ['rock', 3, '废矿', 'Abandoned Mine', ['.b.bo', ' c h ', '.t.t.'], { b: 'boulder', o: 'orecart', c: 'coal', h: 'hammer', t: 'timber' }],
  ['alpine', 3, '山钟', 'Mountain Bell', ['p.s.p', '..b..', '.ici.', '..m..'], { p: 'pine', s: 'statue', b: 'bell', i: 'incense', c: 'censer', m: 'mat' }],
  ['steppe', 2, '弃营', 'Abandoned Camp', ['h..s.', '.a f.', '... b'], { h: 'helmet', s: 'spear', a: 'shield', f: 'charcoal', b: 'bones' }],
  // Where bronze was cast long ago: what is in the old tombs came from here.
  ['rock', 6, '古冶', 'Old Foundry', ['.s.e.', 's r s', '. s .'], { s: '炉渣', e: 'embers', r: '炉渣' }],
  ['alpine', 2, '古冶', 'Old Foundry', ['.s.e.', 's r s', '. s .'], { s: '炉渣', e: 'embers', r: '炉渣' }],
  ['taiga', 2, '伐木场', 'Logging Camp', ['.s.sa', 't t .', 't t s'], { s: 'stump', a: 'axe', t: 'timber' }],
  ['jungle', 2, '古井', 'Overgrown Well', ['b.f.b', '.fwf.', '...f.'], { b: 'banyan', f: 'fern', w: 'well' }],
  ['grass', 2, '药圃', 'Herb Plot', ['mmm.p', ' ... ', 'ccc.b'], { m: 'mugwort', p: 'peony', c: 'chrysanthemum', b: 'creel' }],
  ['steppe', 4, '敖包', 'Cairn', ['. o .', 'o B o', 'ooooo'], { o: 'boulder', B: '幡' }],
  ['steppe', 2, '石人', 'Stone Men', ['s . s', '. f .', 's . s'], { s: 'statue', f: '_alpine' }],
  ['steppe', 2, '马圈', 'Horse Corral', ['fffffff', 'f     f', 'f h t f', 'fff fff'], { f: 'fence', h: 'hay', t: 'trough' }],
  ['desert', 3, '枯井', 'Dry Well', ['b . .', '. w .', '. . b'], { b: 'bones', w: 'well' }],
  ...wrecks('desert', 2, '沙中破车', 'Wreck of a Caravan', ['b 轮 . c', '车 筐 b .', '. 袋 骨 c'], { b: 'bones', 轮: 'wheel', 车: '牛车', 骨: 'skull', 袋: '布袋' }),
  ['desert', 2, '烽燧', 'Beacon Tower', ['EEEE', 'E  E', 'E fE', 'EE E'], { E: '_earth', f: 'fire' }],
  ['grass', 3, '古树', 'Ancient Tree', ['. t .', 'tTTTt', '.TTT.', 't T t'], { t: 'pagodaTree', T: 'banyan' }],
  ['grass', 3, '土地庙', 'Shrine of the Earth God', [' W W ', ' WnW ', ' i c '], { W: '_wall', n: 'niche', i: 'incense', c: 'candle' }],
  ['grass', 2, '蜂场', 'Bee Yard', ['h h h', ' f f ', 'h h h'], { h: 'hive', f: 'flower' }],
  ['grass', 2, '柴堆', 'Woodpile', ['柴柴柴', ' s a'], { s: 'stump', a: 'axe' }],
  ['grass', 2, '野冢', 'Nameless Graves', ['g s g', '. . .', 'g . g'], { g: 'grave', s: 'stele' }],
  ['trees', 3, '猎人陷阱', "Hunter's Trap", ['. 夹 .', '夹 骨 夹', '. 罝 .'], { 骨: 'bones' }],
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
  ['loess', 2, '打谷场', 'Threshing Floor', ['h . h', '. 碾 .', 'j . w'], { h: 'hay', w: 'wheat', j: '簸箕' }],
  ...wrecks('beach', 4, '搁浅的船', 'Beached Boat', [' 桅 . c', ' b b .', ' 缆 锚 c'], { b: 'boat', 缆: '棕绳', 锚: '铁锚' }),
  ['beach', 2, '晒鱼架', 'Drying Racks', ['d d d', ' c n ', 'd d d'], { d: 'driedfish', c: 'creel', n: 'net' }],
  ['beach', 1, '鲸骨', 'Whale Bones', ['b b b b', ' s    b', 'b b b b'], { b: 'bones', s: 'skull' }],
  ['tundra', 3, '鹿角堆', 'Pile of Antlers', [' 犄 ', '犄 犄 犄', ' b '], { b: 'bones' }],
  ['marsh', 3, '渔梁', 'Fish Weir', ['笱 r 笱', ' r 罾 r', '笱 r 笱'], { r: 'reed' }],
];
