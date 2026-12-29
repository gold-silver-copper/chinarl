// node --test: the game's rules, with no page.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import vm from 'node:vm';

const files = ['words', 'dictionary', 'sight', 'world', 'story', 'cedict'];
const source = files.map(f => readFileSync(new URL(`${f}.js`, import.meta.url), 'utf8')).join('\n');
const G = vm.runInNewContext(`${source}
;({ GROUND, THING, WHO, GEAR, PARTS, DEED, SMALL, strike, death, number, toned, Dictionary, entry, lookAround, World, Story, filmed, LONG, TEMPLE, WIDE, HIGH, hostile })`, { console });

const flat = side => side.map(([text]) => text).join('');
const plain = value => JSON.parse(JSON.stringify(value));

test('a blow reads as a sentence in both languages', () => {
  const mine = G.strike('me', G.DEED.slash, 'tiger', G.PARTS[1], G.GEAR.sword);
  assert.equal(flat(mine.zh), '你用铁剑砍中了老虎的肩膀。');
  assert.equal(flat(mine.en), "You slash the tiger's shoulder with your iron sword.");
  assert.equal(flat(G.strike('tiger', G.DEED.bite, 'me', G.PARTS[0]).en), 'The tiger bites your left arm.');
  const tones = side => [...new Set(side.map(([, tone]) => tone))].sort();
  assert.deepEqual(tones(plain(mine.zh)), tones(plain(mine.en)));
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
  const all = [G.GROUND, G.THING, G.WHO, G.GEAR, G.PARTS, G.DEED, G.SMALL].flatMap(g => Object.values(g));
  const same = s => s.toLowerCase().replace(/[\s'’]/g, '');
  for (const { zh, pinyin } of all) {
    const found = G.Dictionary.find(zh);
    if (found.length) assert.ok(found.some(f => same(f.pinyin) === same(pinyin)), `${zh} is ${found.map(f => f.pinyin)}, not ${pinyin}`);
    assert.match(pinyin.normalize('NFD'), zh === '了' || zh === '的' ? /./ : /[\u0300\u0301\u0304\u030c]/, `${zh} has no tone`);
  }
});

test('every word the walk says can be looked up', () => {
  const story = new G.Story(8);
  for (let t = 0; t < G.LONG; t += 1 / 30) story.play(t);
  for (const line of story.world.log) for (const [text, , noun] of line.zh) {
    for (const zh of noun ? [text] : G.Dictionary.cut(text)) {
      if (!/\p{Script=Han}/u.test(zh)) continue;
      const e = G.entry(zh, noun);
      assert.ok(e.pinyin && e.en, `${zh} has no entry`);
    }
  }
  assert.deepEqual(plain(G.Dictionary.cut('你看见一只老虎。')), ['你', '看见', '一', '只', '老虎', '。']);
});

test('a long word is explained by its characters, a name does not hide a word', () => {
  assert.deepEqual(plain(G.entry('老虎').parts.map(p => p.zh)), ['老', '虎']);
  assert.match(G.entry('老虎').parts[0].en, /^old/);
  assert.doesNotMatch(G.entry('石').en, /surname/);
});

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

test('night draws sight in, and what was seen is remembered', () => {
  const world = new G.World(8);
  world.go(0, 0, 0);
  while (world.me.y < 23 && world.go(...world.way([world.me.x, world.me.y], [18, 23]), 0));
  const count = list => list.reduce((a, b) => a + b, 0);
  world.look(0);
  const day = count(world.visible), known = count(world.known);
  world.look(1);
  assert.ok(count(world.visible) < day / 2);
  assert.ok(count(world.known) >= known);
  assert.ok(world.sees(16, 22), 'a lantern is seen at night');
});

test('nobody stands where they cannot, and the same moves make the same world', () => {
  const run = seed => {
    const world = new G.World(seed);
    for (let turn = 0; turn < 300; turn++) {
      world.go(...[[1, 0], [0, 1], [1, 0], [0, -1], [-1, 0]][(turn * 7 + seed) % 5], turn);
      const alive = world.actors.filter(a => a.life > 0);
      for (const a of alive) assert.ok(world.open(a.who, a.x, a.y), `${a.who} at ${a.x},${a.y}`);
      assert.equal(new Set(alive.map(a => `${a.x},${a.y}`)).size, alive.length);
    }
    return plain(world.actors);
  };
  for (let seed = 0; seed < 6; seed++) assert.deepEqual(run(seed), run(seed));
});

test('the walk fights the tiger and comes to the temple', () => {
  const story = new G.Story(8);
  for (let t = 0; t < G.LONG; t += 1 / 30) (story.play(t), story.world.look(G.filmed(t).night));
  const { me, actors } = story.world;
  assert.deepEqual([me.x, me.y], plain(G.TEMPLE));
  assert.ok(actors.find(a => a.who === 'tiger').life <= 0);
  const said = story.world.log.map(l => flat(l.zh));
  const order = ['你走上石桥。', '你看见一只老虎。', '老虎死了。', '你来到山中古寺。', '你看见一条龙。'].map(s => said.indexOf(s));
  assert.ok(order.every((at, i) => at > (order[i - 1] ?? -1)), said.join('\n'));
});
