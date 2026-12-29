// What lives in the world, a line each: its character, how it is said, and
// where it belongs. The land, the towns and the roads are peopled from these
// lists alone, so to add a creature is to write its line.

// The colours that lines name by a letter, each line its own shade of it.
const SHADES = {
  g: 0x58b050, y: 0xb0d058, o: 0xf09848, r: 0xe85848, p: 0xff98b8, w: 0xf0f0ec, v: 0xb890f0, b: 0x78b0f0, n: 0xc09060, k: 0xa0a8d0, c: 0x68d8d0, s: 0xb8c4d0, a: 0xf0cc58,
};
const COLOURS = { thing: {}, who: {} };
function shade(letter, char) {
  const n = char.codePointAt(0) * 2654435761 >>> 0;
  return [16, 8, 0].reduce((c, at, i) => c | Math.min(Math.max((SHADES[letter] >> at & 255) + (n >> (i * 7) & 31) - 16, 0), 255) << at, 0);
}
const rows = text => text.trim().split('\n').filter(l => l.trim() && !l.trim().startsWith('//')).map(l => l.trim().split(/\s+/));
const spaced = name => name.replace(/_/g, ' ');

// ------------------------------------------------------------ plants
// character, reading, name, places, the coldest and warmest it bears (0 the
// snows, 100 the far south), how common, shade. Those with a name already
// (words.js) are only given their place.
const PLANTS = `
  // Trees of the forest.
  =pine       wood -60 38 7
  =fir        wood -60 34 7
  =birch      wood -60 30 6
  =cypress    wood -10 48 4
  =poplar     wood/steppe -10 50 4
  =elm        wood 14 56 5
  =oak        wood 16 58 6
  =maple      wood 18 60 8
  =pagodaTree wood/open 24 62 3
  =zelkova    wood 30 64 4
  =chestnut   wood 28 62 4
  =lacquer    wood 34 66 3
  =paulownia  wood 34 72 4
  =toon       wood 34 68 3
  =persimmon  wood/open 30 66 3
  =jujube     wood/open 20 54 3
  =pear       wood/open 26 58 3
  =apricot    wood/open 20 54 3
  =peach      wood/open 30 72 5
  =plum       wood/open 34 74 4
  =cherry     wood 30 60 5
  =mulberry   wood/open 34 80 3
  =bamboo     wood 40 120 9
  =osmanthus  wood 50 90 5
  =camphor    wood 54 120 6
  =nanmu      wood 56 110 4
  =sandalwood wood 62 120 3
  =tangerine  wood/open 60 110 3
  =pomelo     wood 66 120 3
  =palm       wood 62 120 3
  =banyan     wood 68 130 6
  =lychee     wood 74 130 4
  =banana     wood 72 130 5
  =coconut    beach 62 130 9
  椴 duàn   linden             wood -20 40 4 y
  榛 zhēn   hazel              wood/under -10 42 3 n
  桧 guì    juniper            wood -30 44 3 g
  桤 qī     alder              wood/shore 10 56 3 g
  栎 lì     sawtooth_oak       wood 14 58 4 n
  槭 qì     painted_maple      wood 4 50 5 o
  楸 qiū    Manchurian_catalpa wood 20 56 3 v
  梓 zǐ     Chinese_catalpa    wood 28 62 3 y
  楝 liàn   chinaberry         wood 46 86 3 v
  樗 chū    tree_of_heaven     wood 28 62 3 r
  柘 zhè    silkworm_thorn     wood 34 66 2 a
  栾 luán   golden_rain_tree   wood 32 66 4 a
  楮 chǔ    paper_mulberry     wood 40 80 3 g
  槠 zhū    chinquapin         wood 54 88 3 g
  梧 wú     parasol_tree       wood 44 80 4 y
  榧 fěi    torreya            wood 48 78 2 g
  棠 táng   crabapple          wood/open 24 58 4 p
  李 lǐ     damson             wood/open 32 66 3 w
  杜 dù     birchleaf_pear     wood 22 54 2 w
  楂 zhā    hawthorn           wood/open 18 52 3 r
  榴 liú    pomegranate        wood/open 44 80 3 r
  枇 pí     loquat             wood 54 92 3 o
  柑 gān    mandarin_orange    wood/open 58 100 3 o
  橙 chéng  orange             wood 62 110 3 o
  橼 yuán   citron             wood 66 110 2 a
  柠 níng   lemon              wood 68 120 2 a
  橄 gǎn    olive              wood 72 120 3 g
  桫 suō    tree_fern          wood 74 130 4 g
  槟 bīng   betel_palm         wood 78 130 3 y
  桄 guāng  sugar_palm         wood 78 130 2 g
  柽 chēng  tamarisk           desert/shore/loess 10 70 3 p
  梭 suō    saxaul             desert 0 80 5 n

  // On the forest floor.
  =mushroom   under -60 130 5
  =fern       under 0 130 6
  =vine       under 34 130 4
  =ginseng    under -10 44 1
  =lingzhi    under 20 120 1
  =ginger     under 60 120 2
  =orchid     under/open 46 120 4
  菌 jùn    toadstool          under -40 120 4 r
  苓 líng   poria              under 20 90 1 n
  薇 wēi    royal_fern         under 10 90 3 g
  萱 xuān   daylily            under/open 16 80 4 o
  芷 zhǐ    angelica           under 10 60 2 w
  芎 xiōng  lovage             under 40 70 1 w
  芪 qí     milkvetch          steppe/open 0 46 2 a
  葛 gé     kudzu              under 40 120 3 v
  蔓 màn    creeper            under 20 120 3 g
  莓 méi    wild_strawberry    under/open -20 60 4 r
  笋 sǔn    bamboo_shoots      under 44 120 2 y
  蓟 jì     thistle            open/steppe 0 60 3 v
  荨 qián   nettle             under -20 56 2 g
  藓 xiǎn   feather_moss       under -60 60 3 c
  堇 jǐn    violet             under/open -10 70 4 v
  菟 tù     dodder             under 20 90 1 a
  茱 zhū    dogwood            under 30 70 3 r
  栀 zhī    gardenia           under/open 54 120 4 w
  荆 jīng   chaste_tree        under/rock 24 80 3 v
  鹃 juān   azalea             under/rock/alpine 26 90 5 p
  芨 jí     hyacinth_orchid    under 50 110 2 v

  // In the open.
  =flower        open -10 130 4
  =chrysanthemum open 14 66 4
  =peony         open 14 58 3
  =rose          open 20 80 4
  =mugwort       open 14 76 3
  =wormwood      open/steppe/loess -40 60 4
  =sunflower     open/loess 14 56 3
  =cotton        open 40 90 1
  芸 yún    rue                open 14 60 3 a
  茉 mò     jasmine            open 56 120 4 w
  芙 fú     hibiscus           open/shore 52 120 4 p
  菀 wǎn    aster              open/alpine -10 54 4 v
  薰 xūn    sweet_basil        open 30 80 2 v
  苜 mù     alfalfa            open/steppe 0 56 4 v
  莠 yǒu    foxtail_grass      open/steppe 4 90 3 y
  芒 máng   silvergrass        open/shore 34 110 4 s
  莎 suō    sedge              open/marsh -10 100 3 g
  蓬 péng   fleabane           steppe/desert/loess -10 70 5 n
  蓍 shī    yarrow             open/alpine -20 50 3 w
  荼 tú     sow_thistle        open 10 80 2 a
  苔 tái    reindeer_moss      tundra -60 24 8 s
  葶 tíng   whitlow_grass      tundra/alpine -60 34 4 a
  蒺 jí     puncture_vine      desert/steppe 10 90 4 a
  苁 cōng   desert_broomrape   desert -10 70 2 v
  =thorn    desert/steppe/loess -20 90 4

  // By the water, and on it.
  =willow   shore -60 90 9
  =reed     shore/marsh -60 130 8
  =cattail  shore/marsh -20 120 5
  =lotus    pond/marsh 30 120 7
  =duckweed pond/marsh 20 130 3
  =caltrop  pond 34 100 3
  芦 lú     tall_reed          marsh/shore -20 90 4 y
  荻 dí     plume_grass        shore 14 80 4 s
  蓼 liǎo   knotweed           shore/marsh 0 90 4 p
  菖 chāng  sweet_flag         shore 20 90 3 g
  蔺 lìn    rush               marsh/shore -10 80 3 g
  菰 gū     wild_rice          marsh 34 110 4 a
  荷 hé     water_lily         pond 34 130 5 p
  荇 xìng   floating_heart     pond 20 90 3 a
  芡 qiàn   foxnut             pond 44 110 3 v
  莼 chún   water_shield       pond 44 90 2 g
  藻 zǎo    waterweed          pond/reef -20 130 3 g
  珊 shān   coral              reef 50 140 9 r

  // Sown.
  =wheat farm -20 58 6
  =rice farm 44 130 7
  =millet farm -10 56 4
  =greens farm -20 130 4
  =beans farm 0 100 4
  =melon farm 20 100 3
  =hemp farm 0 70 2
  =scallion farm -10 90 2
  =garlic farm -10 80 2
  =chives farm -10 90 2
  =ginger farm 54 120 2
  粱 liáng  sorghum            farm 0 60 5 r
  黍 shǔ    broomcorn_millet   farm -10 50 4 a
  荞 qiáo   buckwheat          farm -20 44 4 p
  薯 shǔ    sweet_potato       farm 24 120 4 v
  芋 yù     taro               farm 56 130 4 g
  茄 qié    aubergine          farm 34 110 3 v
  椒 jiāo   pepper             farm/under 40 110 3 r
  萝 luó    radish             farm -20 80 4 w
  芹 qín    celery             farm 10 90 3 g
  芥 jiè    mustard            farm 0 90 4 a
  菠 bō     spinach            farm -10 80 3 g
  莴 wō     lettuce            farm 10 90 3 y
  葡 pú     grapes             farm 14 56 4 v
  蔗 zhè    sugarcane          farm 66 130 5 y
  苎 zhù    ramie              farm 50 110 2 g
  蓝 lán    indigo             farm 30 100 3 b
  茴 huí    fennel             farm 10 70 2 y
  芫 yán    coriander          farm 10 90 2 g
  苋 xiàn   amaranth           farm 24 120 3 r
  葫 hú     bottle_gourd       farm 20 110 3 y
`;

// ------------------------------------------------------------ animals
// character, word, reading, name, counting word, life, how common, where (and
// how many keep together), shade, ways: `foe` hunts, `shy` runs, `swims`,
// `flies`, `herd` is kept by people too.
const ANIMALS = `
  =panda bamboo:4
  =tiger bamboo:2,jungle:1,trees:1
  =monkey bamboo:3x4,jungle:3x5
  =pheasant bamboo:3,trees:3,grass:2
  =snake bamboo:2,jungle:2,desert:2
  =gibbon jungle:4x3
  =elephant jungle:2x5
  =rhino jungle:1
  =butterfly jungle:4x3,grass:5x3,alpine:3
  =cicada jungle:4,trees:4
  =centipede jungle:2,cave:2
  =deer trees:4x4,grass:2x5
  =hare trees:3,grass:5,taiga:3,steppe:3,loess:3
  =fox trees:3,grass:2,tundra:2
  =badger trees:3
  =hedgehog trees:3
  =owl trees:3,taiga:2
  =sparrow trees:4x4,grass:5x5,loess:4x4
  =magpie trees:3x2,grass:3x2
  =muskdeer trees:2,taiga:2
  =bear trees:1,taiga:2
  =wolf taiga:3x3,steppe:3x4,tundra:3x4
  =sable taiga:3
  =leopard taiga:1,rock:2
  =crane grass:1x2,marsh:5x4,shallow:3x2
  =bee grass:4x3
  =swallow grass:4x4
  =eagle grass:1,steppe:2,rock:3
  =horse steppe:4x7
  =sheep steppe:3x6
  =yak alpine:4x5,steppe:1x4
  =antelope steppe:3x6,rock:2x3,desert:1x3
  =camel desert:4x3
  =scorpion desert:4
  =goose marsh:3x5
  =frog marsh:5x2,shallow:4
  =turtle marsh:2,lake:2,beach:2
  =duck marsh:3x4,shallow:4x4
  =egret marsh:4x3,shallow:4x2
  =alligator marsh:2
  =fish clear:5x4,lake:5x4,deep:4x5
  =carp clear:4x2,lake:5x3
  =perch clear:3
  =porpoise clear:2x3
  =shrimp lake:3x3,deep:2x4
  =mandarin shallow:4x2
  =softshell shallow:2
  =otter shallow:3x2
  =crab beach:6x2
  =shark deep:1
  =whale deep:1
  =bat cave:6x4
  =rat cave:3
  =spider cave:4
  =toad marsh:2,cave:1

  // Of the woods and hills.
  狸 狸猫 límāo leopard_cat 只 3 trees:2,bamboo:1 n shy
  猞 猞猁 shēlì lynx 只 5 taiga:2,rock:1 s foe
  豺 豺 chái dhole 只 4 trees:1x4,rock:1x3 o foe
  貉 貉 hé raccoon_dog 只 3 trees:2,marsh:1 k shy
  鼬 黄鼠狼 huángshǔláng weasel 只 2 grass:2,trees:2 o shy
  獐 獐子 zhāngzi water_deer 只 3 marsh:2x2,grass:1x2 n shy
  麂 麂子 jǐzi muntjac 只 3 jungle:3,bamboo:2 o shy
  麋 麋鹿 mílù Père_David's_deer 头 6 marsh:2x6 n shy
  狍 狍子 páozi roe_deer 只 4 taiga:4x3,trees:1x2 n shy
  驯 驯鹿 xùnlù reindeer 头 6 tundra:6x7,taiga:1x5 s shy
  彘 野猪 yězhū wild_boar 头 7 trees:3x3,jungle:2x3 k foe
  猕 猕猴 míhóu snow_monkey 只 3 hot:9x5,rock:2x4 n shy
  獴 獴 měng mongoose 只 3 jungle:2 n shy
  貘 貘 mò tapir 头 9 jungle:1x2 k shy
  豪 豪猪 háozhū porcupine 只 4 trees:2,jungle:1 k
  鼹 鼹鼠 yǎnshǔ mole 只 1 grass:2,loess:3 k shy
  鼯 鼯鼠 wúshǔ flying_squirrel 只 1 taiga:3,trees:2 o shy
  羱 羱羊 yuányáng ibex 只 5 rock:4x5,alpine:3x5 n shy
  獒 獒犬 áoquǎn mastiff 条 6 alpine:1 k
  鲵 娃娃鱼 wáwayú giant_salamander 条 4 shallow:1,cave:3 n
  // Birds.
  鸽 鸽子 gēzi pigeon 只 1 grass:2x5,rock:2x4 s flies
  鹑 鹌鹑 ānchún quail 只 1 grass:3x4,loess:3x4 n shy
  鹧 鹧鸪 zhègū partridge 只 1 jungle:3x2,bamboo:2x2 n shy
  鹦 鹦鹉 yīngwǔ parrot 只 1 jungle:5x3 g flies
  莺 黄莺 huángyīng warbler 只 1 trees:4,bamboo:3 a flies
  鹂 黄鹂 huánglí golden_oriole 只 1 trees:3x2 a flies
  鸥 海鸥 hǎi'ōu seagull 只 1 beach:6x4,deep:4x5 w flies
  鹈 鹈鹕 tíhú pelican 只 2 shallow:2x4,beach:2x3 w flies
  鸬 鸬鹚 lúcí cormorant 只 1 clear:3x3,lake:3x3 k flies
  鹳 白鹳 báiguàn white_stork 只 2 marsh:3x2 w flies
  鹬 鹬 yù sandpiper 只 1 beach:4x5,marsh:2x4 n flies
  鸿 鸿雁 hóngyàn swan_goose 只 1 lake:2x7 s flies
  鹄 天鹅 tiān'é swan 只 2 lake:4x4 w flies
  鹫 秃鹫 tūjiù vulture 只 3 desert:2x3,rock:2x2 k flies
  隼 游隼 yóusǔn falcon 只 2 rock:2,steppe:2 s flies
  鸢 黑鸢 hēiyuān kite 只 2 grass:1,loess:2 n flies
  鸠 斑鸠 bānjiū turtle_dove 只 1 trees:3x2,grass:2x2 p flies
  鹎 白头鹎 báitóubēi bulbul 只 1 bamboo:2,trees:2 k flies
  孔 孔雀 kǒngquè peacock 只 2 jungle:3x3 c shy
  鹇 白鹇 báixián silver_pheasant 只 1 jungle:2x2,bamboo:2x2 w shy
  鹮 朱鹮 zhūhuán crested_ibis 只 1 marsh:2x3 p flies
  翠 翠鸟 cuìniǎo kingfisher 只 1 shallow:4 c flies
  啄 啄木鸟 zhuómùniǎo woodpecker 只 1 taiga:3,trees:3 r flies
  凫 野鸭 yěyā wild_duck 只 1 lake:3x6,shallow:2x4 g flies
  鸨 大鸨 dàbǎo great_bustard 只 3 steppe:3x4 n shy
  戴 戴胜 dàishèng hoopoe 只 1 loess:3,grass:2 o flies
  // Fish, and what else is in the water.
  鲫 鲫鱼 jìyú crucian_carp 条 1 lake:4x4 s swims
  鲢 鲢鱼 liányú silver_carp 条 1 clear:4x4 s swims
  鳙 鳙鱼 yōngyú bighead_carp 条 1 lake:2x2 k swims
  鲇 鲇鱼 niányú catfish 条 2 clear:3,lake:2 k swims
  鳜 鳜鱼 guìyú mandarin_fish 条 1 clear:2 a swims
  鳝 黄鳝 huángshàn rice_eel 条 1 paddy:5 n
  鳅 泥鳅 níqiu loach 条 1 paddy:6x2,marsh:3 n
  鳗 鳗鱼 mányú eel 条 1 clear:2,deep:1 k swims
  鲟 鲟鱼 xúnyú sturgeon 条 6 great:3 s swims
  鲑 鲑鱼 guīyú salmon 条 2 great:3x5 p swims
  鳟 鳟鱼 zūnyú trout 条 1 cool:6x2 c
  鳕 鳕鱼 xuěyú cod 条 1 deep:2x5 s swims
  鲳 鲳鱼 chāngyú pomfret 条 1 deep:3x5 s swims
  鲷 鲷鱼 diāoyú sea_bream 条 1 deep:3x4,reef:5x4 r swims
  鲭 鲭鱼 qīngyú mackerel 条 1 deep:3x8 b swims
  鲱 鲱鱼 fēiyú herring 条 1 deep:2x9 s swims
  鳐 鳐鱼 yáoyú ray 条 2 deep:1,reef:2 k swims
  鲀 河豚 hétún pufferfish 条 1 reef:4,great:1 y swims
  鲽 比目鱼 bǐmùyú flounder 条 1 deep:1 n swims
  鱿 鱿鱼 yóuyú squid 条 1 deep:2x5 p swims
  章 章鱼 zhāngyú octopus 只 3 reef:3,deep:1 r swims
  蜇 海蜇 hǎizhé jellyfish 只 1 deep:3x6 v swims
  鲎 鲎 hòu horseshoe_crab 只 2 beach:3x2,tidal:4x2 n
  螺 海螺 hǎiluó conch 只 1 beach:4,tidal:5 p
  蛤 蛤蜊 gélí clam 只 1 tidal:8x3 w
  蚌 河蚌 hébàng river_mussel 只 1 shallow:3 k
  蚝 生蚝 shēngháo oyster 只 1 tidal:5x3 s
  // That creep.
  蜥 蜥蜴 xīyì lizard 只 1 desert:4,rock:2,jungle:2 y shy
  蟒 蟒蛇 mǎngshé python 条 9 jungle:1 g foe
  蝮 蝮蛇 fùshé pit_viper 条 3 trees:1,rock:1 n foe
  蝾 蝾螈 róngyuán newt 只 1 cool:3,cave:2 o shy
  鳄 鳄鱼 èyú crocodile 条 12 mangrove:3 g foe
  蜗 蜗牛 wōniú snail 只 1 bamboo:3,trees:3 y
  蚁 蚂蚁 mǎyǐ ant 只 1 trees:2x6,loess:2x6 k
  蚱 蚱蜢 zhàměng grasshopper 只 1 grass:4x2,steppe:2x3 g shy
  蝗 蝗虫 huángchóng locust 只 1 loess:2x8,steppe:1x9 y
  螳 螳螂 tángláng mantis 只 1 grass:2,bamboo:2 g
  蟋 蟋蟀 xīshuài cricket 只 1 grass:4x2 n shy
  蜻 蜻蜓 qīngtíng dragonfly 只 1 shallow:5x2,paddy:5x2,marsh:3x2 r flies
  蛾 飞蛾 fēi'é moth 只 1 trees:2x2,taiga:2x2 s flies
  瓢 瓢虫 piáochóng ladybird 只 1 grass:3x2 r flies
  蜣 蜣螂 qiāngláng dung_beetle 只 1 desert:2,steppe:2 k
  蚯 蚯蚓 qiūyǐn earthworm 条 1 loess:2,paddy:2 p
  蛭 水蛭 shuǐzhì leech 条 1 paddy:2,marsh:2 k
  // Young ones, among the herds.
  羔 羊羔 yánggāo lamb 只 1 kept:4 w
  犊 牛犊 niúdú calf 头 2 kept:3 n
  驹 马驹 mǎjū foal 匹 2 kept:3 o
  雏 小鸡 xiǎojī chick 只 1 kept:5 a
`;

// ------------------------------------------------------------ people
// character, word, reading, name, counting word, how common, where they are
// met, shade.
const PEOPLE = `
  =farmer village:3,farm:9,road:2
  =woman village:4,street:4,road:1
  =child village:4,street:3
  =elder village:2,street:2
  =nurse village:2,street:2
  =merchant market:9,road:5,street:3
  =scholar street:3,road:2
  =beggar street:2,road:1
  =monk temple:9,road:2
  =nun temple:2
  =daoist road:2,shrine:9
  =swordsman road:2,street:1
  =soldier fort:9,street:3
  =courier road:3
  =fisher coast:9
  =boatman coast:4
  =shepherd steppe:9
  =hunter wild:6
  =woodcutter wild:5
  =cook street:1
  =actor street:2

  // A family.
  父 父亲 fùqīn father 位 village:3,street:2 n
  母 母亲 mǔqīn mother 位 village:3,street:2 p
  兄 哥哥 gēge elder_brother 个 village:2,street:1 b
  姐 姐姐 jiějie elder_sister 个 village:2,street:2 p
  弟 弟弟 dìdi younger_brother 个 village:2 c
  妹 妹妹 mèimei younger_sister 个 village:2 p
  婴 婴儿 yīng'ér baby 个 village:1 w
  孕 孕妇 yùnfù pregnant_woman 位 village:1,street:1 p
  寡 寡妇 guǎfu widow 位 village:1 s
  娘 新娘 xīnniáng bride 位 street:1 r
  郎 新郎 xīnláng bridegroom 位 street:1 r
  // Who work for others, and for themselves.
  仆 仆人 púrén servant 名 street:2,palace:2 n
  婢 丫鬟 yāhuan maid 名 street:2,palace:3 p
  佣 长工 chánggōng farmhand 名 farm:4,village:1 n
  挑 挑夫 tiāofū porter 名 road:4,market:3 n
  轿 轿夫 jiàofū sedan_bearer 名 street:2 o
  车 车夫 chēfū carter 名 road:4,market:2 n
  纤 纤夫 qiànfū boat_hauler 名 coast:3 n
  更 更夫 gēngfū night_watchman 名 street:1,village:1 s
  屠 屠夫 túfū butcher 名 market:3,village:1 r
  裁 裁缝 cáifeng tailor 位 street:2,market:2 v
  木 木匠 mùjiàng carpenter 名 village:1,street:1 n
  瓦 瓦匠 wǎjiang tiler 名 street:1 s
  贩 小贩 xiǎofàn pedlar 名 market:6,road:3,street:2 a
  胡 胡商 húshāng merchant_from_the_west 位 market:3,road:2,desert:6 o
  账 账房 zhàngfáng bookkeeper 位 market:1,street:1 k
  牙 牙人 yárén broker 名 market:2 a
  // Who amuse, foretell and heal.
  乐 乐师 yuèshī musician 位 street:2,palace:2 v
  舞 舞女 wǔnǚ dancer 名 street:1,palace:2 p
  说 说书人 shuōshūrén storyteller 位 market:2,street:1 c
  耍 耍猴人 shuǎhóurén monkey_trainer 名 market:1 o
  巫 巫师 wūshī shaman 位 steppe:2,wild:1,village:1 v
  卜 算命先生 suànmìngxiānsheng fortune_teller 位 market:2,street:1 v
  媒 媒婆 méipó matchmaker 位 village:1,street:1 r
  // Of the court and its law.
  妃 妃子 fēizi royal_consort 位 palace:3 p
  姬 公主 gōngzhǔ princess 位 palace:1 p
  储 太子 tàizǐ crown_prince 位 palace:1 a
  宦 太监 tàijiàn eunuch 名 palace:4 s
  卫 卫士 wèishì palace_guard 名 palace:5 r
  官 官员 guānyuán official 位 street:2,palace:3,road:1 v
  吏 小吏 xiǎolì clerk 名 street:2 k
  捕 捕快 bǔkuài constable 名 street:2,market:1 b
  // Of war.
  弓 弓手 gōngshǒu archer 名 fort:4 g
  骑 骑兵 qíbīng cavalryman 名 fort:3,steppe:2 o
  哨 哨兵 shàobīng sentry 名 fort:3 b
  卒 小卒 xiǎozú foot_soldier 名 fort:5 r
  镖 镖师 biāoshī caravan_guard 名 road:3 s
  // Of the road and the wild.
  旅 旅人 lǚrén traveller 位 road:5 c
  客 游客 yóukè sightseer 位 road:2,street:1,shrine:2 y
  香 香客 xiāngkè pilgrim 位 temple:4,shrine:4,road:3 a
  采 采药人 cǎiyàorén herb_gatherer 名 wild:5 g
  养 养蜂人 yǎngfēngrén beekeeper 名 wild:2,farm:1 a
  淘 淘金人 táojīnrén gold_panner 名 shore:5 a
  钓 钓鱼人 diàoyúrén angler 位 shore:9 b
  浣 浣女 huànnǚ washerwoman 名 shore:4 p
  // Of the schools.
  弥 小沙弥 xiǎoshāmí novice_monk 个 temple:5 o
  禅 禅师 chánshī Zen_master 位 temple:2 a
  拳 拳师 quánshī boxing_master 位 temple:2,road:1,street:1 o
  仙 仙人 xiānrén immortal 位 peak:1 w
  // Who do harm.
  盗 强盗 qiángdào robber 名 road:1,ruin:4 r foe
  贼 小偷 xiǎotōu thief 名 ruin:3 k foe
  寇 海盗 hǎidào pirate 名 coast:1 r foe
`;

// ------------------------------------------------------------ goods
// What is in houses, and about them: character, reading, name, shade, and
// whether it stands in the way.
const GOODS = `
  镜 jìng  bronze_mirror c solid
  梳 shū   comb n
  扇 shàn  fan p
  伞 sǎn   paper_umbrella r solid
  帽 mào   hat k
  靴 xuē   boots n
  鞋 xié   shoes r
  衣 yī    clothes b solid
  枕 zhěn  pillow c
  被 bèi   quilt r
  柜 guì   cabinet n solid
  椅 yǐ    chair n
  炕 kàng  heated_brick_bed o solid
  锅 guō   wok k solid
  盆 pén   basin c
  桶 tǒng  bucket n
  篮 lán   basket a
  筐 kuāng crate n solid
  袋 dài   sack a solid
  瓶 píng  vase b
  盘 pán   dish w
  杯 bēi   cup w
  勺 sháo  ladle n
  饼 bǐng  flatbread a
  糕 gāo   cake p
  面 miàn  noodles w
  饺 jiǎo  dumplings w
  肉 ròu   meat r solid
  蛋 dàn   eggs w
  油 yóu   oil_jar a solid
  醋 cù    vinegar_jar n solid
  糖 táng  sugar w
  笛 dí    flute y
  琵 pí    pipa o solid
  锣 luó   gong a solid
  铃 líng  hand_bell a
  幡 fān   prayer_flag r solid
  符 fú    talisman a
  丹 dān   elixir r
  仪 yí    armillary_sphere a solid
  尺 chǐ   ruler s
  算 suàn  abacus n
  钱 qián  coins a
  珠 zhū   pearls w
  玺 xǐ    imperial_seal g
  冠 guān  crown a
  弩 nǔ    crossbow n
  箭 jiàn  arrows s
  炮 pào   cannon k solid
  鞭 biān  whip n
  锚 máo   anchor k solid
  帆 fān   sail w solid
  缆 lǎn   mooring_rope a
  筏 fá    raft n solid
  舟 zhōu  small_boat o solid
  锄 chú   hoe s
  镰 lián  sickle s
  耙 pá    rake n
  碾 niǎn  stone_roller s solid
  笼 lóng  cage a solid
  窝 wō    coop n solid
  桅 wéi   mast n solid
  毯 tǎn   rug r
`;

// ------------------------------------------------------------ told apart

const FLORA = {}, FAUNA = {}, FOLK = {};
const put_ = (map, place, entry) => (map[place] ??= []).push(entry);
for (const [head, ...r] of rows(PLANTS)) {
  const known = head.startsWith('='), key = known ? head.slice(1) : head;
  if (!known) {
    const [pinyin, en] = r.splice(0, 2), at = r[0].split('/');
    THING[key] = at.includes('wood') || key === '柽' || key === '梭' ? tree(key, pinyin, spaced(en)) : noun(key, pinyin, spaced(en));
    if (key === '珊') THING[key].blocks = true;
    COLOURS.thing[key] = shade(r[4], key);
  }
  for (const place of r[0].split('/')) put_(FLORA, place, { key, lo: +r[1], hi: +r[2], often: +r[3] });
}
for (const [key, pinyin, en, letter, ways] of rows(GOODS)) {
  THING[key] = ways ? solid(key, pinyin, spaced(en)) : noun(key, pinyin, spaced(en));
  COLOURS.thing[key] = shade(letter, key);
}
const homes = (map, key, text) => {
  for (const one of text.split(',')) {
    const [, place, often, many] = /^(\w+):(\d+)(?:x(\d+))?$/.exec(one);
    put_(map, place, { key, often: +often, many: +(many ?? 1) });
  }
};
for (const [head, ...r] of rows(ANIMALS)) {
  if (head.startsWith('=')) { homes(FAUNA, head.slice(1), r[0]); continue; }
  const [zh, pinyin, en, one, life, where, letter, ways = ''] = r;
  WHO[head] = { ...beast(head, zh, pinyin, spaced(en), one, +life), ...(ways === 'foe' ? foe : ways && { [ways]: true }) };
  COLOURS.who[head] = shade(letter, head);
  homes(FAUNA, head, where);
}
for (const [head, ...r] of rows(PEOPLE)) {
  if (head.startsWith('=')) { homes(FOLK, head.slice(1), r[0]); continue; }
  const [zh, pinyin, en, one, where, letter, ways] = r;
  WHO[head] = { ...person(head, zh, pinyin, spaced(en), one), ...(ways === 'foe' && foe) };
  COLOURS.who[head] = shade(letter, head);
  homes(FOLK, head, where);
}
for (const who of ['deer', 'hare', 'fox', 'pheasant', 'muskdeer', 'sable', 'antelope', 'otter', 'badger', 'hedgehog']) WHO[who].shy = true;
for (const who of ['egret', 'mandarin', 'swallow', 'eagle', 'sparrow', 'crow', 'magpie', 'owl', 'crane', 'goose', 'butterfly', 'bee']) WHO[who].flies = true;

const GROUNDS = Object.keys(GROUND), THINGS = Object.keys(THING);
// Their numbers, as the map keeps them: a thing's from 1, for 0 is nothing.
const GROUND_NO = new Map(GROUNDS.map((g, i) => [g, i])), THING_NO = new Map([[null, 0], ...THINGS.map((t, i) => [t, i + 1])]);

// One of a list by how common each is; `roll` from 0 to 1.
function drawn_(list, roll) {
  let left = roll * list.reduce((n, e) => n + e.often, 0);
  return list.find(e => (left -= e.often) < 0) ?? list.at(-1);
}
// What grows at a place of such warmth (in hundredths).
const suited = new Map();
function flora(place, warm, roll) {
  const step = Math.round(warm / 6), key = `${place}${step}`;
  if (!suited.has(key)) suited.set(key, (FLORA[place] ?? []).filter(e => e.lo <= step * 6 && step * 6 <= e.hi));
  const list = suited.get(key);
  return list.length ? drawn_(list, roll).key : null;
}
