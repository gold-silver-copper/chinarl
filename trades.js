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
// What a town has besides.
Object.assign(HOUSES, {
  tailor: { has: ['衣', 'satin', '尺', '衣', '镜', 'cloth'], who: ['裁'], roof: ['tiles'], sign: '衣' },
  butcher: { has: ['肉', '肉', 'knife', '桶', '肉'], who: ['屠'], roof: thatch, sign: 'knife' },
  bakery: { has: ['stove', '饼', '糕', '饼', '糖', 'table'], who: ['cook'], roof: thatch, sign: '饼' },
  noodles: { has: ['锅', '面', 'table', 'bench', '饺', '醋', 'bench'], who: ['cook', 'child'], roof: thatch, sign: '面' },
  oilshop: { has: ['油', '油', '碾', '油', '醋'], who: ['merchant'], roof: ['tiles'], sign: '油' },
  hatter: { has: ['帽', '靴', '鞋', '帽', '柜'], who: ['裁'], roof: ['tiles'], sign: '帽' },
  umbrellas: { has: ['伞', '扇', '伞', '扇', '柜'], who: ['woman'], roof: ['tiles'], sign: '伞' },
  jeweller: { has: ['珠', 'jade', '冠', '镜', '柜', '珠'], who: ['merchant'], roof: ['tiles'], sign: '珠' },
  bank: { has: ['钱', '算', '柜', '钱', 'scales', 'table'], who: ['账'], roof: ['tiles'], sign: '钱' },
  pawnshop: { has: ['柜', '瓶', '衣', '钱', 'sword', '镜'], who: ['账', 'beggar'], roof: ['tiles'], sign: '钱' },
  instruments: { has: ['琵', '笛', 'zither', 'drum', '锣'], who: ['乐'], roof: ['tiles'], sign: '琵' },
  brothel: { has: ['毯', '琵', 'wine', '镜', 'screen', 'bed'], who: ['舞', '乐', 'scholar'], roof: ['tiles'], sign: 'lantern' },
  gambling: { has: ['table', '钱', 'bench', 'wine', 'table', '钱'], who: ['swordsman', '贩', 'beggar'], roof: ['tiles'], sign: 'lantern' },
  bathhouse: { has: ['盆', '桶', 'jar', 'bench', '盆', '衣'], who: ['elder', '仆'], roof: ['tiles'], sign: '桶' },
  boxing: { has: ['spear', '毯', '毯', 'drum', 'halberd', '毯'], who: ['拳', 'disciple', 'disciple'], roof: ['tiles'], sign: 'banner' },
  yamen: { has: ['table', '鞭', 'drum', 'screen', 'book', 'chain'], who: ['官', '吏', '捕'], roof: ['tiles'], sign: 'drum' },
  gaol: { has: ['mat', 'chain', 'mat', 'chain', '桶'], who: ['prisoner', '捕'], roof: ['tiles'] },
  guild: { has: ['算', 'table', '椅', '椅', 'scales', '钱'], who: ['merchant', '牙', '胡'], roof: ['tiles'], sign: 'banner' },
  godhouse: { has: ['incense', 'candle', '幡', '铃', 'mat'], who: ['香'], roof: ['tiles'], sign: 'censer' },
  fortune: { has: ['符', 'table', '铃', '算', 'incense'], who: ['卜'], roof: thatch, sign: '幡' },
  alchemist: { has: ['forge', '丹', '丹', 'medicine', '瓶', '符'], who: ['daoist'], roof: ['tiles'], sign: '瓶' },
  stables: { has: ['trough', 'hay', 'saddle', '鞭', 'hay'], who: ['仆', 'horse', 'horse'], roof: ['thatch'] },
  arsenal: { has: ['弩', '箭', '炮', '箭', '弩', 'shield'], who: ['弓', '哨'], roof: ['tiles'] },
  warehouse: { has: ['筐', '筐', '袋', '筐', '袋', '缆', '筐'], who: ['挑'], roof: thatch },
  sailmaker: { has: ['帆', '缆', '帆', 'loom'], who: ['weaver'], roof: thatch, sign: '缆' },
  shipwright: { has: ['舟', 'timber', '桅', 'saw', '锚'], who: ['木'], roof: thatch },
  toolshed: { has: ['锄', '镰', '耙', 'plough', '篮', '袋'], who: ['佣'], roof: ['thatch'] },
  henhouse: { has: ['窝', '窝', '蛋', '窝', '蛋'], who: ['hen', '雏', 'hen'], roof: ['thatch'] },
  birdshop: { has: ['笼', '笼', '笼', '笼'], who: ['elder', 'child'], roof: ['tiles'], sign: '笼' },
  cabin: { has: ['hide', 'bed', 'stove', '箭', '肉', 'axe'], who: ['hunter'], roof: ['shingle'] },
  cookhouse: { has: ['stove', '锅', '勺', 'bowl', '篮', '盘', '杯'], who: ['cook'], roof: ['tiles'] },
  starroom: { has: ['仪', '尺', 'book', 'painting', '仪'], who: ['scholar', 'daoist'], roof: ['tiles'] },
});
Object.assign(HOUSES.home, { has: ['bed', 'table', 'stove', '柜', '椅', 'jar', '枕', '锅', 'chest', '篮', 'bench', '盆', '杯'], who: ['父', '母', 'farmer', 'woman', 'child', 'elder', '兄', '姐', '弟', '妹', '婴', 'nurse'] });
Object.assign(HOUSES.manor, { has: ['bed', 'screen', '椅', '瓶', '毯', 'book', '镜', '柜', 'zither', '扇'], who: ['scholar', 'woman', '仆', '婢', '孕', '娘'] });

// What the towns of each country are built of: [walls, roofs].
const BUILT = {
  forest: ['logs', ['shingle', 'shingle', 'sod']], heights: ['masonry', ['slate', 'slate', 'sod']], loess: ['earth', ['sod', 'thatch']], south: ['wattle', ['thatch', 'thatch', 'tiles']],
};

// Houses that are all store.
Object.assign(HOUSES, {
  ancestors: { has: ['censer', 'candle', 'incense', 'screen'], who: ['耆', 'elder'], roof: ['tiles'], stock: ['temple'] },
  cellar: { has: ['vat', 'jar'], who: ['brewer'], roof: thatch, stock: ['cellar'] },
  grocer: { has: ['shelf', 'scales'], who: ['贾', '厮'], roof: ['tiles'], stock: ['market', 'kitchen'], sign: '果' },
  armourer: { has: ['shelf', 'forge'], who: ['smith', '卫'], roof: ['tiles'], stock: ['weapons'], sign: 'shield' },
  saddler: { has: ['hide'], who: ['工', 'horse'], roof: thatch, stock: ['tack'], sign: 'saddle' },
  cartwright: { has: ['wheel', 'timber', 'saw'], who: ['木', '车'], roof: thatch, stock: ['carts'], sign: 'wheel' },
  drapers: { has: ['shelf', 'cloth'], who: ['贾', 'woman'], roof: ['tiles'], stock: ['cloths'], sign: 'satin' },
  embroidery: { has: ['loom', 'bench'], who: ['weaver', '妞'], roof: ['tiles'], stock: ['cloths', 'ladies'] },
  goldsmith: { has: ['forge', '柜'], who: ['工', '贾'], roof: ['tiles'], stock: ['jewels'], sign: '簪' },
  furrier: { has: ['hide', 'hide'], who: ['hunter', '贾'], roof: thatch, stock: ['hunt'], sign: '裘' },
  printer: { has: ['ink', 'paper', 'shelf'], who: ['工', 'scholar'], roof: ['tiles'], stock: ['study'], sign: 'paper' },
  musichall: { has: ['screen', 'drum'], who: ['乐', '舞', 'actor'], roof: ['tiles'], stock: ['music'], sign: 'drum' },
  dicehouse: { has: ['table', 'wine', '钱', 'bench'], who: ['贩', '俗', 'beggar'], roof: thatch, stock: ['games'], sign: 'wine' },
  apothecary: { has: ['medicine', 'mortar', 'shelf'], who: ['healer', '掌'], roof: ['tiles'], stock: ['alchemy'], sign: 'medicine' },
  tacklehouse: { has: ['net', 'boat'], who: ['fisher'], roof: thatch, stock: ['boats'], sign: '钩' },
  bower: { has: ['screen', '镜', 'bed'], who: ['妾', '婢'], roof: ['tiles'], stock: ['ladies'] },
  treasury: { has: ['chest', '钱', 'gold'], who: ['卫', '账'], roof: ['tiles'], stock: ['palace', 'jewels'] },
  tithe: { has: ['granary', '袋'], who: ['吏', '佣'], roof: ['thatch'], stock: ['farm'] },
  minehouse: { has: ['bed', 'stove'], who: ['miner'], roof: ['thatch'], stock: ['mine'] },
});
const KEEPS = {
  home: ['kitchen', 'ladies'], manor: ['study', 'ladies'], inn: ['kitchen'], kitchen: ['kitchen'], cookhouse: ['kitchen'], noodles: ['kitchen'], barn: ['farm', 'tack'], toolshed: ['farm'], stables: ['tack'],
  school: ['study'], study: ['study'], library: ['study'], shop: ['market'], teahouse: ['music'], barracks: ['weapons'], arsenal: ['weapons'], armory: ['weapons'], armoury: ['weapons'], den: ['weapons', 'cellar'],
  cells: ['temple'], godhouse: ['temple'], alchemist: ['alchemy'], jeweller: ['jewels'], tailor: ['cloths'], silkhouse: ['cloths'], weaver: ['cloths'], boatyard: ['boats'], fishhouse: ['boats'], sailmaker: ['boats'],
  brewery: ['cellar'], warehouse: ['market', 'cellar'], pawnshop: ['jewels', 'ladies'], instruments: ['music'], theatre: ['music'], cabin: ['hunt'], hut: ['study'], post: ['tack', 'kitchen'], court: ['palace'], worship: ['temple'], elixirs: ['temple', 'alchemy'], command: ['weapons'],
};
for (const [kind, stock] of Object.entries(KEEPS)) HOUSES[kind] = { has: [], who: [], roof: ['tiles'], ...HOUSES[kind], stock };
