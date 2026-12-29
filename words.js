// Every word the game can say, and sentences made of them in Chinese and
// English at once from one meaning, so the two always say the same thing.

const noun = (zh, pinyin, en) => ({ zh, pinyin, en });

// What the ground is made of. `drawn` is the characters it is drawn with, the
// commonest first; `blocks` stops feet and `hides` stops eyes.
const GROUND = {
  grass: { ...noun('草', 'cǎo', 'grass'), drawn: '草' },
  sand: { ...noun('沙', 'shā', 'sand'), drawn: '沙沙砂' },
  shallow: { ...noun('浅', 'qiǎn', 'shallows'), drawn: '浅水' },
  water: { ...noun('水', 'shuǐ', 'water'), drawn: '水水河波', blocks: true },
  road: { ...noun('路', 'lù', 'road'), drawn: '路路道' },
  soil: { ...noun('土', 'tǔ', 'soil'), drawn: '土' },
  paddy: { ...noun('田', 'tián', 'paddy field'), drawn: '田' },
  floor: { ...noun('地', 'dì', 'floor'), drawn: '地' },
  rock: { ...noun('石', 'shí', 'stone'), drawn: '石' },
  mountain: { ...noun('山', 'shān', 'mountain'), drawn: '山山岭峰', blocks: true },
  snow: { ...noun('雪', 'xuě', 'snow'), drawn: '雪雪冰', blocks: true },
  bridge: { ...noun('桥', 'qiáo', 'bridge'), drawn: '桥' },
  moss: { ...noun('苔', 'tái', 'moss'), drawn: '苔草' },
  wall: { ...noun('墙', 'qiáng', 'wall'), drawn: '墙', blocks: true, hides: true },
  roof: { ...noun('瓦', 'wǎ', 'roof tile'), drawn: '瓦' },
};

// What stands on it. `shines` is how far its light reaches, in tiles.
const THING = {
  pine: { ...noun('松', 'sōng', 'pine'), blocks: true, hides: true },
  bamboo: { ...noun('竹', 'zhú', 'bamboo'), blocks: true, hides: true },
  willow: { ...noun('柳', 'liǔ', 'willow'), blocks: true },
  peach: { ...noun('桃', 'táo', 'peach tree'), blocks: true },
  flower: noun('花', 'huā', 'flower'),
  boulder: { ...noun('岩', 'yán', 'boulder'), blocks: true },
  lantern: { ...noun('灯', 'dēng', 'lantern'), blocks: true, shines: 6.5 },
  fire: { ...noun('火', 'huǒ', 'fire'), blocks: true, shines: 8 },
  door: { ...noun('门', 'mén', 'door'), hides: true },
  table: { ...noun('桌', 'zhuō', 'table'), blocks: true },
  bed: { ...noun('床', 'chuáng', 'bed'), blocks: true },
  wine: noun('酒', 'jiǔ', 'wine'),
  rice: noun('稻', 'dào', 'rice'),
  well: { ...noun('井', 'jǐng', 'well'), blocks: true },
  mushroom: noun('菇', 'gū', 'mushroom'),
  buddha: { ...noun('佛', 'fó', 'Buddha'), blocks: true },
  reed: noun('苇', 'wěi', 'reed'),
  lotus: noun('莲', 'lián', 'lotus'),
  incense: { ...noun('香', 'xiāng', 'incense'), shines: 2.5 },
};

// Who walks about: `glyph` on the map, `one` the counting word for one of them.
const WHO = {
  me: { ...noun('你', 'nǐ', 'you'), glyph: '我', tone: 'plain' },
  tiger: { ...noun('老虎', 'lǎohǔ', 'tiger'), glyph: '虎', tone: 'foe', one: '只', life: 9 },
  merchant: { ...noun('商人', 'shāngrén', 'merchant'), glyph: '商', tone: 'friend', one: '个', life: 5 },
  child: { ...noun('孩童', 'háitóng', 'child'), glyph: '童', tone: 'friend', life: 3 },
  dog: { ...noun('狗', 'gǒu', 'dog'), glyph: '狗', tone: 'friend', life: 3 },
  hen: { ...noun('母鸡', 'mǔjī', 'hen'), glyph: '鸡', tone: 'friend', life: 1 },
  fish: { ...noun('鱼', 'yú', 'fish'), glyph: '鱼', tone: 'friend', life: 1 },
  monk: { ...noun('僧人', 'sēngrén', 'monk'), glyph: '僧', tone: 'friend', one: '位', life: 5 },
  crane: { ...noun('白鹤', 'báihè', 'white crane'), glyph: '鹤', tone: 'friend', life: 2 },
  ghost: { ...noun('女鬼', 'nǚguǐ', 'ghost'), glyph: '鬼', tone: 'foe', life: 5 },
  ox: { ...noun('水牛', 'shuǐniú', 'water buffalo'), glyph: '牛', tone: 'friend', life: 8 },
  dragon: { ...noun('龙', 'lóng', 'dragon'), glyph: '龙', tone: 'friend', one: '条' },
};
const hostile = who => WHO[who].tone === 'foe';

const GROUNDS = Object.keys(GROUND), THINGS = Object.keys(THING);

const GEAR = {
  sword: noun('铁剑', 'tiějiàn', 'iron sword'),
  hat: noun('竹笠', 'zhúlì', 'bamboo hat'),
  wine: noun('米酒', 'mǐjiǔ', 'rice wine'),
};
const PARTS = [
  noun('左臂', 'zuǒbì', 'left arm'),
  noun('肩膀', 'jiānbǎng', 'shoulder'),
  noun('后背', 'hòubèi', 'back'),
  noun('右腿', 'yòutuǐ', 'right leg'),
];
// The small words of its sentences, as it means them: a dictionary has many
// meanings for each.
const SMALL = Object.fromEntries([
  noun('了', 'le', '(it is done)'), noun('的', 'de', "'s"), noun('用', 'yòng', 'with, to use'),
  noun('一', 'yī', 'one, a'), noun('只', 'zhī', '(counts animals)'), noun('个', 'gè', '(counts most things)'),
  noun('位', 'wèi', '(counts people, politely)'), noun('条', 'tiáo', '(counts long things)'),
  noun('死', 'sǐ', 'to die'), noun('亮', 'liàng', 'to be bright, to light up'), noun('黑', 'hēi', 'dark, black'),
  noun('该', 'gāi', 'should'), noun('下', 'xià', 'to fall, down'),
].map(n => [n.zh, n]));
// A deed: the verb with what completes it (咬伤, bite and wound).
const DEED = {
  bite: noun('咬伤', 'yǎoshāng', 'bite'),
  claw: noun('抓破', 'zhuāpò', 'claw'),
  slash: noun('砍中', 'kǎnzhòng', 'slash'),
  stab: noun('刺穿', 'cìchuān', 'stab'),
};

// A line is { zh, en }, each a list of [text, tone, noun?]. What carries the
// meaning has one tone in both, so the tiger is one colour wherever it is
// named and the languages line up by eye.

const third = verb => /(s|x|z|ch|sh)$/.test(verb) ? verb + 'es' : verb + 's';
const does = (who, verb) => who === 'me' ? verb : third(verb);
const the = who => who === 'me' ? 'you' : 'the ' + WHO[who].en;
const whose = who => who === 'me' ? 'your' : the(who) + "'s";
const upper = ([[text, ...rest], ...more]) => [[text[0].toUpperCase() + text.slice(1), ...rest], ...more];
const named = who => [WHO[who].zh, WHO[who].tone, WHO[who]];

// 你用铁剑砍中了老虎的肩膀。 You slash the tiger's shoulder with your iron sword.
function strike(who, deed, whom, part, gear) {
  return {
    zh: [
      named(who),
      ...(gear ? [['用', 'plain'], [gear.zh, 'gear', gear]] : []),
      [deed.zh, 'deed', deed], ['了', 'plain'],
      named(whom), ['的', 'plain'], [part.zh, 'body', part], ['。', 'plain'],
    ],
    en: upper([
      [the(who), WHO[who].tone],
      [` ${does(who, deed.en)} `, 'deed'],
      [whose(whom), WHO[whom].tone],
      [' ' + part.en, 'body'],
      ...(gear ? [[` with ${whose(who)} `, 'plain'], [gear.en, 'gear']] : []),
      ['.', 'plain'],
    ]),
  };
}

// 老虎死了。 The tiger dies.
const death = who => ({
  zh: [named(who), ['死了。', 'deed']],
  en: upper([[the(who), WHO[who].tone], [` ${does(who, 'die')}.`, 'deed']]),
});

// 你看见一只老虎。 You see a tiger.
const sight = who => ({
  zh: [['你看见一' + WHO[who].one, 'plain'], named(who), ['。', 'plain']],
  en: [[`You see ${/^[aeiou]/.test(WHO[who].en) ? 'an' : 'a'} `, 'plain'], [WHO[who].en, WHO[who].tone], ['.', 'plain']],
});

// A place come to: 你走上石桥。 You step onto the stone bridge.
const arrive = (zh, place, en, where) => ({
  zh: [[zh, 'plain'], [place, 'place'], ['。', 'plain']],
  en: [[en + ' ', 'plain'], [where, 'place'], ['.', 'plain']],
});

const plain = (zh, en) => ({ zh: [[zh, 'plain']], en: [[en, 'plain']] });

// A number up to ninety-nine as it is said: 十二 for 12.
function number(n) {
  const digits = '零一二三四五六七八九';
  const tens = Math.floor(n / 10), ones = n % 10;
  return (tens > 1 ? digits[tens] : '') + (tens ? '十' : '') + (ones || !tens ? digits[ones] : '');
}
