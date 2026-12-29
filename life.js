// What lives in the world, a line each: its character, how it is said, and
// where it belongs. The land, the towns and the roads are peopled from these
// lists alone, so to add a creature is to write its line.

// The colours that lines name by a letter, each line its own shade of it.
const SHADES = {
  g: 0x58b050, y: 0xb0d058, o: 0xf09848, r: 0xff7868, p: 0xff98b8, w: 0xf0f0ec, v: 0xb890f0, b: 0x78b0f0, n: 0xc09060, k: 0xa0a8d0, c: 0x68d8d0, s: 0xb8c4d0, a: 0xf0cc58,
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

  槲 hú     daimyo_oak         wood 6 48 3 n
  柞 zuò    oak_of_the_tussah_moth wood 12 52 2 g
  楷 jiē    Chinese_pistache   wood 34 70 3 r
  枞 cōng   Chinese_fir        wood -40 34 3 g
  桕 jiù    tallow_tree        wood 48 90 3 r
  榔 láng   Chinese_elm        wood 36 74 2 g
  榈 lǘ     fan_palm           wood 70 130 3 y
  檵 jì     fringe_flower      under/open 48 90 3 p
  杞 qǐ     wolfberry          open/loess/shore 0 60 3 r
  樆 lí     rowan              wood/alpine -20 36 2 r
  枥 lì     stable_oak         wood 16 50 2 n
  篁 huáng  bamboo_thicket     wood 46 120 3 y
  箬 ruò    broad-leaved_bamboo under 48 110 3 g
  筱 xiǎo   dwarf_bamboo       under 20 90 3 y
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

  蘑 mó     field_mushroom     under/steppe -30 80 3 w
  莽 mǎng   star_anise_bush    under 44 100 1 k
  莪 é      zedoary            under 56 120 1 a
  蘖 niè    new_shoot          under -20 120 2 y
  荏 rěn    perilla            under/farm 20 80 2 v
  荪 sūn    sweet_grass        shore/under 30 90 2 g
  蔹 liǎn   creeping_vine      under 30 90 2 r
  萚 tuò    fallen_leaves      under -40 60 4 n
  桠 yā     forked_branch      under -40 90 1 n
  根 gēn    bare_root          under -20 130 2 n
  株 zhū    felled_trunk       under -30 90 1 a
  枝 zhī    fallen_branch      under -40 100 2 y
  芽 yá     sprout             under -10 120 2 g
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

  苗 miáo   seedling           open 0 110 2 y
  蕾 lěi    flower_bud         open 10 110 3 p
  葩 pā     great_blossom      open 30 120 2 r
  稂 láng   wild_millet        open/steppe -10 70 2 y
  稊 tí     tares              open/loess 0 70 2 y
  菁 jīng   leek_flower        open/steppe -10 60 2 w
  苞 bāo    unopened_bud       open 10 120 2 p
  茨 cí     puncture_vine      desert/steppe 10 110 3 y
  芗 xiāng  fragrant_herb      open 20 90 2 g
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

  苕 tiáo   great_reed         marsh 10 90 3 n
  葭 jiā    young_reed         marsh/shore 0 80 3 y
  蒹 jiān   reed_without_ears  marsh/shore 0 80 3 s
  萑 huán   silver_reed        marsh 0 70 2 s
  蒯 kuǎi   mat_rush           marsh/shore 0 80 2 n
  蒻 ruò    young_cattail      marsh 10 90 2 y
  菡 hàn    lotus_in_bud       pond 34 120 3 p
  蕖 qú     lotus_in_flower    pond 34 120 3 r
  莙 jūn    river_weed         pond 0 80 2 g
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
  稗 bài    barnyard_millet    farm/marsh 10 90 2 y
  秧 yāng   rice_seedlings     farm 50 130 4 g
  糯 nuò    sticky_rice        farm 54 130 3 w
  粳 jīng   short-grained_rice farm 40 90 3 y
  籼 xiān   long-grained_rice  farm 64 130 3 a
  秬 jù     black_millet       farm -10 50 2 k
  稷 jì     foxtail_millet     farm -10 46 3 y
  禾 hé     standing_grain     farm 0 80 3 y
  蓖 bì     castor_bean        farm 20 90 2 r
  苴 jū     seed_hemp          farm 0 70 1 g
  瓠 hù     calabash           farm 20 110 2 w
  匏 páo    drinking_gourd     farm 30 110 1 a
  瓞 dié    little_melons      farm 20 100 2 g
  藕 ǒu     lotus_root         farm 44 120 2 p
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
  犬 犬 quǎn hound 条 4 grass:1x2 n
  猩 猩猩 xīngxing orangutan 只 9 jungle:2 o shy
  猹 猹 chá wild_brock 只 4 grass:1 k shy
  麖 水鹿 shuǐlù sambar 头 6 jungle:2x3 n shy
  麃 麃 páo red_deer 头 7 taiga:2x4 r shy
  罴 棕熊 zōngxióng brown_bear 头 16 taiga:1,alpine:1 n foe
  羝 公羊 gōngyáng ram 只 4 alpine:2x3 w
  牂 母羊 mǔyáng ewe 只 3 steppe:1x4 w
  犛 黑牦牛 hēimáoniú black_yak 头 9 alpine:2x4 k
  荦 花牛 huāniú brindled_ox 头 7 grass:1x3 o
  牤 公牛 gōngniú bull 头 9 steppe:1 r
  驮 驮马 tuómǎ packhorse 匹 6 steppe:1x2 n
  // Horses by their coats.
  骊 黑马 hēimǎ black_horse 匹 6 steppe:2x3 k
  骢 青骢马 qīngcōngmǎ dappled_grey 匹 6 steppe:2x3 s
  骝 骝马 liúmǎ bay_with_black_mane 匹 6 steppe:2x3 r
  骠 黄骠马 huángbiāomǎ cream_horse 匹 6 steppe:2x3 a
  骅 骅骝 huáliú chestnut_steed 匹 7 steppe:1x2 o
  骐 骐 qí mottled_horse 匹 6 steppe:1x3 k
  骓 骓 zhuī piebald_horse 匹 6 steppe:1x3 w
  骏 骏马 jùnmǎ fine_steed 匹 8 steppe:1 a
  骥 千里马 qiānlǐmǎ thousand-li_horse 匹 9 steppe:1 c
  驽 驽马 númǎ old_nag 匹 4 grass:1 n
  兕 兕 sì wild_black_buffalo 头 14 jungle:1,marsh:1 k foe
  狈 狈 bèi lame_wolf_of_legend 只 5 taiga:1 s foe
  尨 尨 máng shaggy_dog 条 4 grass:1 a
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
  鸫 画眉鸟 huàméiniǎo thrush 只 1 trees:3,bamboo:2 n flies
  鹪 鹪鹩 jiāoliáo wren 只 1 taiga:2x2,trees:2 n flies
  鹞 鹞鹰 yàoyīng sparrowhawk 只 2 grass:1,trees:1 k flies
  鸱 角鸮 jiǎoxiāo scops_owl 只 1 jungle:2,trees:1 n flies
  鸮 雕鸮 diāoxiāo eagle_owl 只 3 rock:1,taiga:1 n flies
  鹜 家鸭 jiāyā tame_duck 只 1 paddy:4x4 w
  翟 长尾雉 chángwěizhì long-tailed_pheasant 只 1 trees:2x2 a shy
  翚 锦鸡 jǐnjī golden_pheasant 只 1 bamboo:3x2,alpine:2x2 r shy
  鹲 鹲 méng tropicbird 只 1 reef:3x2,beach:1 w flies
  鹯 鹯 zhān kestrel 只 1 loess:2,steppe:1 o flies
  鹢 鹢 yì sea_heron 只 1 tidal:2x2 s flies
  鴳 鴳雀 yànquè button-quail 只 1 steppe:2x4 n shy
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
  鲮 鲮鱼 língyú mud_carp 条 1 clear:3x4 s swims
  鲂 鲂鱼 fángyú triangular_bream 条 1 clear:2x3,lake:2x3 b swims
  鳊 鳊鱼 biānyú white_bream 条 1 lake:3x3 w swims
  鲩 草鱼 cǎoyú grass_carp 条 1 lake:3x2 g swims
  鲋 鲋 fù pond_carp 条 1 lake:2x4 a swims
  鯮 鯮鱼 zōngyú spiky_carp 条 1 great:3x2 y swims
  鰅 鰅 yú striped_fish 条 1 reef:4x5 a swims
  鰦 鰦 zī black_fish 条 1 reef:3x4 k swims
  鱾 鱾鱼 jǐyú rudderfish 条 1 reef:3x4 b swims
  䲟 䲟鱼 yìnyú shark_sucker 条 1 deep:1x2 k swims
  魦 小鲨 xiǎoshā dogfish 条 5 deep:1x2 s swims
  鲛 大白鲨 dàbáishā great_white_shark 条 18 deep:1 w swims
  鼋 鼋 yuán giant_softshell 只 9 great:2 g swims
  鼂 海龟 hǎiguī sea_turtle 只 8 reef:2,beach:1 g
  蚶 蚶子 hānzi ark_clam 只 1 tidal:4x3 r
  蚬 蚬子 xiǎnzi basket_clam 只 1 shallow:2x3 y
  蛎 牡蛎 mǔlì rock_oyster 只 1 tidal:3x4 k
  蚵 蚵仔 ézi small_oyster 只 1 tidal:3x4 s
  蜃 砗磲 chēqú giant_clam 只 6 reef:2 v
  蛑 蝤蛑 yóumóu blue_crab 只 2 mangrove:4x2,beach:2 b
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
  蚊 蚊子 wénzi mosquito 只 1 marsh:4x5,paddy:2x4 s flies
  蝇 苍蝇 cāngying fly 只 1 grass:1x3 k flies
  虱 虱子 shīzi louse 只 1 cave:2x3 w
  蚤 跳蚤 tiàozao flea 只 1 cave:2x3 n
  蠹 蠹虫 dùchóng bookworm 只 1 cave:2x2 n
  螟 螟虫 míngchóng stem_borer 只 1 paddy:3x3 y
  蝻 蝗蝻 huángnǎn young_locust 只 1 steppe:1x7 g
  蚴 幼虫 yòuchóng larva 只 1 trees:2x2 w
  蜩 蜩 tiáo great_cicada 只 1 trees:3,bamboo:2 g
  螓 螓 qín small_cicada 只 1 trees:2,jungle:2 y
  螀 寒蝉 hánchán autumn_cicada 只 1 taiga:1,trees:1 s
  蝈 蝈蝈 guōguo katydid 只 1 grass:3x2 g
  蠮 蠮螉 yēwēng thread-waisted_wasp 只 1 loess:2,grass:1 k flies
  蛊 蛊虫 gǔchóng poison_worm 条 4 jungle:1 v foe
  蟥 马蟥 mǎhuáng horse_leech 条 1 marsh:2x2 k
  虺 虺 huǐ young_viper 条 2 rock:1,loess:1 g foe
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
  夫 丈夫 zhàngfu husband 位 village:2 b
  妻 妻子 qīzi wife 位 village:2 p
  妾 妾 qiè concubine 位 street:1 p
  嫂 嫂子 sǎozi elder_brother's_wife 位 village:2 p
  婿 女婿 nǚxu son-in-law 位 village:1 c
  媳 媳妇 xífù daughter-in-law 位 village:2 r
  叔 叔叔 shūshu uncle 位 village:2,street:1 b
  婶 婶婶 shěnshen aunt 位 village:2 o
  姑 姑姑 gūgu father's_sister 位 village:1,street:1 v
  舅 舅舅 jiùjiu mother's_brother 位 village:1 g
  侄 侄子 zhízi nephew 个 village:1 y
  甥 外甥 wàishēng sister's_son 个 village:1 y
  孙 孙子 sūnzi grandson 个 village:2 w
  娃 娃娃 wáwa little_one 个 village:2 w
  妞 小妞 xiǎoniū lass 个 village:2,street:1 p
  孤 孤儿 gū'ér orphan 个 street:1,ruin:1 s
  孀 孀妇 shuāngfù old_widow 位 village:1 k
  耆 耆老 qílǎo village_elder 位 village:1 w
  侏 侏儒 zhūrú dwarf 位 market:1,street:1 o
  瞎 瞎子 xiāzi blind_man 位 street:1,road:1 s
  聋 聋子 lóngzi deaf_man 位 village:1 n
  哑 哑巴 yǎba mute 位 village:1 n
  疯 疯子 fēngzi madman 位 street:1,ruin:2,wild:1 v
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
  贾 坐贾 zuògǔ shopkeeper 位 market:4,street:2 v
  奴 奴隶 núlì slave 名 market:1,palace:1 n
  俗 俗人 súrén layman 位 temple:2 n
  厮 小厮 xiǎosī errand_boy 名 street:2,palace:1 y
  僮 书僮 shūtóng scholar's_page 个 street:2 c
  工 工匠 gōngjiàng artisan 名 street:2,market:1 n
  掌 掌柜 zhǎngguì innkeeper 位 market:2,street:1 a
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
  帝 太上皇 tàishànghuáng retired_emperor 位 palace:1 a
  嫔 嫔妃 pínfēi imperial_concubine 位 palace:3 p
  驸 驸马 fùmǎ emperor's_son-in-law 位 palace:1 c
  侯 侯爷 hóuye marquis 位 palace:1,street:1 r
  爵 伯爵 bójué earl 位 palace:1 v
  卿 公卿 gōngqīng high_minister 位 palace:2 v
  尹 府尹 fǔyǐn city_prefect 位 street:1 b
  使 使者 shǐzhě envoy 位 palace:1,road:2 c
  史 史官 shǐguān court_historian 位 palace:1 k
  尉 校尉 xiàowèi captain 名 fort:2 r
  帅 元帅 yuánshuài marshal 位 fort:1 a
  倭 倭寇 wōkòu raider_from_the_isles 名 coast:1 k foe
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

// ------------------------------------------------------------ kinds of ground
// character, reading, name, the grounds it is a kind of, how often.
const TERRAIN = `
  岭 lǐng   mountain_range    mountain 0
  岳 yuè    great_mountain    mountain 0
  巅 diān   summit            peak 0
  洋 yáng   ocean             deep 0
  波 bō     wave              deep 0
  河 hé     river             water 0
  浪 làng   breaker           great 0
  砂 shā    coarse_sand       sand 0
  卤 lǔ     brine             saltpan 0
  碎 suì    broken_stone      rubble 0
  璃 lí     glazed_tile       gilded 0
  岫 xiù    peak_with_a_cave  karst 0
  嶂 zhàng  screen_of_cliffs  mountain/cliff 2
  岑 cén    small_high_hill   karst/hill 3
  岵 hù     wooded_hill       hill 2
  屺 qǐ     bare_hill         rock/loess 1
  冈 gāng   ridge             ridgeway/hill 2
  峤 jiào   sharp_peak        peak/karst 2
  崮 gù     flat-topped_hill  loess/mountain 1
  嵎 yú     mountain_fold     mountain 1
  峪 yù     mountain_glen     valley/mountain 1
  麓 lù     foot_of_a_hill    slope 2
  阪 bǎn    hillside          slope 2
  坳 ào     hollow_in_a_hill  valley 2
  坪 píng   level_ground      alpine 2
  壑 hè     deep_gully        gully/valley 2
  堑 qiàn   chasm             gully 2
  矶 jī     rock_over_water   rock 1
  砾 lì     gravel            rock/rubble 2
  碛 qì     stony_desert      desert 2
  壤 rǎng   loam              soil/field 3
  尘 chén   dust              desert/loess 1
  埃 āi     fine_dust         loess 1
  坷 kě     rough_ground      loess/soil 1
  圹 kuàng  open_waste        waste/steppe 1
  垠 yín    boundless_plain   steppe 1
  隰 xí     low_wet_ground    moss/marsh 2
  泽 zé     wetland           marsh 3
  洼 wā     sunken_ground     marsh/moss 2
  薮 sǒu    reedy_swamp       marsh 2
  淖 nào    mire              marsh 2
  淤 yū     silt              clay/tidal 3
  滨 bīn    water's_edge      beach 2
  湄 méi    grassy_bank       shallow 1
  浒 hǔ     waterside         sand/shallow 1
  汀 tīng   sandspit          sand/islet 2
  渚 zhǔ    small_island      islet 3
  汐 xī     evening_tide      tidal 3
  涛 tāo    great_wave        deep/great 3
  澜 lán    billow            deep/lake 2
  溟 míng   dark_sea          deep 2
  漪 yī     ripple            lake/pond 3
  涟 lián   ripples           lake/pond 2
  泊 pō     still_lake        lake 2
  淀 diàn   shallow_lake      lake 2
  渊 yuān   abyss             pool/lake 2
  涡 wō     eddy              great/water 2
  漩 xuán   whirlpool         great/bay 1
  流 liú    current           water/great 3
  涓 juān   trickle           brook/spring 3
  沫 mò     foam              falls/shallow 1
  汊 chà    side_channel      shallow/brook 1
  浜 bāng   creek             brook 2
  泷 lóng   white_water       rapids/ravine 2
  涞 lái    little_brook      brook 1
  潴 zhū    standing_water    reservoir 2
  陂 bēi    hill_pond         reservoir 2
  堤 dī     embankment        dyke 3
  岬 jiǎ    headland          reef 1
  阡 qiān   north-south_field_path balk 1
  垄 lǒng   ridge_between_fields balk 0
  渍 zì     flooded_field     paddy 2
  塍 chéng  bank_of_a_paddy   paddy 1
  畦 qí     vegetable_bed     field 3
  圃 pǔ     kitchen_garden    field 2
  畴 chóu   farmland          field 1
  霰 xiàn   sleet             snow 1
  皑 ái     white_snow        snow 1
  凌 líng   ice               glacier/snow 1
  冽 liè    bitter_cold       tundra 1
  陌 mò     path_in_the_fields balk 2
  途 tú     way               road 2
  衢 qú     great_crossroads  street 2
  磡 kàn    sea_cliff         reef/cliff 1
  垣 yuán   low_wall          wall/earth 2
  墉 yōng   fortified_wall    rampart 2
  堞 dié    battlement        rampart 3
  甍 méng   ridge-pole        ridge 2
  椽 chuán  rafter            shingle 0
  甓 pì     glazed_brick      plaza 2
  墀 chí    palace_courtyard  slab/terrace 2
  陛 bì     palace_steps      stairs 3
  牖 yǒu    lattice_window    window 3
  庭 tíng   courtyard         slab 1
  棂 líng   window_bars       window 2
  窟 kū     den               cavern 2
  罅 xià    crack_in_the_rock cavern/stone 1
  隧 suì    tunnel            cavern/crypt 1
  茔 yíng   burial_ground     crypt 2
  圬 wū     plaster           slabs 1
`;

// ------------------------------------------------------------ stores
// Goods by where they are kept: character, reading, name, shade, whether it
// stands in the way, and the stores it is found in. A house is stocked from
// the stores of its kind (trades.js), a tomb from the tomb's.
const STORES = `
  // In the kitchen and at table.
  =锅 kitchen
  =bowl kitchen
  =盘 kitchen
  =杯 kitchen
  =勺 kitchen
  =盆 kitchen
  =桶 kitchen,farm
  =knife kitchen,weapons
  =蛋 kitchen,market
  =肉 kitchen
  =饼 kitchen,market
  =糕 kitchen,market
  盒 hé     small_box a - kitchen,ladies
  盏 zhǎn   little_cup w - kitchen,temple
  盅 zhōng  handleless_cup b - kitchen
  瓯 ōu     tea_bowl c - kitchen
  瓮 wèng   great_urn n solid kitchen,cellar
  甑 zèng   rice_steamer n solid kitchen
  釜 fǔ     cauldron k solid kitchen
  屉 tì     steamer_tray y - kitchen
  筛 shāi   sieve y - kitchen,farm
  箅 bì     steaming_grid y - kitchen
  笊 zhào   wicker_ladle y - kitchen
  帚 zhǒu   broom y - kitchen,temple
  箕 jī     winnowing_basket y - farm,kitchen
  米 mǐ     rice w - kitchen,market
  饭 fàn    cooked_rice w - kitchen
  粥 zhōu   porridge w - kitchen
  羹 gēng   thick_soup o - kitchen
  馍 mó     steamed_bun w - kitchen,market
  粽 zòng   rice_dumplings_in_leaves g - kitchen,market
  粑 bā     sticky_cake p - market
  馄 hún    wonton w - kitchen
  腊 là     cured_meat r - kitchen,cellar
  脯 fǔ     jerky r - market,hunt
  脍 kuài   sliced_raw_fish p - kitchen
  酱 jiàng  soybean_paste n solid cellar,market
  腌 yān    pickles g solid cellar
  醪 láo    unstrained_wine y solid cellar
  醴 lǐ     sweet_wine a - cellar,palace
  酎 zhòu   strong_wine o solid cellar
  斛 hú     grain_measure n solid farm,market
  升 shēng  pint_measure n - market
  柴 chái   firewood n solid kitchen,hunt
  皿 mǐn    vessel w - kitchen
  煲 bāo    clay_pot n solid kitchen
  饽 bō     steamed_cake y - kitchen,market
  箪 dān    rice_basket y - kitchen
  埕 chéng  wine_jar n solid cellar
  粿 guǒ    rice_cake w - market
  // For the house, and to wear.
  =枕 ladies
  =镜 ladies
  =梳 ladies
  =扇 ladies,market
  =衣 ladies
  =毯 ladies,palace
  帘 lián   door_curtain b - ladies
  幔 màn    hangings v - ladies,palace
  帷 wéi    curtain r - palace
  褥 rù     mattress r - ladies
  几 jī     low_table n solid study,ladies
  榻 tà     couch n solid ladies,study
  匣 xiá    casket a - ladies,tomb
  箧 qiè    travelling_case n solid study,ladies
  篦 bì     fine_comb y - ladies
  钗 chāi   hairpin a - ladies,jewels
  簪 zān    jade_hairpin g - ladies,jewels
  镯 zhuó   bracelet g - jewels
  环 huán   ring c - jewels,tomb
  佩 pèi    girdle_pendant g - jewels,tomb
  璎 yīng   bead_necklace r - jewels
  裙 qún    skirt p - ladies,market
  袍 páo    robe b - ladies,palace
  袖 xiù    sleeve v - ladies
  襦 rú     short_jacket o - ladies
  裤 kù     trousers k - market
  袜 wà     socks w - market
  裘 qiú    fur_coat n - hunt,market
  履 lǚ     cloth_shoes r - ladies
  屐 jī     wooden_clogs n - market
  笠 lì     rain_hat y - farm,boats
  蓑 suō    straw_raincoat y - farm,boats
  绢 juàn   thin_silk p - cloths
  绫 líng   patterned_silk c - cloths
  缎 duàn   satin r - cloths
  绡 xiāo   raw_silk w - cloths
  纱 shā    gauze w - cloths
  绒 róng   velvet v - cloths
  绣 xiù    embroidery r - cloths,ladies
  帛 bó     silk_roll a - cloths,palace,tomb
  缯 zēng   heavy_silk o - cloths
  线 xiàn   thread r - cloths
  针 zhēn   needle s - cloths
  杼 zhù    weaver's_shuttle n - cloths
  纺 fǎng   spun_silk w - cloths
  簟 diàn   fine_bamboo_mat y - ladies
  纨 wán    fine_white_silk w - cloths,ladies
  缇 tí     orange_silk o - cloths
  // For the scholar.
  =writing_brush study
  =ink study
  =inkstone study
  =paper study
  =painting study
  =chessboard study
  =zither study,music
  卷 juàn   scroll y - study,temple
  册 cè     bamboo_book y - study,tomb
  简 jiǎn   bamboo_slips y - study,tomb
  印 yìn    seal r - study,palace
  帖 tiè    model_calligraphy w - study
  笺 jiān   fine_notepaper p - study
  弈 yì     game_of_go w solid study
  骰 tóu    dice w - games
  筹 chóu   tally_sticks y - games
  壎 xūn    ocarina n - music
  幛 zhàng  hanging_scroll r - study
  鞠 jū     kick-ball n - games,market
  // To play on.
  =笛 music
  =琵 music
  =锣 music
  =drum music
  =铃 music,temple
  箫 xiāo   end-blown_flute y - music
  笙 shēng  mouth_organ y - music
  瑟 sè     great_zither n solid music,tomb
  筝 zhēng  plucked_zither o solid music
  阮 ruǎn   moon_lute o - music
  笳 jiā    reed_pipe y - music
  唢 suǒ    shawm a - music
  钹 bó     cymbals a - music,temple
  磬 qìng   stone_chime c solid music,temple,tomb
  铎 duó    great_hand_bell a - music,tomb
  镛 yōng   great_bronze_bell a solid music,tomb
  // To fight with.
  =弩 weapons
  =箭 weapons,hunt
  =spear weapons
  =halberd weapons
  =shield weapons
  =armour weapons
  =helmet weapons
  =sword weapons
  戈 gē     dagger-axe s - weapons,tomb
  枪 qiāng  long_spear s - weapons
  戚 qī     battle_axe s - weapons,tomb
  钺 yuè    great_axe a - weapons,tomb
  棍 gùn    staff n - weapons
  棒 bàng   cudgel n - weapons
  杖 zhàng  walking_staff n - temple,weapons
  匕 bǐ     dagger s - weapons
  鞘 qiào   scabbard k - weapons
  锏 jiǎn   iron_mace s - weapons
  铠 kǎi    iron_mail s solid weapons
  胄 zhòu   war_helm s - weapons,tomb
  韬 tāo    bow-case n - weapons,hunt
  弦 xián   bowstring w - weapons
  帜 zhì    pennant r solid weapons
  旌 jīng   feathered_banner p solid weapons,palace
  麾 huī    commander's_flag r solid weapons
  纛 dào    great_army_banner r solid weapons
  // For fields and beasts.
  =锄 farm
  =镰 farm
  =耙 farm
  =篮 farm,market
  =袋 farm,cellar
  =plough farm
  耒 lěi    wooden_spade n - farm
  耜 sì     ploughshare s - farm
  锹 qiāo   shovel s - farm
  镐 gǎo    pickaxe s - farm,mine
  铲 chǎn   scraper s - farm,mine
  箩 luó    grain_basket y solid farm,market
  畚 běn    earth_basket y - farm,mine
  扁 biǎn   carrying_pole n - farm
  绳 shéng  rope y - farm,boats,tack
  种 zhǒng  seed_corn a - farm
  秆 gǎn    straw y solid farm,tack
  糠 kāng   chaff y - farm,tack
  =saddle tack
  =鞭 tack
  缰 jiāng  bridle_rope n - tack
  辔 pèi    reins n - tack
  镫 dèng   stirrup s - tack
  轭 è      yoke n - tack,carts
  鞯 jiān   saddle_blanket r - tack
  辕 yuán   cart_shaft n solid carts
  辐 fú     spokes n - carts
  毂 gǔ     hub k - carts
  舆 yú     carriage_body r solid carts,palace
  辇 niǎn   hand-drawn_carriage a solid palace,carts
  轺 yáo    light_gig n solid carts
  笸 pǒ     flat_basket y - farm
  戽 hù     water_scoop n - farm
  砻 lóng   rice_huller n solid farm
  // For the river and the hunt.
  =net boats
  =creel boats
  =oar boats
  =缆 boats
  =锚 boats
  篙 gāo    punting_pole y - boats
  舵 duò    rudder n - boats
  橹 lǔ     sculling_oar n - boats
  罾 zēng   lift_net w solid boats
  罟 gǔ     drag_net w - boats
  笱 gǒu    fish_trap y - boats
  钩 gōu    hook s - boats
  竿 gān    fishing_rod y - boats
  篷 péng   boat_awning n solid boats
  =hide hunt
  夹 jiā    snare s - hunt
  罝 jū     hare_net w - hunt
  犄 jī     horns w - hunt
  革 gé     tanned_leather n solid hunt,tack
  艇 tǐng   light_boat o solid boats
  舶 bó     sea-going_ship r solid wayharbour
  楫 jí     paddle n - boats
  筌 quán   bamboo_fish_trap y - boats
  碇 dìng   stone_anchor s - boats
  // By the road.
  碣 jié    round-topped_stone s solid wayside
  礅 dūn    stone_seat s solid wayside
  幢 chuáng sutra_pillar w solid wayside,temple
  碉 diāo   watch_blockhouse n solid wayside
  // In temples.
  =incense temple
  =candle temple
  =幡 temple
  =符 temple,alchemy
  钵 bō     alms_bowl k - temple
  杵 chǔ    pestle a - temple,alchemy
  铙 náo    great_cymbals a - temple
  偈 jì     hymn_board n - temple
  舍 shè    relic_box a - temple
  祭 jì     offerings r solid temple
  =丹 alchemy
  =medicine alchemy
  汞 gǒng   quicksilver s - alchemy
  硫 liú    sulphur y - alchemy
  砒 pī     arsenic w - alchemy
  矾 fán    alum w - alchemy
  铅 qiān   lead k - alchemy,mine
  硝 xiāo   saltpetre w - alchemy,mine
  砭 biān   stone_needle s - alchemy
  // Precious stones.
  =珠 jewels,tomb
  =冠 jewels,palace,tomb
  珂 kē     white_agate w - jewels
  琥 hǔ     amber o - jewels
  玛 mǎ     agate r - jewels
  碧 bì     green_jasper g - jewels
  瑙 nǎo    banded_agate o - jewels
  琅 láng   blue_coral_stone b - jewels
  瑶 yáo    precious_jade g - jewels,palace
  璞 pú     uncut_jade n - jewels,mine
  翡 fěi    kingfisher_jade g - jewels
  瑜 yú     flawless_jade c - jewels
  玑 jī     uneven_pearl w - jewels
  璇 xuán   star_jade c - jewels
  珥 ěr     earring c - jewels
  珰 dāng   ear_pendant w - jewels
  玖 jiǔ    black_jade k - jewels,tomb
  // In palaces.
  =玺 palace
  =screen palace
  冕 miǎn   crown_of_beads a - palace,tomb
  笏 hù     court_tablet w - palace
  帑 tǎng   treasure_of_state a solid palace
  贡 gòng   tribute r solid palace
  衮 gǔn    imperial_robe a - palace
  绶 shòu   seal_ribbon r - palace
  鼐 nài    greatest_tripod g solid palace,tomb
  // What is laid with the dead: bronzes and jades.
  尊 zūn    wine_vase g solid tomb
  彝 yí     sacrificial_bronze g solid tomb
  觚 gū     trumpet_goblet g - tomb
  斝 jiǎ    three-legged_goblet g - tomb
  卣 yǒu    wine_bucket g solid tomb
  罍 léi    great_wine_urn g solid tomb
  簋 guǐ    food_tureen g - tomb
  簠 fǔ     square_dish g - tomb
  鬲 lì     hollow-legged_pot n - tomb
  甗 yǎn    bronze_steamer g solid tomb
  盉 hé     wine_kettle g - tomb
  觥 gōng   beast-shaped_ewer g - tomb
  瓿 bù     squat_jar n - tomb
  璧 bì     jade_disc g - tomb
  琮 cóng   jade_tube y solid tomb
  圭 guī    jade_tablet c - tomb
  璋 zhāng  jade_blade w - tomb
  璜 huáng  jade_half-ring g - tomb
  玦 jué    broken_ring_of_jade w - tomb
  珩 héng   girdle_jade c - tomb
  琛 chēn   heirloom_treasure a - tomb
  // Underground, and at the pit.
  =orecart mine
  =charcoal mine
  =timber mine
  =hammer mine
  钻 zuàn   drill s - mine
  楔 xiē    wedge n - mine
  // In the market.
  =筐 market,cellar
  =伞 market
  =鞋 market
  =帽 market
  =糖 market
  果 guǒ    fruit r - market
  茗 míng   fine_tea g - market,study
  玩 wán    toy r - market
  饴 yí     malt_sugar a - market
  钉 dīng   nails s - market
`;

// ------------------------------------------------------------ landmarks
// Small scenes that stand by themselves in the wild: the country, how common,
// the name in both languages, a plan, and what its letters are (a thing, or
// a ground after \`_\`).
const LANDMARKS = [
  ['steppe', 4, '敖包', 'Cairn', ['. o .', 'o B o', 'ooooo'], { o: 'boulder', B: '幡' }],
  ['steppe', 2, '石人', 'Stone Men', ['s . s', '. f .', 's . s'], { s: 'statue', f: '_alpine' }],
  ['steppe', 2, '马圈', 'Horse Corral', ['fffffff', 'f     f', 'f h t f', 'fff fff'], { f: 'fence', h: 'hay', t: 'trough' }],
  ['desert', 3, '枯井', 'Dry Well', ['b . .', '. w .', '. . b'], { b: 'bones', w: 'well' }],
  ['desert', 2, '沙中破车', 'Wreck of a Caravan', ['b 辐 .', '辕 筐 b', '. 袋 骨'], { b: 'bones', 骨: 'skull' }],
  ['desert', 2, '烽燧', 'Beacon Tower', ['EEEE', 'E  E', 'E fE', 'EE E'], { E: '_earth', f: 'fire' }],
  ['grass', 3, '古树', 'Ancient Tree', ['. t .', 'tTTTt', '.TTT.', 't T t'], { t: 'pagodaTree', T: 'banyan' }],
  ['grass', 3, '土地庙', 'Shrine of the Earth God', [' W W ', ' WnW ', ' i c '], { W: '_wall', n: 'niche', i: 'incense', c: 'candle' }],
  ['grass', 2, '蜂场', 'Bee Yard', ['h h h', ' f f ', 'h h h'], { h: 'hive', f: 'flower' }],
  ['grass', 2, '柴堆', 'Woodpile', ['柴柴柴', ' s a'], { s: 'stump', a: 'axe' }],
  ['grass', 2, '野冢', 'Nameless Graves', ['g s g', '. . .', 'g . g'], { g: 'grave', s: 'stele' }],
  ['trees', 3, '猎人陷阱', "Hunter's Trap", ['. 夹 .', '夹 肉 夹', '. 罝 .'], {}],
  ['trees', 2, '炭窑', "Charcoal Burner's Kiln", [' 柴柴 ', ' k c ', ' a s '], { k: 'kiln', c: 'charcoal', a: 'axe', s: 'stump' }],
  ['trees', 2, '倒树', 'Fallen Giant', ['m TTTT f', ' f TTTTT'], { T: 'timber', m: 'mushroom', f: 'fern' }],
  ['trees', 2, '仙人圈', 'Fairy Ring', [' m m ', 'm   m', 'm l m', 'm   m', ' m m '], { m: 'mushroom', l: 'lingzhi' }],
  ['taiga', 3, '雪屋', "Trapper's Shelter", ['LLLL', 'L bL', 'L  L', 'LL L'], { L: '_logs', b: 'hide' }],
  ['taiga', 2, '狼窝', 'Wolf Den', ['oboo', 'o  b', 'oo o'], { o: 'boulder', b: 'bones' }],
  ['bamboo', 3, '竹亭', 'Bamboo Arbour', ['b b b', ' p t ', 'b b b'], { b: 'bamboo', p: 'pavilion', t: 'teapot' }],
  ['jungle', 3, '藤蔓古像', 'Idol in the Vines', ['v o v', 'o B o', 'v i v'], { v: 'vine', o: 'boulder', B: 'buddha', i: 'incense' }],
  ['alpine', 3, '经幡', 'Prayer Flags', ['幡 幡 幡', ' o o ', '幡 幡 幡'], { o: 'boulder' }],
  ['rock', 3, '石阵', 'Ring of Stones', [' s s ', 's   s', '  c  ', 's   s', ' s s '], { s: 'stele', c: 'censer' }],
  ['loess', 3, '窑洞', 'Cave Dwelling', ['EEEEE', 'E bsE', 'E   E', 'EE EE'], { E: '_earth', b: '炕', s: 'stove' }],
  ['loess', 2, '打谷场', 'Threshing Floor', ['h . h', '. 碾 .', '箕 . w'], { h: 'hay', w: 'wheat' }],
  ['beach', 4, '搁浅的船', 'Beached Boat', [' 桅 ', ' b b', ' 缆 锚'], { b: 'boat' }],
  ['beach', 2, '晒鱼架', 'Drying Racks', ['d d d', ' c n ', 'd d d'], { d: 'driedfish', c: 'creel', n: 'net' }],
  ['beach', 1, '鲸骨', 'Whale Bones', ['b b b b', ' s    b', 'b b b b'], { b: 'bones', s: 'skull' }],
  ['tundra', 3, '鹿角堆', 'Pile of Antlers', [' 犄 ', '犄 犄 犄', ' b '], { b: 'bones' }],
  ['marsh', 3, '渔梁', 'Fish Weir', ['笱 r 笱', ' r 罾 r', '笱 r 笱'], { r: 'reed' }],
];

// ------------------------------------------------------------ told apart

const FLORA = {}, FAUNA = {}, FOLK = {}, STOCK = {};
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
// The kinds of each ground go in among its own characters, and have words of
// their own.
const KIND_OF = {};
for (const g of Object.values(GROUND)) g.drawn = g.drawn.repeat(5);
for (const [char, pinyin, en, grounds, often] of rows(TERRAIN)) {
  KIND_OF[char] = noun(char, pinyin, spaced(en));
  for (const g of grounds.split('/')) GROUND[g].drawn += char.repeat(+(often ?? 1));
}
for (const [key, pinyin, en, letter, ways] of rows(GOODS)) {
  THING[key] = ways ? solid(key, pinyin, spaced(en)) : noun(key, pinyin, spaced(en));
  COLOURS.thing[key] = shade(letter, key);
}
for (const [head, ...r] of rows(STORES)) {
  const known = head.startsWith('='), key = known ? head.slice(1) : head;
  if (!known) {
    const [pinyin, en, letter, ways] = r.splice(0, 4);
    THING[key] = ways === 'solid' ? solid(key, pinyin, spaced(en)) : noun(key, pinyin, spaced(en));
    COLOURS.thing[key] = shade(letter, key);
  }
  for (const pool of r[0].split(',')) put_(STOCK, pool, key);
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
// The character a ground is drawn with at a place.
const drawnAs = (seed, ground, x, y) => { const { drawn } = GROUND[ground]; return drawn[hash(seed, 21, x, y) % drawn.length]; };
// What grows at a place of such warmth (in hundredths).
const suited = new Map();
function flora(place, warm, roll) {
  const step = Math.round(warm / 6), key = `${place}${step}`;
  if (!suited.has(key)) suited.set(key, (FLORA[place] ?? []).filter(e => e.lo <= step * 6 && step * 6 <= e.hi));
  const list = suited.get(key);
  return list.length ? drawn_(list, roll).key : null;
}
