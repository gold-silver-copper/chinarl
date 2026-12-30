// What a village lives by. A trade is a chain, from what grows to what is
// sold, and each link of it is there to be seen: the mulberry in the field,
// the silkworms in their house, the vats by the stream and the cloth hung out
// to dry. `suits` tells how well a place would serve it.

const TRADES = {
  silk: {
    goods: 'satin', suits: e => e.warm > 0.42 && e.wet ? 3 : 0, crops: ['mulberry', 'mulberry', 'mulberry', 'rice'], yard: ['satin', 'dye', 'satin'], who: ['weaver', 'dyer', 'weaver'],
    works: ['silkhouse', 'reelery', 'weaver', 'dyeworks'],
  },
  pottery: {
    goods: 'porcelain', suits: e => e.clay * 0.1 + 1, crops: ['wheat', 'greens', 'beans'], yard: ['clayware', 'kiln', 'pottery', 'clayware'], ground: 'clay', who: ['potter', 'potter'],
    works: ['pottery', 'chinashop'],
  },
  wine: {
    goods: 'wine', suits: e => e.warm > 0.3 ? 1.5 : 0.5, crops: ['rice', 'millet', 'rice'], yard: ['vat', 'yeast', 'vat'], who: ['brewer', 'brewer'],
    works: ['brewery', 'inn', 'inn'],
  },
  tea: {
    goods: 'tea', suits: e => (e.high ? 1.5 : 0) + (e.warm > 0.45 ? 1.4 : 0), crops: ['tea', 'tea', 'tea'], yard: ['tea', 'creel', 'tea'], who: ['woman', 'farmer'],
    works: ['teahouse', 'roastery'],
  },
  paper: {
    goods: 'paper', suits: e => e.bamboo * 0.1 + 0.8, crops: ['hemp', 'hemp', 'bamboo'], yard: ['paper', 'pulp', 'paper'], who: ['scholar', 'weaver'],
    works: ['papermill', 'inkshop', 'school'],
  },
  iron: {
    goods: 'plough', suits: e => e.high ? 2 : 0, crops: ['millet', 'greens'], yard: ['charcoal', 'iron', 'plough', 'anvil'], who: ['smith', 'miner'],
    works: ['smithy', 'smithy', 'armoury'],
  },
  stone: {
    goods: 'statue', suits: e => e.high ? 1.8 : 0, crops: ['greens', 'chestnut'], yard: ['statue', 'boulder', 'stele', 'lion'], who: ['smith'],
    works: ['mason'],
  },
  timber: {
    goods: 'timber', suits: e => e.wood * 0.03 + (e.cold ? 1.5 : 0), crops: ['greens', 'wheat'], yard: ['timber', 'stump', 'timber'], who: ['woodcutter', 'woodcutter'],
    works: ['carpenter', 'carpenter'],
  },
  fishing: {
    goods: 'driedfish', suits: e => e.sea ? 4 : e.water > 60 ? 1.6 : 0, crops: ['greens', 'beans'], yard: ['driedfish', 'net', 'creel', 'driedfish'], ground: 'sand', who: ['fisher', 'fisher', 'boatman'],
    works: ['boatyard', 'fishhouse'],
  },
  salt: {
    goods: 'salt', suits: e => e.sea ? 3.8 : 0, crops: ['greens'], pans: true, yard: ['salt', 'charcoal'], who: ['farmer', 'farmer'],
    works: ['saltern'],
  },
  herding: {
    goods: 'cheese', suits: e => e.dry ? 5 : e.cold ? 1.2 : 0, crops: ['millet', 'hemp'], yard: ['hide', 'cheese', 'saddle'], who: ['shepherd', 'shepherd'],
    works: ['barn'],
  },
  healing: {
    goods: 'medicine', suits: e => 1.1 + (e.high ? 0.3 : 0), crops: ['ginseng', 'peony', 'mugwort', 'chrysanthemum', 'ginger'], yard: ['medicine', 'mortar', 'medicine'], who: ['healer', 'nurse'],
    works: ['healer', 'healer'],
  },
  orchard: {
    goods: '果', suits: e => 1.2, crops: ['pear', 'persimmon', 'tangerine', 'jujube', 'apricot', 'lychee'], yard: ['hive', 'creel', 'hive'], who: ['farmer', 'child'],
    works: ['barn'],
  },
};

function farmland(p, { x, y, w, h, mx, my }) {
  const { land, world } = p, i = my * WIDE + mx;
  const by = (name, d) => p.sum(name, x - d, y - d, w + 2 * d, h + 2 * d);
  let bamboo = 0;
  for (let v = y - 10; v < y + h + 10; v++) for (let u = x - 10; u < x + w + 10; u++) {
    if (world.tile(u, v)?.thing === 'bamboo') bamboo++;
  }
  return {
    warm: land.warmth[i] - 0.5 * smoothstep(land.foot, land.top, land.height[i]),
    dry: ['desert', 'dune', 'steppe'].includes(world.groundAt(i).key), cold: world.groundAt(i).key === 'snow',
    wet: by('water', 6) > 20, sea: by('sea', 12) > 90, high: by('high', 16) > 250,
    water: by('water', 10), wood: by('wood', 8), clay: by('clay', 8), bamboo: 200 * bamboo / ((w + 20) * (h + 20)),
  };
}

// Each trade goes to at most one village. For each subset of the eight
// villages keep the best division so far. Descending masks prevent reuse.
function matchTrades(facts) {
  const best = Array(1 << facts.length);
  best[0] = { score: 0, names: [] };
  for (const [name, trade] of Object.entries(TRADES)) {
    const fit = facts.map(trade.suits);
    for (let mask = best.length - 1; mask >= 0; mask--) {
      if (!best[mask]) continue;
      for (let i = 0; i < facts.length; i++) {
        const next = mask | (1 << i), score = best[mask].score + fit[i];
        if (next === mask || best[next]?.score >= score) continue;
        const names = best[mask].names.slice();
        names[i] = name;
        best[next] = { score, names };
      }
    }
  }
  return best.at(-1).names;
}

const floodedCrop = key => ['rice', '秧', '糯', '粳', '籼', '藕'].includes(key);
function planting({ cold, dry, warm }, trade, random) {
  const climate = [...FLORA.farm, ...FLORA.wood, ...FLORA.under, ...FLORA.open];
  const grows = key => {
    if ((cold || dry) && (THING[key].tree || floodedCrop(key) || key === 'tea')) return false;
    const ranges = climate.filter(e => e.key === key);
    return !ranges.length || ranges.some(e => e.lo <= warm * 100 && warm * 100 <= e.hi);
  };
  const fields = FLORA.farm.filter(e => grows(e.key));
  const suited = trade.crops.filter(grows), crops = [...suited];
  for (let i = 0; i < 4; i++) crops.push(fields.length ? drawn_(fields, random()).key : 'greens');
  return { crops, suited, grain: ['rice', 'wheat', '薯'].find(grows) ?? 'greens' };
}

// The houses, a line each: the roofs it may have, the sign it has out, the
// stores it is filled from (catalogue.js), the towns that have one (or more:
// `*2`), who may be in, and what always is, its two chief things first.
const HOUSES = Object.fromEntries(rows(`
  home        tiles,thatch,thatch -         kitchen,ladies -                           父,母,farmer,woman,child,elder,兄,姐,弟,妹,婴,nurse bed,table,stove,柜,椅,jar,枕,锅,chest,篮,bench,盆,杯
  manor       tiles               -         study,ladies   city*2                      scholar,woman,仆,婢,孕,娘          bed,screen,椅,瓶,毯,book,镜,柜,zither,扇
  inn         tiles               酒肆      kitchen        city*2,village,town,harbour merchant,swordsman,beggar          table,bench,wine,table,bench,wine,stove,bed
  winehouse   tiles               酒楼      kitchen        city*2                      merchant,scholar,舞             table,wine,screen,table,wine,椅,琵
  smithy      tiles               hammer    -              city,village,town,fort      smith                              forge,anvil,hammer,charcoal,sword,plough
  shop        tiles               cloth     market         city*2,village              merchant,woman                     shelf,scales,cloth,table,teapot,bowl
  healer      tiles               medicine  -              city,village,fort           healer                             medicine,mortar,shelf,scales,bed,ginseng
  school      tiles               -         study          city,village,town           scholar,child,child                book,book,table,bench,mat,mat
  weaver      thatch              -         cloths         city                        woman,woman                        loom,loom,cloth,cloth
  barn        thatch              -         farm,tack      village                     cat,farmer                         hay,hay,hay,mill
  barracks    tiles               -         weapons        city*2                      soldier,soldier                    bed,bed,bed,bed,sword,chest
  armory      gilded              -         weapons        -                           disciple                           sword,sword,sword,chest,anvil
  cells       gilded              -         temple         -                           monk                               bed,bed,mat,mat,book
  library     gilded              -         study          -                           monk                               scripture,scripture,scripture,book,table
  den         thatch              -         weapons,cellar -                           bandit,bandit                      bed,wine,wine,chest,table
  silkhouse   tiles,thatch        -         cloths         -                           weaver,woman                       silkworm,silkworm,cocoon,silkworm,cocoon,silkworm
  reelery     tiles,thatch        -         -              -                           weaver                             silk,wheel,silk,cocoon,stove,silk
  dyeworks    tiles,thatch        -         -              city                        dyer                               dye,dye,dye,satin,satin
  pottery     tiles,thatch        -         -              -                           potter                             wheel,clayware,clayware,jar,pottery
  chinashop   tiles               porcelain -              city                        merchant                           porcelain,porcelain,pottery,bowl,table,porcelain
  brewery     tiles,thatch        酒坊      cellar         city,town                   brewer                             vat,yeast,vat,wine,stove,vat
  teahouse    tiles               茶坊      music          city*2,village,town         elder,merchant,scholar             table,teapot,bench,table,teapot,bench,zither
  roastery    tiles,thatch        -         -              -                           farmer                             stove,tea,stove,tea,creel
  papermill   tiles,thatch        -         -              -                           farmer                             pulp,pulp,paper,paper,stove
  inkshop     tiles               ink       -              city                        scholar                            ink,inkstone,writing_brush,paper,painting,table
  armoury     tiles               knife     weapons        city                        smith                              armour,helmet,spear,shield,halberd,knife
  mason       tiles,thatch        -         -              -                           smith                              statue,chisel,hammer,stele
  carpenter   tiles,thatch        -         -              city,town                   woodcutter                         timber,saw,axe,bench,timber,wheel
  boatyard    tiles,thatch        -         boats          harbour                     boatman                            boat,oar,oar,timber,saw
  fishhouse   tiles,thatch        -         boats          harbour                     fisher                             driedfish,creel,net,knife,driedfish
  saltern     tiles,thatch        -         -              -                           farmer                             salt,stove,salt,stove,charcoal
  granary     tiles,thatch        -         -              city,village                cat,farmer                         granary,granary,granary,scales
  kitchen     tiles               -         kitchen        city                        cook                               stove,stove,jar,bowl,knife,greens
  theatre     tiles               -         music          city*2                      actor,actor,actor                  drum,painting,zither,mat,mat,mat,satin
  study       tiles               -         study          city,village                scholar                            book,painting,zither,chessboard,writing_brush,inkstone
  mill        thatch              -         -              -                           farmer                             mill,granary,wheat
  hut         thatch              -         study          -                           hermit                             mat,book,teapot
  post        tiles               lantern   tack,kitchen   -                           courier,merchant                   bed,bed,table,bench,teapot,saddle
  tailor      tiles               衣        cloths         city,town                   裁                                 衣,satin,尺,衣,镜,cloth
  butcher     tiles,thatch        knife     -              city,village,town           屠                                 肉,肉,knife,桶,肉
  bakery      tiles,thatch        饼        -              city,village,town           cook                               stove,饼,糕,饼,糖,table
  noodles     tiles,thatch        面        kitchen        city,village,town,harbour   cook,child                         锅,面,table,bench,饺,醋,bench
  oilshop     tiles               油        -              city,town                   merchant                           油,油,碾,油,醋
  hatter      tiles               帽        -              city,town                   裁                                 帽,靴,鞋,帽,柜
  umbrellas   tiles               伞        -              city,town                   woman                              伞,扇,伞,扇,柜
  jeweller    tiles               珠        jewels         city                        merchant                           珠,jade,冠,镜,柜,珠
  bank        tiles               钱        -              city                        账                                 钱,算,柜,钱,scales,table
  pawnshop    tiles               钱        jewels,ladies  city,town                   账,beggar                          柜,瓶,衣,钱,sword,镜
  instruments tiles               琵        music          city                        乐                                 琵,笛,zither,drum,锣
  brothel     tiles               lantern   -              city                        舞,乐,scholar                      毯,琵,wine,镜,screen,bed
  gambling    tiles               lantern   -              city,harbour                swordsman,贩,beggar                table,钱,bench,wine,table,钱
  bathhouse   tiles               桶        -              city                        elder,仆                           盆,桶,jar,bench,盆,衣
  boxing      tiles               banner    -              city,village                拳,disciple,disciple               spear,毯,毯,drum,halberd,毯
  yamen       tiles               drum      -              city,town                   官,吏,捕                           table,鞭,drum,screen,book,chain
  gaol        tiles               -         -              city,fort                   prisoner,捕                        mat,chain,mat,chain,桶
  guild       tiles               banner    -              city,harbour                merchant,牙,胡                     算,table,椅,椅,scales,钱
  godhouse    tiles               censer    temple         city,village,town,harbour   香                                 incense,candle,幡,铃,mat
  fortune     tiles,thatch        幡        -              city,village                卜                                 符,table,铃,算,incense
  alchemist   tiles               瓶        alchemy        city                        daoist                             forge,丹,丹,medicine,瓶,符
  stables     thatch              -         tack           city,town,fort              仆,horse,horse                     trough,hay,saddle,鞭,hay
  arsenal     tiles               -         weapons        fort*2                      弓,哨                              弩,箭,炮,箭,弩,shield
  warehouse   tiles,thatch        -         market,cellar  harbour*3                   挑                                 筐,筐,袋,筐,袋,缆,筐
  sailmaker   tiles,thatch        缆        boats          harbour                     weaver                             帆,缆,帆,loom
  shipwright  tiles,thatch        -         -              harbour                     木                                 舟,timber,桅,saw,锚
  toolshed    thatch              -         farm           village                     佣                                 锄,镰,耙,plough,篮,袋
  henhouse    thatch              -         -              village                     hen,雏,hen                         窝,窝,蛋,窝,蛋
  birdshop    tiles               笼        -              city                        elder,child                        笼,笼,笼,笼
  cabin       shingle             -         hunt           -                           hunter                             hide,bed,stove,箭,肉,axe
  cookhouse   tiles               -         kitchen        city,fort                   cook                               stove,锅,勺,bowl,篮,盘,杯
  starroom    tiles               -         -              -                           scholar,daoist                     仪,尺,book,painting,仪
  ancestors   tiles               -         temple         city,village,town           耆,elder                           censer,candle,incense,screen
  cellar      tiles,thatch        酒窖      cellar         city,village                brewer                             vat,jar
  grocer      tiles               果        market,kitchen city,village,town           贾,厮                              shelf,scales
  armourer    tiles               shield    weapons        city                        smith,卫                           shelf,forge
  saddler     tiles,thatch        saddle    tack           city,village,town           工,horse                           hide
  cartwright  tiles,thatch        wheel     carts          city,village,town           木,车                              wheel,timber,saw
  drapers     tiles               satin     cloths         city,town                   贾,woman                           shelf,cloth
  embroidery  tiles               -         cloths,ladies  city                        weaver,妞                          loom,bench
  goldsmith   tiles               簪        jewels         city,town                   工,贾                              forge,柜
  furrier     tiles,thatch        裘        hunt           city,town                   hunter,贾                          hide,hide
  printer     tiles               paper     study          city,town                   工,scholar                         ink,paper,shelf
  musichall   tiles               drum      music          city,town                   乐,舞,actor                        screen,drum
  dicehouse   tiles,thatch        wine      games          city,village,town           贩,俗,beggar                       table,wine,钱,bench
  apothecary  tiles               medicine  alchemy        city,village,town           healer,掌                          medicine,mortar,shelf
  tacklehouse tiles,thatch        钩        boats          -                           fisher                             net,boat
  bower       tiles               -         ladies         city                        妾,婢                              screen,镜,bed
  treasury    tiles               -         palace,jewels  city                        卫,账                              chest,钱,gold
  tithe       thatch              -         farm           village                     吏,佣                              granary,袋
  minehouse   thatch              -         mine           -                           miner                              bed,stove
  court       tiles               -         palace         -                           -                                  -
  worship     tiles               -         temple         -                           -                                  -
  elixirs     tiles               -         temple,alchemy -                           -                                  -
  command     tiles               -         weapons        -                           -                                  -
  hall        tiles               -         -              -                           -                                  -
  pagoda      tiles               -         -              -                           -                                  -
  cloister    tiles               -         -              -                           -                                  -
  tower       tiles               -         -              -                           -                                  -
`).map(([kind, ...lists]) => {
  const [roof, sign, stock, towns, who, has] = lists.map(l => l === '-' ? [] : l.split(','));
  return [kind, { roof, sign: sign[0], stock, towns, who, has }];
}));
// What each kind of town may have.
const HOUSING = {};
for (const [kind, { towns }] of Object.entries(HOUSES)) for (const town of towns) {
  const [where, many = 1] = town.split('*');
  (HOUSING[where] ??= []).push(...Array(+many).fill(kind));
}

// What the towns of each country are built of: [walls, roofs].
const BUILT = {
  forest: ['logs', ['shingle', 'shingle', 'sod']], heights: ['masonry', ['slate', 'slate', 'sod']], loess: ['earth', ['sod', 'thatch']], south: ['wattle', ['thatch', 'thatch', 'tiles']],
};
