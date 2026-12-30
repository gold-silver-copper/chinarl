// Households work, trade, lose and bury. What the walker finds is what they left.

const READ = {"乳": ["rǔ", "breast"], "作": ["zuō", "worker"], "像": ["xiàng", "to resemble"], "具": ["jù", "tool"], "养": ["yǎng", "to raise (animals)"], "冰": ["bīng", "ice"], "冶": ["yě", "to smelt"], "凝": ["níng", "to congeal"], "切": ["qiē", "to cut; to slice; to carve"], "刷": ["shuā", "a brush"], "剥": ["bāo", "to peel"], "劈": ["pī", "to hack"], "包": ["bāo", "to cover"], "卤": ["lǔ", "to stew in soy sauce and spices"], "叶": ["xié", "to be in harmony"], "器": ["qì", "device"], "团": ["tuán", "round"], "埚": ["guō", "crucible"], "塑": ["sù", "to model (a figure) in clay"], "填": ["tián", "to fill or stuff"], "头": ["tóu", "head"], "子": ["zǐ", "son"], "孵": ["fū", "breeding"], "室": ["shì", "room"], "山": ["shān", "mountain; hill"], "巴": ["Bā", "Ba, a state during the Zhou dynasty (in"], "干": ["gān", "dry"], "弓": ["gōng", "a bow (weapon)"], "弹": ["dàn", "crossball"], "打": ["dá", "(loanword) dozen"], "抽": ["chōu", "to draw out; to pull out from in between"], "拉": ["lā", "to pull"], "捻": ["niǎn", "to twirl (in the fingers)"], "揉": ["róu", "to knead"], "搅": ["jiǎo", "to disturb"], "撇": ["piē", "to cast away"], "晒": ["shài", "(of the sun) to shine on"], "晾": ["liàng", "to dry in the air"], "服": ["fú", "clothes"], "木": ["mù", "tree"], "条": ["tiáo", "strip"], "板": ["bǎn", "board"], "枷": ["jiā", "cangue (wooden collar like stocks used to"], "榨": ["zhà", "to press"], "模": ["mó", "to imitate"], "毡": ["zhān", "felt (fabric)"], "水": ["shuǐ", "water"], "汁": ["zhī", "juice"], "汲": ["jí", "to draw (water)"], "沙": ["shā", "granule"], "泥": ["ní", "mud"], "海": ["hǎi", "ocean"], "浸": ["jìn", "to immerse"], "淬": ["cuì", "dip into water"], "渣": ["zhā", "slag (in mining or smelting)"], "溶": ["róng", "to dissolve"], "滤": ["lǜ", "to strain"], "澄": ["chéng", "clear"], "灰": ["huī", "ash"], "炒": ["chǎo", "to sauté; to stir-fry"], "炼": ["liàn", "to refine; to smelt"], "烤": ["kǎo", "to roast; to grill; to broil; to bake; to toast"], "煎": ["jiān", "to pan fry"], "煮": ["zhǔ", "to cook"], "熏": ["xūn", "to smoke"], "熔": ["róng", "to smelt"], "熬": ["āo", "to simmer; to boil slowly"], "牛": ["niú", "ox"], "砂": ["shā", "sand"], "破": ["pò", "broken"], "碓": ["duì", "pestle"], "称": ["chèn", "to fit; to match; to suit"], "筋": ["jīn", "muscle"], "筘": ["kòu", "(a measure of width of cloth)"], "箔": ["bó", "plaited matting (of rushes, bamboo etc)"], "籽": ["zǐ", "seed (of a plant)"], "粉": ["fěn", "powder"], "糊": ["hū", "to smear; to daub; to cover (a surface with sth"], "糒": ["bèi", "food for a journey"], "絮": ["xù", "cotton wadding"], "练": ["liàn", "to practice"], "织": ["zhī", "to weave"], "绵": ["mián", "silk floss"], "综": ["zèng", "heddle"], "绿": ["lù", "used in names"], "编": ["biān", "to weave"], "缝": ["féng", "to sew"], "缬": ["xié", "knot"], "罗": ["luó", "gauze"], "肠": ["cháng", "intestines"], "胶": ["jiāo", "glue; gum"], "脂": ["zhī", "fat"], "腐": ["fǔ", "decay"], "腿": ["tuǐ", "leg"], "舂": ["chōng", "to pound (grain etc) with a mortar and pestle"], "草": ["cǎo", "grass"], "菹": ["zū", "marshland"], "落": ["là", "to leave out"], "蒸": ["zhēng", "to evaporate"], "蔟": ["cù", "see 蚕蔟[can2 cu4]"], "藏": ["Zàng", "Tibetan ethnic group"], "虾": ["há", "used in 虾蟆[ha2 ma5]"], "蛹": ["yǒng", "pupa"], "蜡": ["là", "candle"], "衫": ["shān", "garment"], "袄": ["ǎo", "coat"], "褐": ["hè", "brown"], "褙": ["bèi", "paper or cloth pasted together"], "豉": ["chǐ", "salted fermented beans"], "车": ["chē", "car"], "轧": ["gá", "to crush together (in a crowd)"], "酥": ["sū", "flaky pastry"], "酵": ["jiào", "yeast; leaven"], "酿": ["niàng", "to ferment"], "醐": ["hú", "used in 醍醐[ti2 hu2]"], "采": ["cǎi", "to pick"], "钢": ["gāng", "steel"], "铆": ["mǎo", "to fasten with a rivet; to rivet"], "铧": ["huá", "plowshare"], "铸": ["zhù", "to cast or found metals"], "锉": ["cuò", "(literary) to fracture (a bone)"], "锦": ["jǐn", "brocade"], "锭": ["dìng", "(weaving) spindle"], "锻": ["duàn", "to forge"], "镴": ["là", "solder"], "霜": ["shuāng", "frost"], "靛": ["diàn", "indigo pigment"], "饦": ["tuō", "used in 馎饦[bo2 tuo1]"], "饨": ["tún", "used in 馄饨[hun2 tun5]"], "鱼": ["yú", "fish"], "鲊": ["zhǎ", "salted fish"],
  "末": ["mò", "powder"], "母": ["mǔ", "source"], "龙": ["lóng", "Chinese dragon"], "砖": ["zhuān", "brick"], "擂": ["léi", "to pound"], "药": ["yào", "substance used for fermenting"], "糟": ["zāo", "dregs"], "筅": ["xiǎn", "bamboo brush for utensils"], "焙": ["bèi", "to dry over a fire"], "浆": ["jiāng", "thick liquid"], "蜜": ["mì", "honey"], "汤": ["tāng", "soup or hot water"], "脑": ["nǎo", "brain"]};

const HIST = (() => {
  const word = new Map();
  for (const [i, row] of PAST.w.entries()) {
    const [w, py, en, domain, axes, lasts, land, glyph, rare] = row;
    const ax = {};
    if (axes) for (const part of axes.split(';')) {
      const at = part.indexOf('=');
      if (at > 0) ax[part.slice(0, at)] = part.slice(at + 1);
    }
    word.set(w, { i, word: w, py, en, domain, ax, lasts, land: !!land, glyph, rare });
  }
  const raw = new Set();
  for (const info of word.values()) if (info.land) raw.add(info.word);
  const srcOf = new Map();
  for (const [w, kind, id] of PAST.src) {
    raw.add(w);
    if (!srcOf.has(w)) srcOf.set(w, { kind, id });
  }
  const steps = PAST.p.map(([inn, out, verb, at, tok]) => ({
    in: inn ? inn.split('|') : [],
    out, do: verb,
    at: at ? at.split('|') : [verb],
    tok: tok ? tok.split('|').filter(Boolean) : [],
  }));
  const byOut = new Map();
  for (const s of steps) {
    if (!word.has(s.out)) continue;
    if (!byOut.has(s.out)) byOut.set(s.out, []);
    byOut.get(s.out).push(s);
  }
  // The shortest way to each word, where `has` tells what there is to work on
  // and `can` what else is at hand.
  function solver(has, can) {
    const memo = new Map();
    return function chainOf(name, stack = new Set()) {
      if (raw.has(name)) return has(name) ? [] : null;
      if (memo.has(name)) return memo.get(name);
      if (stack.has(name)) return null;
      stack.add(name);
      let best = null;
      for (const s of byOut.get(name) || []) {
        if (!s.tok.every(can)) continue;
        const sub = [], have = new Set();
        let ok = true;
        for (const inn of s.in) {
          if (have.has(inn)) continue;
          const part = chainOf(inn, stack);
          if (!part) { ok = false; break; }
          for (const st of part) if (!have.has(st.out)) { sub.push(st); have.add(st.out); }
          have.add(inn);
        }
        if (!ok) continue;
        sub.push(s);
        if (!best || sub.length < best.length) best = sub;
      }
      stack.delete(name);
      // (What failed inside a circle may do outside it.)
      if (best || !stack.size) memo.set(name, best);
      return best;
    };
  }
  const made = new Set(), chainOf = solver(() => true, () => true);
  for (const out of byOut.keys()) if (chainOf(out)?.length) made.add(out);
  const yields = new Map();
  const yieldAdd = (w, ch) => {
    if (!w || !ch || !word.has(w)) return;
    let set = yields.get(w);
    if (!set) yields.set(w, set = new Set());
    set.add(ch);
  };
  const groundCh = new Set();
  for (const [w, kind, id] of PAST.src) {
    if (kind === 'k' && THING[id]) yieldAdd(w, THING[id].zh);
    else if (kind === 'g' && GROUND[id]) { yieldAdd(w, GROUND[id].zh); groundCh.add(GROUND[id].zh); }
    else if (kind === 'z') yieldAdd(w, id);
  }
  for (const [w, glyphs] of PAST.extra) for (const ch of glyphs) yieldAdd(w, ch);
  const users = new Map();
  for (const info of word.values()) users.set(info.glyph, (users.get(info.glyph) || 0) + 1);
  for (const info of word.values()) {
    if (!info.land || yields.has(info.word) || !info.word.includes(info.glyph)) continue;
    if ((users.get(info.glyph) || 0) <= 5) yieldAdd(info.word, info.glyph);
  }
  const yieldedBy = new Map();
  for (const [w, set] of yields) for (const ch of set) {
    if (!yieldedBy.has(ch)) yieldedBy.set(ch, []);
    yieldedBy.get(ch).push(w);
  }
  const byGlyph = new Map();
  const domainGlyph = new Set();
  for (const info of word.values()) {
    domainGlyph.add(info.glyph);
    if (!byGlyph.has(info.glyph)) byGlyph.set(info.glyph, []);
    byGlyph.get(info.glyph).push(info);
  }
  const ruleYields = {}, ruleSteps = {};
  for (const w of [...yields.keys()].sort()) ruleYields[w] = [...yields.get(w)].sort();
  const slot = new Map();
  for (const s of steps) {
    if (!word.has(s.out)) continue;
    let one = slot.get(s.do);
    if (!one) slot.set(s.do, one = { at: [], makes: [] });
    for (const ch of s.at) if (!one.at.includes(ch)) one.at.push(ch);
    const key = s.in.join('|') + '>' + s.out;
    if (!one.makes.some(m => m.in.join('|') + '>' + m.out === key)) one.makes.push({ in: s.in.slice(), out: s.out });
  }
  for (const verb of [...slot.keys()].sort()) {
    const one = slot.get(verb);
    ruleSteps[verb] = { at: one.at.slice().sort(), makes: one.makes };
  }
  function keyOf(zh) {
    const want = 'h' + zh.codePointAt(0).toString(16);
    if (THING[want] && !THING[want].blocks) return want;
    for (const t of Object.values(THING)) if (t && t.zh === zh && !t.blocks) return t.key;
    return null;
  }
  function ensure(zh) {
    if (keyOf(zh)) return;
    const blocked = Object.values(THING).find(t => t && t.zh === zh);
    const known = READ[zh];
    const py = known ? known[0] : blocked?.pinyin;
    const en = known ? known[1] : blocked?.en;
    if (!py || !en) return;
    const key = 'h' + zh.codePointAt(0).toString(16);
    if (THING[key]) return;
    const t = { key, zh, pinyin: py, en, color: colour('o', zh) };
    t.n = THINGS.length;
    THING[key] = t;
    THINGS.push(t);
  }
  const need = new Set([...Object.keys(READ)]);
  for (const s of steps) for (const ch of s.at) need.add(ch);
  for (const w of made) need.add(word.get(w).glyph);
  const needList = [...need].sort((a, b) => a.codePointAt(0) - b.codePointAt(0));
  const outGlyph = new Set();
  for (const w of made) outGlyph.add(word.get(w).glyph);
  for (const pool in STOCK) {
    const next = STOCK[pool].filter(k => PAST.k[k] === '' || !outGlyph.has(THING[k]?.zh));
    if (next.length) STOCK[pool] = next;
  }
  // Which kinds of house use which goods. What no row names is used anywhere.
  const use = new Map(PAST.use.flatMap(([kinds, words]) => kinds.split('|').map(kind => [kind, words.split('|')])));
  const used = new Set([...use.values()].flat()), buys = new Set(PAST.use.filter(row => row[2]).flatMap(([kinds]) => kinds.split('|')));
  return {
    word, made, solver, use, used, buys, yields, yieldedBy, raw, srcOf, byGlyph, domainGlyph, groundCh, keyOf, ensure,
    need: needList, tok: PAST.tok, rules: { yields: ruleYields, steps: ruleSteps },
  };
})();

function tellPast(world) {
  if (!HIST.armed) {
    for (const zh of HIST.need) HIST.ensure(zh);
    HIST.armed = true;
  }
  const seed = world.seed >>> 0, W = WIDE, PAD = 36;
  const sites = world.places.sites.map((s, n) => {
    const under = !!s.under;
    const gate = s.gate || [s.x + (s.w >> 1), s.y + s.h - 1];
    const mx = under ? s.x + (s.w >> 1) : (s.mx ?? gate[0]);
    const my = under ? s.y + (s.h >> 1) : (s.my ?? gate[1]);
    return {
      n, x: s.x, y: s.y, w: s.w, h: s.h, mx, my, gate, under,
      kind: s.kind, zh: s.zh || '', trade: s.trade || '',
      shown: new Map(), tokens: new Set(), home: null, shops: new Map(), make: [], how: new Map(),
    };
  });
  const gates = new Set(sites.map(s => s.gate[1] * W + s.gate[0]));
  const draft = new Map(), held = new Set(), spots = [];
  const cache = new Map();
  let budget = Math.round(1.35 * HIST.made.size);

  const shows = (x, y) => {
    const t = world.thingAt(y * W + x);
    if (t) return t.zh;
    return drawnAs(seed, world.groundAt(y * W + x).key, x, y);
  };
  const manh = (a, b) => Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]);
  const together = (a, b) => {
    if (manh(a, b) <= 3) return true;
    const ha = world.house[a[1] * W + a[0]], hb = world.house[b[1] * W + b[0]];
    return ha !== 0 && ha === hb;
  };
  const whoOf = kind => {
    const key = HOUSES[kind]?.who?.[0];
    return (key && WHO[key]?.zh) || WHO.farmer.zh;
  };
  function note(map, ch, x, y, d) {
    let list = map.get(ch);
    if (!list) map.set(ch, list = []);
    if (list.length < 24) { list.push([x, y, d]); return; }
    let worst = 0;
    for (let i = 1; i < list.length; i++) if (list[i][2] > list[worst][2]) worst = i;
    if (d < list[worst][2]) list[worst] = [x, y, d];
  }
  for (const site of sites) {
    const x0 = Math.max(0, site.x - PAD), x1 = Math.min(W - 1, site.x + site.w - 1 + PAD);
    const y0 = Math.max(site.under ? DEEP : 0, site.y - PAD);
    const y1 = Math.min(site.under ? HIGH - 1 : DEEP - 1, site.y + site.h - 1 + PAD);
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      const i = y * W + x, d = Math.abs(x - site.mx) + Math.abs(y - site.my);
      note(site.shown, shows(x, y), x, y, d);
      const id = world.house[i];
      if (id && !site.home) {
        const h = world.places.houses[id];
        if (h) site.home = { at: [x, y], who: whoOf(h.kind) };
      }
    }
    for (const [name, glyph] of HIST.tok) {
      if (site.shown.has(glyph)) { site.tokens.add(name); continue; }
      const from = HIST.yields.get(glyph);
      if (from) for (const ch of from) if (site.shown.has(ch)) { site.tokens.add(name); break; }
    }
  }

  function tilesOf(site, ch) {
    const list = site.shown.get(ch);
    if (!list) return [];
    return list.slice().sort((a, b) => a[2] - b[2] || a[1] - b[1] || a[0] - b[0]);
  }
  function materialTiles(site, name) {
    const chars = HIST.yields.get(name);
    if (!chars) return [];
    const all = [];
    for (const ch of chars) for (const t of site.shown.get(ch) || []) all.push(t);
    all.sort((a, b) => a[2] - b[2] || a[1] - b[1] || a[0] - b[0]);
    const out = [], seen = new Set();
    for (const t of all) {
      const i = t[1] * W + t[0];
      if (seen.has(i)) continue;
      seen.add(i);
      out.push([t[0], t[1]]);
      if (out.length >= 8) break;
    }
    return out;
  }
  function rawNeeds(chain) {
    const have = new Set(), need = [];
    for (const s of chain) {
      for (const inn of s.in) if (!have.has(inn)) need.push(inn);
      have.add(s.out);
    }
    return need.filter((w, i) => HIST.raw.has(w) && need.indexOf(w) === i);
  }
  for (const site of sites) {
    const chainOf = HIST.solver(w => [...HIST.yields.get(w) ?? []].some(ch => site.shown.has(ch)), tok => site.tokens.has(tok));
    for (const name of HIST.made) {
      const chain = chainOf(name);
      if (chain) (site.make.push(name), site.how.set(name, chain));
    }
  }
  const houseAt = (x, y) => world.places.houses[world.house[y * W + x]];
  // Whether a thing belongs in the house it would stand in.
  function fits(name, x, y) {
    const house = houseAt(x, y);
    return !house || !HIST.used.has(name) || !!HIST.use.get(house.kind)?.includes(name);
  }

  function spare(x, y) {
    const o = [[1, 0], [1, -1], [0, -1], [-1, -1], [-1, 0], [-1, 1], [0, 1], [1, 1], [1, 0]].map(([dx, dy]) => world.open('me', x + dx, y + dy));
    let n = 0;
    for (const k of [0, 2, 4, 6]) if (o[k] && !(o[k + 1] && o[k + 2])) n++;
    return n <= 1;
  }
  function room(x, y) {
    if (x < 0 || y < 0 || x >= W || y >= HIGH) return false;
    const i = y * W + x;
    if (world.thing[i] || gates.has(i) || world.places.links.has(i) || world.standing(x, y)) return false;
    if (world.me && world.me.x === x && world.me.y === y) return false;
    if (!world.open('me', x, y) || HIST.yieldedBy.has(shows(x, y))) return false;
    return true;
  }
  function canSet(x, y, key) {
    if (!room(x, y)) return false;
    const t = THING[key];
    if (!t) return false;
    if (t.blocks) {
      const g = world.groundAt(y * W + x);
      if (g.road || g.span || !spare(x, y)) return false;
    }
    return true;
  }
  function findSpot(origin, rad, key, outside) {
    for (let r = 0; r <= rad; r++) for (let y = origin[1] - r; y <= origin[1] + r; y++) for (let x = origin[0] - r; x <= origin[0] + r; x++) {
      if (Math.abs(x - origin[0]) + Math.abs(y - origin[1]) !== r) continue;
      if (outside && y >= 0 && x >= 0 && y < HIGH && x < W && world.house[y * W + x]) continue;
      if (canSet(x, y, key)) return [x, y];
    }
    return null;
  }
  function approach(p) {
    if (world.open('me', p[0], p[1]) && !world.places.links.has(p[1] * W + p[0])) return [p[0], p[1]];
    let best = null, d = 9;
    for (let dy = -3; dy <= 3; dy++) for (let dx = -3; dx <= 3; dx++) {
      const n = Math.abs(dx) + Math.abs(dy);
      if (!n || n > 3 || n >= d) continue;
      const x = p[0] + dx, y = p[1] + dy;
      if (!world.open('me', x, y) || world.places.links.has(y * W + x)) continue;
      d = n; best = [x, y];
    }
    return best;
  }
  function compress(pts) {
    if (pts.length <= 2) return pts.map(p => [p[0], p[1]]);
    const out = [[pts[0][0], pts[0][1]]];
    for (let i = 1; i < pts.length - 1; i++) {
      const a = out[out.length - 1], b = pts[i], c = pts[i + 1];
      const col = (a[0] === b[0] && b[0] === c[0]) || (a[1] === b[1] && b[1] === c[1]);
      if (!col) out.push([b[0], b[1]]);
    }
    out.push([pts[pts.length - 1][0], pts[pts.length - 1][1]]);
    return out;
  }
  function pathOk(pts) {
    if (!pts || pts.length < 2) return false;
    for (let i = 1; i < pts.length; i++) {
      const [x, y] = pts[i - 1], [u, v] = pts[i];
      if (x !== u && y !== v) return false;
      const dx = Math.sign(u - x), dy = Math.sign(v - y), n = Math.abs(u - x) + Math.abs(v - y);
      if (!n) return false;
      for (let k = 0; k <= n; k++) if (!world.open('me', x + dx * k, y + dy * k)) return false;
    }
    return true;
  }
  function carry(from, to, far) {
    if (together(from, to)) return null;
    const key = from[0] + ',' + from[1] + '>' + to[0] + ',' + to[1] + ':' + far;
    if (cache.has(key)) return cache.get(key);
    const A = approach(from), B = approach(to);
    let ans = false;
    if (A && B && !(A[0] === B[0] && A[1] === B[1]) && manh(A, B) <= far) {
      const x0 = Math.max(0, Math.min(A[0], B[0]) - 10), x1 = Math.min(W - 1, Math.max(A[0], B[0]) + 10);
      const y0 = Math.max(0, Math.min(A[1], B[1]) - 10), y1 = Math.min(HIGH - 1, Math.max(A[1], B[1]) + 10);
      const prev = new Map([[A[1] * W + A[0], -1]]);
      const q = [[A[0], A[1]]];
      let found = false;
      for (let qi = 0; qi < q.length && qi < 2500; qi++) {
        const [x, y] = q[qi];
        if (x === B[0] && y === B[1]) { found = true; break; }
        for (const [dx, dy] of WAYS) {
          const u = x + dx, v = y + dy;
          if (u < x0 || v < y0 || u > x1 || v > y1) continue;
          const j = v * W + u;
          if (prev.has(j) || !world.open('me', u, v)) continue;
          prev.set(j, y * W + x);
          q.push([u, v]);
        }
      }
      if (found) {
        const pts = [];
        for (let i = B[1] * W + B[0]; i !== -1; i = prev.get(i)) pts.push([i % W, (i / W) | 0]);
        pts.reverse();
        const path = compress(pts);
        if (pathOk(path)) ans = { by: 'foot', path };
      }
    }
    cache.set(key, ans);
    return ans;
  }
  function markChar(step, glyph) {
    const free = step.at.filter(ch => HIST.keyOf(ch) && !HIST.domainGlyph.has(ch) && ch !== glyph);
    if (free.includes(step.do)) return step.do;
    if (free.length) return free[0];
    const any = step.at.filter(ch => HIST.keyOf(ch));
    if (any.includes(step.do)) return step.do;
    return any[0] || null;
  }
  function chooseMat(tiles, at) {
    const ordered = tiles.slice().sort((a, b) => manh(a, at) - manh(b, at));
    for (const tile of ordered) if (together(tile, at)) return { tile, path: null };
    for (const tile of ordered.slice(0, 4)) {
      const path = carry(tile, at, 36);
      if (path === false) continue;
      return { tile, path };
    }
    return null;
  }
  function buildShop(site, name) {
    if (site.shops.has(name)) return site.shops.get(name);
    const chain = site.how.get(name);
    const info = HIST.word.get(name);
    if (!chain || !info) return null;
    const mats = new Map();
    for (const w of rawNeeds(chain)) {
      const tiles = materialTiles(site, w);
      if (!tiles.length) return null;
      mats.set(w, tiles);
    }
    const focus = tilesOf(site, info.glyph)[0];
    const centers = [];
    const pushC = (x, y) => {
      if (centers.length >= 8 || centers.some(c => c[0] === x && c[1] === y)) return;
      centers.push([x, y]);
    };
    const around = (p, n) => { for (let dy = -n; dy <= n; dy++) for (let dx = -n; dx <= n; dx++) if (Math.abs(dx) + Math.abs(dy) <= n) pushC(p[0] + dx, p[1] + dy); };
    if (focus) around(focus, 2);
    const first = mats.values().next().value;
    if (first) around(first[0], 2);
    around([site.mx, site.my], 1);
    const plusOf = c => [[c[0], c[1]], [c[0] + 1, c[1]], [c[0] - 1, c[1]], [c[0], c[1] + 1], [c[0], c[1] - 1]];
    for (const center of centers) {
      const plus = plusOf(center).filter(p => p[0] >= 0 && p[1] >= 0 && p[0] < W && p[1] < HIGH);
      if (plus.length < chain.length) continue;
      const used = new Set(), assign = [], staged = [];
      let ok = true;
      for (const step of chain) {
        let spot = null;
        for (const p of plus) {
          const id = p[1] * W + p[0];
          if (used.has(id)) continue;
          const ch = shows(p[0], p[1]);
          if (!step.at.includes(ch) || ch === info.glyph) continue;
          if (!world.thing[id] && HIST.groundCh.has(ch)) continue;
          spot = p;
          break;
        }
        if (!spot) {
          const zh = markChar(step, info.glyph);
          const key = zh && HIST.keyOf(zh);
          if (!key) { ok = false; break; }
          for (const p of plus) {
            const id = p[1] * W + p[0];
            if (used.has(id) || !canSet(p[0], p[1], key)) continue;
            spot = p;
            staged.push({ x: p[0], y: p[1], key });
            break;
          }
        }
        if (!spot) { ok = false; break; }
        used.add(spot[1] * W + spot[0]);
        assign.push({ step, at: spot });
      }
      if (!ok) continue;
      const materials = [], routes = [], produced = new Set(), matAt = new Map(), stepAt = new Map();
      let carryOk = true;
      for (const { step, at } of assign) {
        for (const inn of step.in) {
          if (produced.has(inn)) {
            const prev = stepAt.get(inn);
            if (prev && !together(prev, at)) {
              const path = carry(prev, at, 12);
              if (path === false) { carryOk = false; break; }
              if (path) routes.push(path);
            }
            continue;
          }
          let known = matAt.get(inn);
          if (!known) {
            const got = chooseMat(mats.get(inn) || [], at);
            if (!got) { carryOk = false; break; }
            known = got.tile;
            matAt.set(inn, known);
            materials.push({ word: inn, at: [known[0], known[1]] });
            if (got.path) routes.push(got.path);
          } else if (!together(known, at)) {
            const path = carry(known, at, 36);
            if (path === false) { carryOk = false; break; }
            if (path) routes.push(path);
          }
        }
        if (!carryOk) break;
        produced.add(step.out);
        stepAt.set(step.out, at);
      }
      if (!carryOk) continue;
      for (const e of staged) {
        world.put(e.x, e.y, null, e.key);
        held.add(e.y * W + e.x);
        if (THING[e.key].blocks) cache.clear();
      }
      const last = assign[assign.length - 1].at;
      const shop = {
        chain, last, materials, routes,
        steps: assign.map(a => ({ do: a.step.do, at: [a.at[0], a.at[1]], in: a.step.in.slice(), out: a.step.out })),
        maker: { at: [last[0], last[1]] },
      };
      site.shops.set(name, shop);
      return shop;
    }
    // There is no room for it here, and it need not be tried again.
    site.make = site.make.filter(w => w !== name);
    return null;
  }
  function ownerFor(at, site, cond) {
    const id = world.house[at[1] * W + at[0]];
    if (id) {
      const h = world.places.houses[id];
      if (h) return { at: [at[0], at[1]], who: whoOf(h.kind) };
    }
    if (cond === 'lost' || cond === 'spoiled' || cond === 'broken' || cond === 'buried') return null;
    if (site.home) return { at: [site.home.at[0], site.home.at[1]], who: site.home.who };
    return null;
  }
  function copyTrace(shop, cond, site, at) {
    return {
      materials: shop.materials.map(m => ({ word: m.word, at: [m.at[0], m.at[1]] })),
      steps: shop.steps.map(s => ({ do: s.do, at: [s.at[0], s.at[1]], in: s.in.slice(), out: s.out })),
      routes: shop.routes.map(r => ({ by: r.by, path: r.path.map(p => [p[0], p[1]]) })),
      maker: { at: [shop.maker.at[0], shop.maker.at[1]] },
      owner: ownerFor(at, site, cond),
      condition: cond,
    };
  }
  function condOf(site, name) {
    const info = HIST.word.get(name);
    if (site.under) return 'buried';
    if ((info.lasts === 'L' || info.lasts === 'Y') && hash(seed, 6, site.n, info.i) % 5 === 0) return 'worn';
    return 'new';
  }
  function placeProduct(site, name, cond, dest, spot, farOk, outside) {
    if (budget <= 0) return 0;
    const shop = buildShop(site, name);
    const info = HIST.word.get(name);
    if (!shop || !info) return 0;
    const key = HIST.keyOf(info.glyph);
    if (!key) return 0;
    let at = dest;
    if (at && !canSet(at[0], at[1], key)) at = findSpot(at, 3, key, outside);
    let destRoute = null;
    if (!at) {
      at = findSpot(shop.last, 3, key, outside) || findSpot(shop.last, 6, key, outside);
      if (!at) return 0;
      if (!together(shop.last, at)) {
        if (farOk) return 0;
        destRoute = carry(shop.last, at, 16);
        if (destRoute === false) return 0;
      }
    } else if (!farOk && !together(shop.last, at)) {
      destRoute = carry(shop.last, at, 56);
      if (destRoute === false) return 0;
    }
    if (!fits(name, at[0], at[1])) return 0;
    world.put(at[0], at[1], null, key);
    const i = at[1] * W + at[0];
    held.add(i);
    const trace = copyTrace(shop, cond, site, at);
    if (destRoute) trace.routes.push({ by: 'foot', path: destRoute.path.map(pt => [pt[0], pt[1]]) });
    draft.set(i, { trace, word: name, cond, placed: true, site: site.n });
    budget--;
    if (spot) spots.push({ kind: spot, x: at[0], y: at[1], word: name, cond, place: site.zh });
    if (THING[key].blocks) cache.clear();
    return i;
  }
  function undo(i) {
    const d = i && draft.get(i);
    if (!d || !d.placed) return;
    world.thing[i] = 0;
    draft.delete(i);
    held.delete(i);
    budget++;
  }
  function capable(name) {
    return sites.filter(s => s.make.includes(name)).sort((a, b) => {
      const info = HIST.word.get(name);
      const as = (a.shown.has(info.glyph) ? 0 : 1) * 4294967296 + hash(seed, 11, a.n, info.i);
      const bs = (b.shown.has(info.glyph) ? 0 : 1) * 4294967296 + hash(seed, 11, b.n, info.i);
      return as - bs || a.n - b.n;
    });
  }
  const seenDomain = new Set();
  const plan = [...HIST.made].filter(name => sites.some(s => s.make.includes(name))).sort((a, b) => {
    const A = HIST.word.get(a), B = HIST.word.get(b);
    return B.rare - A.rare || A.i - B.i;
  });
  for (const name of plan) {
    const info = HIST.word.get(name);
    const spot = seenDomain.has(info.domain) ? null : info.domain;
    for (const site of capable(name).slice(0, 5)) {
      if (placeProduct(site, name, condOf(site, name), null, spot, false, false)) { seenDomain.add(info.domain); break; }
    }
  }
  for (const site of sites) {
    const limit = site.kind === 'capital' && !site.under ? 8 : site.kind === 'village' ? 3 : 1;
    let n = 0;
    for (const name of site.make.filter(w => HIST.word.get(w).rare === 0).sort()) {
      if (n >= limit || budget <= 0) break;
      if (placeProduct(site, name, condOf(site, name), null, null, false, false)) n++;
    }
  }
  function selfWord(thing, ch) {
    const list = HIST.yieldedBy.get(ch);
    if (!list) return null;
    const prefer = PAST.k[thing.key];
    let best = null;
    for (const w of list) {
      const info = HIST.word.get(w);
      if (!info || !HIST.raw.has(w) || !w.includes(ch)) continue;
      const src = HIST.srcOf.get(w);
      const score = (prefer === w ? 0 : 100) + (src && src.kind === 'k' && src.id === thing.key ? 0 : 10) + (info.land ? 0 : 5) + w.length;
      const h = hash(seed, 3, info.i, thing.n);
      if (!best || score < best.score || (score === best.score && h < best.h)) best = { info, score, h };
    }
    return best && best.info;
  }
  // What stands in a house for use was made somewhere about, if it could be.
  for (const site of sites) for (const name of site.make) {
    if (!HIST.used.has(name) || [...site.shops.keys()].some(other => HIST.word.get(other).glyph === HIST.word.get(name).glyph && HIST.used.has(other))) continue;
    const stands = tilesOf(site, HIST.word.get(name).glyph).some(([x, y]) => {
      const i = y * W + x, thing = world.thingAt(i);
      return world.house[i] && thing && PAST.k[thing.key] !== '' && !draft.has(i) && !held.has(i) && fits(name, x, y);
    });
    if (stands) buildShop(site, name);
  }
  const explained = [];
  for (const site of sites) for (const name of site.shops.keys()) explained.push({ site, name, n: site.shops.get(name).chain.length });
  explained.sort((a, b) => a.n - b.n || (a.name < b.name ? -1 : a.name > b.name ? 1 : a.site.n - b.site.n));
  for (const { site, name } of explained) {
    const shop = site.shops.get(name), glyph = HIST.word.get(name).glyph;
    let n = 0;
    for (const t of tilesOf(site, glyph)) {
      if (n >= 16) break;
      const i = t[1] * W + t[0];
      if (draft.has(i) || held.has(i)) continue;
      const thing = world.thingAt(i);
      if (!thing || thing.zh !== glyph || thing.tree || thing.ore || PAST.k[thing.key] === '' || !fits(name, t[0], t[1])) continue;
      // (What grows is itself out of doors, and goods within.)
      if (selfWord(thing, glyph) && !world.house[i]) continue;
      const at = [t[0], t[1]];
      let route = null;
      if (!together(shop.last, at)) {
        route = carry(shop.last, at, 56);
        if (route === false) continue;
      }
      const cond = condOf(site, name);
      const trace = copyTrace(shop, cond, site, at);
      if (route) trace.routes.push({ by: 'foot', path: route.path.map(pt => [pt[0], pt[1]]) });
      draft.set(i, { trace, word: name, cond, placed: false, site: site.n });
      n++;
    }
  }

  function wayOf(site) {
    if (site.under) return null;
    const ways = world.places.ways || [], g = site.gate[1] * W + site.gate[0];
    const exact = ways.find(w => w[0] === g);
    if (exact) return exact;
    if (ways.some(w => w.at(-1) === g)) return [g];
    let best = null, d = 4;
    for (const w of ways) {
      const x = w[0] % W, y = (w[0] / W) | 0, dd = Math.abs(x - site.gate[0]) + Math.abs(y - site.gate[1]);
      if (dd < d) { d = dd; best = w; }
    }
    return best;
  }
  // The road from one place to another, but for what of it is out of the way
  // of a carrier who goes from one tile to another. It is in several legs where
  // something stands in it and is gone round.
  function roadBetween(a, b, from, to) {
    const wa = wayOf(a), wb = wayOf(b);
    if (!wa || !wb) return null;
    const at = new Map();
    wb.forEach((t, i) => { if (!at.has(t)) at.set(t, i); });
    let ia = -1, ib = -1;
    for (let i = 0; i < wa.length; i++) if (at.has(wa[i])) { ia = i; ib = at.get(wa[i]); break; }
    if (ia < 0) return null;
    const idx = wa.slice(0, ia + 1);
    for (let i = ib - 1; i >= 0; i--) idx.push(wb[i]);
    const tiles = idx.map(t => [t % W, (t / W) | 0]);
    const nearest = at => tiles.reduce((best, t, n) => manh(t, at) < manh(tiles[best], at) ? n : best, 0);
    const runs = [[]], legs = [];
    for (const t of tiles.slice(nearest(from), nearest(to) + 1)) world.open('me', ...t) ? runs.at(-1).push(t) : runs.push([]);
    let last = null;
    for (const run of runs.filter(r => r.length)) {
      const round = last && carry(last, run[0], 40);
      if (round === false) return null;
      if (round) legs.push(round.path);
      if (run.length > 1) legs.push(compress(run));
      last = run.at(-1);
    }
    return legs.length ? legs : null;
  }
  function attachRoad(i, dest, legs) {
    const d = draft.get(i);
    if (!d || !legs) return false;
    const start = legs[0][0], end = legs.at(-1).at(-1);
    const hop = together(d.trace.maker.at, start) ? null : carry(d.trace.maker.at, start, 60);
    const hop2 = hop === false || together(end, dest) ? null : carry(end, dest, 60);
    if (hop === false || hop2 === false) return false;
    const all = [hop?.path, ...legs, hop2?.path].filter(Boolean);
    d.trace.routes.push(...all.map(path => ({ by: 'foot', path: path.map(pt => [pt[0], pt[1]]) })));
    return true;
  }
  function placeFar(from, name, cond, destSite, spot, outside, dest = null) {
    const key = HIST.keyOf(HIST.word.get(name).glyph);
    if (!key) return false;
    if (!outside && !dest) for (let y = destSite.y; y < destSite.y + destSite.h; y++) for (let x = destSite.x; x < destSite.x + destSite.w; x++) {
      if (!dest && world.house[y * W + x] && canSet(x, y, key)) dest = [x, y];
    }
    if (!dest) dest = findSpot([destSite.mx, destSite.my], 6, key, outside) || findSpot(destSite.gate, 5, key, outside);
    if (!dest) return false;
    const i = placeProduct(from, name, cond, dest, spot, true, outside);
    if (!i) return false;
    const d = draft.get(i);
    if (attachRoad(i, dest, roadBetween(from, destSite, d.trace.maker.at, dest))) return true;
    if (d && together(d.trace.maker.at, dest)) return true;
    const hop = d && carry(d.trace.maker.at, dest, 48);
    if (hop) { d.trace.routes.push(hop); return true; }
    if (hop === null) return true;
    undo(i);
    return false;
  }
  function makerOf(words) {
    for (const name of words) for (const site of sites) if (!site.under && site.make.includes(name)) return { site, name };
    return null;
  }

  const wet = sites.filter(s => !s.under).sort((a, b) => (b.shown.get('水')?.length || 0) - (a.shown.get('水')?.length || 0))[0];
  if (wet && wet.shown.get('水')?.length) {
    const foods = wet.make.filter(w => HIST.word.get(w).domain === 'food' && HIST.word.get(w).lasts !== 'N');
    const bank = tilesOf(wet, '水')[0];
    let left = 3, first = true;
    for (const name of foods) {
      if (!left || budget <= 0) break;
      const key = HIST.keyOf(HIST.word.get(name).glyph);
      const dest = bank && key && findSpot(bank, 4, key, true);
      const spot = first ? 'flood' : null;
      const placed = (dest && placeProduct(wet, name, 'spoiled', dest, spot, false, true)) || placeProduct(wet, name, 'spoiled', null, spot, false, true);
      if (placed) { left--; first = false; }
    }
  }
  const smith = makerOf(['刀', '剪刀', '铁锅']);
  const field = sites.find(s => !s.under && (s.kind === 'battlefield' || s.kind === 'fortress'));
  if (smith) {
    const where = field && field !== smith.site ? field : smith.site;
    if (!placeFar(smith.site, smith.name, 'broken', where, 'war', true)) placeProduct(smith.site, smith.name, 'broken', null, 'war', false, true);
    for (let n = 0; n < 2 && budget > 0; n++) placeProduct(smith.site, smith.name, 'broken', null, null, false, true);
  }
  const camp = sites.find(s => !s.under && s.kind === 'camp');
  const robbed = makerOf(['绵绸', '绢', '缎', '针']);
  if (camp && robbed && camp !== robbed.site) placeFar(robbed.site, robbed.name, 'lost', camp, 'theft', false);
  for (const site of sites) if (site.under) {
    const goods = site.make.filter(w => HIST.word.get(w).domain === 'metal' || HIST.word.get(w).lasts === 'L');
    let left = 2, first = true;
    for (const name of goods) {
      if (!left || budget <= 0) break;
      if (placeProduct(site, name, 'buried', null, first ? 'tomb' : null, false, false)) { left--; first = false; }
    }
  }
  const villages = sites.filter(s => s.kind === 'village' && !s.under);
  if (villages.length >= 2) {
    const from = villages[hash(seed, 12, 0, villages.length) % villages.length];
    const to = villages[(villages.indexOf(from) + 1 + hash(seed, 12, 1, 0)) % villages.length];
    const name = from.make.find(w => HIST.word.get(w).domain === 'cloth');
    if (name && from !== to) placeFar(from, name, 'new', to, 'dowry', false);
  }
  const poor = villages.slice().sort((a, b) => a.make.length - b.make.length || a.n - b.n)[0];
  if (poor && wayOf(poor)) {
    const way = wayOf(poor);
    const name = poor.make.find(w => HIST.word.get(w).domain !== 'metal' && HIST.word.get(w).lasts !== 'N' && !THING[HIST.keyOf(HIST.word.get(w).glyph)]?.blocks);
    let left = 3, first = true;
    if (name) for (let n = 10; n < way.length && left && budget > 0; n += 18) {
      const x = way[n] % W, y = (way[n] / W) | 0;
      const dest = findSpot([x, y], 2, HIST.keyOf(HIST.word.get(name).glyph), true);
      if (!dest) continue;
      const along = compress(way.slice(0, n + 1).map(t => [t % W, (t / W) | 0]));
      if (!pathOk(along)) continue;
      const i = placeProduct(poor, name, 'lost', dest, first ? 'flight' : null, true, true);
      if (!i) continue;
      if (!attachRoad(i, dest, [along])) undo(i);
      else { left--; first = false; }
    }
  }
  // Every kind of house in turn is given what its people use: what is made
  // about them, and to those who buy, what a road brings from the nearest that
  // makes it. What they have least of comes first.
  budget = Math.max(budget, 0) + HIST.used.size * 4;
  const turns = new Map(), users = [], given = new Map();
  let brought = 0;
  world.places.houses.forEach((h, id) => {
    const site = h && HIST.use.has(h.kind) && sites.find(s => !s.under && h.x >= s.x && h.y >= s.y && h.x < s.x + s.w && h.y < s.y + s.h);
    if (!site) return;
    const turn = turns.get(h.kind) ?? 0;
    turns.set(h.kind, turn + 1);
    users.push({ h, id, site, turn });
  });
  const makersNear = (name, to) => sites.filter(s => !s.under && s.make.includes(name)).sort((a, b) => manh(a.gate, to.gate) - manh(b.gate, to.gate) || a.n - b.n).slice(0, 3);
  for (const { h, id, site } of users.sort((a, b) => a.turn - b.turn || a.id - b.id)) {
    const had = name => given.get(h.kind + name) ?? 0, roll = name => hash(seed, 17, id, HIST.word.get(name).i);
    const wants = HIST.use.get(h.kind).filter(name => HIST.buys.has(h.kind) || site.make.includes(name)).sort((a, b) => had(a) - had(b) || roll(a) - roll(b));
    let left = 2;
    for (const name of wants) {
      if (!left || budget <= 0) break;
      const own = site.make.includes(name), { glyph } = HIST.word.get(name), key = HIST.keyOf(glyph);
      // What stands there already will do, if nobody has told whence it is.
      let dest = null, stood = 0;
      for (let y = h.y; y < h.y + h.h && !stood; y++) for (let x = h.x; x < h.x + h.w && !stood; x++) {
        const i = y * W + x, thing = world.thingAt(i);
        if (world.house[i] !== id) continue;
        if (thing?.zh === glyph && PAST.k[thing.key] !== '' && !draft.has(i) && !held.has(i)) [dest, stood] = [[x, y], thing.n];
        else if (!dest && canSet(x, y, key)) dest = [x, y];
      }
      if (!dest) continue;
      const i = dest[1] * W + dest[0];
      world.thing[i] = 0;
      if (own ? placeProduct(site, name, condOf(site, name), dest, null, false, false) : makersNear(name, site).some(from => placeFar(from, name, condOf(from, name), site, null, false, dest))) {
        given.set(h.kind + name, had(name) + 1);
        if (!own) brought++;
        left--;
      } else world.thing[i] = stood;
    }
  }
  const homes = [];
  world.places.houses.forEach((h, id) => { if (h && h.kind === 'home') homes.push(id); });
  if (homes.length) {
    const id = homes[hash(seed, 15, homes.length, 0) % homes.length];
    const h = world.places.houses[id];
    let cleared = 0;
    for (let y = h.y; y < h.y + h.h; y++) for (let x = h.x; x < h.x + h.w; x++) {
      const i = y * W + x;
      if (world.house[i] !== id) continue;
      const d = draft.get(i);
      if (!d || !d.placed) continue;
      world.thing[i] = 0;
      draft.delete(i);
      cleared++;
    }
    if (cleared) spots.push({ kind: 'failed', x: h.x, y: h.y, word: '', cond: 'bare', place: '' });
  }
  for (const [i, d] of draft) {
    const info = HIST.word.get(d.word);
    if (!d.trace || !info || info.domain !== 'cloth' || d.cond === 'lost' || d.cond === 'spoiled' || d.cond === 'buried') continue;
    d.cond = 'mended';
    d.trace.condition = 'mended';
    const x = i % W, y = (i / W) | 0;
    spots.push({ kind: 'mend', x, y, word: d.word, cond: 'mended', place: sites[d.site]?.zh || '' });
    const home = sites[d.site];
    if (home && home.make.includes('针')) placeProduct(home, '针', 'new', null, null, false, false);
    break;
  }
  const capital = sites.find(s => s.kind === 'capital' && !s.under);
  if (capital) spots.push({ kind: 'prosper', x: capital.gate[0], y: capital.gate[1], word: '', cond: 'full', place: capital.zh });

  const list = [], byId = new Map(), card = new Map();
  function unknownWord({ key, zh: ch }) {
    if (key in PAST.k) return HIST.word.get(PAST.k[key]);
    const list = HIST.byGlyph.get(ch);
    if (!list) return null;
    let best = null;
    for (const info of list) {
      const score = info.word.length * 10 + info.rare;
      const h = hash(seed, 5, info.i, ch.codePointAt(0));
      if (!best || score < best.score || (score === best.score && h < best.h)) best = { info, score, h };
    }
    return best.info;
  }
  for (let y = 0; y < HIGH; y++) for (let x = 0; x < W; x++) {
    const i = y * W + x, id = world.thing[i];
    if (!id) continue;
    const t = THINGS[id];
    if (!t) continue;
    const d = draft.get(i);
    let word, py, en, domain, cond, trace, info = null;
    if (d && d.trace) {
      info = HIST.word.get(d.word);
      word = d.word; py = info.py; en = info.en; domain = info.domain; cond = d.cond; trace = d.trace;
    } else {
      const grown = selfWord(t, t.zh);
      if (grown) {
        info = grown;
        word = grown.word; py = grown.py; en = grown.en; domain = grown.domain;
        cond = t.ore ? 'native' : grown.land ? 'growing' : 'kept';
        const owner = world.house[i] ? ownerFor([x, y], sites[0], cond) : null;
        trace = { materials: [{ word, at: [x, y] }], steps: [], routes: [], maker: null, owner, condition: cond };
      } else {
        const named = unknownWord(t);
        if (named && named.word.includes(t.zh)) {
          info = named;
          word = named.word; py = named.py; en = named.en; domain = named.domain; cond = 'new';
          trace = { unknown: true, why: 'no making of it was found' };
        } else {
          word = t.zh; py = t.pinyin; en = t.en; domain = 'other'; cond = 'new';
          trace = { unknown: true, why: held.has(i) ? 'a mark of the work' : 'stood before this history' };
        }
      }
    }
    if (!word.includes(t.zh)) {
      word = t.zh; py = t.pinyin; en = t.en; domain = 'other'; info = null; cond = 'new';
      trace = { unknown: true, why: 'stood before this history' };
    }
    const properties = {};
    if (info) for (const k of Object.keys(info.ax)) properties[k] = info.ax[k];
    if (cond !== 'new' && cond !== 'growing' && cond !== 'native') properties.condition = cond;
    list.push({ id: i, at: [x, y], glyph: t.zh, word, pinyin: py, en, domain, properties });
    byId.set(i, trace);
    if (info) card.set(i, { word, py, en });
  }
  const placeList = [];
  let chief = false;
  for (const s of sites) {
    const isChief = !chief && s.kind === 'capital' && !s.under;
    if (isChief) chief = true;
    placeList.push({ id: s.n, name: s.zh, kind: s.kind, box: [s.x, s.y, s.w, s.h], gate: [s.gate[0], s.gate[1]], chief: isChief });
  }
  world.past = {
    list, byId, places: placeList, spots, card,
    note: {
      budget, brought, placed: [...draft.values()].filter(d => d.placed).length,
      shops: sites.reduce((n, s) => n + s.shops.size, 0),
      can: sites.filter(s => s.make.length).length,
    },
  };
  const seen = World.prototype.seen;
  world.seen = function (x, y) {
    const base = seen.call(this, x, y);
    if (!base || this.roof(x, y) || base.tone !== 'plain') return base;
    const rec = card.get(y * W + x), on = this.thingAt(y * W + x);
    if (!rec || !on) return base;
    return { glyph: on.zh, noun: { zh: rec.word, pinyin: rec.py, en: rec.en }, tone: 'plain' };
  };
}

const LEDGER = {
  rules: HIST.rules,
  things(world) { return world.past.list; },
  trace(world, id) { return world.past.byId.get(id) || { unknown: true, why: 'no such thing' }; },
  places(world) { return world.past.places; },
};
