// What a village lives by. A trade is a chain, from what grows to what is
// sold, and each link of it is there to be seen: the mulberry in the field,
// the silkworms in their house, the vats by the stream and the cloth hung out
// to dry. `suits` tells how well a place would serve it.

const TRADES = {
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
  stone: {
    goods: 'statue', suits: e => e.high ? 1.8 : 0, crops: ['greens', 'chestnut'], yard: ['statue', 'boulder', 'stele', 'lion'], who: ['smith'],
    works: ['mason'],
  },
  timber: {
    goods: 'timber', suits: e => e.wood * 0.03 + (e.cold ? 1.5 : 0), crops: ['greens', 'wheat'], yard: ['timber', 'stump', 'timber'], who: ['woodcutter', 'woodcutter'],
    works: ['carpenter', 'carpenter'],
  },
  healing: {
    goods: 'medicine', suits: e => 1.1 + (e.high ? 0.3 : 0), crops: ['ginseng', 'peony', 'mugwort', 'chrysanthemum', 'ginger'], yard: ['medicine', 'mortar', 'medicine'], who: ['healer', 'nurse'],
    works: ['healer', 'healer'],
  },
};

// The villages that live by cloth, metal or food have no list of goods: the
// land they are on, their houses and their tools are here (matter.js), and
// what comes of them is made by the world (engine.js).
for (const [name, suits, crops, works, who, pens, yard] of rows(LIVINGS_)) {
  const ways = suits.split(';').map(way => way.split(':')).map(([worth, needs]) => [+worth, needs ? needs.split('&') : []]);
  const holds = (e, need) => {
    const [, not, key, than, n] = /^(!?)(\w+)([<>]?)(.*)$/.exec(need);
    return than ? (than === '>' ? e[key] > +n : e[key] < +n) : !e[key] === !!not;
  };
  const stands = yard === '-' ? [] : yard.split(','), ground = stands.find(s => s[0] === '_')?.slice(1);
  TRADES[name] = {
    made: true, goods: null, suits: e => Math.max(0, ...ways.filter(([, needs]) => needs.every(n => holds(e, n))).map(([worth]) => worth)),
    crops: crops.split(','), yard: stands.filter(s => s[0] !== '_'), ground, pans: ground === 'saltpan', who: who.split(','), works: works.split(','), pens: pens === '-' ? [] : pens.split(','),
  };
}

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
// `*2`), who may be in, and what always is, its two chief things first. What
// a house has of cloth, metal and food is not here: it is made (matter.js).
const HOUSES = Object.fromEntries(rows(`
  home        tiles,thatch,thatch -         kitchen,ladies -                           父,母,farmer,woman,child,elder,兄,姐,弟,妹,婴,nurse bed,table,柜,椅,chest,篮,bench,盆,杯
  manor       tiles               -         study,ladies   city*2                      scholar,woman,仆,婢,孕,娘              bed,screen,椅,瓶,book,柜,zither,扇
  inn         tiles               wine      kitchen        city*2,village,town,harbour merchant,swordsman,beggar          table,bench,wine,table,bench,wine,bed
  smithy      tiles               -         -              city,village,town,fort      smith                              -
  foundry     tiles               -         -              city,town                   smith                              -
  shop        tiles               -         market         city*2,village              merchant,woman                     shelf,scales,table,teapot
  healer      tiles               medicine  -              city,village,fort           healer                             medicine,shelf,scales,bed,ginseng
  school      tiles               -         study          city,village,town           scholar,child,child                book,book,table,bench,mat,mat
  weaver      thatch              -         -              city                        woman,woman                        -
  barn        thatch              -         farm,tack      village                     cat,farmer                         hay,hay,hay
  dairy       thatch              -         -              -                           shepherd                           -
  tofu        tiles,thatch        -         -              city,village,town           cook                               -
  sugar       thatch              -         -              -                           farmer                             -
  fruitery    thatch              -         -              -                           farmer,child                       -
  barracks    tiles               -         weapons        city*2                      soldier,soldier                    bed,bed,bed,bed,chest
  armory      gilded              -         weapons        -                           disciple                           chest
  cells       gilded              -         temple         -                           monk                               bed,bed,mat,mat,book
  library     gilded              -         study          -                           monk                               scripture,scripture,scripture,book,table
  den         thatch              -         weapons,cellar -                           bandit,bandit                      bed,wine,wine,chest,table
  silkhouse   tiles,thatch        -         -              -                           weaver,woman                       -
  reelery     tiles,thatch        -         -              -                           weaver                             wheel
  dyeworks    tiles,thatch        -         -              city                        dyer                               -
  pottery     tiles,thatch        -         -              city,town                   potter                             wheel,clayware,clayware,pottery
  chinashop   tiles               porcelain -              city                        merchant                           porcelain,porcelain,pottery,table,porcelain
  brewery     tiles,thatch        wine      cellar         city,town                   brewer                             vat,vat,wine,vat
  teahouse    tiles               tea       music          city*2,village,town         elder,merchant,scholar             table,teapot,bench,table,teapot,bench,zither
  roastery    tiles,thatch        -         -              -                           farmer                             tea,tea,creel
  papermill   tiles,thatch        -         -              -                           farmer                             pulp,pulp,paper,paper
  inkshop     tiles               ink       -              city                        scholar                            ink,inkstone,writing_brush,paper,painting,table
  armoury     tiles               -         weapons        city                        smith                              shield
  mason       tiles,thatch        -         -              city                        smith                              statue,stele
  carpenter   tiles,thatch        -         -              city,town                   woodcutter                         timber,bench,timber,wheel
  boatyard    tiles,thatch        -         boats          harbour                     boatman                            boat,oar,oar,timber
  fishhouse   tiles,thatch        -         boats          harbour                     fisher                             creel
  saltern     tiles,thatch        -         -              -                           farmer                             -
  granary     tiles,thatch        -         -              city,village                cat,farmer                         scales
  kitchen     tiles               -         kitchen        city                        cook                               -
  theatre     tiles               -         music          city*2                      actor,actor,actor                  drum,painting,zither,mat,mat,mat
  study       tiles               -         study          city,village                scholar                            book,painting,zither,chessboard,writing_brush,inkstone
  mill        thatch              -         -              -                           farmer                             -
  hut         thatch              -         study          -                           hermit                             mat,book,teapot
  post        tiles               lantern   tack,kitchen   -                           courier,merchant                   bed,bed,table,bench,teapot,saddle
  tailor      tiles               -         -              city,town                   裁                                  尺
  butcher     tiles,thatch        -         -              city,village,town           屠                                  桶
  bakery      tiles,thatch        -         -              city,village,town           cook                               table
  noodles     tiles,thatch        -         kitchen        city,village,town,harbour   cook,child                         table,bench,bench
  oilshop     tiles               -         -              city,town                   merchant                           -
  hatter      tiles               -         -              city,town                   裁                                  柜
  umbrellas   tiles               伞         -              city,town                   woman                              伞,扇,伞,扇,柜
  jeweller    tiles               珠         jewels         city                        merchant                           珠,jade,柜,珠
  bank        tiles               -         -              city                        账                                  算,柜,scales,table
  pawnshop    tiles               -         jewels,ladies  city,town                   账,beggar                           柜,瓶
  instruments tiles               琵         music          city                        乐                                  琵,笛,zither,drum
  brothel     tiles               lantern   -              city                        舞,乐,scholar                        琵,wine,screen,bed
  gambling    tiles               lantern   -              city,harbour                swordsman,贩,beggar                 table,bench,wine,table
  bathhouse   tiles               桶         -              city                        elder,仆                            盆,桶,bench,盆
  boxing      tiles               -         -              city,village                拳,disciple,disciple                drum
  yamen       tiles               drum      -              city,town                   官,吏,捕                              table,鞭,drum,screen,book
  gaol        tiles               -         -              city,fort                   prisoner,捕                         mat,mat,桶
  guild       tiles               -         -              city,harbour                merchant,牙,胡                       算,table,椅,椅,scales
  godhouse    tiles               -         temple         city,village,town,harbour   香                                  incense,candle,mat
  fortune     tiles,thatch        -         -              city,village                卜                                  符,table,算,incense
  alchemist   tiles               瓶         alchemy        city                        daoist                             丹,丹,medicine,瓶,符
  stables     thatch              -         tack           city,town,fort              仆,horse,horse                      trough,hay,saddle,鞭,hay
  arsenal     tiles               -         weapons        fort*2                      弓,哨                                弩,箭,箭,弩,shield
  warehouse   tiles,thatch        -         market,cellar  harbour*3                   挑                                  筐,筐,筐,筐
  sailmaker   tiles,thatch        -         boats          harbour                     weaver                             -
  shipwright  tiles,thatch        -         -              harbour                     木                                  舟,timber,桅
  toolshed    thatch              -         farm           village                     佣                                  篮
  henhouse    thatch              -         -              village                     hen,雏,hen                          窝,窝,窝
  birdshop    tiles               笼         -              city                        elder,child                        笼,笼,笼,笼
  cabin       shingle             -         hunt           -                           hunter                             hide,bed,箭
  cookhouse   tiles               -         kitchen        city,fort                   cook                               篮,盘,杯
  starroom    tiles               -         -              -                           scholar,daoist                     仪,尺,book,painting,仪
  ancestors   tiles               -         temple         city,village,town           耆,elder                            candle,incense,screen
  cellar      tiles,thatch        -         cellar         city,village                brewer                             vat
  grocer      tiles               -         market,kitchen city,village,town           贾,厮                                shelf,scales
  armourer    tiles               shield    weapons        city                        smith,卫                            shelf
  saddler     tiles,thatch        saddle    tack           city,village,town           工,horse                            hide
  cartwright  tiles,thatch        wheel     carts          city,village,town           木,车                                wheel,timber
  drapers     tiles               -         -              city,town                   贾,woman                            shelf
  embroidery  tiles               -         ladies         city                        weaver,妞                           bench
  goldsmith   tiles               -         jewels         city,town                   工,贾                                柜
  furrier     tiles,thatch        -         hunt           city,town                   hunter,贾                           hide,hide
  printer     tiles               paper     study          city,town                   工,scholar                          ink,paper,shelf
  musichall   tiles               drum      music          city,town                   乐,舞,actor                          screen,drum
  dicehouse   tiles,thatch        wine      games          city,village,town           贩,俗,beggar                         table,wine,bench
  apothecary  tiles               medicine  alchemy        city,village,town           healer,掌                           medicine,shelf
  tacklehouse tiles,thatch        -         boats          -                           fisher                             boat
  bower       tiles               -         ladies         city                        妾,婢                                screen,bed
  treasury    tiles               -         palace,jewels  city                        卫,账                                chest
  tithe       thatch              -         farm           village                     吏,佣                                -
  minehouse   thatch              -         mine           -                           miner                              bed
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
