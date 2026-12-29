// Every word the game can say, and sentences made of them in Chinese and
// English at once from one meaning, so the two always say the same thing.

const noun = (zh, pinyin, en) => ({ zh, pinyin, en });

// What the ground is made of. `drawn` is the characters it is drawn with, the
// commonest first; `blocks` stops feet, `hides` stops eyes, `wet` is water.
const GROUND = {
  void: { ...noun('空', 'kōng', 'nothing'), drawn: '空', blocks: true, hides: true },
  // The land.
  deep: { ...noun('海', 'hǎi', 'sea'), drawn: '海海洋波', blocks: true, wet: true },
  shallow: { ...noun('浅', 'qiǎn', 'shallows'), drawn: '浅水', wet: true },
  water: { ...noun('水', 'shuǐ', 'water'), drawn: '水水河波', blocks: true, wet: true },
  lake: { ...noun('湖', 'hú', 'lake'), drawn: '湖水水波', blocks: true, wet: true },
  falls: { ...noun('瀑', 'pù', 'waterfall'), drawn: '瀑', blocks: true, wet: true },
  beach: { ...noun('滩', 'tān', 'beach'), drawn: '沙沙滩' },
  sand: { ...noun('沙', 'shā', 'sand'), drawn: '沙沙砂' },
  desert: { ...noun('漠', 'mò', 'desert'), drawn: '漠沙沙' },
  steppe: { ...noun('原', 'yuán', 'steppe'), drawn: '原草草' },
  grass: { ...noun('草', 'cǎo', 'grass'), drawn: '草' },
  moss: { ...noun('苔', 'tái', 'moss'), drawn: '苔草' },
  marsh: { ...noun('沼', 'zhǎo', 'marsh'), drawn: '沼泥', wet: true },
  soil: { ...noun('土', 'tǔ', 'soil'), drawn: '土' },
  rock: { ...noun('石', 'shí', 'stone'), drawn: '石' },
  mountain: { ...noun('山', 'shān', 'mountain'), drawn: '山山岭岳', blocks: true },
  peak: { ...noun('峰', 'fēng', 'peak'), drawn: '峰峰巅', blocks: true },
  snow: { ...noun('雪', 'xuě', 'snow'), drawn: '雪' },
  ice: { ...noun('冰', 'bīng', 'ice'), drawn: '冰' },
  // What people have made of it.
  road: { ...noun('路', 'lù', 'road'), drawn: '路路道' },
  street: { ...noun('街', 'jiē', 'street'), drawn: '街' },
  plaza: { ...noun('砖', 'zhuān', 'paving brick'), drawn: '砖' },
  slab: { ...noun('板', 'bǎn', 'stone slab'), drawn: '板' },
  mosaic: { ...noun('纹', 'wén', 'pattern'), drawn: '纹' },
  brocade: { ...noun('锦', 'jǐn', 'brocade'), drawn: '锦' },
  array: { ...noun('阵', 'zhèn', 'spirit array'), drawn: '阵' },
  bridge: { ...noun('桥', 'qiáo', 'bridge'), drawn: '桥' },
  paddy: { ...noun('田', 'tián', 'paddy field'), drawn: '田', wet: true },
  field: { ...noun('垄', 'lǒng', 'field ridge'), drawn: '垄土' },
  floor: { ...noun('地', 'dì', 'floor'), drawn: '地' },
  wall: { ...noun('墙', 'qiáng', 'wall'), drawn: '墙', blocks: true, hides: true },
  rampart: { ...noun('城', 'chéng', 'city wall'), drawn: '城', blocks: true, hides: true },
  palace: { ...noun('宫', 'gōng', 'palace wall'), drawn: '宫', blocks: true, hides: true },
  palisade: { ...noun('栅', 'zhà', 'palisade'), drawn: '栅', blocks: true, hides: true },
  earth: { ...noun('夯', 'hāng', 'rammed earth'), drawn: '夯', blocks: true, hides: true },
  window: { ...noun('窗', 'chuāng', 'window'), drawn: '窗', blocks: true, hides: true },
  // Roofs, over what is inside.
  tiles: { ...noun('瓦', 'wǎ', 'roof tile'), drawn: '瓦' },
  thatch: { ...noun('茅', 'máo', 'thatch'), drawn: '茅' },
  gilded: { ...noun('琉', 'liú', 'glazed tile'), drawn: '琉璃' },
  felt: { ...noun('毡', 'zhān', 'felt'), drawn: '毡', blocks: true, hides: true },
  ridge: { ...noun('脊', 'jǐ', 'roof ridge'), drawn: '脊' },
  // Under it.
  cavern: { ...noun('穴', 'xué', 'cave floor'), drawn: '穴石土' },
  stone: { ...noun('岩', 'yán', 'bedrock'), drawn: '岩', blocks: true, hides: true },
  crypt: { ...noun('墓', 'mù', 'tomb floor'), drawn: '墓砖砖' },
  slabs: { ...noun('壁', 'bì', 'tomb wall'), drawn: '壁', blocks: true, hides: true },
};

const tree = (zh, pinyin, en, more = {}) => ({ ...noun(zh, pinyin, en), blocks: true, tree: true, ...more });
const thick = { hides: true };
const solid = (zh, pinyin, en, more = {}) => ({ ...noun(zh, pinyin, en), blocks: true, ...more });

// What stands on it. `shines` is how far its light reaches, in tiles; `ore`
// glints in the rock.
const THING = {
  // Trees, from the cold north to the hot south.
  pine: tree('松', 'sōng', 'pine', thick),
  fir: tree('杉', 'shān', 'fir', thick),
  cypress: tree('柏', 'bǎi', 'cypress', thick),
  birch: tree('桦', 'huà', 'birch'),
  poplar: tree('杨', 'yáng', 'poplar'),
  elm: tree('榆', 'yú', 'elm'),
  oak: tree('橡', 'xiàng', 'oak'),
  maple: tree('枫', 'fēng', 'maple'),
  pagodaTree: tree('槐', 'huái', 'pagoda tree'),
  willow: tree('柳', 'liǔ', 'willow'),
  plum: tree('梅', 'méi', 'plum blossom tree'),
  peach: tree('桃', 'táo', 'peach tree'),
  cherry: tree('樱', 'yīng', 'cherry tree'),
  apricot: tree('杏', 'xìng', 'apricot tree'),
  mulberry: tree('桑', 'sāng', 'mulberry tree'),
  osmanthus: tree('桂', 'guì', 'osmanthus'),
  camphor: tree('樟', 'zhāng', 'camphor tree', thick),
  bamboo: tree('竹', 'zhú', 'bamboo', thick),
  tea: noun('茶', 'chá', 'tea bush'),
  banyan: tree('榕', 'róng', 'banyan', thick),
  coconut: tree('椰', 'yē', 'coconut palm'),
  dead: tree('枯', 'kū', 'withered tree'),
  // What grows lower.
  flower: noun('花', 'huā', 'flower'),
  chrysanthemum: noun('菊', 'jú', 'chrysanthemum'),
  orchid: noun('兰', 'lán', 'orchid'),
  thorn: noun('棘', 'jí', 'thorn bush'),
  mushroom: noun('菇', 'gū', 'mushroom'),
  reed: noun('苇', 'wěi', 'reed'),
  lotus: noun('莲', 'lián', 'lotus'),
  rice: noun('稻', 'dào', 'rice'),
  wheat: noun('麦', 'mài', 'wheat'),
  greens: noun('菜', 'cài', 'vegetables'),
  melon: noun('瓜', 'guā', 'melon'),
  hemp: noun('麻', 'má', 'hemp'),
  // Stones and ores.
  boulder: solid('磐', 'pán', 'boulder'),
  iron: solid('铁', 'tiě', 'iron ore', { ore: true }),
  copper: solid('铜', 'tóng', 'copper ore', { ore: true }),
  tin: solid('锡', 'xī', 'tin ore', { ore: true }),
  silver: solid('银', 'yín', 'silver ore', { ore: true }),
  gold: solid('金', 'jīn', 'gold ore', { ore: true }),
  coal: solid('煤', 'méi', 'coal'),
  salt: solid('盐', 'yán', 'rock salt', { ore: true }),
  jade: solid('玉', 'yù', 'jade', { ore: true }),
  crystal: solid('晶', 'jīng', 'crystal', { ore: true, shines: 4 }),
  // About the house.
  door: { ...noun('门', 'mén', 'door'), hides: true },
  gate: noun('门', 'mén', 'gate'),
  table: solid('桌', 'zhuō', 'table'),
  bench: noun('凳', 'dèng', 'stool'),
  bed: solid('床', 'chuáng', 'bed'),
  stove: solid('灶', 'zào', 'stove', { shines: 4 }),
  jar: solid('缸', 'gāng', 'water jar'),
  chest: solid('箱', 'xiāng', 'chest'),
  shelf: solid('架', 'jià', 'shelf'),
  book: solid('书', 'shū', 'books'),
  wine: noun('酒', 'jiǔ', 'wine'),
  cloth: solid('布', 'bù', 'cloth'),
  medicine: solid('药', 'yào', 'medicine'),
  forge: solid('炉', 'lú', 'forge', { shines: 6 }),
  anvil: solid('砧', 'zhēn', 'anvil'),
  loom: solid('机', 'jī', 'loom'),
  pillar: solid('柱', 'zhù', 'pillar'),
  screen: solid('屏', 'píng', 'folding screen'),
  throne: solid('座', 'zuò', 'throne'),
  sword: noun('剑', 'jiàn', 'sword'),
  // Out of doors.
  well: solid('井', 'jǐng', 'well'),
  lantern: solid('灯', 'dēng', 'lantern', { shines: 6.5 }),
  fire: solid('火', 'huǒ', 'fire', { shines: 8 }),
  fence: solid('栏', 'lán', 'fence'),
  stall: solid('摊', 'tān', 'market stall'),
  banner: solid('旗', 'qí', 'banner'),
  tent: solid('帐', 'zhàng', 'tent'),
  boat: solid('船', 'chuán', 'boat'),
  net: noun('网', 'wǎng', 'fishing net'),
  hay: solid('垛', 'duò', 'haystack'),
  mill: solid('磨', 'mò', 'millstone'),
  // Holy things.
  buddha: solid('佛', 'fó', 'Buddha'),
  incense: { ...noun('香', 'xiāng', 'incense'), shines: 2.5 },
  censer: solid('鼎', 'dǐng', 'bronze censer', { shines: 3 }),
  bell: solid('钟', 'zhōng', 'great bell'),
  drum: solid('鼓', 'gǔ', 'drum'),
  pagoda: solid('塔', 'tǎ', 'pagoda', { hides: true }),
  scripture: solid('经', 'jīng', 'scripture'),
  mat: noun('席', 'xí', 'mat'),
  // And the dead.
  grave: solid('坟', 'fén', 'grave mound'),
  stele: solid('碑', 'bēi', 'stone tablet'),
  coffin: solid('棺', 'guān', 'coffin'),
  warrior: solid('俑', 'yǒng', 'terracotta warrior'),
  candle: { ...noun('烛', 'zhú', 'candle'), shines: 4.5 },
  bones: noun('骨', 'gǔ', 'bones'),
  chain: noun('链', 'liàn', 'chain'),
  bars: solid('牢', 'láo', 'prison bars'),
  // Ways down and up.
  cave: noun('洞', 'dòng', 'cave mouth'),
  steps: noun('阶', 'jiē', 'steps down'),
  ladder: noun('梯', 'tī', 'ladder up'),
};

const person = (glyph, zh, pinyin, en, one = '个') => ({ ...noun(zh, pinyin, en), glyph, tone: 'friend', one, life: 5 });
const beast = (glyph, zh, pinyin, en, one, life = 3) => ({ ...noun(zh, pinyin, en), glyph, tone: 'friend', one, life });
const foe = { tone: 'foe' };

// Who walks about: `glyph` on the map, `one` the counting word for one of
// them; `herd` keeps to the pen, `swims` to the water.
const WHO = {
  me: { ...noun('你', 'nǐ', 'you'), glyph: '我', tone: 'plain' },
  // People.
  farmer: person('农', '农民', 'nóngmín', 'farmer'),
  woman: person('女', '女子', 'nǚzǐ', 'woman'),
  elder: person('翁', '老翁', 'lǎowēng', 'old man', '位'),
  child: person('童', '孩童', 'háitóng', 'child'),
  merchant: person('商', '商人', 'shāngrén', 'merchant'),
  fisher: person('渔', '渔夫', 'yúfū', 'fisherman'),
  smith: person('匠', '铁匠', 'tiějiang', 'blacksmith'),
  healer: person('医', '医生', 'yīshēng', 'healer', '位'),
  scholar: person('儒', '书生', 'shūshēng', 'scholar'),
  beggar: person('丐', '乞丐', 'qǐgài', 'beggar'),
  monk: person('僧', '僧人', 'sēngrén', 'monk', '位'),
  nun: person('尼', '尼姑', 'nígū', 'nun', '位'),
  daoist: person('道', '道士', 'dàoshì', 'Daoist priest', '位'),
  master: person('师', '师父', 'shīfu', 'master', '位'),
  disciple: person('徒', '弟子', 'dìzǐ', 'disciple', '名'),
  cultist: { ...person('魔', '教徒', 'jiàotú', 'cultist', '名'), ...foe },
  swordsman: person('侠', '侠客', 'xiákè', 'wandering swordsman', '位'),
  soldier: person('兵', '士兵', 'shìbīng', 'soldier', '名'),
  general: person('将', '将军', 'jiāngjūn', 'general', '位'),
  king: person('王', '国王', 'guówáng', 'king', '位'),
  queen: person('后', '王后', 'wánghòu', 'queen', '位'),
  minister: person('臣', '大臣', 'dàchén', 'minister', '位'),
  prisoner: person('囚', '囚犯', 'qiúfàn', 'prisoner', '名'),
  bandit: { ...person('匪', '土匪', 'tǔfěi', 'bandit'), ...foe },
  // Beasts of the farm.
  ox: { ...beast('牛', '水牛', 'shuǐniú', 'water buffalo', '头', 8), herd: true },
  sheep: { ...beast('羊', '绵羊', 'miányáng', 'sheep', '只'), herd: true },
  pig: { ...beast('猪', '猪', 'zhū', 'pig', '头'), herd: true },
  horse: { ...beast('马', '马', 'mǎ', 'horse', '匹', 6), herd: true },
  camel: { ...beast('驼', '骆驼', 'luòtuo', 'camel', '头', 7), herd: true },
  hen: beast('鸡', '母鸡', 'mǔjī', 'hen', '只', 1),
  duck: beast('鸭', '鸭子', 'yāzi', 'duck', '只', 1),
  dog: beast('狗', '狗', 'gǒu', 'dog', '条'),
  cat: beast('猫', '猫', 'māo', 'cat', '只', 2),
  // Wild ones.
  deer: beast('鹿', '梅花鹿', 'méihuālù', 'spotted deer', '头'),
  hare: beast('兔', '野兔', 'yětù', 'hare', '只', 1),
  fox: beast('狐', '狐狸', 'húli', 'fox', '只'),
  monkey: beast('猴', '猴子', 'hóuzi', 'monkey', '只'),
  panda: beast('猫', '熊猫', 'xióngmāo', 'panda', '只', 8),
  crane: beast('鹤', '白鹤', 'báihè', 'white crane', '只', 2),
  goose: beast('雁', '大雁', 'dàyàn', 'wild goose', '只', 1),
  turtle: beast('龟', '乌龟', 'wūguī', 'turtle', '只', 5),
  fish: { ...beast('鱼', '鱼', 'yú', 'fish', '条', 1), swims: true },
  whale: { ...beast('鲸', '鲸鱼', 'jīngyú', 'whale', '头', 20), swims: true },
  wolf: { ...beast('狼', '狼', 'láng', 'wolf', '只', 5), ...foe },
  bear: { ...beast('熊', '黑熊', 'hēixióng', 'black bear', '头', 10), ...foe },
  tiger: { ...beast('虎', '老虎', 'lǎohǔ', 'tiger', '只', 9), ...foe },
  leopard: { ...beast('豹', '雪豹', 'xuěbào', 'snow leopard', '只', 7), ...foe },
  snake: { ...beast('蛇', '毒蛇', 'dúshé', 'venomous snake', '条', 2), ...foe },
  // Things that live below, or do not live.
  bat: beast('蝠', '蝙蝠', 'biānfú', 'bat', '只', 1),
  spider: { ...beast('蛛', '蜘蛛', 'zhīzhū', 'spider', '只', 3), ...foe },
  rat: beast('鼠', '老鼠', 'lǎoshǔ', 'rat', '只', 1),
  ghost: { ...beast('鬼', '女鬼', 'nǚguǐ', 'ghost', '个', 5), ...foe },
  corpse: { ...beast('尸', '僵尸', 'jiāngshī', 'hopping corpse', '具', 8), ...foe },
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
  noun('头', 'tóu', '(counts large beasts)'), noun('匹', 'pǐ', '(counts horses)'), noun('名', 'míng', '(counts soldiers and such)'),
  noun('具', 'jù', '(counts bodies)'),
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
