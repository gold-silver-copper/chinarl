// What a village lives by. A trade is a chain, from what grows to what is
// sold, and each link of it is there to be seen: the mulberry in the field,
// the silkworms in their house, the vats by the stream and the cloth hung out
// to dry. `suits` tells how well a place would serve it.

const TRADES = {
  silk: {
    suits: e => e.warm > 0.42 && e.wet ? 3 : 0, crops: ['mulberry', 'mulberry', 'mulberry', 'rice'], yard: ['satin', 'dye', 'satin'], who: ['weaver', 'dyer', 'weaver'],
    works: ['silkhouse', 'reelery', 'weaver', 'dyeworks'],
  },
  pottery: {
    suits: e => e.clay * 0.1 + 1, crops: ['wheat', 'greens', 'beans'], yard: ['clayware', 'kiln', 'pottery', 'clayware'], ground: 'clay', who: ['potter', 'potter'],
    works: ['pottery', 'chinashop'],
  },
  wine: {
    suits: e => e.warm > 0.3 ? 1.5 : 0.5, crops: ['rice', 'millet', 'rice'], yard: ['vat', 'yeast', 'vat'], who: ['brewer', 'brewer'],
    works: ['brewery', 'inn', 'inn'],
  },
  tea: {
    suits: e => (e.high ? 1.5 : 0) + (e.warm > 0.45 ? 1.4 : 0), crops: ['tea', 'tea', 'tea'], yard: ['tea', 'creel', 'tea'], who: ['woman', 'farmer'],
    works: ['teahouse', 'roastery'],
  },
  paper: {
    suits: e => e.bamboo * 0.1 + 0.8, crops: ['hemp', 'hemp', 'bamboo'], yard: ['paper', 'pulp', 'paper'], who: ['scholar', 'weaver'],
    works: ['papermill', 'inkshop', 'school'],
  },
  iron: {
    suits: e => e.high ? 2 : 0, crops: ['millet', 'greens'], yard: ['charcoal', 'iron', 'plough', 'anvil'], who: ['smith', 'miner'],
    works: ['smithy', 'smithy', 'armoury'],
  },
  stone: {
    suits: e => e.high ? 1.8 : 0, crops: ['greens', 'chestnut'], yard: ['statue', 'boulder', 'stele', 'lion'], who: ['smith'],
    works: ['mason'],
  },
  timber: {
    suits: e => e.wood * 0.03 + (e.cold ? 1.5 : 0), crops: ['greens', 'wheat'], yard: ['timber', 'stump', 'timber'], who: ['woodcutter', 'woodcutter'],
    works: ['carpenter', 'carpenter'],
  },
  fishing: {
    suits: e => e.sea ? 4 : e.water > 60 ? 1.6 : 0, crops: ['greens', 'beans'], yard: ['driedfish', 'net', 'creel', 'driedfish'], ground: 'sand', who: ['fisher', 'fisher', 'boatman'],
    works: ['boatyard', 'fishhouse'],
  },
  salt: {
    suits: e => e.sea ? 3.8 : 0, crops: ['greens'], pans: true, yard: ['salt', 'charcoal'], who: ['farmer', 'farmer'],
    works: ['saltern'],
  },
  herding: {
    suits: e => e.dry ? 5 : e.cold ? 1.2 : 0, crops: ['millet', 'hemp'], yard: ['hide', 'cheese', 'saddle'], who: ['shepherd', 'shepherd'],
    works: ['barn'],
  },
  healing: {
    suits: e => 1.1 + (e.high ? 0.3 : 0), crops: ['ginseng', 'peony', 'mugwort', 'chrysanthemum', 'ginger'], yard: ['medicine', 'mortar', 'medicine'], who: ['healer', 'nurse'],
    works: ['healer', 'healer'],
  },
  orchard: {
    suits: e => 1.2, crops: ['pear', 'persimmon', 'tangerine', 'jujube', 'apricot', 'lychee'], yard: ['hive', 'creel', 'hive'], who: ['farmer', 'child'],
    works: ['barn'],
  },
};

// The houses, a line each: the roofs it may have, the sign it has out, the
// stores it is filled from (catalogue.js), who may be in, and what always is,
// its two chief things first.
const HOUSES = Object.fromEntries(rows(`
  home        tiles,thatch,thatch -         kitchen,ladies 父,母,farmer,woman,child,elder,兄,姐,弟,妹,婴,nurse bed,table,stove,柜,椅,jar,枕,锅,chest,篮,bench,盆,杯
  manor       tiles               -         study,ladies   scholar,woman,仆,婢,孕,娘          bed,screen,椅,瓶,毯,book,镜,柜,zither,扇
  inn         tiles               wine      kitchen        merchant,swordsman,beggar          table,bench,wine,table,bench,wine,stove,bed
  smithy      tiles               hammer    -              smith                              forge,anvil,hammer,charcoal,sword,plough
  shop        tiles               cloth     market         merchant,woman                     shelf,scales,cloth,table,teapot,bowl
  healer      tiles               medicine  -              healer                             medicine,mortar,shelf,scales,bed,ginseng
  school      tiles               -         study          scholar,child,child                book,book,table,bench,mat,mat
  weaver      thatch              -         cloths         woman,woman                        loom,loom,cloth,cloth
  barn        thatch              -         farm,tack      cat,farmer                         hay,hay,hay,mill
  barracks    tiles               -         weapons        soldier,soldier                    bed,bed,bed,bed,sword,chest
  armory      gilded              -         weapons        disciple                           sword,sword,sword,chest,anvil
  cells       gilded              -         temple         monk                               bed,bed,mat,mat,book
  library     gilded              -         study          monk                               scripture,scripture,scripture,book,table
  den         thatch              -         weapons,cellar bandit,bandit                      bed,wine,wine,chest,table
  silkhouse   tiles,thatch        -         cloths         weaver,woman                       silkworm,silkworm,cocoon,silkworm,cocoon,silkworm
  reelery     tiles,thatch        -         -              weaver                             silk,wheel,silk,cocoon,stove,silk
  dyeworks    tiles,thatch        -         -              dyer                               dye,dye,dye,satin,satin
  pottery     tiles,thatch        -         -              potter                             wheel,clayware,clayware,jar,pottery
  chinashop   tiles               porcelain -              merchant                           porcelain,porcelain,pottery,bowl,table,porcelain
  brewery     tiles,thatch        wine      cellar         brewer                             vat,yeast,vat,wine,stove,vat
  teahouse    tiles               tea       music          elder,merchant,scholar             table,teapot,bench,table,teapot,bench,zither
  roastery    tiles,thatch        -         -              farmer                             stove,tea,stove,tea,creel
  papermill   tiles,thatch        -         -              farmer                             pulp,pulp,paper,paper,stove
  inkshop     tiles               ink       -              scholar                            ink,inkstone,writing_brush,paper,painting,table
  armoury     tiles               knife     weapons        smith                              armour,helmet,spear,shield,halberd,knife
  mason       tiles,thatch        -         -              smith                              statue,chisel,hammer,stele
  carpenter   tiles,thatch        -         -              woodcutter                         timber,saw,axe,bench,timber,wheel
  boatyard    tiles,thatch        -         boats          boatman                            boat,oar,oar,timber,saw
  fishhouse   tiles,thatch        -         boats          fisher                             driedfish,creel,net,knife,driedfish
  saltern     tiles,thatch        -         -              farmer                             salt,stove,salt,stove,charcoal
  granary     tiles,thatch        -         -              cat,farmer                         granary,granary,granary,scales
  kitchen     tiles               -         kitchen        cook                               stove,stove,jar,bowl,knife,greens
  theatre     tiles               -         music          actor,actor,actor                  drum,painting,zither,mat,mat,mat,satin
  study       tiles               -         study          scholar                            book,painting,zither,chessboard,writing_brush,inkstone
  mill        thatch              -         -              farmer                             mill,granary,wheat
  hut         thatch              -         study          hermit                             mat,book,teapot
  post        tiles               lantern   tack,kitchen   courier,merchant                   bed,bed,table,bench,teapot,saddle
  tailor      tiles               衣        cloths         裁                                 衣,satin,尺,衣,镜,cloth
  butcher     tiles,thatch        knife     -              屠                                 肉,肉,knife,桶,肉
  bakery      tiles,thatch        饼        -              cook                               stove,饼,糕,饼,糖,table
  noodles     tiles,thatch        面        kitchen        cook,child                         锅,面,table,bench,饺,醋,bench
  oilshop     tiles               油        -              merchant                           油,油,碾,油,醋
  hatter      tiles               帽        -              裁                                 帽,靴,鞋,帽,柜
  umbrellas   tiles               伞        -              woman                              伞,扇,伞,扇,柜
  jeweller    tiles               珠        jewels         merchant                           珠,jade,冠,镜,柜,珠
  bank        tiles               钱        -              账                                 钱,算,柜,钱,scales,table
  pawnshop    tiles               钱        jewels,ladies  账,beggar                          柜,瓶,衣,钱,sword,镜
  instruments tiles               琵        music          乐                                 琵,笛,zither,drum,锣
  brothel     tiles               lantern   -              舞,乐,scholar                      毯,琵,wine,镜,screen,bed
  gambling    tiles               lantern   -              swordsman,贩,beggar                table,钱,bench,wine,table,钱
  bathhouse   tiles               桶        -              elder,仆                           盆,桶,jar,bench,盆,衣
  boxing      tiles               banner    -              拳,disciple,disciple               spear,毯,毯,drum,halberd,毯
  yamen       tiles               drum      -              官,吏,捕                           table,鞭,drum,screen,book,chain
  gaol        tiles               -         -              prisoner,捕                        mat,chain,mat,chain,桶
  guild       tiles               banner    -              merchant,牙,胡                     算,table,椅,椅,scales,钱
  godhouse    tiles               censer    temple         香                                 incense,candle,幡,铃,mat
  fortune     tiles,thatch        幡        -              卜                                 符,table,铃,算,incense
  alchemist   tiles               瓶        alchemy        daoist                             forge,丹,丹,medicine,瓶,符
  stables     thatch              -         tack           仆,horse,horse                     trough,hay,saddle,鞭,hay
  arsenal     tiles               -         weapons        弓,哨                              弩,箭,炮,箭,弩,shield
  warehouse   tiles,thatch        -         market,cellar  挑                                 筐,筐,袋,筐,袋,缆,筐
  sailmaker   tiles,thatch        缆        boats          weaver                             帆,缆,帆,loom
  shipwright  tiles,thatch        -         -              木                                 舟,timber,桅,saw,锚
  toolshed    thatch              -         farm           佣                                 锄,镰,耙,plough,篮,袋
  henhouse    thatch              -         -              hen,雏,hen                         窝,窝,蛋,窝,蛋
  birdshop    tiles               笼        -              elder,child                        笼,笼,笼,笼
  cabin       shingle             -         hunt           hunter                             hide,bed,stove,箭,肉,axe
  cookhouse   tiles               -         kitchen        cook                               stove,锅,勺,bowl,篮,盘,杯
  starroom    tiles               -         -              scholar,daoist                     仪,尺,book,painting,仪
  ancestors   tiles               -         temple         耆,elder                           censer,candle,incense,screen
  cellar      tiles,thatch        -         cellar         brewer                             vat,jar
  grocer      tiles               果        market,kitchen 贾,厮                              shelf,scales
  armourer    tiles               shield    weapons        smith,卫                           shelf,forge
  saddler     tiles,thatch        saddle    tack           工,horse                           hide
  cartwright  tiles,thatch        wheel     carts          木,车                              wheel,timber,saw
  drapers     tiles               satin     cloths         贾,woman                           shelf,cloth
  embroidery  tiles               -         cloths,ladies  weaver,妞                          loom,bench
  goldsmith   tiles               簪        jewels         工,贾                              forge,柜
  furrier     tiles,thatch        裘        hunt           hunter,贾                          hide,hide
  printer     tiles               paper     study          工,scholar                         ink,paper,shelf
  musichall   tiles               drum      music          乐,舞,actor                        screen,drum
  dicehouse   tiles,thatch        wine      games          贩,俗,beggar                       table,wine,钱,bench
  apothecary  tiles               medicine  alchemy        healer,掌                          medicine,mortar,shelf
  tacklehouse tiles,thatch        钩        boats          fisher                             net,boat
  bower       tiles               -         ladies         妾,婢                              screen,镜,bed
  treasury    tiles               -         palace,jewels  卫,账                              chest,钱,gold
  tithe       thatch              -         farm           吏,佣                              granary,袋
  minehouse   thatch              -         mine           miner                              bed,stove
  court       tiles               -         palace         -                                  -
  worship     tiles               -         temple         -                                  -
  elixirs     tiles               -         temple,alchemy -                                  -
  command     tiles               -         weapons        -                                  -
  hall        tiles               -         -              -                                  -
  pagoda      tiles               -         -              -                                  -
  cloister    tiles               -         -              -                                  -
  tower       tiles               -         -              -                                  -
`).map(([kind, ...lists]) => {
  const [roof, sign, stock, who, has] = lists.map(l => l === '-' ? [] : l.split(','));
  return [kind, { roof, sign: sign[0], stock, who, has }];
}));

// What the towns of each country are built of: [walls, roofs].
const BUILT = {
  forest: ['logs', ['shingle', 'shingle', 'sod']], heights: ['masonry', ['slate', 'slate', 'sod']], loess: ['earth', ['sod', 'thatch']], south: ['wattle', ['thatch', 'thatch', 'tiles']],
};
