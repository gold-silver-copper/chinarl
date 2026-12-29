// What a village lives by. A trade is a chain, from what grows to what is
// sold, and each link of it is there to be seen: the mulberry in the field,
// the silkworms in their house, the vats by the stream and the cloth hung out
// to dry. `suits` tells how well a place would serve it.

const TRADES = {
  silk: {
    suits: e => e.warm > 0.42 && e.wet ? 3 : 0, crops: ['mulberry', 'mulberry', 'mulberry', 'rice'], yard: ['satin', 'dye', 'satin'], who: ['weaver', 'dyer', 'weaver'],
    works: ['silkhouse', 'reelery', 'weaver', 'dyeworks'], praise: ['养蚕缫丝，家家织布。', 'They raise silkworms and reel silk, and there is a loom in every house.'],
  },
  pottery: {
    suits: e => e.clay * 0.1 + 1, crops: ['wheat', 'greens', 'beans'], yard: ['clayware', 'kiln', 'pottery', 'clayware'], ground: 'clay', who: ['potter', 'potter'],
    works: ['pottery', 'chinashop'], praise: ['窑火不灭，陶瓷满院。', 'The kilns never go out, and every yard is full of pots.'],
  },
  wine: {
    suits: e => e.warm > 0.3 ? 1.5 : 0.5, crops: ['rice', 'millet', 'rice'], yard: ['vat', 'yeast', 'vat'], who: ['brewer', 'brewer'],
    works: ['brewery', 'inn', 'inn'], praise: ['酒香十里，坛坛是宝。', 'The smell of wine goes ten li, and every jar is a treasure.'],
  },
  tea: {
    suits: e => (e.high ? 1.5 : 0) + (e.warm > 0.45 ? 1.4 : 0), crops: ['tea', 'tea', 'tea'], yard: ['tea', 'creel', 'tea'], who: ['woman', 'farmer'],
    works: ['teahouse', 'roastery'], praise: ['满山是茶，满屋是香。', 'Tea on every hill, and its scent in every room.'],
  },
  paper: {
    suits: e => e.bamboo * 0.1 + 0.8, crops: ['hemp', 'hemp', 'bamboo'], yard: ['paper', 'pulp', 'paper'], who: ['scholar', 'weaver'],
    works: ['papermill', 'inkshop', 'school'], praise: ['竹子成浆，浆成白纸。', 'Bamboo becomes pulp, and pulp white paper.'],
  },
  iron: {
    suits: e => e.high ? 2 : 0, crops: ['millet', 'greens'], yard: ['charcoal', 'iron', 'plough', 'anvil'], who: ['smith', 'miner'],
    works: ['smithy', 'smithy', 'armoury'], praise: ['炉火通红，锤声不断。', 'The forges glow red, and the hammers never stop.'],
  },
  stone: {
    suits: e => e.high ? 1.8 : 0, crops: ['greens', 'chestnut'], yard: ['statue', 'boulder', 'stele', 'lion'], who: ['smith'],
    works: ['mason'], praise: ['石匠凿山，石狮成行。', 'Masons cut the mountain, and stone lions stand in rows.'],
  },
  timber: {
    suits: e => e.wood * 0.03 + (e.cold ? 1.5 : 0), crops: ['greens', 'wheat'], yard: ['timber', 'stump', 'timber'], who: ['woodcutter', 'woodcutter'],
    works: ['carpenter', 'carpenter'], praise: ['斧声阵阵，木材成堆。', 'Axes ring, and timber lies in heaps.'],
  },
  fishing: {
    suits: e => e.sea ? 4 : e.water > 60 ? 1.6 : 0, crops: ['greens', 'beans'], yard: ['driedfish', 'net', 'creel', 'driedfish'], ground: 'sand', who: ['fisher', 'fisher', 'boatman'],
    works: ['boatyard', 'fishhouse'], praise: ['家家晒网，户户有船。', 'Nets dry at every house, and every family has a boat.'],
  },
  salt: {
    suits: e => e.sea ? 3.8 : 0, crops: ['greens'], pans: true, yard: ['salt', 'charcoal'], who: ['farmer', 'farmer'],
    works: ['saltern'], praise: ['海水成盐，盐白如雪。', 'The sea becomes salt, and the salt is white as snow.'],
  },
  herding: {
    suits: e => e.dry ? 5 : e.cold ? 1.2 : 0, crops: ['millet', 'hemp'], yard: ['hide', 'cheese', 'saddle'], who: ['shepherd', 'shepherd'],
    works: ['barn'], praise: ['天苍苍，野茫茫，风吹草低见牛羊。', 'Blue the sky, and wide the plain; the wind bends the grass, and there are the herds.'],
  },
  healing: {
    suits: e => 1.1 + (e.high ? 0.3 : 0), crops: ['ginseng', 'peony', 'mugwort', 'chrysanthemum', 'ginger'], yard: ['medicine', 'mortar', 'medicine'], who: ['healer', 'nurse'],
    works: ['healer', 'healer'], praise: ['满园是药，满村是医。', 'The gardens are all medicine, and the village all doctors.'],
  },
  orchard: {
    suits: e => 1.2, crops: ['pear', 'persimmon', 'tangerine', 'jujube', 'apricot', 'lychee'], yard: ['hive', 'creel', 'hive'], who: ['farmer', 'child'],
    works: ['barn'], praise: ['春天看花，秋天吃果。', 'Blossom in spring, and fruit in autumn.'],
  },
};

const thatch = ['tiles', 'thatch'];
Object.assign(HOUSES, {
  silkhouse: { has: ['silkworm', 'silkworm', 'cocoon', 'silkworm', 'cocoon', 'silkworm'], who: ['weaver', 'woman'], roof: thatch },
  reelery: { has: ['silk', 'wheel', 'silk', 'cocoon', 'stove', 'silk'], who: ['weaver'], roof: thatch },
  dyeworks: { has: ['dye', 'dye', 'dye', 'satin', 'satin'], who: ['dyer'], roof: thatch },
  pottery: { has: ['wheel', 'clayware', 'clayware', 'jar', 'pottery'], who: ['potter'], roof: thatch },
  chinashop: { has: ['porcelain', 'porcelain', 'pottery', 'bowl', 'table', 'porcelain'], who: ['merchant'], roof: ['tiles'], sign: 'porcelain' },
  brewery: { has: ['vat', 'yeast', 'vat', 'wine', 'stove', 'vat'], who: ['brewer'], roof: thatch, sign: 'wine' },
  teahouse: { has: ['table', 'teapot', 'bench', 'table', 'teapot', 'bench', 'zither'], who: ['elder', 'merchant', 'scholar'], roof: ['tiles'], sign: 'tea' },
  roastery: { has: ['stove', 'tea', 'stove', 'tea', 'creel'], who: ['farmer'], roof: thatch },
  papermill: { has: ['pulp', 'pulp', 'paper', 'paper', 'stove'], who: ['farmer'], roof: thatch },
  inkshop: { has: ['ink', 'inkstone', 'writing_brush', 'paper', 'painting', 'table'], who: ['scholar'], roof: ['tiles'], sign: 'ink' },
  armoury: { has: ['armour', 'helmet', 'spear', 'shield', 'halberd', 'knife'], who: ['smith'], roof: ['tiles'], sign: 'knife' },
  mason: { has: ['statue', 'chisel', 'hammer', 'stele'], who: ['smith'], roof: thatch },
  carpenter: { has: ['timber', 'saw', 'axe', 'bench', 'timber', 'wheel'], who: ['woodcutter'], roof: thatch },
  boatyard: { has: ['boat', 'oar', 'oar', 'timber', 'saw'], who: ['boatman'], roof: thatch },
  fishhouse: { has: ['driedfish', 'creel', 'net', 'knife', 'driedfish'], who: ['fisher'], roof: thatch },
  saltern: { has: ['salt', 'stove', 'salt', 'stove', 'charcoal'], who: ['farmer'], roof: thatch },
  granary: { has: ['granary', 'granary', 'granary', 'scales'], who: ['cat', 'farmer'], roof: thatch },
  kitchen: { has: ['stove', 'stove', 'jar', 'bowl', 'knife', 'greens'], who: ['cook'], roof: ['tiles'] },
  theatre: { has: ['drum', 'painting', 'zither', 'mat', 'mat', 'mat', 'satin'], who: ['actor', 'actor', 'actor'], roof: ['tiles'] },
  study: { has: ['book', 'painting', 'zither', 'chessboard', 'writing_brush', 'inkstone'], who: ['scholar'], roof: ['tiles'] },
  mill: { has: ['mill', 'granary', 'wheat'], who: ['farmer'], roof: ['thatch'] },
  hut: { has: ['mat', 'book', 'teapot'], who: ['hermit'], roof: ['thatch'] },
  post: { has: ['bed', 'bed', 'table', 'bench', 'teapot', 'saddle'], who: ['courier', 'merchant'], roof: ['tiles'], sign: 'lantern' },
});
Object.assign(HOUSES.inn, { sign: 'wine' });
Object.assign(HOUSES.shop, { sign: 'cloth', has: ['shelf', 'scales', 'cloth', 'table', 'teapot', 'bowl'] });
Object.assign(HOUSES.healer, { sign: 'medicine', has: ['medicine', 'mortar', 'shelf', 'scales', 'bed', 'ginseng'] });
Object.assign(HOUSES.smithy, { has: ['forge', 'anvil', 'hammer', 'charcoal', 'sword', 'plough'], sign: 'hammer' });
