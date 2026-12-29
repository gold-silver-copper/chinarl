// The peoples and schools of a world. Each is dealt its own geometry (the
// form of its walls, the pattern of its floors, how many ways its plans turn)
// and its own colours, and keeps to them in all it builds, so that whose a
// place is can be told by its shape.

const ROOFS = {
  azure: [0x2c6a9c, 0x4c90c4], jade: [0x2f8464, 0x50ac88], ink: [0x2a2c3c, 0x484c64], crimson: [0x96303c, 0xc4545c], violet: [0x5e4696, 0x846cc0],
  gold: [0xb87820, 0xf0b840], snow: [0xa8b4c8, 0xd4deec], clay: [0xa05c3c, 0xc8845c], teal: [0x1f7480, 0x40a0a8],
};
const PAINTS = {
  red: [0xa03038, 0xd05850], white: [0xb8b4b8, 0xdcd8dc], yellow: [0xb88838, 0xdcb060], grey: [0x5c6070, 0x848a9c], plum: [0x6c3c60, 0x98608c], moss: [0x4c6450, 0x74907a],
};
// What the four levels of a floor are laid in, and what an array glows.
const INLAYS = [
  { mosaic: [0x8c4048, 0xb46068], brocade: [0xb48838, 0xdcb458], array: [0x5c2018, 0xff9850] },
  { mosaic: [0x34687c, 0x5490a4], brocade: [0x88b0b8, 0xb4d4d8], array: [0x10405c, 0x58e0ff] },
  { mosaic: [0x3c7058, 0x5c9878], brocade: [0xa0b468, 0xc8d890], array: [0x144c38, 0x68ffb0] },
  { mosaic: [0x5c4884, 0x8068ac], brocade: [0xb098d0, 0xd4c0f0], array: [0x34205c, 0xc090ff] },
  { mosaic: [0x4c5468, 0x707a90], brocade: [0xc0c4cc, 0xe4e8f0], array: [0x283048, 0xe8f0ff] },
  { mosaic: [0x542838, 0x7c4050], brocade: [0x702838, 0xa04858], array: [0x4c0814, 0xff3450] },
];

const SCHOOLS = {
  crown: { roofs: ['gold'], paints: ['red'], inlays: [4, 1, 2], forms: ['square', 'octagon', 'round'], floors: ['rings', 'meander', 'petals', 'stars'] },
  dharma: { roofs: ['gold', 'crimson', 'clay', 'ink'], paints: ['yellow', 'red', 'white'], inlays: [0, 3, 1], forms: ['redented', 'square', 'round', 'octagon'], floors: ['petals', 'rings', 'carpet', 'stars'] },
  dao: { roofs: ['azure', 'jade', 'ink', 'teal'], paints: ['white', 'grey', 'moss'], inlays: [1, 2, 4], forms: ['octagon', 'round'], floors: ['crystal', 'chess', 'weave'] },
  sword: { roofs: ['snow', 'azure', 'teal', 'violet'], paints: ['white', 'grey'], inlays: [1, 4, 2], forms: ['round', 'octagon', 'star'], floors: ['crystal', 'stars', 'weave'] },
  cult: { roofs: ['ink', 'crimson', 'violet'], paints: ['plum', 'grey'], inlays: [5], forms: ['diamond', 'star', 'octagon'], floors: ['carpet', 'crystal', 'weave'] },
  letters: { roofs: ['ink', 'teal'], paints: ['white'], inlays: [4, 2], forms: ['square'], floors: ['chess', 'stars', 'rings'] },
  folk: { roofs: [null], paints: [null], inlays: [0], forms: ['round'], floors: ['chess'] },
};

// One of a school's own, by its number.
function makeStyle(seed, school, n) {
  const from = SCHOOLS[school], pick = (list, salt) => list[Math.floor(chance(seed, 90 + salt, n) * list.length)];
  const roof = pick(from.roofs, 0), paint = pick(from.paints, 1), inlay = INLAYS[pick(from.inlays, 2)];
  return {
    school, form: pick(from.forms, 3), floor: pick(from.floors, 4), ways: pick([4, 8], 5),
    // (Over the colours that everything has: look.js.)
    colors: { ...inlay, ...(roof && { gilded: ROOFS[roof] }), ...(paint && { palace: PAINTS[paint] }) },
  };
}

// What is said of each plan when one comes to it.
const PRAISE = {
  chess: ['城方如棋盘，街道纵横。', 'The city is square as a chessboard, its streets crossing.'],
  octagon: ['城分八方，如八卦。', 'The city opens eight ways, like the eight trigrams.'],
  rings: ['城圆如月，一环套一环。', 'A city round as the moon, ring within ring.'],
  canals: ['水巷纵横，家家临河。', 'Water for lanes, and a boat at every door.'],
  street: ['一条老街，两排人家。', 'One old street, and houses on both sides.'],
  spiral: ['村路盘旋，如蜗牛的壳。', 'The village road winds like the shell of a snail.'],
  tulou: ['土楼圆圆，百家同住。', 'Round earthen houses, where a hundred families live together.'],
  wheel: ['八条小路，通向一口池塘。', 'Eight small roads, all leading to one pond.'],
  terraces: ['梯田层层，直到山边。', 'Terraced fields, step upon step, up to the hills.'],
  yurts: ['白帐围火，牛羊成群。', 'White tents round a fire, and herds of sheep and cattle.'],
  mandala: ['四门四方，层层入内。', 'Four gates to the four quarters, and court within court.'],
  stupa: ['八殿环绕一塔。', 'Eight chapels stand round one tower.'],
  axis: ['山门、香炉、大殿，一线相连。', 'Gate, censer and great hall, all on one line.'],
  taiji: ['阴阳两鱼，一池一园。', 'Yin and yang: one fish a pond, one fish a garden.'],
  array: ['大阵发光，众殿环绕。', 'A great array glows, and halls stand round it.'],
  blades: ['无数的剑插在地上，如葵花的子。', 'Countless swords stand in the earth, like the seeds of a sunflower.'],
  tree: ['红纹如血，大枝生小枝。', 'Red lines like blood, each branch bearing smaller ones.'],
  wall: ['长城万里，沿山而行。', 'The Long Wall runs ten thousand li, along the mountains.'],
  academy: ['半月池前，书声琅琅。', 'Before the half-moon pool, the sound of reading aloud.'],
  altar: ['圆坛三层，石板成九。', 'A round altar of three terraces, its stones laid in nines.'],
  mine: ['山中有矿，矿工日夜不停。', 'There is ore in the mountain, and the miners never rest.'],
  hermitage: ['一间茅屋，一盘棋，一只鹤。', 'One thatched hut, one game of chess, one crane.'],
  mill: ['溪水推轮，轮推石磨。', 'The brook turns the wheel, and the wheel turns the stone.'],
  burnt: ['大火之后，只有灰和炭。', 'After the great fire, only ash and charcoal.'],
  overgrown: ['人去楼空，青藤满墙。', 'The people are gone, the halls empty, and vines are over every wall.'],
  battlefield: ['刀枪生锈，白骨无名。', 'The blades are rusted, and the white bones have no names.'],
  garden: ['一步一景，九曲桥上看荷花。', 'A new view at every step, and lotus from the bridge of nine turns.'],
  harbour: ['千帆进港，百货上岸。', 'A thousand sails come in, and a hundred goods go ashore.'],
  grotto: ['石壁之上，尽是佛像。', 'All along the wall of stone, Buddhas.'],
  observatory: ['高台观星，一年十二石。', 'A high terrace for the stars, and twelve stones for the year.'],
  caravanserai: ['沙海孤店，驼铃声声。', 'A lone inn in the sea of sand, and camel bells.'],
  bath: ['热泉如汤，猴子也来洗澡。', 'The spring is hot as soup, and the monkeys come to bathe too.'],
  lodge: ['林中木屋，猎人围火。', 'A log house in the woods, and hunters round the fire.'],
  town: ['四方小镇，天天赶集。', 'A square little town, with a market every day.'],
  roundtown: ['镇中一棵老榕树，家家围着它。', 'An old banyan in the middle, and every house about it.'],
  stud: ['骊骢骝骠，各色骏马。', 'Black, dapple, bay and cream: fine horses of every coat.'],
  orchard: ['四季有果，鸟比人先尝。', 'Fruit in every season, and the birds taste it before anyone.'],
  steles: ['石碑成林，字字千年。', 'A forest of stones, and every word a thousand years old.'],
  teahill: ['茶树成行，绕山而上。', 'Rows of tea climb round and round the hill.'],
  waterfort: ['湖心水寨，船藏墙内。', 'A stronghold in the lake, its boats hidden behind the wall.'],
  star: ['城墙多角，如一颗星。', 'Its walls have many points, like a star.'],
};
