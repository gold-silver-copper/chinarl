// The world's own account of itself, as plain data: what there is, how each
// thing came to be where it is, and the rules that all of it follows. A trace
// is read off the histories that lives.js keeps, and the roads in it are found
// when they are asked for. Asking changes nothing.

const LEDGER = (() => {
  const xy = i => [i % WIDE, Math.floor(i / WIDE)];
  // The ways on foot to a tile from all others, for the last few asked of.
  const kept = new WeakMap();
  function waysTo(world, end) {
    if (!kept.has(world)) {
      const stairs = new Map(), { links } = world.places;
      for (const [from, [x, y]] of links) stairs.set(y * WIDE + x, [...(stairs.get(y * WIDE + x) ?? []), from]);
      kept.set(world, { open: Uint8Array.from(world.thing, (_, i) => world.open('me', ...xy(i)) && !links.has(i) ? 1 : 0), stairs, trees: new Map() });
    }
    const { open, stairs, trees } = kept.get(world);
    if (!trees.has(end)) {
      const next = new Int32Array(open.length).fill(-1), queue = new Int32Array(open.length);
      let n = 1;
      queue[0] = next[end] = end;
      const visit = (j, i) => { if (open[j] && next[j] < 0) (next[j] = i, queue[n++] = j); };
      for (let k = 0; k < n; k++) {
        const i = queue[k], x = i % WIDE;
        if (x > 0) visit(i - 1, i);
        if (x < WIDE - 1) visit(i + 1, i);
        if (i >= WIDE) visit(i - WIDE, i);
        if (i < open.length - WIDE) visit(i + WIDE, i);
        // (A stair is gone through from its other end.)
        for (const j of stairs.get(i) ?? []) if (next[j] < 0) (next[j] = i, queue[n++] = j);
      }
      trees.set(end, next);
      if (trees.size > 6) trees.delete(trees.keys().next().value);
    }
    return trees.get(end);
  }
  function route(world, a, b) {
    const { lives } = world, from = lives.foot(a), to = lives.foot(b);
    if (from < 0 || to < 0) return null;
    const next = waysTo(world, to), path = [xy(from)];
    if (next[from] < 0) return null;
    for (let i = from, turn = 0; i !== to;) {
      const j = next[i], step = Math.abs(j - i) === 1 || Math.abs(j - i) === WIDE ? j - i : 0;
      if (step && step === turn) path[path.length - 1] = xy(j);
      else path.push(xy(j));
      [turn, i] = [step, j];
    }
    return { by: 'foot', path };
  }
  const together = (world, a, b) => {
    const [x, y] = xy(a), [u, v] = xy(b);
    return Math.abs(x - u) + Math.abs(y - v) <= 3 || (world.house[a] > 0 && world.house[a] === world.house[b]);
  };

  function things(world) {
    const all = [];
    for (let i = 0; i < world.thing.length; i++) {
      const t = world.thingAt(i), good = world.lives.goods.get(i);
      if (t) all.push({ id: i, at: xy(i), glyph: t.glyph, word: t.zh, pinyin: t.pinyin, en: t.en, domain: domainOf(t.key), properties: { ...good?.lot.type.tells } });
    }
    return all;
  }

  function trace(world, id) {
    const thing = world.thingAt(id), good = world.lives.goods.get(id);
    if (!thing) return { unknown: true, why: 'nothing is there' };
    if (!good) {
      if (!WILDS.has(thing.key)) return { unknown: true, why: 'nobody remembers' };
      return { materials: [{ word: thing.zh, at: xy(id) }], steps: [], routes: [], maker: null, owner: null, condition: thing.ore || thing.key === 'coal' ? 'wild' : 'growing' };
    }
    const materials = [], steps = [], routes = [], told = new Set();
    let cut = false;
    const tell = lot => {
      if (told.has(lot)) return;
      told.add(lot);
      if (!lot.rule) return void materials.push({ word: lot.word, at: xy(lot.at) });
      for (const part of lot.parts) (tell(part), carry(part.at, lot.at));
      steps.push({ do: lot.rule.do, at: xy(lot.at), in: lot.parts.map(p => p.word), out: lot.word });
    };
    const carry = (a, b) => {
      if (together(world, a, b) || told.has(`${a} ${b}`)) return;
      told.add(`${a} ${b}`);
      const way = route(world, a, b);
      way ? routes.push(way) : cut = true;
    };
    const { lot, home, seller, condition } = good, { site } = world.lives.spotAt(...xy(id));
    tell(lot);
    carry(lot.at, id);
    if (cut) return { unknown: true, why: 'the way that it came by is gone' };
    const who = home ? WHO[world.lives.homes[home].who]?.zh ?? '主人' : seller ? '小贩' : null;
    return {
      materials, steps, routes, maker: lot.rule ? { at: xy(lot.at) } : null,
      owner: who && condition !== 'lost' && !['tombs', 'ruins'].includes(site.kind) ? { at: xy(id), who } : null, condition,
    };
  }

  const places = world => world.places.sites.map((s, id) => {
    const way = s.under && [...world.places.links.values()].find(([x, y]) => x >= s.x && y >= s.y && x < s.x + s.w && y < s.y + s.h);
    return { id, name: s.zh, kind: SITES[s.kind].name[1].toLowerCase(), box: [s.x, s.y, s.w, s.h], gate: way ? [...way] : [...s.gate], chief: s.kind === 'capital' };
  });

  // What the rules make, said of the words alone.
  function rules() {
    const yields = {}, steps = {}, seen = new Set();
    const has = (list, ...more) => { for (const one of more) if (!list.includes(one)) list.push(one); };
    for (const key of WILDS.keys()) has(yields[THING[key].zh] ??= [], THING[key].glyph);
    for (const { raw } of TYPES) for (const { word, from } of raw) has(yields[word] ??= [], ...from.flatMap(facesOf));
    const saidOf_ = type => type.raw.length ? type.raw.map(r => r.word) : [THING[type.key].zh];
    for (const type of TYPES) for (const { rule, parts } of type.ways) {
      const step = steps[rule.do] ??= { at: [], makes: [] }, out = THING[type.key].zh;
      has(step.at, ...(rule.at ?? [type.key]).flatMap(facesOf));
      for (const into of parts.map(saidOf_).reduce((all, words) => all.flatMap(a => words.map(w => [...a, w])), [[]])) {
        const id = [rule.do, ...into, out].join();
        if (!seen.has(id)) (seen.add(id), step.makes.push({ in: into, out }));
      }
    }
    return { yields, steps };
  }
  let told = null;
  return { things, trace, places, get rules() { return told ??= rules(); } };
})();
