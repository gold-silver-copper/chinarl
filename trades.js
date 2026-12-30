// What a village lives by: what it sows for it, the houses where it is worked,
// and what stands in its yard. What is made there is not said here: that follows
// from what grows and lies about (lives.js). `suits` tells how well a place would
// serve it.

const TRADES = {
  silk: {
    goods: 'satin', suits: e => e.warm > 0.42 && e.wet ? 3 : 0, crops: ['mulberry', 'mulberry', 'mulberry', 'rice'], yard: ['绢', 'dye', '绢'], who: ['weaver', 'dyer', 'weaver'],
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
    goods: '茶叶', suits: e => (e.high ? 1.5 : 0) + (e.warm > 0.45 ? 1.4 : 0), crops: ['tea', 'tea', 'tea'], yard: ['tea', 'creel', 'tea'], who: ['woman', 'farmer'],
    works: ['teahouse', 'roastery'],
  },
  paper: {
    goods: 'paper', suits: e => e.bamboo * 0.1 + 0.8, crops: ['hemp', 'hemp', 'bamboo'], yard: ['paper', '桶', 'paper'], who: ['scholar', 'weaver'],
    works: ['papermill', 'inkshop', 'school'],
  },
  iron: {
    goods: 'plough', suits: e => e.high ? 2 : 0, crops: ['millet', 'greens'], yard: ['charcoal', '生铁', 'plough', 'anvil'], who: ['smith', 'miner'],
    works: ['minehouse', 'smithy', 'armourer'],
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
    goods: '海盐', suits: e => e.sea ? 3.8 : 0, crops: ['greens'], pans: true, yard: ['海盐', 'charcoal'], who: ['farmer', 'farmer'],
    works: ['saltern'],
  },
  herding: {
    goods: 'cheese', suits: e => e.dry ? 5 : e.cold ? 1.2 : 0, crops: ['millet', 'hemp'], yard: ['hide', 'cheese', 'saddle'], who: ['shepherd', 'shepherd'],
    works: ['barn', 'furrier'],
  },
  healing: {
    goods: 'medicine', suits: e => 1.1 + (e.high ? 0.3 : 0), crops: ['ginseng', 'peony', 'mugwort', 'chrysanthemum', 'ginger'], yard: ['medicine', 'mortar', 'medicine'], who: ['healer', 'nurse'],
    works: ['healer', 'healer'],
  },
  orchard: {
    goods: '果子', suits: e => 1.2, crops: ['pear', 'persimmon', 'tangerine', 'jujube', 'apricot', 'lychee'], yard: ['hive', 'creel', 'hive'], who: ['farmer', 'child'],
    works: ['barn', 'grocer'],
  },
  cloth: {
    goods: 'cloth', suits: e => (e.warm > 0.3 ? 1.6 : 0.8) - (e.dry ? 0.5 : 0), crops: ['hemp', '苎', 'cotton', '蓝', 'safflower', 'hemp'], yard: ['麻布', 'dye', '麻布'], who: ['weaver', 'dyer', 'woman'],
    works: ['tailor', 'dyeworks', 'weaver'],
  },
  bronze: {
    goods: '铜镜', suits: e => e.high ? 1.9 : 0, crops: ['millet', 'beans'], yard: ['红铜', 'charcoal', '模子', '红铜'], who: ['smith', 'miner'],
    works: ['minehouse', 'goldsmith', 'foundry'],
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

// Which village lives by what, so that all together are suited best: the Hungarian
// method. Each trade goes to one village, and to a second only when there are
// more villages than trades.
function matchTrades(facts) {
  const names = Object.keys(TRADES), many = names.length * Math.ceil(facts.length / names.length);
  const cost = facts.map(f => { const fit = names.map(n => TRADES[n].suits(f)); return Array.from({ length: many }, (_, j) => Math.floor(j / names.length) - fit[j % names.length]); });
  // (All are counted from 1; 0 is nobody.)
  const u = Array(facts.length + 1).fill(0), v = Array(many + 1).fill(0), who = Array(many + 1).fill(0), from = Array(many + 1).fill(0);
  for (let i = 1; i <= facts.length; i++) {
    const least = Array(many + 1).fill(Infinity), used = Array(many + 1).fill(false);
    let j = 0;
    who[0] = i;
    do {
      used[j] = true;
      let step = Infinity, next = 0;
      for (let k = 1; k <= many; k++) {
        if (used[k]) continue;
        const c = cost[who[j] - 1][k - 1] - u[who[j]] - v[k];
        if (c < least[k]) [least[k], from[k]] = [c, j];
        if (least[k] < step) [step, next] = [least[k], k];
      }
      for (let k = 0; k <= many; k++) used[k] ? (u[who[k]] += step, v[k] -= step) : least[k] -= step;
      j = next;
    } while (who[j]);
    for (; j; j = from[j]) who[j] = who[from[j]];
  }
  const out = [];
  for (let k = 1; k <= many; k++) if (who[k]) out[who[k] - 1] = names[(k - 1) % names.length];
  return out;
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
  return { crops, suited, grain: ['rice', 'wheat', 'millet'].find(grows) ?? 'greens' };
}

// The houses, a line each: the roofs it may have, the sign it has out, the
// stores it is filled from (catalogue.js), the towns that have one (or more:
// `*2`), who may be in, what always is, its two chief things first, and what its
// people ask of the world (lives.js): `=` a work that they do, so many things of
// it, `?` a kind of thing that they have, `+` how rich they are at least, and `~`
// whom things are for there.
const HOUSES = Object.fromEntries(rows(`
  home        tiles,thatch,thatch -         -              -                           父,母,farmer,woman,child,elder,兄,姐,弟,妹,婴,nurse stove,bed,table,chest,柜,bench,椅,盆,?cooked,?bedding,?cookware,?staple,?wear*2,?crock.bowl,?kept,?linen,?household,?dressing,?chopsticks
  manor       tiles               -         -              city*2                      scholar,woman,仆,婢,孕,娘          bed,screen,太师椅,几,瓶,八仙桌,柜,zither,+3,?lacquerware,?dressing,?chinaware,?wear*2,?card,?jadeware,?jewel,?mirror,?bedding,?curtain,?comfort,?ware,?crock.vase,?crock.teabowl,?crock.bowl
  inn         tiles               酒旗      -              city*2,village,town,harbour merchant,swordsman,beggar          stove,table,bench,table,bench,bed,鏊子,?wine*3,?cooked*4,?staple,?kept,?crock.bowl,?chopsticks,?cookware,?comfort,?flagon
  tavern      tiles               酒旗      -              city                        merchant,scholar,舞                stove,table,bench,table,bench,screen,+3,?wine*4,?cooked*3,?crock.bottle,?crock.bowl*2,?flagon
  smithy      tiles               -         -              city,village,town,fort      smith                              forge,anvil,hammer,=锻*4,=炼,?ingot,?fuel
  foundry     tiles               -         -              city                        工,smith                           forge,模子,坩埚,=铸*4,=熔,?ingot.copper,?fuel
  shop        tiles               -         -              city*2,village              merchant,woman                     shelf,scales,table,teapot,?ware*8
  healer      tiles               medicine  -              city,village,fort           healer                             mortar,shelf,砧板,bed,scales,?drug*4,=铡*2,=研*2,=合,?decoction,?needlestone,?book.medical,?writing.prescription,?crock.medicine
  school      tiles               -         -              city,village,town           scholar,child,child                book,book,table,bench,mat,mat,+2,~scholar,?book,?brush,?writing.exam,?hat
  weaver      thatch              -         -              city                        weaver,woman                       loom,纺车,bench,=织*4,=绩,=纺,?yarn
  barn        thatch              -         -              village                     farmer,cat                         mill,mortar,hay,hay,mat,?basket.rice,?pole,?tool.~farm*2,?kept*2,?straw,?grain,?paddy
  barracks    tiles               -         weapons        city*2                      soldier,soldier                    bed,bed,bed,bed,chest,~soldier,?weapon*2,?armour,?garment.robe.~soldier,?hat,?writing.pass,?woundpowder,?helmet
  armory      gilded              -         weapons        -                           disciple                           chest,shelf,?weapon*5,?armour
  cells       gilded              -         temple         -                           monk                               stove,bed,mat,bed,mat,book,?garment.robe.~monk,?cooked*2,?crock.bowl,?staff,?staple,?rosary,?tea
  library     gilded              -         -              -                           monk                               scripture,scripture,scripture,book,table
  den         thatch              -         weapons        -                           bandit,bandit                      bed,chest,table,?wine*2,?weapon*2,?meat.roast,?ware*2,?jewel,?flagon
  silkhouse   tiles,thatch        -         -              -                           weaver,woman                       silkworm,silkworm,mat,=养*4,?basket
  reelery     tiles,thatch        -         -              -                           weaver                             缫车,stove,缫车,=缫*2,=练,=煮,?cocoon*2
  dyeworks    tiles,thatch        -         -              city                        dyer                               dye,dye,盆,dye,=染*4,=浸,=漂,=沤,?shade*2
  pottery     tiles,thatch        -         -              city,town,village           potter                             kiln,potwheel,writing_brush,clayware,jar,=拉,=烧*7,=捏,?glaze
  chinashop   tiles               porcelain -              city                        merchant                           shelf,table,porcelain,shelf,?chinaware*6,?crock.vase*2,?crock.plate,?crock.bowl,?crock.teabowl,?clayfigure
  brewery     tiles,thatch        wine      -              city,town                   brewer                             瓮,vat,榨,甑,mat,瓮,=酿*4,=压*2,=澄,=藏,=浸,=馏,?starter,?grain*2,?lees,?crock.winejar
  teahouse    tiles               tea       -              city*2,village,town         elder,merchant,scholar             table,teapot,bench,table,汤瓶,bench,蒸笼,~tea,=点*3,?music,?crock.teabowl*4,?tea,?teawhisk,?cake,?snack,?bread,?nut,?fruit
  roastery    tiles,thatch        -         -              -                           farmer                             茶焙,甑,stove,碾,creel,~tea,=焙*3,=蒸*3,=碾,?tea.bud
  papermill   tiles,thatch        -         -              city,village                farmer                             mortar,竹帘,桶,竹帘,=抄*7,?oilpaper
  inkshop     tiles               ink       -              city                        scholar                            模子,ink,shelf,writing_brush,table,=压*2,?brush*2,?inkstone*2,?notepaper*2,?paperweight,?sealpaste,?rubbing,?painting
  armoury     tiles               -         weapons        city                        smith                              shelf,chest,?arms*7
  mason       tiles,thatch        -         -              -                           smith                              chisel,statue,stele,hammer,=凿*5
  basketry    thatch              -         -              city,town,village           elder,nurse                        柴刀,mat,bench,=编*5,=削*2,=糊*2,?rope
  carpenter   tiles,thatch        -         -              city,town,village           木,woodcutter                      saw,timber,axe,chisel,桶,=锯*7,=雕*2,=造,=涂*2
  boatyard    tiles,thatch        -         boats          harbour                     boatman                            boat,saw,timber,?boatgear*3,?pole.punt,~boat,?oilcloth,?rope
  fishhouse   tiles,thatch        -         boats          harbour                     fisher                             砧板,mat,瓮,creel,~boat,=晒*2,=腌*2,?basket.hand,?net,?fish,?tool.fishhook
  saltern     tiles,thatch        -         -              -                           farmer                             stove,stove,~boat,?salt.sea*3,?brine,?fuel,?porridge
  granary     tiles,thatch        -         -              city,village                cat,farmer                         granary,granary,scales,granary,?grain*2,?paddy*2,?pulse,?sack
  kitchen     tiles               -         kitchen        city                        cook                               stove,砧板,stove,蒸笼,鏊子,?cooked*5,?kept*2,?crockery*2,?cookware*2
  theatre     tiles               -         -              city*2                      actor,actor,actor                  painting,zither,mat,mat,mat,drum,?gong,?curtain,?garment
  study       tiles               -         -              city,village                scholar                            书桌,book,书柜,painting,zither,chessboard,writing_brush,inkstone,~scholar,?scroll.hanging,?notepaper,?rubbing,?penrack,?book,?crock.waterpot,?gamestones,?crock.vase,?garment.robe.~scholar,?hat,?comfort
  mill        thatch              -         -              -                           farmer                             mill,mortar,盆,granary,=磨*3,=舂*2,?grain.wheat
  hut         thatch              -         -              -                           hermit                             stove,mat,book,teapot,?soup,?porridge,?garment,?drug,?veg,?crockery,?drink
  post        tiles               lantern   -              -                           courier,merchant                   stove,bed,table,bed,bench,teapot,saddle,?ration*2,?cooked,?bridle,?staple,?wine
  tailor      tiles               -         -              city,town                   裁                                 剪刀,尺,table,shelf,=缝*6,=裁,?cloth*2
  butcher     tiles,thatch        -         -              city,village,town           屠                                 砧板,瓮,桶,=宰*3,=剥*2,=腌*2,=切,?tool.knife
  bakery      tiles,thatch        -         -              city,village,town           cook                               stove,蒸笼,鏊子,table,=蒸*3,=烙*2,=炸
  noodles     tiles,thatch        -         -              city,village,town,harbour   cook,child                         stove,mat,table,bench,bench,=煮*3,=晒,?vinegar
  oilshop     tiles,thatch        -         -              city,town                   merchant                           榨,scales,碾,shelf,=榨*3,?soysauce,?vinegar,?seed
  hatter      tiles               -         -              city,town                   裁                                 剪刀,柜,shelf,=缝*2,?hat*2,?hat.conical,?clogs,?shoe*2,?boot.leather,?belt.leather
  umbrellas   tiles               伞        -              city,town                   woman                              shelf,柜,shelf,?umbrella*4,?fan*2,?fanleaf,?toy.kite
  jeweller    tiles               珠        -              city                        merchant                           解玉砂,柜,shelf,珠,=琢*4,?jadeware*2,?pearl,?coral,+3,?jewel*3,?mirror
  bank        tiles               -         -              city                        账                                 柜,算,scales,table,+3,?writing.accounts,?papernote,?coin,?ingot.silver*2,?ingot.gold
  pawnshop    tiles               -         -              city,town                   账,beggar                          柜,shelf,瓶,+2,?writing.pawn,?coin,?wear*2,?jadeware,?mirror,?weapon
  instruments tiles               琵        -              city                        乐                                 shelf,zither,琵,drum,?music*5,?ocarina,?drum,?gong,?cymbals,?string,?handbell
  brothel     tiles               lantern   -              city                        舞,乐,scholar                      榻,screen,琵,+3,?rug,?wine,?mirror,?curtain,?garment*2,?jewel,?cup
  gambling    tiles               lantern   -              city,harbour                swordsman,贩,beggar                table,bench,table,?playingcards,?coin,?wine
  bathhouse   tiles               桶        -              city                        elder,仆                           盆,桶,盆,bench,?linen*3,?crock.vat
  boxing      tiles               -         -              city,village                拳,disciple,disciple               drum,棍,?weapon*3,?rug*2
  yamen       tiles               drum      -              city,town                   官,吏,捕                           书桌,鞭,drum,screen,book,~official,+2,?writing.plaint,?book.register,?writing.official,?writing.patent,?courttablet,?seal,?hat.~official,?garment.robe.~official,?tool.chain
  gaol        tiles               -         -              city,fort                   prisoner,捕                        mat,chain,mat,chain,桶
  guild       tiles               banner    -              city,harbour                merchant,牙,胡                     算,table,椅,椅,scales,?licence,?writing.accounts,?writing.map,?coin,?ware*4
  godhouse    tiles               censer    temple         city,village,town,harbour   香                                 incense,candle,mat,~temple,?clayfigure.gilded,?papermoney,?streamer,?handbell,?cake
  fortune     tiles,thatch        -         -              city,village                卜                                 table,算,incense,?talisman*2,?almanac,?streamer,?handbell
  alchemist   tiles               瓶        alchemy        city                        daoist                             forge,坩埚,丹,瓶,shelf,?sulphur,?saltpetre,?elixir,符,~daoist,=炼*2,?ding
  stables     thatch              -         -              city,town,fort              仆,horse,horse                     trough,hay,saddle,鞭,hay,~steppe,?cart,?bridle,?whip,?tool.stirrup,?tool.bit
  arsenal     tiles               -         weapons        fort*2                      弓,哨                              shelf,炮,chest,弩,箭,shield,~soldier,?weapon.bow,?quiver,?sinew,?armour
  warehouse   tiles,thatch        -         -              harbour*3                   挑                                 筐,筐,shelf,筐,?ware*7,?tub,?sack
  sailmaker   tiles,thatch        -         -              harbour                     weaver                             剪刀,loom,纺车,shuttle,桶,~boat,=涂*2,=搓*2,=结,?sail*2
  shipwright  tiles,thatch        -         -              harbour                     木                                 boat,timber,saw,桅,?boatgear*2,~boat,?tool.anchor,?rope,?tool.nail
  toolshed    thatch              -         -              village                     佣                                 chest,篮,?tool.~farm*5,?sack,?rope,?basket
  henhouse    thatch              -         -              village                     hen,雏,hen                         窝,窝,窝,?egg*2
  birdshop    tiles               笼        -              city                        elder,child                        笼,笼,shelf,笼
  cabin       shingle             -         hunt           -                           hunter                             stove,hide,bed,箭,mat,瓮,?meat.venison,?staple,=晒,=腌,?garment,?tool.chopper
  cookhouse   tiles               -         kitchen        city,fort                   cook                               stove,mill,蒸笼,bowl,?meal,?cooked*3,?cookware*2,?kept*2,?chopsticks
  starroom    tiles               -         -              -                           scholar,daoist                     仪,尺,book,painting
  ancestors   tiles               -         temple         city,village,town           耆,elder                           供桌,candle,incense,~temple,?tablet*2,?papermoney,+3,?ding,?fruit,?cake,?curtain,?wine.malted
  cellar      tiles,thatch        -         -              city,village                brewer                             瓮,酱缸,vat,=腌*2,=发酵*3,=酿,=藏
  sweetshop   tiles               -         -              city,town                   贾,child                           stove,盆,罐子,table,=熬*3,=渍*2,=泡,?honey,?fruit.dried,=调
  grocer      tiles               -         kitchen        city,village,town           贾,厮                              shelf,scales,罐子,=渍*2,?basket.wicker,?veg,?fruit*2,?kept*4
  armourer    tiles               shield    -              city                        smith,卫                           forge,anvil,shelf,~soldier,=锻*2,?armour*2,?helmet,?weapon
  saddler     tiles,thatch        saddle    -              city,village,town           工,horse                           剪刀,盆,saddle,~steppe,=纳*4,=鞣,?lime,?hide,?tool.stirrup,?tool.bit
  cartwright  tiles,thatch        wheel     -              city,village,town           木,车                              wheel,timber,saw,=锯*2,?cart*4,?tool.nail
  drapers     tiles               -         -              city,town                   贾,woman                           shelf,尺,+2,?shade*4,?cloth*3,?thread
  embroidery  tiles               -         -              city                        weaver,妞                          绷子,剪刀,bench,+3,~bride,=绣*2,=缝*3,?thread,?cloth.satin
  goldsmith   tiles               -         -              city,town                   工,贾                              forge,anvil,柜,坩埚,=打*5,?ingot.silver
  furrier     tiles,thatch        -         hunt           city,town                   hunter,贾                          剪刀,hide,盆,=缝,=纳*2,?garment.fur*2,?felt,?boot
  printer     tiles               paper     -              city,town                   工,scholar                         印版,ink,shelf,印版,=印*5,?pigment,?book.academy,?writing.gazette,?papernote
  musichall   tiles               drum      -              city,town                   乐,舞,actor                        screen,drum,?music*2,?gong,?garment,?rug
  dicehouse   tiles,thatch        wine      games          city,village,town           贩,俗,beggar                       table,bench,?playingcards,?coin,?wine*2
  apothecary  tiles               medicine  alchemy        city,village,town           healer,掌                          mortar,shelf,砧板,shelf,?drug*6,=研*2,=合*2,?plaster,?book.herbal,?moxa,?crock.medicine,?honey,?wax
  tacklehouse tiles,thatch        -         boats          -                           fisher                             shuttle,boat,纺车,mat,~boat,=结,=搓,=晒*2,?tool.fishhook,?tool.anchor
  bower       tiles               -         -              city                        妾,婢                              screen,榻,+3,~bride,?crock.powderbox,?cosmetic*2,?dressing,?comfort,?mirror,?jewel*2,?garment*2,?curtain,?shoe,?bolster,?toy.embroidered,?purse
  treasury    tiles               -         -              city                        卫,账                              chest,chest,+4,?ingot.gold*2,?ingot.silver*2,?jadeware*2,?pearl,?coin,?cloth.brocade*2
  tithe       thatch              -         -              village                     吏,佣                              granary,筐,?grain*2,?pulse,?cloth.plant,?sack
  minehouse   thatch              -         mine           -                           miner                              stove,bed,forge,=炼*3,?tool*2,?ration,?staple,?garment.coarse
  court       tiles               -         -              -                           -                                  +4,~court,~king,~official,?garment.robe.~king,?writing.edict,?writing.memorial,?garment,?jewel.~court,?curtain*2,?chinaware.ru,?chinaware,?crock.vase,?jadeware.royalseal,?jadeware,?courttablet,?ding,?cup,?tea.cake
  worship     tiles               -         temple         -                           monk                               ~temple,?rosary,?music.woodfish,?scripture,?streamer,?crock.vase,?comfort,?fruit,?cake,?handbell,?tea
  elixirs     tiles               -         temple,alchemy -                           daoist                             ?talisman*2,?ding,?garment.robe.~daoist,?handbell,?elixir,?quicksilver
  command     tiles               -         weapons        -                           general                            ?armour,?writing.dispatch,?book.war,?banner
  hall        tiles               -         -              -                           -                                  +2,?garment
  pagoda      tiles               -         -              -                           -                                  ?streamer
  cloister    tiles               -         -              -                           monk                               stove,mortar,?cooked*4,?garment.robe.~monk*4,?garment,?crockery*3,?veg*2,?curd*2,?pickle*2,?writing.ordination,?drink
  tower       tiles               -         -              -                           soldier                            ~soldier,?weapon,?writing.pass
`).map(([kind, ...lists]) => {
  const [roof, sign, stock, towns, who, has] = lists.map(l => l === '-' ? [] : l.split(','));
  const asks = one => '?=+~'.includes(one[0]);
  return [kind, { roof, sign: sign[0], stock, towns, who, has: has.filter(h => !asks(h)), wants: has.filter(asks) }];
}));
// What a house is called by whoever stands in it, where it has a name.
const CALLED = { inn: ['酒肆', 'Wine Shop'], tavern: ['酒楼', 'Wine House'], brewery: ['酒坊', 'Winery'], cellar: ['酒窖', 'Wine Cellar'], teahouse: ['茶坊', 'Teahouse'] };
// Whose a home is: who lives there, what more stands in it, and what they ask
// for besides what everybody does.
const CALLINGS = Object.fromEntries(rows(`
  farmer    farmer     jar                 ?tool.~farm,?kept
  weaver    weaver     纺车                ?yarn,?cloth.plant
  fisher    fisher     creel               ?net,?fish
  hunter    hunter     箭                  ?meat.venison,?garment.fur
  scholar   scholar    book,writing_brush  ?garment.robe.~scholar,~scholar
  brewer    brewer     瓮                  ?wine,?starter
  smith     smith      hammer              ?tool,?fuel
  potter    potter     potwheel            ?crock,?clayfigure
  shepherd  shepherd   saddle              ?dairy,?felt,~steppe
  tea       woman      teapot              ?tea,?crock.teabowl
  woodman   woodcutter axe                 ?tool.chopper,?basket
  salter    farmer     瓮                  ?salt,?pickle
  healer    healer     mortar              ?drug,?pill
  trader    merchant   scales              ?coin,?cloth
  soldier   soldier    shield              ?weapon,?ration,~soldier
  player    乐         笛                  ?wine,?garment
  devout    nurse      incense             ?fruit,?cake
`).map(([name, who, has, wants]) => [name, { who, has: has.split(','), wants: wants.split(',') }]));
const CALLING_OF = { silk: 'weaver', cloth: 'weaver', pottery: 'potter', wine: 'brewer', tea: 'tea', paper: 'scholar', iron: 'smith', bronze: 'smith', stone: 'smith', timber: 'woodman', fishing: 'fisher', salt: 'salter', herding: 'shepherd', healing: 'healer', orchard: 'farmer' };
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
