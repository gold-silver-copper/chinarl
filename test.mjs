// node --test: the game's rules, with no page.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { Script } from 'node:vm';
import { verify } from './tools/verify.mjs';

// (The page tells which scripts there are, and in what order.)
const page = readFileSync(new URL('index.html', import.meta.url), 'utf8'), scripts = [...page.matchAll(/script src="([^"]+)"/g)].map(m => m[1]);
const read = f => readFileSync(new URL(f, import.meta.url), 'utf8');
const source = [...scripts.filter(f => !['glyphs.js', 'scene.js', 'render.js', 'ui.js', 'main.js'].includes(f)), 'cedict.js'].map(read).join('\n');
const G = new Function(`${source}
;return ({ GROUND, THING, WHO, GEAR, DEED, NAMES, GLOSS, SOUND, CALLED, SOURCES_, WORKS_, compound, sight, arrive, SITES, SURVEY, rows, GROUNDS_, THINGS_, BEASTS, PEOPLE, LOOK, GROUNDS, THINGS, strike, death, number, toned, Dictionary, lookAround, World, Tour, WIDE, DEEP, HIGH, WAYS, regionAt, hostile, FLORA, FAUNA, FOLK, TEEMING, flora, drawnAs, KIND_OF, STOCK, LANDMARKS, hour, turning, SPEAKERS, QUOTES, recite, sayings, legible, contrast, VERBS, TRADES, matchTrades, planting, floodedCrop, surfaceOre, HOUSES, FORMS, FLOORS, TRIGRAMS, PLANS, taiji, starLines, gcd })`)();

// (Compiled, not run: a name that two of them have stops the page.)
test('all the scripts of the page can live together', () => { new Script(scripts.map(read).join('\n')); });

const flat = side => side.map(([text]) => text).join('');
const plain = value => JSON.parse(JSON.stringify(value));

// Whether an English is the dictionary's: a run of a sense of that very word, that
// begins and ends at its marks; or, on both sides of each ` + `, of a word that it is
// made of, in their order.
const senses = zh => (G.Dictionary.words.get(zh) ?? []).flatMap(line => line.split('\t')[2].split('/'));
const verbatim = (zh, en) => senses(zh).some(s => {
  for (let at = s.indexOf(en); at >= 0; at = s.indexOf(en, at + 1)) if (/(^|[;,()])\s*$/.test(s.slice(0, at)) && /^\s*([;,()]|$)/.test(s.slice(at + en.length))) return true;
  return false;
});
function madeOf(zh, parts) {
  if (!parts.length) return !zh;
  for (let n = 1; n <= zh.length; n++) if (verbatim(zh.slice(0, n), parts[0]) && madeOf(zh.slice(n), parts.slice(1))) return true;
  return false;
}
const dictionarys = (zh, en) => !!en && madeOf(zh, en.split(' + '));
// Every word of a line that is told, with its English under it.
function assertTold(line, why = '') {
  assert.equal(line.zh.length, line.en.length, why);
  line.zh.forEach(([zh, tone], i) => {
    const [en, same] = line.en[i];
    assert.equal(tone, same, why);
    if (zh !== ' · ' || en !== ' · ') assert.ok(dictionarys(zh, en), `${why} ${zh}: ${en}`);
  });
}

test('a blow is told in a row of words, who and what and whom', () => {
  const mine = G.strike('me', G.DEED.slash, 'tiger', G.GEAR.sword), its = G.strike('tiger', G.DEED.bite, 'me');
  assert.equal(flat(mine.zh), '铁剑 · 砍 · 老虎');
  assert.equal(flat(mine.en), 'iron + double-edged sword · to chop · tiger');
  assert.equal(flat(its.zh), '老虎 · 咬 · 你');
  assert.equal(flat(G.death('tiger').en), 'tiger · to die');
  for (const line of [mine, its, G.death('me'), G.sight('wolf')]) assertTold(line);
});

test('what is not in the words of the dictionary is found out', () => {
  assert.ok(dictionarys('老虎', 'tiger') && dictionarys('铜镜', 'copper + mirror'));
  for (const [zh, en] of [['老虎', 'the tiger'], ['老虎', 'tig'], ['铜镜', 'bronze mirror'], ['铜镜', 'mirror'], ['铜镜', 'mirror + copper'], ['门', 'gate; doo']]) assert.ok(!dictionarys(zh, en), `${zh}: ${en}`);
});

test('every gloss is the dictionary\'s, and nothing is called by any other English', () => {
  for (const [zh, en] of Object.entries(G.GLOSS)) assert.ok(dictionarys(zh, en) && G.SOUND[zh], `${zh}: ${en}`);
  const all = [G.GROUND, G.THING, G.WHO, G.GEAR, G.DEED, G.KIND_OF, G.VERBS, G.CALLED].flatMap(g => Object.values(g));
  for (const noun of [...all, ...G.GROUNDS.map(g => g.called).filter(Boolean), ...G.LANDMARKS.map(l => l[2])]) assert.ok(noun.en === G.GLOSS[noun.zh] && noun.pinyin === G.SOUND[noun.zh], noun.zh);
  for (const zh of [...G.NAMES, ...Object.values(G.SITES).map(s => s.name), ...G.rows(G.SOURCES_).map(r => r[0]), ...G.rows(G.WORKS_).map(r => r[0])]) assert.ok(G.GLOSS[zh], zh);
});

test('a place is named for a word that is whole in the dictionary', () => {
  assert.ok(new Set(G.NAMES).size === G.NAMES.length && G.NAMES.length >= 40);
  for (const zh of G.NAMES) assert.ok(verbatim(zh, G.GLOSS[zh]), zh);
});

test('numbers are said as they are spoken', () => {
  for (const [n, said] of [[0, '零'], [7, '七'], [10, '十'], [12, '十二'], [20, '二十'], [35, '三十五']]) assert.equal(G.number(n), said);
});

test('pinyin has its marks where they belong', () => {
  for (const [from, to] of [['lao3', 'lǎo'], ['hu3', 'hǔ'], ['gui3', 'guǐ'], ['liu2', 'liú'], ['dou4', 'dòu'], ['nu:3', 'nǚ'], ['lu:e4', 'lüè'], ['de5', 'de'], ['An1', 'Ān'], ['xiong2', 'xióng'], ['C', 'C']]) {
    assert.equal(G.toned(from), to);
  }
});

test("the game's readings are the dictionary's", () => {
  const all = [G.GROUND, G.THING, G.WHO, G.GEAR, G.DEED, G.KIND_OF].flatMap(g => Object.values(g));
  const same = s => s.toLowerCase().replace(/[\s'’]/g, '');
  for (const { zh, pinyin } of all) {
    const found = G.Dictionary.find(zh);
    if (!G.GLOSS[zh].includes(' + ')) assert.ok(found.some(f => same(f.pinyin) === same(pinyin)), `${zh} is ${found.map(f => f.pinyin)}, not ${pinyin}`);
    assert.match(pinyin.normalize('NFD'), /[\u0300\u0301\u0304\u030c]/, `${zh} has no tone`);
  }
});

test('every name of a place can be looked up, a word at a time', () => {
  for (const zh of [...G.NAMES, ...Object.values(G.SITES).map(k => k.name), ...G.LANDMARKS.map(l => l[2].zh)]) [...zh].forEach((c, at) => {
    if (/\p{Script=Han}/u.test(c)) assert.ok(G.Dictionary.around(zh, at).some(w => G.Dictionary.find(w.zh)[0]?.meanings.length && G.Dictionary.find(w.zh)[0].pinyin), `${c} in ${zh}`);
  });
});

test('everything there is has a colour, and what walks stands out from what it walks on', () => {
  for (const g of G.GROUNDS) assert.ok(g.colors.every(Number.isInteger), g.key);
  for (const all of [G.THING, G.WHO]) for (const k in all) assert.ok(Number.isInteger(all[k].color), k);
  const light = hex => [0.2126, 0.7152, 0.0722].reduce((sum, by, i) => sum + by * ((hex >> 16 - 8 * i & 255) / 255) ** 2.2, 0.05);
  for (const who in G.WHO) assert.ok(light(G.WHO[who].color) / light(G.LOOK.outline) > 5, who);
});

test('a name does not hide a word', () => assert.doesNotMatch(G.Dictionary.find('石')[0].meanings[0], /surname/));

test('the dictionary is in simplified characters', () => {
  assert.ok(G.Dictionary.find('说').length && !G.Dictionary.find('說').length);
  const only = '這個們說國學東車馬龍見長門開關錢鐵劍燈橋雞鳥魚後灣聽讀書寫買賣貝頁風飛驚體點黨';
  // (A few meanings speak of the old forms themselves.)
  for (const word of ['只', '个', '了', '老虎', '铁剑', '灯', '桥']) {
    for (const f of G.Dictionary.find(word)) for (const c of f.meanings.join('')) assert.ok(!only.includes(c), `${c} in ${word}`);
  }
});

test('who I see sees me, and walls hide', () => {
  let n = 1;
  const random = () => (n = n * 48271 % 2147483647) / 2147483647;
  for (let round = 0; round < 60; round++) {
    const wall = new Set();
    for (let i = 0; i < 400; i++) if (random() < 0.25) wall.add(i);
    const opaque = (x, y) => x < 0 || y < 0 || x > 19 || y > 19 || wall.has(y * 20 + x);
    const from = (x, y) => { const s = new Set(); G.lookAround(x, y, 30, opaque, (u, v) => { if (u >= 0 && u < 20) s.add(v * 20 + u); }); return s; };
    const floor = Array.from({ length: 400 }, (_, i) => i).filter(i => !wall.has(i));
    const a = floor[Math.floor(random() * floor.length)], seen = from(a % 20, Math.floor(a / 20));
    for (const b of floor) assert.equal(seen.has(b), from(b % 20, Math.floor(b / 20)).has(a), `${a} and ${b}`);
  }
  // A closed room.
  const seen = [];
  G.lookAround(0, 0, 30, (x, y) => Math.abs(x) === 3 || Math.abs(y) === 3, (x, y) => seen.push([x, y]));
  assert.ok(seen.every(([x, y]) => Math.abs(x) <= 3 && Math.abs(y) <= 3) && new Set(seen.map(String)).size === 49);
});

const worlds = [8, 1, 2, 30, 77, 1234].map(seed => new G.World(seed));

test('every form is the same turned and mirrored, and grows outward', () => {
  for (const [name, form] of Object.entries(G.FORMS)) for (let u = 0.05; u < 1; u += 0.13) for (let v = 0.05; v < 1; v += 0.17) {
    const r = form(u, v);
    for (const [a, b] of [[-u, v], [u, -v], [v, u], [-v, -u]]) assert.ok(Math.abs(form(a, b) - r) < 1e-9, name);
    assert.ok(form(u * 1.2, v * 1.2) >= r, `${name} grows`);
  }
});

test('floors have the symmetry of the square but for the meander, and four levels', () => {
  for (const [name, floor] of Object.entries(G.FLOORS)) {
    const seen = new Set();
    for (let x = -20; x <= 20; x++) for (let y = -20; y <= 20; y++) {
      const level = floor(x, y);
      seen.add(level);
      assert.ok(Number.isInteger(level) && level >= 0 && level <= 3, `${name} at ${x},${y} is ${level}`);
      if (!['meander', 'crystal'].includes(name)) assert.ok(floor(-x, y) === level && floor(y, x) === level, `${name} at ${x},${y}`);
    }
    assert.ok(seen.size >= 2, name);
  }
});

test('yin and yang are the same shape, and each holds the other\'s eye', () => {
  let yin = 0, all = 0;
  for (let u = -0.99; u < 1; u += 0.02) for (let v = -0.99; v < 1; v += 0.02) {
    if (Math.hypot(u, v) > 0.98 || Math.abs(u) < 0.011) continue;
    all++;
    yin += 1 - G.taiji(u, v);
    assert.notEqual(G.taiji(u, v), G.taiji(-u, -v));
  }
  assert.equal(yin * 2, all);
  // Across the ring stands each trigram's opposite: every line turned.
  G.TRIGRAMS.forEach((lines, i) => assert.ok(G.TRIGRAMS.some((other, j) => j !== i && other.every((l, k) => l !== lines[k]))));
  assert.equal(new Set(G.TRIGRAMS.map(String)).size, 8);
});

test('every room of every plan can be walked to from its door', () => {
  for (const w of worlds.slice(0, 4)) {
    const been = w.joined(w.me.x, w.me.y);
    let shut = 0, open = 0, stand = 0;
    w.places.houses.forEach((h, id) => {
      if (!h) return;
      let door = false, inside = 0, got = 0;
      for (let y = h.y; y < h.y + h.h; y++) for (let x = h.x; x < h.x + h.w; x++) {
        const i = y * G.WIDE + x;
        if (w.house[i] !== id || !w.open('me', x, y)) continue;
        inside++;
        got += been[i];
        if (w.thingAt(i)?.key === 'door') door = true;
      }
      if (!inside) return;  // (it has fallen)
      stand++;
      assert.ok(door, `${w.seed}: a ${h.kind} at ${h.x},${h.y} has no door`);
      // (Either all of it can be reached, or none: it stands where nobody can go.)
      if (got && got < inside) shut++;
      open += got > 0;
    });
    assert.equal(shut, 0, `${w.seed}: ${shut} houses with rooms shut off`);
    assert.ok(open > stand * 0.8, `${w.seed}: ${open} of ${stand} houses can be entered`);
  }
});


test('every world has some of everything', () => {
  for (const w of worlds) {
    const kinds = w.places.sites.map(s => s.kind), under = w.places.sites.filter(s => s.under).map(s => s.kind);
    for (const [kind, least] of [['capital', 1], ['village', 4], ['monastery', 2], ['sect', 1], ['cult', 1], ['fortress', 1], ['shrine', 1], ['camp', 1], ['tombs', 1]]) assert.ok(kinds.filter(k => k === kind).length >= least, `${w.seed} has no ${kind}`);
    assert.ok(under.includes('cave') && under.includes('tombs') && under.includes('fortress'));
    const grounds = new Set(w.ground);
    for (const g of ['deep', 'lake', 'water', 'mountain', 'peak', 'snow', 'desert', 'beach', 'bridge', 'falls']) assert.ok(grounds.has(G.GROUND[g].n), `${w.seed} has no ${g}`);
    const things = new Set(w.thing);
    assert.ok(G.THINGS.filter(t => t?.tree && things.has(t.n)).length >= 14, `${w.seed} has few trees`);
  }
});

test('all that lives has a place that it is met in, and all places have life', () => {
  for (const [map, things] of [[G.FLORA, G.THING], [G.FAUNA, G.WHO], [G.FOLK, G.WHO]]) for (const [place, list] of Object.entries(map)) {
    assert.ok(list.length, place);
    for (const e of list) assert.ok(things[e.key] && e.often > 0, `${place}: ${e.key}`);
  }
  for (const home of Object.keys(G.TEEMING)) assert.ok(G.FAUNA[home], `nothing lives in ${home}`);
  // Wherever something could grow, something does, from the snows to the far south.
  for (const place of ['wood', 'under', 'open', 'shore', 'marsh', 'farm']) for (let warm = -10; warm <= 100; warm += 5) assert.ok(G.flora(place, warm, 0.5), `${place} at ${warm}`);
});

test('every character on the map has a card that says that character', () => {
  for (const g of Object.values(G.GROUND)) for (const c of g.drawn) assert.ok(c === g.glyph || G.KIND_OF[c] || Object.values(G.GROUND).some(o => o.glyph === c), `${c} (${g.en})`);
  for (const list of Object.values(G.STOCK)) for (const key of list) assert.ok(G.THING[key], key);
  for (const [country, , { zh }, plan, legend] of G.LANDMARKS) {
    assert.ok(G.FAUNA[country], country);
    for (const c of plan.join('').replace(/[ .]/g, '')) assert.ok(legend[c]?.startsWith('_') ? G.GROUND[legend[c].slice(1)] : G.THING[legend[c] ?? c], `${zh}: ${c}`);
  }
});

test('there is a way on foot to every place, and a canal from the city', () => {
  for (const w of worlds) {
    const been = w.joined(w.me.x, w.me.y);
    for (const { gate: [x, y], en } of w.places.sites) assert.ok([-1, 0, 1].some(a => [-1, 0, 1].some(b => been[(y + b) * G.WIDE + x + a])), `${w.seed}: ${en}`);
    assert.ok(w.ground.includes(G.GROUND.waterway.n), `${w.seed} has no canal`);
  }
});

test('nobody is shut up in their house', () => {
  for (const w of worlds) {
    const been = w.joined(w.me.x, w.me.y), within = new Map();
    for (let i = 0; i < G.WIDE * G.DEEP; i++) if (w.house[i] && w.open('me', i % G.WIDE, Math.floor(i / G.WIDE))) within.set(w.house[i], within.get(w.house[i]) || been[i] === 1);
    for (const [id, out] of within) assert.ok(out, `${w.seed}: ${JSON.stringify(w.places.houses[id])}`);
  }
});

// (That they are in the books is for tools/sayings.py and tools/human.py, which have them.)
test('something is said of every place, and of what every village lives by', () => {
  for (const trade in G.TRADES) assert.ok(G.QUOTES.trades[trade], trade);
  // (No translator's words were found that are true of these: they are silent.)
  const silent = ['grotto', 'teahill', 'lotusfarm', 'kilns', 'greatkiln', 'dragon', 'washing'];
  for (const w of worlds) for (const s of w.places.sites) if (s.plan && !silent.includes(s.plan) && !silent.includes(s.kind)) assert.ok(G.QUOTES.places[s.plan] ?? G.QUOTES.places[s.kind], `nothing is said of ${s.plan}`);
});

test('a character is looked up in all the words it is in, by its usual reading', () => {
  assert.deepEqual(plain(G.Dictionary.around('葡萄美酒夜光杯', 3).map(f => f.zh)), ['美酒', '酒']);
  assert.deepEqual(plain(G.Dictionary.around('一马当先', 1).map(f => f.zh)), ['一马当先', '马']);
  for (const [c, sound] of Object.entries({ 石: 'shí', 长: 'cháng', 行: 'xíng', 了: 'le', 都: 'dōu', 重: 'zhòng', 乐: 'lè', 中: 'zhōng', 大: 'dà', 少: 'shǎo', 觉: 'jué', 朝: 'cháo' })) assert.equal(G.Dictionary.find(c)[0].pinyin, sound, c);
});

test('a word that only sends its reader on is followed, and one that has a meaning is not', () => {
  for (const [zh, on] of [['枇', ['枇杷']], ['蔷', ['蔷薇']], ['筝', ['古筝']], ['茶', []], ['蘑菇', []]]) assert.deepEqual(plain(G.Dictionary.beyond(zh)), on, zh);
});

test('I can be sent somewhere, and get there or as near as feet can', () => {
  const w = new G.World(8), { me } = w;
  w.known.fill(1);
  for (const [dx, dy] of [[9, 0], [-7, 5], [0, -12]]) {
    const steps = w.wayTo(me.x + dx, me.y + dy);
    let [x, y] = [me.x, me.y];
    for (const [u, v] of steps) (assert.equal(Math.abs(u - x) + Math.abs(v - y), 1), assert.ok(w.open('me', u, v)), [x, y] = [u, v]);
    assert.ok(Math.hypot(x - me.x - dx, y - me.y - dy) <= Math.hypot(dx, dy));
  }
  assert.equal(w.wayTo(me.x, me.y).length, 0);
});

test('the scripts of the page can be loaded together', () => {
  assert.ok(scripts.includes('ui.js') && scripts.at(-1) === 'main.js');
  // (Two that declare the same name are a syntax error, together only.)
  new Function(scripts.map(read).join('\n'));
});

// A world with nobody near me but those asked for, on open ground.
function among(...who) {
  const w = new G.World(8), { me } = w, free = [[-1, -1], [0, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [0, 1], [1, 1]];
  w.leave(a => a !== me && Math.hypot(a.x - me.x, a.y - me.y) < 60);
  for (const [x, y] of free) w.put(me.x + x, me.y + y, 'soil', null);
  w.unsaid = [];
  const all = who.map((k, i) => w.arrive(k, me.x + free[i][0], me.y + free[i][1]));
  w.look(0);
  return { w, all };
}

test('I strike the one I choose, wherever he stands, and no other', () => {
  const { w, all } = among('wolf', 'wolf', 'wolf', 'wolf');
  assert.deepEqual(plain(w.beside().map(t => t.verb)), ['打', '打', '打', '打']);
  const [a, b, c, d] = all, full = b.life;
  for (let i = 0; i < 20 && c.life > 0; i++) w.hit(c, i);
  assert.ok(c.life <= 0);
  assert.deepEqual([a.life, b.life, d.life], [full, full, full]);
  assert.equal(w.beside().filter(t => t.one === c).length, 0);
});

test('whoever is talked to stays, and goes on when left', () => {
  const { w, all: [one] } = among('scholar'), { x, y } = one;
  for (let i = 0; i < 40; i++) (w.talk(one, i), assert.deepEqual([one.x, one.y], [x, y]));
  for (let i = 0; i < 200 && one.x === x && one.y === y; i++) w.go(0, 0, 40 + i);
  assert.notDeepEqual([one.x, one.y], [x, y]);
});

test('every village and town has a library that can be gone into, and its bookcases reached', () => {
  for (const w of worlds) {
    const been = w.joined(w.me.x, w.me.y);
    for (const s of w.places.sites) if (['village', 'town', 'capital', 'harbour'].includes(s.kind)) {
      const id = w.places.houses.findIndex(h => h?.kind === 'library' && h.x >= s.x && h.y >= s.y && h.x + h.w <= s.x + s.w && h.y + h.h <= s.y + s.h);
      assert.ok(id > 0, `${w.seed}: no library at ${s.zh} (${s.plan})`);
      const h = w.places.houses[id], cases = [];
      for (let y = h.y; y < h.y + h.h; y++) for (let x = h.x; x < h.x + h.w; x++) if (w.house[y * G.WIDE + x] === id && w.tile(x, y).thing === '书柜') cases.push([x, y]);
      const [mx, my] = w.near(s.mx, s.my), near = cases.filter(([x, y]) => G.WAYS.some(([a, b]) => been[(y + b) * G.WIDE + x + a] && w.open('me', x + a, y + b)));
      assert.ok(cases.length > 3, `${w.seed}: ${cases.length} bookcases at ${s.zh}`);
      if (been[my * G.WIDE + mx]) assert.ok(near.length > 1, `${w.seed}: shut at ${s.zh}`);
    }
  }
});

test('people can be talked to again and again, and say something else', () => {
  const { w, all: [one] } = among('scholar');
  const said = [];
  for (let i = 0; i < 30; i++) (w.talk(one, i), said.push(w.log.findLast(l => l.kind === 'speech' && l.by === one).zh.at(-1)[0]));
  assert.equal(new Set(said).size, 30);
  for (const who in G.WHO) if (G.WHO[who].tone !== 'foe' && G.WHO[who].person) assert.ok(G.sayings(who).length >= 30, who);
});

test('there are thousands of sayings, each said once, and in words that can be looked up', () => {
  const heard = new Set(), all = Object.values(G.QUOTES.talk).flat();
  for (const { zh, en, from } of all) {
    assert.match(zh, /[。！？…]$/u);
    assert.ok(en?.length > 8 && !/undefined|′/.test(from), zh);
    assert.ok(!heard.has(zh), `twice: ${zh}`);
    heard.add(zh);
    for (const c of zh) if (/\p{Script=Han}/u.test(c)) assert.ok(G.Dictionary.find(c)[0]?.pinyin, `${c} in ${zh}`);
  }
  assert.ok(all.length > 3000, String(all.length));
  for (const kind in G.SPEAKERS) for (const who of G.SPEAKERS[kind]) assert.ok(G.WHO[who] && G.QUOTES.talk[kind]?.length > 50, `${kind}: ${who}`);
});

test('each school has much to say of its own, and no two begin alike', () => {
  for (const who of ['monk', 'daoist', 'healer', 'swordsman', 'scholar', '说']) {
    const folk = new Set(G.QUOTES.talk.folk), own = G.sayings(who).filter(q => !folk.has(q));
    assert.ok(own.length >= 10, who);
    assert.equal(new Set(own.map((_, i) => G.sayings(who, i)[0])).size, own.length);
    assert.ok(G.sayings(who, 7).slice(0, own.length).every(q => !folk.has(q)), who);
  }
});

test('no verses while there is a foe about', () => {
  const { w, all: [wolf] } = among('wolf'), verses = () => w.log.filter(l => l.kind === 'quote').length, before = verses();
  w.unsaid = [G.QUOTES.places.town];
  wolf.life = 99;
  for (let i = 0; i < 3; i++) w.muse(i);
  assert.equal(verses(), before);
  wolf.life = 0;
  w.muse(9);
  assert.equal(verses(), before + 1);
});

test('a thing can be told from any ground it is on', () => {
  for (const thing in G.THING) for (const ground of ['snow', 'soil', 'grass', 'desert', 'floor', 'plaza', 'beach']) {
    const back = G.GROUND[ground].colors[0];
    assert.ok(G.contrast(G.legible(G.THING[thing].color, back), back) >= 2.3, `${thing} on ${ground}`);
  }
  assert.equal(G.legible(0xffffff, 0x101010), 0xffffff);
});

test('every line of the catalogue is whole, and is there once', () => {
  const is = new Set(['blocks', 'hides', 'wet', 'soft', 'sways', 'tall', 'road', 'span', 'rises', 'high', 'wall', 'rock', 'green', 'shines', 'tree', 'ore', 'dyed', 'foe', 'herd', 'shy', 'flies', 'swims', 'hunts', 'still']);
  for (const [name, all] of Object.entries({ GROUND: G.GROUND, THING: G.THING, WHO: G.WHO })) for (const [key, e] of Object.entries(all)) {
    assert.ok(e.zh && e.pinyin && e.en, `${name}.${key}`);
    for (const k in e) assert.ok(is.has(k) || ['key', 'n', 'zh', 'pinyin', 'en', 'drawn', 'colors', 'color', 'called', 'glyph', 'life', 'tone', 'person'].includes(k), `${name}.${key} is ${k}`);
  }
  const heads = ['GROUNDS_', 'THINGS_', 'BEASTS', 'PEOPLE'].map(t => G.rows(G[t]).map(r => r[0]));
  for (const list of [heads[0], heads[1], [...heads[2], ...heads[3]]]) assert.deepEqual(list.filter((h, i) => list.indexOf(h) !== i), []);
  for (const [kind, , , , suits] of G.SURVEY) assert.ok(G.SITES[kind].sizes && G.SITES[kind].build && suits, kind);
});

test('beasts keep to their own country, and birds out of houses', () => {
  for (const w of worlds.slice(0, 2)) for (const a of w.actors) {
    const g = w.groundAt(a.y * G.WIDE + a.x), who = G.WHO[a.who];
    if (who.swims) assert.ok(g.wet && g.blocks, `${who.en} on ${g.en}`);
    if (who.flies) assert.equal(w.house[a.y * G.WIDE + a.x], 0, who.en);
  }
});

test('every trade and every house has what is there to have', () => {
  for (const [name, t] of Object.entries(G.TRADES)) {
    for (const thing of [t.goods, ...t.crops, ...t.yard]) assert.ok(G.THING[thing], `${name}: ${thing}`);
    for (const who of t.who) assert.ok(G.WHO[who], `${name}: ${who}`);
    for (const house of t.works) assert.ok(G.HOUSES[house], `${name}: ${house}`);
  }
  for (const [name, h] of Object.entries(G.HOUSES)) {
    for (const thing of [...h.has, ...(h.sign ? [h.sign] : [])]) assert.ok(G.THING[thing], `${name}: ${thing}`);
    for (const who of h.who) assert.ok(G.WHO[who], `${name}: ${who}`);
    for (const roof of h.roof) assert.ok(G.GROUND[roof], `${name}: ${roof}`);
    for (const store of h.stock) assert.ok(G.STOCK[store], `${name}: ${store}`);
    for (const town of h.towns) assert.match(town, /^(city|town|village|harbour|fort)(\*[2-9])?$/, name);
  }
});

test('the coast can leave fishing to the river rather than waste the salt flats', () => {
  const river = { water: 90, clay: 0, wood: 0, bamboo: 0, warm: 0.2 }, coast = { ...river, sea: true };
  assert.deepEqual(G.matchTrades([coast, river]), ['salt', 'fishing']);
  assert.deepEqual(G.matchTrades([river, coast]), ['fishing', 'salt']);
});

test('dry fields exclude all paddy crops, and terraces respect the rice boundary', () => {
  for (const warm of [0.43, 0.44, 0.8]) {
    const dry = G.planting({ dry: true, warm }, G.TRADES.wine, () => 0.05);
    assert.ok(![...dry.crops, dry.grain].some(G.floodedCrop));
    assert.equal(G.planting({ warm }, G.TRADES.wine, () => 0).grain, warm < 0.44 ? 'wheat' : 'rice');
  }
});

test('roads avoid portals and cave seams follow the surface down to a reachable heart', () => {
  for (const w of worlds) {
    const { links, ways, sites } = w.places;
    assert.ok(ways.every(path => path.every(i => !links.has(i))), `portal on a road in ${w.seed}`);
    for (const site of sites.filter(s => s.under && s.kind === 'cave')) {
      const { x, y, w: width, h, see } = site;
      const inside = (a, b) => a >= x && a < x + width && b >= y && b < y + h;
      const [mouth, [u, v]] = [...links].find(([, at]) => inside(...at));
      assert.equal(w.thingAt(mouth)?.key, 'cave');
      assert.equal(w.thingAt((v - 1) * G.WIDE + u)?.key, 'ladder');
      assert.ok(w.open('me', u, v) && inside(...see) && w.open('me', ...see));
      const reached = new Set([v * G.WIDE + u]);
      for (const i of reached) for (const [dx, dy] of G.WAYS) {
        const a = i % G.WIDE + dx, b = Math.floor(i / G.WIDE) + dy;
        if (inside(a, b) && w.open('me', a, b)) reached.add(b * G.WIDE + a);
      }
      for (let b = y; b < y + h; b++) for (let a = x; a < x + width; a++) {
        const i = b * G.WIDE + a, t = w.thingAt(i);
        if (w.open('me', a, b)) assert.ok(reached.has(i), `${w.seed}: lost cave tile at ${a},${b}`);
        if (t?.ore && t.key !== 'crystal') assert.equal(t.key, G.surfaceOre(w.seed,
          mouth % G.WIDE + Math.round((a - u) / 3), Math.floor(mouth / G.WIDE) + Math.round((b - v + 1) / 3)));
      }
    }
  }
});

test('no two villages of a world live by the same trade, and a world shows most of its words', () => {
  const all = new Set(), every = new Set();
  for (const w of worlds) {
    const trades = w.places.sites.filter(s => s.trade).map(s => s.trade), shown = new Set();
    assert.equal(new Set(trades).size, trades.length);
    trades.forEach(t => all.add(t));
    for (let i = 0; i < w.ground.length; i++) shown.add(G.drawnAs(w.seed, w.groundAt(i).key, i % G.WIDE, Math.floor(i / G.WIDE)));
    for (const t of new Set(w.thing)) if (t) shown.add(G.THINGS[t].zh);
    for (const a of w.actors) shown.add(G.WHO[a.who].glyph);
    assert.ok(shown.size > 800, `${w.seed} shows ${shown.size} characters`);
    shown.forEach(c => every.add(c));
  }
  assert.ok(all.size >= 10, [...all].join());
  assert.ok(every.size > 1000, `${every.size} characters in all`);
  console.log(`characters in six worlds: ${every.size}`);
});

test('a village has about it what it is said to live by', () => {
  for (const w of worlds) for (const s of w.places.sites.filter(s => s.trade)) {
    const { yard, pans } = G.TRADES[s.trade], seen = {};
    for (let y = s.y - 8; y < s.y + s.h + 8; y++) for (let x = s.x - 8; x < s.x + s.w + 8; x++) {
      const thing = w.thingAt(y * G.WIDE + x)?.key;
      if (thing) seen[thing] = (seen[thing] ?? 0) + 1;
    }
    assert.ok(yard.reduce((n, t) => n + (seen[t] ?? 0), 0) >= (pans ? 2 : 5), `${w.seed}: ${s.en} says it lives by ${s.trade}, and shows ${JSON.stringify(yard.map(t => seen[t]))}`);
  }
});

test('rivers run downhill to the sea', () => {
  for (const { land } of worlds) {
    // Strict increase rules out a cycle of equal-flow neighbours on a flat.
    for (let i = 0; i < land.flow.length; i++) {
      if (land.flow[i] < 260 || !land.toSea[i]) continue;
      const x = i % G.WIDE, y = (i - x) / G.WIDE;
      const next = G.WAYS.map(([dx, dy]) => [x + dx, y + dy]).filter(([u, v]) => u >= 0 && v >= 0 && u < G.WIDE && v < G.DEEP).map(([u, v]) => v * G.WIDE + u);
      assert.ok(next.some(j => land.flow[j] > land.flow[i] || land.toSea[j] === 0), `the river stops at ${x},${y}`);
    }
  }
});

test('one can walk to the city, and to nearly every place, and down into the dark', () => {
  for (const w of worlds) {
    const been = w.joined(w.me.x, w.me.y);
    const got = w.places.sites.map(s => {
      let n = 0;
      for (let y = s.y; y < s.y + s.h; y++) for (let x = s.x; x < s.x + s.w; x++) n += been[y * G.WIDE + x];
      return [s.kind + (s.under ? ' below' : ''), n > 20];
    });
    const lost = got.filter(([, ok]) => !ok).map(([kind]) => kind);
    assert.ok(!lost.includes('capital') && lost.length <= got.length * 0.2, `${w.seed}: cannot reach ${lost}`);
    assert.ok(got.some(([kind, ok]) => ok && kind.endsWith('below')));
  }
});

test('the land leans, stands and deepens as it should', () => {
  for (const w of worlds.slice(0, 2)) {
    const at = name => G.GROUND[name].n;
    let low = 0, high = 0, plain = 0, peaks = 0, lit = 0, dark = 0;
    for (let i = 0; i < G.WIDE * G.DEEP; i++) {
      const g = w.ground[i];
      if (g === at('peak')) (peaks++, high += w.tall[i]);
      if (g === at('grass') && !w.thing[i]) (plain++, low += w.tall[i]);
      if (g === at('mountain')) w.relief[i] > 128 ? lit++ : dark++;
      if (!w.groundAt(i).wet) assert.equal(w.depth[i], 0);
    }
    assert.ok(high / peaks > 5 && low / plain < 0.5);
    // Every range has a bright side and a dark one.
    assert.ok(lit > dark * 0.4 && dark > lit * 0.4, `${lit} lit, ${dark} dark`);
  }
});

test('night draws sight in, and what was seen is remembered', () => {
  const world = new G.World(8), count = list => list.reduce((a, b) => a + b, 0);
  world.look(0);
  const day = count(world.visible), known = count(world.known);
  world.look(1);
  assert.ok(count(world.visible) < day);
  assert.ok(count(world.known) >= known);
});

test('nobody stands where they cannot, and the same moves make the same world', () => {
  const run = seed => {
    const world = new G.World(seed);
    for (let turn = 0; turn < 200; turn++) world.go(...[[1, 0], [0, 1], [1, 0], [0, -1], [-1, 0]][(turn * 7 + seed) % 5], turn);
    const alive = world.actors.filter(a => a.life > 0);
    for (const a of alive) assert.ok(world.open(a.who, a.x, a.y), `${a.who} at ${a.x},${a.y}`);
    assert.equal(new Set(alive.map(a => `${a.x},${a.y}`)).size, alive.length);
    return JSON.stringify([alive, [...world.ground].reduce((a, b) => (a * 31 + b) | 0, 0)]);
  };
  for (const seed of [8, 2]) assert.equal(run(seed), run(seed));
});

test('the tour shows many different places', () => {
  const tour = new G.Tour(new G.World(8)), names = new Set();
  for (let t = 0; t < 8 * tour.list.length; t += 0.5) (tour.play(t), names.add(tour.world.place(...tour.spot.at).zh), assertTold(G.hour(tour.sky())));
  for (let turn = 0; turn < 600; turn += 20) (tour.world.turn = turn, assertTold(G.hour(G.turning(tour.world))));
  assert.ok(names.size >= 20, `${names.size} places`);
  for (const line of tour.world.log) if (line.kind === 'place') assertTold(line);
});

// ------------------------------------------------------------ cloth, metal and food

const L = new Function(`${source}
;return { LEDGER, Lives, TYPES, LEXICON, RULES, KINDS_, GROUPS, answers, is, regionAt, World, LIFE, SITES, WIDE, DEEP, THING, Dictionary, drawnAs, WAYS, RESTS, QUARTERS, HOUSES, GROUND, KEY_OF, restOf }`)();
const JSON_ = value => JSON.parse(JSON.stringify(value)), SCORED = ['cloth', 'metal', 'food', 'drinks', 'ceramics', 'wood', 'hides', 'paper', 'stone', 'medicine', 'dyes'];
// (Two words are only ever asked for by the builders, and answered with a better.)
const LOOSE = new Set(['cloth', '果子']);

test('every word of the grammar is one that something can be, and every rule makes something', () => {
  const made = new Set(L.TYPES.map(t => t.key)), dead = Object.keys(L.LEXICON).filter(k => !made.has(k) && !LOOSE.has(k)), idle = L.RULES.filter(r => !L.TYPES.some(t => t.ways.some(w => w.rule === r)));
  console.log(`types: ${L.TYPES.length}, words: ${made.size}, never made: ${dead.join(' ')}`);
  assert.deepEqual(dead, []);
  assert.deepEqual(idle.map(r => `${r.do} ${r.at} ${r.makes.map(m => m.form)}`), []);
});

test('the rules are plain data, and all their words can be looked up', () => {
  const { yields, steps } = L.LEDGER.rules;
  assert.deepEqual(JSON_(L.LEDGER.rules), L.LEDGER.rules);
  const words = new Set([...Object.keys(yields), ...Object.keys(steps), ...Object.values(steps).flatMap(s => s.makes.flatMap(m => [...m.in, m.out]))]);
  for (const w of words) assert.ok(G.GLOSS[w], w);
  for (const [w, from] of Object.entries(yields)) assert.ok(from.length && from.every(c => [...c].length === 1), w);
});

test('what is told of a thing is there to be seen', () => {
  for (const w of [new L.World(8), new L.World(77), new L.World(4021)]) {
    const all = L.LEDGER.things(w).filter(t => SCORED.includes(t.domain)), made = all.filter(t => w.lives.goods.has(t.id)), by = {};
    for (const t of made) (by[t.word] ??= []).push(t);
    const words = Object.keys(by), wrong = {};
    let unknown = 0, seen = 0;
    for (const word of words) for (const t of by[word].slice(0, 2)) {
      const trace = L.LEDGER.trace(w, t.id);
      seen++;
      // (A way may be lost. That is said, and is seldom.)
      if (trace.unknown) { unknown++; continue; }
      assert.deepEqual(JSON_(trace), trace);
      for (const what of verify(L, w, t, trace)) (wrong[what.replace(/[\d,]+/g, '#')] ??= []).push(`${t.word} ${t.at}`);
    }
    const nobody = {};
    for (const t of all) if (!w.lives.goods.has(t.id) && L.LEDGER.trace(w, t.id).unknown) (unknown++, nobody[t.word] = (nobody[t.word] ?? 0) + 1);
    console.log(`${w.seed}: ${made.length} made things of ${words.length} words, ${unknown} unknown ${JSON.stringify(nobody)}, ${seen} looked into`);
    assert.deepEqual(wrong, {});
    assert.ok(words.length > 150 && unknown < made.length * 0.03);
    for (const t of L.LEDGER.things(w)) assert.ok(t.word.includes(t.glyph) && w.tile(...t.at).on.zh === t.glyph, t.word);
  }
});

test('the same world is told of in the same way, whatever was made before it', () => {
  const tell = seed => { const w = new L.World(seed), all = L.LEDGER.things(w); return JSON.stringify([all, L.LEDGER.places(w), all.filter(t => w.lives.goods.has(t.id)).filter((_, i) => i % 60 === 0).map(t => L.LEDGER.trace(w, t.id))]); };
  const first = tell(30);
  tell(31);
  assert.equal(tell(30), first);
});

test('places have a gate that feet can come to, and people of their own', () => {
  for (const kind of Object.keys(L.SITES)) assert.ok(L.LIFE[kind], kind);
  for (const w of worlds) {
    const all = L.LEDGER.places(w), been = w.joined(w.me.x, w.me.y);
    assert.ok(all.length >= 20 && all.filter(p => p.chief).length === 1);
    const lost = all.filter(({ gate: [x, y] }) => ![-1, 0, 1].some(a => [-1, 0, 1].some(b => been[(y + b) * L.WIDE + x + a])));
    assert.ok(lost.length <= all.length * 0.02 && !lost.some(p => p.chief), `${w.seed}: ${lost.map(p => p.name)}`);
  }
});

// ------------------------------------------------------------ where things rest

test('it is said of every kind of thing where it rests, in places that there are', () => {
  for (const { kinds, within, without } of L.RESTS) {
    for (const part of within) assert.ok(L.QUARTERS.includes(part), `${kinds}: ${part}`);
    for (const name of without) assert.ok(L.HOUSES[name] || L.THING[name.replace('^', '')] || L.GROUND[name] || name === 'wet', `${kinds}: ${name}`);
  }
  // (`ware` and `kept` are for what is asked for, not for what a thing is.)
  const lost = L.TYPES.filter(t => t.key || t.raw.some(r => L.KEY_OF.has(r.word))).filter(t => { const { kinds } = L.restOf(t); return !kinds.length || kinds.includes('ware') || kinds.includes('kept'); });
  assert.deepEqual([...new Set(lost.map(t => t.base.join('.')))], []);
});

// What a tile is by, as `rests.js` names it.
const about = (w, by) => [w.places.houses[w.house[by]]?.kind, w.thingAt(by)?.key, `^${w.thingAt(by)?.key}`, w.groundAt(by).key, w.groundAt(by).wet ? 'wet' : ''];
const spot = i => `${i % L.WIDE},${Math.floor(i / L.WIDE)}`, apart = (a, b) => Math.abs(a % L.WIDE - b % L.WIDE) + Math.abs(Math.floor(a / L.WIDE) - Math.floor(b / L.WIDE)), ways = [1, -1, L.WIDE, -L.WIDE];

test('what is made rests where it is said to, and is never strewn', () => {
  for (const w of worlds) {
    const wrong = {}, no = (why, i) => (wrong[why] ??= []).push(`${w.thingAt(i).zh} ${spot(i)} by ${w.thingAt(w.lives.goods.get(i).by)?.zh} in ${w.places.houses[w.house[i]]?.kind}`), shut = i => w.house[i] || w.groundAt(i).blocks;
    let loads = 0, placed = 0;
    for (const [i, { by, lot, wished, condition }] of w.lives.goods) {
      if (by === undefined) continue;
      placed++;
      if (condition === 'lost') loads++;
      // (What is set out before a great thing goes on to both sides of it alike.)
      const [x, y] = [i % L.WIDE, Math.floor(i / L.WIDE)], [u, v] = [by % L.WIDE, Math.floor(by / L.WIDE)], twin = [y * L.WIDE + 2 * u - x, (2 * v - y) * L.WIDE + x].some(j => j !== i && w.thing[j] === w.thing[i]);
      if (apart(i, by) > (twin ? 12 : 7)) no('is far from what it is by', i);
      if (w.house[i]) {
        // (Along the walls; but the things of an altar are about it, and those of a
        // hearth in the middle of a tent.)
        if (!ways.some(d => w.house[i + d] !== w.house[i] || w.groundAt(i + d).blocks || w.thingAt(i + d)?.key === 'door') && !(apart(i, by) < 6 && ['buddha', 'throne', 'censer', 'bell', 'scripture', 'painting', '仪'].includes(w.thingAt(by)?.key)) && !(apart(i, by) < 3 && w.thingAt(by)?.key === 'stove' && !ways.some(d => w.groundAt(by + d).blocks))) no('is in the middle of a room', i);
        if (w.house[by] !== w.house[i]) no('is by what is in another house', i);
      } else if (wished) {
        // (The builders set it by a stall, a cart, one of the fallen, a stack, a
        // coffin or the wall of its chamber.)
        if (!w.thing[by] && !w.groundAt(by).blocks && !w.groundAt(by).road) no('was wished for by nothing', i);
      } else {
        const at = about(w, by);
        if (!L.restOf(lot.type).without.some(n => at.includes(n))) no(`is by ${at.filter(Boolean)}`, i);
        if ((shut(i - 1) && shut(i + 1)) || (shut(i - L.WIDE) && shut(i + L.WIDE))) no('is between two walls', i);
      }
    }
    assert.deepEqual(wrong, {}, `${w.seed}`);
    assert.ok(loads <= 6, `${w.seed}: ${loads} things lost`);
    assert.ok(placed > 500, `${w.seed}: ${placed} things placed`);
  }
});

test('nothing made that could be carried off stands alone in the open', () => {
  // What is planted or built where it stands is what other things stand by: flags,
  // tents, great bronzes, figures, instruments on their stands, and what a trade
  // makes where it is (the salt in its pans).
  const planted = new Set(['banner', 'streamer', 'tent', 'ding', 'statue', 'bell', 'instrument', 'ox', 'furnace', 'hearth', 'kiln', 'figure', 'machine', 'lantern', 'signboard', 'boat', 'raft', 'drum', 'stone', 'slag', 'rust']);
  for (const w of worlds) {
    const alone = [];
    for (const [i, { lot }] of w.lives.goods) {
      if (w.house[i] || i >= L.WIDE * L.DEEP || planted.has(lot.type.form) || w.groundAt(i).key === 'saltpan') continue;
      let near = 0;
      for (let b = -2; b <= 2; b++) for (let a = -2; a <= 2; a++) { const j = i + b * L.WIDE + a; if (j !== i && (w.thing[j] || w.house[j] || w.groundAt(j).blocks || w.groundAt(j).wet)) near++; }
      if (!near) alone.push(`${w.thingAt(i).zh} ${spot(i)}`);
    }
    assert.deepEqual(alone, [], `${w.seed}`);
  }
});

// The floor of every house: its tiles that feet can go on or that something
// stands on, but for its doors.
function rooms(w) {
  const floors = new Map();
  for (let i = 0; i < L.WIDE * L.DEEP; i++) if (w.house[i] && !w.groundAt(i).blocks && w.thingAt(i)?.key !== 'door') floors.set(w.house[i], (floors.get(w.house[i]) ?? new Set()).add(i));
  return floors;
}

test('whoever lives or works in a house has room in it', () => {
  for (const w of worlds) {
    const cramped = [], sites = w.places.sites.filter(s => s.kind === 'ruins');
    for (const [id, floor] of rooms(w)) {
      const h = w.places.houses[id];
      if (!L.HOUSES[h.kind].wants.length || sites.some(s => h.x >= s.x && h.y >= s.y && h.x < s.x + s.w && h.y < s.y + s.h)) continue;
      // Three tiles by three, clear of its corners; or a long gallery.
      const square = [...floor].some(i => [0, 1, 2].every(b => [0, 1, 2].every(a => floor.has(i + b * L.WIDE + a))));
      if (!square && floor.size < 20) cramped.push(`${h.kind} ${h.x},${h.y} ${h.w}x${h.h}: ${floor.size}`);
    }
    assert.deepEqual(cramped, [], `${w.seed}`);
  }
});

test('one can walk in at the door of a home, and to its hearth, over nothing', () => {
  for (const w of worlds) {
    const shut = [], littered = [];
    for (const [id, floor] of rooms(w)) {
      const h = w.places.houses[id];
      if (h.kind !== 'home') continue;
      const seen = new Set();
      for (const i of floor) if (ways.some(d => w.thingAt(i + d)?.key === 'door' && w.house[i + d] === id)) { if (w.thing[i]) littered.push(`${w.thingAt(i).zh} ${spot(i)}`); else seen.add(i); }
      for (const i of seen) for (const d of ways) if (floor.has(i + d) && !w.thing[i + d]) seen.add(i + d);
      const stoves = [...floor].filter(i => w.thingAt(i)?.key === 'stove');
      if (stoves.length && !stoves.some(i => ways.some(d => seen.has(i + d)))) shut.push(spot(stoves[0]));
    }
    assert.deepEqual({ shut, littered }, { shut: [], littered: [] }, `${w.seed}`);
  }
});

test('a home shows its hearth, its bed, and whose it is', () => {
  for (const w of worlds) {
    const by = new Map();
    for (const [i, { by: at, lot }] of w.lives.goods) if (w.house[i] && at !== undefined) by.set(w.house[i], [...(by.get(w.house[i]) ?? []), { near: w.thingAt(at)?.key, tags: lot.type.tags }]);
    let homes = 0, whole = 0, bare = [];
    for (const [id, floor] of rooms(w)) {
      const h = w.places.houses[id], things = [...floor].map(i => w.thingAt(i)?.key).filter(Boolean), goods = by.get(id) ?? [];
      if (h.kind !== 'home' || !things.includes('stove')) continue;
      homes++;
      const good = things.includes('bed') && ['cooked', 'kept', 'crockery', 'cookware'].some(t => goods.some(g => g.tags.has(t))) && ['bedding', 'wear', 'linen'].some(t => goods.some(g => g.tags.has(t)));
      good ? whole++ : bare.push(`${spot(h.y * L.WIDE + h.x)}: ${things}`);
    }
    // (A few are poor, or far from everything.)
    assert.ok(whole >= homes * 0.9, `${w.seed}: ${whole} of ${homes} homes; ${bare.slice(0, 8).join(' | ')}`);
  }
});

test('what is laid with the dead is a set of different things', () => {
  for (const w of worlds) for (const s of w.places.sites.filter(s => s.kind === 'tombs' && s.under)) {
    const words = [];
    for (let y = s.y; y < s.y + s.h; y++) for (let x = s.x; x < s.x + s.w; x++) { const i = y * L.WIDE + x, good = w.lives.goods.get(i); if (good?.wished) words.push(w.thingAt(i).zh); }
    const next = words.filter((z, k) => z === words[k + 1]).length;
    assert.ok(words.length >= 3 && next <= words.length / 4, `${w.seed}: ${words}`);
  }
});

test('a town, a village and a harbour have houses in them', () => {
  for (const w of worlds) for (const s of w.places.sites) {
    // (Of a village in terraces there are eight at most, and a stream may take
    // some.)
    const least = { town: 7, village: 4, harbour: 3, capital: 12 }[s.kind];
    if (!least || s.plan === 'tulou') continue;
    const n = w.places.houses.filter((h, id) => h && h.x >= s.x && h.y >= s.y && h.x < s.x + s.w && h.y < s.y + s.h).length;
    assert.ok(n >= least, `${w.seed}: ${s.en} (${s.plan}) has ${n} houses`);
  }
});

test('the rarest arts are known to two workshops at the most', () => {
  for (const w of worlds) {
    const by = new Map();
    for (const { lot } of w.lives.goods.values()) if (lot.rule?.art > 2) by.set(lot.rule.n, (by.get(lot.rule.n) ?? new Set()).add(lot.at));
    for (const [n, shops] of by) assert.ok(shops.size <= 2, `${w.seed}: art ${n} is known to ${shops.size}`);
  }
});

test('every country has what everybody needs, and something that the others have less of', () => {
  for (const w of worlds) {
    const lands = new Map(), all = new Map();
    let things = 0;
    for (const { region } of w.lives.spots) lands.set(region, { places: (lands.get(region)?.places ?? 0) + 1, words: new Map(), tags: new Set(), things: 0 });
    for (const [i, { lot }] of w.lives.goods) {
      const land = lands.get(w.lives.spotAt(i % L.WIDE, Math.floor(i / L.WIDE)).region), word = w.thingAt(i).zh;
      for (const tag of lot.type.tags) land.tags.add(tag);
      for (const of of [land.words, all]) of.set(word, (of.get(word) ?? 0) + 1);
      land.things++;
      things++;
    }
    for (const [region, land] of lands) {
      if (land.places < 8) continue;
      // (A staple is had in the husk, husked or ground.)
      for (const any of [['tool'], ['crock'], ['basket'], ['paddy', 'grain', 'flour'], ['cooked'], ['wear']]) assert.ok(any.some(tag => land.tags.has(tag)), `${w.seed}: no ${any} in ${region}`);
      const own = [...land.words].filter(([word, n]) => n > 2 && n / land.things > 2 * all.get(word) / things);
      assert.ok(own.length > 4, `${w.seed}: ${region} is like the others`);
    }
  }
});

test('a felt tent is round, with its hearth in the middle and its bed by the wall', () => {
  let tents = 0;
  for (const w of worlds) for (const h of w.places.houses) {
    if (h?.roof !== 'felt') continue;
    tents++;
    const keys = new Set();
    for (let y = h.y; y < h.y + h.h; y++) for (let x = h.x; x < h.x + h.w; x++) keys.add(w.tile(x, y).thing);
    assert.equal(w.tile(h.x + (h.w >> 1), h.y + (h.h >> 1)).thing, 'stove', `${w.seed}: ${h.x},${h.y}`);
    assert.ok(keys.has('bed'), `${w.seed}: no bed at ${h.x},${h.y}`);
  }
  assert.ok(tents > 0);
});

test('no grain lies loose out of doors', () => {
  for (const w of worlds) for (const [i, { lot, by, wished, condition }] of w.lives.goods) {
    if (by === undefined || wished || condition === 'lost' || w.house[i]) continue;
    assert.ok(!['paddy', 'grain', 'pulse', 'flour'].some(tag => lot.type.tags.has(tag)), `${w.seed}: ${w.thingAt(i).zh} ${spot(i)}`);
  }
});

test('great roads join the countries, with an inn near most borders', () => {
  for (const w of worlds) {
    const { trunks, sites } = w.places, inns = sites.filter(s => s.ends), land = ([x, y]) => L.regionAt(w.seed, x, y);
    assert.ok(trunks.length >= 3, `${w.seed}: ${trunks.length} roads`);
    for (const { ends: [a, b] } of trunks) assert.notEqual(land(a.gate), land(b.gate), `${w.seed}`);
    assert.ok(inns.length * 2 >= trunks.length, `${w.seed}: ${inns.length} inns on ${trunks.length} roads`);
    for (const s of inns) {
      const goods = [...w.lives.goods.keys()].filter(i => { const [x, y] = [i % L.WIDE, Math.floor(i / L.WIDE)]; return w.house[i] && x >= s.x && y >= s.y && x < s.x + s.w && y < s.y + s.h; });
      assert.ok(goods.length >= 6, `${w.seed}: ${s.en} has ${goods.length} things`);
    }
  }
});

test('each of the great wares is fired in one country alone', () => {
  for (const w of worlds) for (const tag of ['celadon', 'whiteware', 'jian', 'jun', 'bluewhite']) {
    const lands = new Set();
    for (const { lot } of w.lives.goods.values()) if (lot.type.tags.has(tag) && ['crock', 'chinaware'].includes(lot.type.form)) lands.add(w.lives.spotAt(lot.at % L.WIDE, Math.floor(lot.at / L.WIDE)).region);
    assert.ok(lands.size <= 1, `${w.seed}: ${tag} is fired in ${lands.size}`);
  }
});

test('whatever was made stands where feet can come to it', () => {
  for (const w of worlds) {
    const lost = [...w.lives.goods.keys()].filter(i => w.lives.foot(i) < 0).map(i => `${w.thingAt(i).zh} ${spot(i)}`);
    assert.deepEqual(lost, [], `${w.seed}`);
  }
});

test('kilns show the ware that is theirs alone, and stand whole on dry ground', () => {
  const homed = L.RULES.filter(r => r.homed && r.at.includes('kiln'));
  for (const w of worlds) for (const s of w.places.sites.filter(s => s.kind === 'kilns')) {
    const inside = i => { const [x, y] = [i % L.WIDE, Math.floor(i / L.WIDE)]; return x >= s.x - 2 && y >= s.y - 2 && x < s.x + s.w + 2 && y < s.y + s.h + 2; };
    const theirs = homed.filter(r => [...w.lives.masters].some(id => { const [n, i] = id.split(' ').map(Number); return n === r.n && inside(i); })), rows = new Map();
    for (const [i, { lot }] of w.lives.goods) if (inside(i) && !w.house[i] && theirs.some(r => r.n === lot.rule?.n)) rows.set(lot, (rows.get(lot) ?? 0) + 1);
    if (theirs.length) assert.ok([...rows.values()].some(n => n >= 2), `${w.seed}: ${s.en} (${s.plan}) hides its ware`);
    let kilns = 0;
    for (let y = s.y; y < s.y + s.h; y++) for (let x = s.x; x < s.x + s.w; x++) if (w.tile(x, y).thing === 'kiln' && !w.tile(x, y).house) kilns++;
    assert.ok(kilns >= (s.plan === 'dragon' ? 12 : 3), `${w.seed}: ${s.en} (${s.plan}) has ${kilns} kilns`);
  }
});

// ------------------------------------------------------------ what a thing is

const called = (of, zh) => of.TYPES.filter(t => t.key && of.THING[t.key].zh === zh);
// As it was once: a thing was of every group of every tag that it had, whatever
// part the tag played.
const once = Object.create(null);
for (const [group, ...all] of [...L.KINDS_.trim().split('\n')].map(l => l.trim().split(/\s+/))) for (const t of all.slice(0, all.includes('on') ? all.indexOf('on') : undefined)) (once[t.replace('.', '')] ??= []).push(group);
const formerly = type => { const all = new Set(type.base); for (const t of all) for (const g of once[t] ?? []) all.add(g); return all; };

test('a thing is of the groups of what it is, not of all that it is called', () => {
  const every = (zh, f) => { const all = called(L, zh); assert.ok(all.length, zh); for (const type of all) f(type); };
  const none = (zh, ...groups) => every(zh, type => { for (const g of groups) assert.ok(!type.groups.has(g), `${zh} (${type.base.join('.')}) is ${g}`); });
  const both = (zh, ...groups) => every(zh, type => { for (const g of groups) assert.ok(type.groups.has(g), `${zh} (${type.base.join('.')}) is not ${g}`); });
  const banned = (type, kind) => L.LIFE[kind].all[2].some(what => L.is(type, what));
  none('蹴鞠', 'cooked', 'fresh', 'kept');
  every('蹴鞠', type => { assert.equal(type.tells.keeps, undefined); assert.ok(!L.answers('?cooked').includes(type) && !L.answers('?fruit').includes(type) && !L.answers('?cake').includes(type)); });
  none('兔毫', 'flesh');
  every('兔毫', type => assert.ok(!banned(type, 'monastery')));
  none('荠菜', 'linen');
  both('荠菜', 'kept');
  for (const type of L.TYPES.filter(t => t.base.includes('purse') && ['veg', 'soup'].includes(t.form))) assert.ok(!type.groups.has('linen') && (type.groups.has('kept') || type.groups.has('cooked')), type.base.join('.'));
  none('簸箕', 'dressing');
  none('酱缸', 'kept');
  for (const zh of ['茶饼', '蜡茶', '龙团', '茶砖']) (none(zh, 'cooked', 'meatless'), every(zh, type => assert.ok(!['cake', 'brick'].some(what => L.is(type, what)), zh)));
  // And no farther than that.
  both('包子', 'cooked');
  both('元宵', 'cooked', 'fresh');
  both('馄饨', 'cooked', 'fresh');
  both('荷包', 'linen');
  both('纨扇', 'dressing');
  both('兔肉', 'flesh');
  every('兔肉', type => assert.ok(banned(type, 'monastery')));
  // (By the old rule these are wrong, or this would prove nothing.)
  assert.ok(called(L, '蹴鞠').every(t => formerly(t).has('cooked') && formerly(t).has('fresh')));
  assert.ok(called(L, '荠菜').every(t => formerly(t).has('linen')));
  assert.ok(called(L, '簸箕').every(t => formerly(t).has('dressing')) && called(L, '酱缸').every(t => formerly(t).has('kept')));
  assert.ok(formerly({ base: ['brush', 'hare'] }).has('flesh'));
});

test('what a thing is called makes no difference to what it is', () => {
  const renamed = Object.entries({ '蹴鞠*鞠': '荷包*荷', '箸 ': '年糕', '簸箕 ': '纨扇', '荠菜*荠': '手帕*手' }).reduce((text, [head, to]) => {
    // (Each is in the words of matter.js, not only in glosses.js or among the plants.)
    const from = text.indexOf('const WORDS_ ='), line = text.slice(from).split('\n').find(l => l.trimStart().startsWith(head)), [was, ...rest] = line.trim().split(/\s+/);
    return text.slice(0, from) + text.slice(from).replace(line, `  ${was.split('*')[0]}:${to} ${rest.join(' ')}`);
  }, source);
  const M = new Function(`${renamed}\n;return { TYPES, THING, LIFE, LEXICON, is }`)(), of = X => Object.fromEntries(X.TYPES.map(t => [t.base.join('.'), t]));
  const [here, there] = [of(L), of(M)];
  assert.equal(M.THING['蹴鞠'].zh, '荷包');
  assert.deepEqual(Object.keys(here), Object.keys(there));
  for (const id in here) {
    const [a, b] = [here[id], there[id]];
    assert.deepEqual([...a.groups], [...b.groups], id);
    assert.deepEqual([a.tells, a.dear, a.color, a.key], [b.tells, b.dear, b.color, b.key], id);
    for (const kind in L.LIFE) for (const k of [1, 2]) assert.equal(L.LIFE[kind].all[k]?.some(w => L.is(a, w)), M.LIFE[kind].all[k]?.some(w => M.is(b, w)), `${kind}: ${id}`);
  }
  for (const key in L.LEXICON) assert.equal(L.LEXICON[key].id, M.LEXICON[key].id, key);
});

test('a group is of one domain, or it is said why not', () => {
  const home = { arms: 'metal', bedding: 'cloth', brewing: 'food', combed: 'cloth', comfort: 'metal', common: 'wood', fine: 'wood', tone: 'wood', cooked: 'food', cookware: 'metal', crockery: 'ceramics', done: 'food', dressing: 'wood', drying: 'food', everyday: 'metal', flesh: 'food', fresh: 'food', household: 'paper', kept: 'food', licence: 'paper', linen: 'cloth', meatless: 'food', ownwine: 'drinks', patterned: 'cloth', plant: 'cloth', shade: 'dyes', staple: 'food', sweet: 'food', unground: 'medicine', wear: 'cloth', wildveg: 'food' };
  const also = {
    arms: 'wood hides',                               // staves, crossbows and bows
    cookware: 'food',                                 // steamers are among the kitchen's words
    crockery: 'food drinks metal wood cloth',         // pots by what is kept, brewed, washed or dyed in them
    done: 'drinks',                                   // wine is aged as meat is salted
    dressing: 'hides paper dyes cloth',               // fans of feather, paper and silk, and paint for the face
    everyday: 'food drinks ceramics wood cloth',      // what everybody needs is of every craft
    fresh: 'drinks',                                  // a drink is for the day that it is made
    kept: 'drinks',                                   // tea keeps
    plant: 'dyes',                                    // hemp cloth by the name of its shade
    wear: 'hides wood',                               // belts and boots of leather, hats of bamboo
  };
  const wrong = new Set();
  for (const type of L.TYPES) if (type.key) for (const group of type.groups) {
    const { domain } = L.LEXICON[type.key];
    // (`ware` is whatever a shop sells.)
    if (group !== 'ware' && domain !== home[group] && !also[group]?.split(' ').includes(domain)) wrong.add(`${L.THING[type.key].zh} (${domain}) is ${group}`);
  }
  assert.deepEqual([...wrong], []);
  for (const group in L.GROUPS) assert.ok(group === 'ware' || home[group], group);
});

test('no rule takes in what it has made', () => {
  const again = new Set();
  for (const type of L.TYPES) for (const { rule } of type.ways) if (rule.needs[0].fits(type)) again.add(`${rule.do}: ${type.base.join('.')}`);
  assert.deepEqual([...again], []);
});

test('of every great ware that people use there is enough to know its country by', () => {
  // (What tells a traveller where he is, is how thick a ware lies about him: how many
  // pieces to a place. The share of it that is at home would not say so, for a
  // country may be of eleven places or of fifty, and the more people live
  // elsewhere the more is bought there, however common it is at home.)
  const thin = [];
  for (const w of worlds) {
    const at = i => w.lives.spotAt(i % L.WIDE, Math.floor(i / L.WIDE)).region, places = new Map();
    for (const { region } of w.lives.spots) places.set(region, (places.get(region) ?? 0) + 1);
    for (const tag of ['celadon', 'whiteware', 'jian', 'jun']) {
      const all = [...w.lives.goods].filter(([, { lot }]) => lot.type.tags.has(tag) && ['crock', 'chinaware'].includes(lot.type.form)), land = all.length ? at(all[0][1].lot.at) : 0;
      const home = all.filter(([i]) => at(i) === land).length, abroad = all.length - home, near = places.get(land) ?? 0, far = w.lives.spots.length - near;
      const line = `${w.seed} ${tag}: ${home} at home in ${near} places, ${abroad} abroad in ${far}, ${(home / near / Math.max(abroad / far, 1e-3)).toFixed(1)} times as thick`;
      console.log(line);
      if (all.length < 6 || home * far < 3 * abroad * near) thin.push(line);
    }
  }
  assert.deepEqual(thin, []);
});

test('a ware that has no village is shown besides, and nothing else is moved for it', () => {
  const { lone } = L.Lives.prototype, tell = ({ word, at, rule, parts = [] }) => [word, at, rule?.n, parts.map(tell)];
  // (Every made thing by its tile: what it is, whose, in what state, and its whole history.)
  const goods = w => new Map([...w.lives.goods].map(([i, { lot, home, condition }]) => [i, JSON.stringify([w.thingAt(i).key, home, condition, tell(lot)])]));
  L.Lives.prototype.lone = () => [];
  let without;
  try { without = new L.World(1); } finally { L.Lives.prototype.lone = lone; }
  const w = new L.World(1), was = goods(without), is = goods(w), more = [...is.keys()].filter(i => !was.has(i));
  for (const [i, one] of was) assert.equal(is.get(i), one);
  assert.deepEqual(w.ground, without.ground);
  for (let i = 0; i < w.thing.length; i++) if (w.thing[i] !== without.thing[i]) assert.ok(more.includes(i) && !without.thing[i]);
  assert.ok(more.length && more.every(i => w.lives.goods.get(i).lot.rule.homed));
  console.log(`1: ${was.size} made things as they were, and besides ${more.map(i => `${w.thingAt(i).zh} ${i % L.WIDE},${Math.floor(i / L.WIDE)}`).join(' ')}`);
});

// ------------------------------------------------------------ what is written

test('all that happens in a world is told in words of the dictionary', () => {
  const { w, all: [wolf] } = among('wolf');
  wolf.life = 6;
  for (let i = 0; i < 40 && wolf.life > 0; i++) (w.hit(wolf, i), w.me.life = 10);
  assert.ok(wolf.life <= 0);
  // (And a walk through its gates, by day and by night.)
  for (const s of w.places.sites.slice(0, 12)) { const [x, y] = w.near(s.mx, s.my), [i, other] = [w.turn, w.standing(x, y)]; if (other) w.leave(a => a === other); w.walk(w.me, x, y, i); w.go(0, 0, i); }
  const kinds = new Set(w.log.map(l => l.kind));
  for (const kind of ['deed', 'arrive']) assert.ok(kinds.has(kind), kind);
  // (What was said before by somebody has its book under it.)
  for (const line of w.log) line.from ? assert.ok(['quote', 'speech'].includes(line.kind)) : assertTold(line, line.kind);
  for (const world of worlds.slice(0, 3)) {
    for (const i of world.lives.goods.keys()) assertTold(world.lives.tale(i % G.WIDE, Math.floor(i / G.WIDE)), 'a tale');
    for (const s of [...world.places.sites, ...world.places.marks]) assert.ok(dictionarys(s.zh, s.en), `${s.zh}: ${s.en}`);
    for (let y = 0; y < G.HIGH; y += 9) for (let x = 0; x < G.WIDE; x += 9) { const { zh, en } = world.place(x, y); assert.ok(dictionarys(zh, en), `${zh}: ${en}`); }
    for (const a of world.actors) assert.ok(dictionarys(G.WHO[a.who].zh, G.WHO[a.who].en));
  }
});

// The strings of a script, without its comments; of a template, what is between its `${}`.
function strings(code) {
  const out = [];
  let i = 0, before = '';
  const template = () => {
    let text = '';
    for (i++; code[i] !== '`'; i++) {
      if (code[i] === '\\') text += code[++i];
      else if (code[i] === '$' && code[i + 1] === '{') (out.push(text), text = '', i += 2, script('}'));
      else text += code[i];
    }
    out.push(text);
  };
  const script = end => {
    for (let deep = 0; i < code.length; i++) {
      const c = code[i];
      if (c === end && !deep) return;
      if (c === '{') deep++;
      if (c === '}') deep--;
      if (c === '/' && code[i + 1] === '/') { while (i < code.length && code[i] !== '\n') i++; continue; }
      if (c === '/' && code[i + 1] === '*') { i = code.indexOf('*/', i) + 1; continue; }
      // (A slash after one of these begins a pattern, not a division.)
      if (c === '/' && '(,=:[!&|?{};'.includes(before)) for (let set = false, open = true; open;) { const d = code[++i]; if (d === '\\') i++; else if (d === '[') set = true; else if (d === ']') set = false; else if (d === '/' && !set) open = false; }
      else if (c === '`') template();
      else if (c === "'" || c === '"') { let text = ''; for (i++; code[i] !== c; i++) text += code[i] === '\\' ? code[++i] : code[i]; out.push(text); }
      if (/\S/.test(c)) before = c;
    }
  };
  script();
  return out;
}

test('the page has no words of its own', () => {
  assert.deepEqual(strings("a('one two', /'/, `b ${c('d')} e`) // 'no'\n/* 'no' */"), ['one two', 'b ', 'd', ' e']);
  // (Only two classes of one element are two words that are not for anybody to read.)
  const looks = text => /[a-z]{2,}[ ,]+[a-z]{2,}/i.test(text) && text !== 'row fallen';
  assert.deepEqual(['ui.js', 'main.js'].flatMap(f => strings(read(f)).filter(looks).map(text => `${f}: ${text}`)), []);
  // (Of index.html, its own scripts and what is written between its tags.)
  assert.deepEqual([...page.matchAll(/<script>([^]*?)<\/script>/g)].flatMap(m => strings(m[1]).filter(looks)), []);
  const body = page.replace(/<script[^]*?<\/script>|<!--[^]*?-->/g, ''), [, zh, en] = /<div id="making"><b lang="zh">([^<]+)<\/b>([^<]+)<\/div>/.exec(body);
  assert.equal(en, G.GLOSS[zh]);
  assert.deepEqual([...body.replace(en, '').replace(/<[^>]*>/g, ' ').matchAll(/[a-z]+/gi)].map(String), ['ChinaRL']);
  assert.doesNotMatch(body, /\b(aria-label|alt|title|placeholder)=/);
  // What the page says by itself it says by a word, and all of those are there.
  for (const f of ['ui.js', 'main.js']) for (const [, word] of read(f).matchAll(/(?:\bnoun|\bsaid_|this\.button)\('([^']+)'/g)) assert.ok(dictionarys(word, G.GLOSS[word]), `${f}: ${word}`);
  for (const word of ['无', '等候', '看见', '死']) assert.ok(G.GLOSS[word], word);
});
