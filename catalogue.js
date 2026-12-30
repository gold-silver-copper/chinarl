// Everything there is, a line each: the grounds, the things that stand on
// them, and who walks about. What it is called, how it looks, what it is like
// and where it is found are said here and nowhere else, so that to add
// something to the world is to write its line.
//
// `key:字` is what the code calls a thing and its character on the map; only
// the character, where they are the same. What it is like: `blocks` stops feet,
// `hides` stops eyes, `shines=` is how far its light reaches in tiles. Where it
// is found: `place:often`, with `x` how many together and `@` the coldest and
// the warmest it bears (0 the snows, 100 the far south).

// ------------------------------------------------------------ grounds
// key:character, the characters it is drawn with, reading, name, colours of
// the ground and of its character, what it is like, and what a stretch of it
// is called. `soft` ground runs into its neighbours, `sways` in the wind,
// stands `high=` or `rises` with the land, and is `green=` by the climate. A
// `road` leads somewhere, a `span` over water; a `wall` is built, and `rock` is not.
const GROUNDS_ = `
  void:空       -        kōng   nothing            0c0d16 0c0d16 blocks,hides
  // The land.
  deep:海       海海洋波 hǎi    sea                20407c 3560a4 blocks,wet,soft                 大海/Open_Sea
  shallow:浅    浅水     qiǎn   shallows           3f94c0 68b8d8 wet,soft                        水边/Water's_Edge
  water:水      水水河波 shuǐ   water              2f5ab0 4a80d0 blocks,wet,soft                 河边/Riverside
  lake:湖       湖水水波 hú     lake               2c6aa8 4a90c8 blocks,wet,soft                 湖上/On_the_Lake
  falls:瀑      -        pù     waterfall          6ab0e0 e0f4ff blocks,wet,soft,rises           瀑布/Waterfall
  beach:滩      沙沙滩   tān    beach              e4c488 f4daa4 soft                            海滩/Seashore
  sand:沙       沙沙砂   shā    sand               d0a468 e4c088 soft                            河滩/Sandbank
  desert:漠     漠沙沙   mò     desert             d89c54 ecb870 soft                            大漠/Great_Desert
  steppe:原     原草草   yuán   steppe             a8a050 c0b868 soft,sways                      草原/Steppe
  grass:草      -        cǎo    grass              2a6a4a 3f8a58 soft,sways,green=0
  moss:苔       苔草     tái    moss               225a48 327a56 soft,sways,green=-0.08
  marsh:沼      沼泥     zhǎo   marsh              3c5a50 587868 wet,soft,sways                  沼泽/Marshland
  soil:土       -        tǔ     soil               6a4a44 866058 soft
  rock:石       -        shí    stone              5c6478 7c869a soft,rises                      山脚/Foothills
  mountain:山   山山岭岳 shān   mountain           46506c 6a7698 blocks,soft,tall,rises,rock     群山/Mountains
  peak:峰       峰峰巅   fēng   peak               a8b8d4 7890b8 blocks,soft,tall,rises,rock     高峰/High_Peaks
  snow:雪       -        xuě    snow               bccedc 90aac0 soft,rises                      雪原/Snowfield
  // What people have made of it.
  road:路       路路道   lù     road               8a6a5a a88470 soft,road                       路上/On_the_Road
  street:街     -        jiē    street             7c7078 948890 road
  plaza:砖      -        zhuān  paving_brick       8c8088 a49aa0 -
  slab:板       -        bǎn    stone_slab         b4aeb0 ccc8c8 -
  mosaic:纹     -        wén    pattern            8c4048 b46068 -
  brocade:锦    -        jǐn    brocade            b48838 dcb458 -
  array:阵      -        zhèn   spirit_array       10405c 58e0ff -
  bridge:桥     -        qiáo   bridge             8c5038 b07050 road,span
  paddy:田      -        tián   paddy_field        3a7a78 58a09a wet,sways
  field:垄      垄土     lǒng   field_ridge        7a5a3c 94704c sways
  floor:地      -        dì     floor              5c4048 785660 -
  wall:墙       -        qiáng  wall               94707a b8949a blocks,hides,tall,high=1.6,wall
  rampart:城    -        chéng  city_wall          5a5c6c 82869a blocks,hides,tall,high=2.6,wall
  palace:宫     -        gōng   palace_wall        a03038 d05850 blocks,hides,tall,high=1.8,wall
  palisade:栅   -        zhà    palisade           6c4830 9c7048 blocks,hides,tall,high=1.5,wall
  earth:夯      -        hāng   rammed_earth       a07048 c49468 blocks,hides,tall,high=2,wall
  window:窗     -        chuāng window             4c4454 c8b088 blocks,hides,tall
  // Roofs, over what is inside.
  tiles:瓦      -        wǎ     roof_tile          333c57 54607e tall
  thatch:茅     -        máo    thatch             8c6c3c b08c50 tall
  gilded:琉     琉璃     liú    glazed_tile        b87820 f0b840 tall
  felt:毡       -        zhān   felt               d8d4cc f0ece4 blocks,hides,tall
  ridge:脊      -        jǐ     roof_ridge         4c5674 7c88a8 tall
  // The finer kinds of water, of land, of road, and what ruin leaves.
  brook:溪      溪溪水   xī     brook              3f94c0 68b8d8 wet,soft                        溪边/By_a_Brook
  ravine:涧     涧水     jiàn   mountain_stream    5ca8d0 a8dcf0 wet,soft,rises                  山涧/Mountain_Stream
  great:江      江江水浪 jiāng  great_river        26509c 4474c0 blocks,wet,soft                 大江/Great_River
  spring:泉     -        quán   spring             70c8e0 d8f8ff wet,soft                        泉边/By_a_Spring
  pool:潭       -        tán    deep_pool          1c4c80 3c74ac blocks,wet,soft                 深潭/Deep_Pool
  bay:湾        湾水海   wān    bay                2c6098 4c88bc blocks,wet,soft                 海湾/Bay
  islet:洲      洲草沙   zhōu   river_island       8c9c58 a8b870 soft,sways                      小洲/River_Island
  canal:渠      -        qú     irrigation_ditch   3c88a8 6cb4cc wet
  pond:池       池水     chí    pond               2f74a0 58a0c4 blocks,wet,soft
  cliff:崖      崖崖壁   yá     cliff              3c4258 5c6480 blocks,hides,soft,tall,rises,rock 悬崖/Cliffs
  slope:坡      坡草     pō     slope              3c7850 559468 soft,sways,green=0.1            山坡/Hillside
  hill:丘       丘丘草   qiū    hill               4c8854 68a468 soft,sways,green=0.2            丘陵/Hills
  ridgeway:岗   -        gǎng   ridge              5c8c58 78a86c soft,sways,green=0.3            山岗/Ridge
  valley:谷     谷草     gǔ     valley             1f5c44 34785c soft,sways,green=-0.2           山谷/Valley
  gully:沟      -        gōu    gully              8c6840 a88458 soft                            沟壑/Gullies
  clay:泥       -        ní     clay               7c5444 9a7060 soft                            泥滩/Clay_Flats
  path:径       -        jìng   path               7c6450 9a8068 soft,road                       小径/Footpath
  highway:道    -        dào    highway            9c7c68 b89880 soft,road                       大道/Highway
  cliffway:栈   -        zhàn   plank_road         7c5838 a87c50 road                            栈道/Cliff_Walkway
  causeway:堤   -        dī     causeway           8c7c60 a89878 road                            长堤/Causeway
  lane:巷       -        xiàng  lane               74686c 8c8084 road
  terrace:台    -        tái    terrace            c0b8b4 d8d0cc -
  stairs:级     -        jí     stone_steps        a49c9c c0b8b8 -
  gallery:廊    -        láng   covered_walk       8c5444 b0745c -
  saltpan:盐    盐卤     yán    salt_pan           b8c8d0 e8f4f8 wet
  rubble:砾     砾碎瓦   lì     rubble             5c5458 7c7478 soft
  ash:灰        -        huī    ash                4c484c 68646a soft                            火山/Volcano
  char:焦       -        jiāo   scorched_earth     2c2424 4c3c38 soft
  waste:荒      荒草     huāng  wasteland          5c6844 788458 soft,sways,green=-0.12
  frieze:壁     -        bì     spirit_screen      a89890 c8b8b0 blocks,hides,tall,wall
  plaque:匾     -        biǎn   plaque             3c2c34 f0c050 blocks,hides
  finial:吻     -        wěn    roof_dragon        4c5674 f0d060 -
  couplet:联    -        lián   door_couplet       a83038 ffd070 blocks,hides
  // Water that has been led, held or crossed.
  waterway:漕   漕漕水   cáo    grand_canal        2c68a0 58a0d0 blocks,wet
  reservoir:塘  塘水     táng   reservoir          347c98 64acc0 blocks,wet                      水塘/Reservoir
  rapids:湍     湍水     tuān   rapids             58a4d4 d0ecfc wet                             急流/Rapids
  estuary:浦    浦江水   pǔ     river_mouth        2c5c98 5088bc blocks,wet                      江口/River_Mouth
  dyke:圩       -        wéi    dyke               8c8058 b0a474 road
  dam:坝        -        bà     dam                8c8c90 b4b4b8 -
  weir:堰       -        yàn    weir               94908c c0bcb4 road
  lock:闸       -        zhá    sluice_gate        745040 d09868 road
  wharf:埠      -        bù     wharf              9c8c84 bcaca0 road
  ford:津       -        jīn    ford               7c9ca0 b0ccc8 road,span
  pontoon:浮    -        fú     floating_bridge    946040 c89060 road,span
  ropebridge:索 -        suǒ    rope_bridge        80603c b89058 road,span
  archbridge:拱 -        gǒng   arched_bridge      a8a4a4 d0ccc8 road,span
  // Ways that few go.
  balk:埂       -        gěng   path_between_fields 74683c 988c58 road
  track:辙      -        zhé    wheel_track        a48050 846038 road
  steps:磴      -        dèng   steps_in_the_rock  787c84 a0a4ac road
  trail:蹊      -        xī     forest_trail       545438 78784c road
  // Rarer country.
  dune:丘       -        qiū    sand_dune          ecb474 ffd898 soft                            沙丘/Sand_Dunes
  scree:砾      -        lì     scree              85839a abb0c0 soft,rises                      碎石坡/Scree_Slope
  litter:叶     -        yè     fallen_leaves      59553b 847a4e soft                            林间/Woodland
  tundra:冻     冻冻雪   dòng   frozen_ground      8c9c9c a8b8b8 soft                            冻原/Tundra
  alpine:甸     甸草     diàn   mountain_meadow    5c9c58 7cb870 soft,sways,rises                高山草甸/Mountain_Meadow
  loess:塬      塬土     yuán   loess_plateau      b8904c d0a864 soft                            黄土高原/Loess_Plateau
  alkali:碱     -        jiǎn   alkali_flat        c8c4b0 e4e0d0 soft                            盐碱地/Salt_Flats
  karst:峦      峦峦岫   luán   steep_green_peak   2c6050 4c8c70 blocks,hides,soft,tall,high=4.5,rock 石峰林/Forest_of_Stone_Peaks
  glacier:冰    冰冰雪   bīng   glacier            88c0e0 c4ecfc blocks,soft,rises,rock          冰川/Glacier
  tidal:潮      潮沙泥   cháo   tidal_flat         8c8c78 a8a890 wet,soft                        潮滩/Tidal_Flats
  reef:礁       礁水     jiāo   reef               2c98a0 58c4c4 blocks,wet,soft                 珊瑚礁/Coral_Reef
  hotspring:汤  -        tāng   hot_spring         58c0b0 a8f0e0 wet,soft                        温泉/Hot_Springs
  lava:熔       -        róng   lava               c83810 ffb030 blocks,soft,rises,shines=5      火山/Volcano
  crater:焰     焰熔     yàn    crater             f06010 ffe060 blocks,soft,rises,shines=9
  // Walls by what the country has to build with.
  logs:木       -        mù     log_wall           6c4830 946844 blocks,hides,tall,high=1.6,wall
  masonry:砌    -        qì     dry-stone_wall     787880 9c9ca4 blocks,hides,tall,high=1.6,wall
  wattle:篱     -        lí     bamboo_wall        8c8840 b4b05c blocks,hides,tall,high=1.4,wall
  shingle:椽    -        chuán  shingled_roof      5c4438 7c6050 tall
  slate:板      -        bǎn    slate_roof         54606c 74808c tall
  sod:草        -        cǎo    turf_roof          4c7c40 6c9c58 tall
  pier:栈       -        zhàn   pier               7c5838 a07850 -
  // Under it.
  cavern:穴     穴石土   xué    cave_floor         3c3848 524e62 soft
  stone:岩      -        yán    bedrock            1c1c28 2c2c3c blocks,hides,tall,rock
  crypt:墓      墓砖砖   mù     tomb_floor         484454 5e5a6e -
  slabs:壁      -        bì     tomb_wall          2a2838 444258 blocks,hides,tall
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

// ------------------------------------------------------------ things
// key:character, reading, name, colour, what it is like, where it is found: in
// the wild by its climate, and in the stores that houses and tombs are filled
// from. An `ore` glints in the rock.
const THINGS_ = `
  // Trees of the forest.
  pine:松          sōng  pine                   4cb868 tree,hides wood:7@-60..38
  fir:杉           shān  fir                    38a070 tree,hides wood:7@-60..34
  birch:桦         huà   birch                  d8e0b0 tree       wood:6@-60..30
  cypress:柏       bǎi   cypress                58a888 tree,hides wood:4@-10..48
  poplar:杨        yáng  poplar                 b8d060 tree       wood:4@-10..50,steppe:4@-10..50
  elm:榆           yú    elm                    88c858 tree       wood:5@14..56
  oak:橡           xiàng oak                    a0a848 tree       wood:6@16..58
  maple:枫         fēng  maple                  ff5c3c tree       wood:8@18..60
  pagodaTree:槐    huái  pagoda_tree            9cd070 tree       wood:3@24..62,open:3@24..62
  zelkova:榉       jǔ    zelkova                c89850 tree       wood:4@30..64
  chestnut:栗      lì    chestnut_tree          c08850 tree       wood:4@28..62
  lacquer:漆       qī    lacquer_tree           d04838 tree       wood:3@34..66
  paulownia:桐     tóng  paulownia              c0a8e0 tree       wood:4@34..72
  toon:椿          chūn  toon_tree              d88868 tree       wood:3@34..68
  persimmon:柿     shì   persimmon_tree         f09048 tree       wood:3@30..66,open:3@30..66
  jujube:枣        zǎo   jujube_tree            d07050 tree       wood:3@20..54,open:3@20..54
  pear:梨          lí    pear_tree              f0f0d8 tree       wood:3@26..58,open:3@26..58
  apricot:杏       xìng  apricot_tree           ffc890 tree       wood:3@20..54,open:3@20..54
  peach:桃         táo   peach_tree             ff9ab0 tree       wood:5@30..72,open:5@30..72
  plum:梅          méi   plum_blossom_tree      ff7898 tree       wood:4@34..74,open:4@34..74
  cherry:樱        yīng  cherry_tree            ffc0dc tree       wood:5@30..60
  mulberry:桑      sāng  mulberry_tree          78b850 tree       wood:3@34..80,open:3@34..80
  bamboo:竹        zhú   bamboo                 a7f070 tree,hides wood:9@40..120
  osmanthus:桂     guì   osmanthus              f0c848 tree       wood:5@50..90
  camphor:樟       zhāng camphor_tree           5cc050 tree,hides wood:6@54..120
  nanmu:楠         nán   nanmu                  58a068 tree,hides wood:4@56..110
  sandalwood:檀    tán   sandalwood             a87860 tree,hides wood:3@62..120
  tangerine:橘     jú    tangerine_tree         ffb040 tree       wood:3@60..110,open:3@60..110
  pomelo:柚        yòu   pomelo_tree            d8e060 tree       wood:3@66..120
  palm:棕          zōng  windmill_palm          98c060 tree       wood:3@62..120
  banyan:榕        róng  banyan                 48a848 tree,hides wood:6@68..130
  lychee:荔        lì    lychee_tree            ff7080 tree       wood:4@74..130
  banana:蕉        jiāo  banana_plant           90e060 tree       wood:5@72..130
  coconut:椰       yē    coconut_palm           b0e058 tree       beach:9@62..130
  椴               duàn  linden                 y      tree       wood:4@-20..40
  榛               zhēn  hazel                  n      tree       wood:3@-10..42,under:3@-10..42
  桧               guì   juniper                g      tree       wood:3@-30..44
  桤               qī    alder                  g      tree       wood:3@10..56,shore:3@10..56
  栎               lì    sawtooth_oak           n      tree       wood:4@14..58
  槭               qì    painted_maple          o      tree       wood:5@4..50
  楸               qiū   Manchurian_catalpa     v      tree       wood:3@20..56
  梓               zǐ    Chinese_catalpa        y      tree       wood:3@28..62
  楝               liàn  chinaberry             v      tree       wood:3@46..86
  樗               chū   tree_of_heaven         r      tree       wood:3@28..62
  柘               zhè   silkworm_thorn         a      tree       wood:2@34..66
  栾               luán  golden_rain_tree       a      tree       wood:4@32..66
  楮               chǔ   paper_mulberry         g      tree       wood:3@40..80
  槠               zhū   chinquapin             g      tree       wood:3@54..88
  梧               wú    parasol_tree           y      tree       wood:4@44..80
  榧               fěi   torreya                g      tree       wood:2@48..78
  棠               táng  crabapple              p      tree       wood:4@24..58,open:4@24..58
  李               lǐ    damson                 w      tree       wood:3@32..66,open:3@32..66
  杜               dù    birchleaf_pear         w      tree       wood:2@22..54
  楂               zhā   hawthorn               r      tree       wood:3@18..52,open:3@18..52
  榴               liú   pomegranate            r      tree       wood:3@44..80,open:3@44..80
  枇               pí    loquat                 o      tree       wood:3@54..92
  柑               gān   mandarin_orange        o      tree       wood:3@58..100,open:3@58..100
  橙               chéng orange                 o      tree       wood:3@62..110
  橼               yuán  citron                 a      tree       wood:2@66..110
  柠               níng  lemon                  a      tree       wood:2@68..120
  橄               gǎn   olive                  g      tree       wood:3@72..120
  桫               suō   tree_fern              g      tree       wood:4@74..130
  槟               bīng  betel_palm             y      tree       wood:3@78..130
  桄               guāng sugar_palm             g      tree       wood:2@78..130
  柽               chēng tamarisk               p      tree       desert:3@10..70,shore:3@10..70,loess:3@10..70
  梭               suō   saxaul                 n      tree       desert:5@0..80
  槲               hú    daimyo_oak             n      tree       wood:3@6..48
  柞               zuò   oak_of_the_tussah_moth g      tree       wood:2@12..52
  楷               jiē   Chinese_pistache       r      tree       wood:3@34..70
  枞               cōng  Chinese_fir            g      tree       wood:3@-40..34
  桕               jiù   tallow_tree            r      tree       wood:3@48..90
  榔               láng  Chinese_elm            g      tree       wood:2@36..74
  榈               lǘ    fan_palm               y      tree       wood:3@70..130
  檵               jì    fringe_flower          p      -          under:3@48..90,open:3@48..90
  杞               qǐ    wolfberry              r      -          open:3@0..60,loess:3@0..60,shore:3@0..60
  樆               lí    rowan                  r      tree       wood:2@-20..36,alpine:2@-20..36
  枥               lì    stable_oak             n      tree       wood:2@16..50
  篁               huáng bamboo_thicket         y      tree       wood:3@46..120
  箬               ruò   broad-leaved_bamboo    g      -          under:3@48..110
  筱               xiǎo  dwarf_bamboo           y      -          under:3@20..90
  // On the forest floor.
  mushroom:菇      gū    mushroom               ff8a68 -          under:5@-60..130
  fern:蕨          jué   fern                   68b868 -          under:6@0..130
  vine:藤          téng  vine                   78a850 -          under:4@34..130
  ginseng:参       shēn  ginseng                e8c890 -          under:1@-10..44
  lingzhi:芝       zhī   lingzhi_mushroom       d86848 -          under:1@20..120
  ginger:姜        jiāng ginger                 e8c070 -          under:2@60..120,farm:2@54..120
  orchid:兰        lán   orchid                 c890ff -          under:4@46..120,open:4@46..120
  菌               jùn   toadstool              r      -          under:4@-40..120
  苓               líng  poria                  n      -          under:1@20..90
  薇               wēi   royal_fern             g      -          under:3@10..90
  萱               xuān  daylily                o      -          under:4@16..80,open:4@16..80
  芷               zhǐ   angelica               w      -          under:2@10..60
  芎               xiōng lovage                 w      -          under:1@40..70
  芪               qí    milkvetch              a      -          steppe:2@0..46,open:2@0..46
  葛               gé    kudzu                  v      -          under:3@40..120
  蔓               màn   creeper                g      -          under:3@20..120
  莓               méi   wild_strawberry        r      -          under:4@-20..60,open:4@-20..60
  笋               sǔn   bamboo_shoots          y      -          under:2@44..120
  蓟               jì    thistle                v      -          open:3@0..60,steppe:3@0..60
  荨               qián  nettle                 g      -          under:2@-20..56
  藓               xiǎn  feather_moss           c      -          under:3@-60..60
  堇               jǐn   violet                 v      -          under:4@-10..70,open:4@-10..70
  菟               tù    dodder                 a      -          under:1@20..90
  茱               zhū   dogwood                r      -          under:3@30..70
  栀               zhī   gardenia               w      -          under:4@54..120,open:4@54..120
  荆               jīng  chaste_tree            v      -          under:3@24..80,rock:3@24..80
  鹃               juān  azalea                 p      -          under:5@26..90,rock:5@26..90,alpine:5@26..90
  芨               jí    hyacinth_orchid        v      -          under:2@50..110
  蘑               mó    field_mushroom         w      -          under:3@-30..80,steppe:3@-30..80
  莽               mǎng  star_anise_bush        k      -          under:1@44..100
  莪               é     zedoary                a      -          under:1@56..120
  蘖               niè   new_shoot              y      -          under:2@-20..120
  荏               rěn   perilla                v      -          under:2@20..80,farm:2@20..80
  荪               sūn   sweet_grass            g      -          shore:2@30..90,under:2@30..90
  蔹               liǎn  creeping_vine          r      -          under:2@30..90
  萚               tuò   fallen_leaves          n      -          under:4@-40..60
  桠               yā    forked_branch          n      -          under:1@-40..90
  根               gēn   bare_root              n      -          under:2@-20..130
  株               zhū   felled_trunk           a      -          under:1@-30..90
  枝               zhī   fallen_branch          y      -          under:2@-40..100
  芽               yá    sprout                 g      -          under:2@-10..120
  // In the open.
  flower:花        huā   flower                 ffc0d0 -          open:4@-10..130
  chrysanthemum:菊 jú    chrysanthemum          ffd840 -          open:4@14..66
  peony:芍         sháo  peony                  ff88b8 -          open:3@14..58
  rose:蔷          qiáng wild_rose              ff7898 -          open:4@20..80
  mugwort:艾       ài    mugwort                88b888 -          open:3@14..76
  wormwood:蒿      hāo   wormwood               a0b080 -          open:4@-40..60,steppe:4@-40..60,loess:4@-40..60
  sunflower:葵     kuí   sunflower              ffd030 -          open:3@14..56,loess:3@14..56
  cotton:棉        mián  cotton                 f0f0f0 -          open:1@40..90
  芸               yún   rue                    a      -          open:3@14..60
  茉               mò    jasmine                w      -          open:4@56..120
  芙               fú    hibiscus               p      -          open:4@52..120,shore:4@52..120
  菀               wǎn   aster                  v      -          open:4@-10..54,alpine:4@-10..54
  薰               xūn   sweet_basil            v      -          open:2@30..80
  苜               mù    alfalfa                v      -          open:4@0..56,steppe:4@0..56
  莠               yǒu   foxtail_grass          y      -          open:3@4..90,steppe:3@4..90
  芒               máng  silvergrass            s      -          open:4@34..110,shore:4@34..110
  莎               suō   sedge                  g      -          open:3@-10..100,marsh:3@-10..100
  蓬               péng  fleabane               n      -          steppe:5@-10..70,desert:5@-10..70,loess:5@-10..70
  蓍               shī   yarrow                 w      -          open:3@-20..50,alpine:3@-20..50
  荼               tú    sow_thistle            a      -          open:2@10..80
  苔               tái   reindeer_moss          s      -          tundra:8@-60..24
  葶               tíng  whitlow_grass          a      -          tundra:4@-60..34,alpine:4@-60..34
  蒺               jí    puncture_vine          a      -          desert:4@10..90,steppe:4@10..90
  苁               cōng  desert_broomrape       v      -          desert:2@-10..70
  thorn:棘         jí    thorn_bush             a08850 -          desert:4@-20..90,steppe:4@-20..90,loess:4@-20..90
  苗               miáo  seedling               y      -          open:2@0..110
  蕾               lěi   flower_bud             p      -          open:3@10..110
  葩               pā    great_blossom          r      -          open:2@30..120
  稂               láng  wild_millet            y      -          open:2@-10..70,steppe:2@-10..70
  稊               tí    tares                  y      -          open:2@0..70,loess:2@0..70
  菁               jīng  leek_flower            w      -          open:2@-10..60,steppe:2@-10..60
  苞               bāo   unopened_bud           p      -          open:2@10..120
  茨               cí    puncture_vine          y      -          desert:3@10..110,steppe:3@10..110
  芗               xiāng fragrant_herb          g      -          open:2@20..90
  // By the water, and on it.
  willow:柳        liǔ   willow                 c0e060 tree       shore:9@-60..90
  reed:苇          wěi   reed                   b8d070 -          shore:8@-60..130,marsh:8@-60..130
  cattail:蒲       pú    cattail                a8b868 -          shore:5@-20..120,marsh:5@-20..120
  lotus:莲         lián  lotus                  ffa0d8 -          pond:7@30..120,marsh:7@30..120
  duckweed:萍      píng  duckweed               80c870 -          pond:3@20..130,marsh:3@20..130
  caltrop:菱       líng  water_chestnut         a8c880 -          pond:3@34..100
  芦               lú    tall_reed              y      -          marsh:4@-20..90,shore:4@-20..90
  荻               dí    plume_grass            s      -          shore:4@14..80
  蓼               liǎo  knotweed               p      -          shore:4@0..90,marsh:4@0..90
  菖               chāng sweet_flag             g      -          shore:3@20..90
  蔺               lìn   rush                   g      -          marsh:3@-10..80,shore:3@-10..80
  菰               gū    wild_rice              a      -          marsh:4@34..110
  荷               hé    water_lily             p      -          pond:5@34..130
  荇               xìng  floating_heart         a      -          pond:3@20..90
  芡               qiàn  foxnut                 v      -          pond:3@44..110
  莼               chún  water_shield           g      -          pond:2@44..90
  藻               zǎo   waterweed              g      -          pond:3@-20..130,reef:3@-20..130
  珊               shān  coral                  r      blocks     reef:9@50..140
  苕               tiáo  great_reed             n      -          marsh:3@10..90
  葭               jiā   young_reed             y      -          marsh:3@0..80,shore:3@0..80
  蒹               jiān  reed_without_ears      s      -          marsh:3@0..80,shore:3@0..80
  萑               huán  silver_reed            s      -          marsh:2@0..70
  蒯               kuǎi  mat_rush               n      -          marsh:2@0..80,shore:2@0..80
  蒻               ruò   young_cattail          y      -          marsh:2@10..90
  菡               hàn   lotus_in_bud           p      -          pond:3@34..120
  蕖               qú    lotus_in_flower        r      -          pond:3@34..120
  莙               jūn   river_weed             g      -          pond:2@0..80
  // Sown.
  wheat:麦         mài   wheat                  f0c060 -          farm:6@-20..58
  rice:稻          dào   rice                   f0e060 -          farm:7@44..130
  millet:粟        sù    millet                 e8c868 -          farm:4@-10..56
  greens:菜        cài   vegetables             8ce068 -          farm:4@-20..130
  beans:豆         dòu   beans                  98d078 -          farm:4@0..100
  melon:瓜         guā   melon                  68d078 -          farm:3@20..100
  hemp:麻          má    hemp                   a8c870 -          farm:2@0..70
  scallion:葱      cōng  scallion               a0f0a0 -          farm:2@-10..90
  garlic:蒜        suàn  garlic                 f0e8e0 -          farm:2@-10..80
  chives:韭        jiǔ   garlic_chives          70d070 -          farm:2@-10..90
  粱               liáng sorghum                r      -          farm:5@0..60
  黍               shǔ   broomcorn_millet       a      -          farm:4@-10..50
  荞               qiáo  buckwheat              p      -          farm:4@-20..44
  薯               shǔ   sweet_potato           v      -          farm:4@24..120
  芋               yù    taro                   g      -          farm:4@56..130
  茄               qié   aubergine              v      -          farm:3@34..110
  椒               jiāo  pepper                 r      -          farm:3@40..110,under:3@40..110
  萝               luó   radish                 w      -          farm:4@-20..80
  芹               qín   celery                 g      -          farm:3@10..90
  芥               jiè   mustard                a      -          farm:4@0..90
  菠               bō    spinach                g      -          farm:3@-10..80
  莴               wō    lettuce                y      -          farm:3@10..90
  葡               pú    grapes                 v      -          farm:4@14..56
  蔗               zhè   sugarcane              y      -          farm:5@66..130
  苎               zhù   ramie                  g      -          farm:2@50..110
  蓝               lán   indigo                 b      -          farm:3@30..100
  茴               huí   fennel                 y      -          farm:2@10..70
  芫               yán   coriander              g      -          farm:2@10..90
  苋               xiàn  amaranth               r      -          farm:3@24..120
  稗               bài   barnyard_millet        y      -          farm:2@10..90,marsh:2@10..90
  秧               yāng  rice_seedlings         g      -          farm:4@50..130
  糯               nuò   sticky_rice            w      -          farm:3@54..130
  粳               jīng  short-grained_rice     y      -          farm:3@40..90
  籼               xiān  long-grained_rice      a      -          farm:3@64..130
  秬               jù    black_millet           k      -          farm:2@-10..50
  稷               jì    foxtail_millet         y      -          farm:3@-10..46
  禾               hé    standing_grain         y      -          farm:3@0..80
  蓖               bì    castor_bean            r      -          farm:2@20..90
  苴               jū    seed_hemp              g      -          farm:1@0..70
  瓠               hù    calabash               w      -          farm:2@20..110
  匏               páo   drinking_gourd         a      -          farm:1@30..110
  瓞               dié   little_melons          g      -          farm:2@20..100
  藕               ǒu    lotus_root             p      -          farm:2@44..120
  葫               hú    bottle_gourd           y      -          farm:3@20..110
  // Trees, from the cold north to the hot south.
  tea:茶       chá    tea_bush           68b060 -
  dead:枯      kū     withered_tree      a09080 tree
  // Stones and ores.
  boulder:磐   pán    boulder            a8bccc blocks
  iron:铁      tiě    iron_ore           e08060 blocks,ore
  copper:铜    tóng   copper_ore         58d8a8 blocks,ore
  tin:锡       xī     tin_ore            c8d0d8 blocks,ore
  silver:银    yín    silver_ore         f0f4ff blocks,ore
  gold:金      jīn    gold_ore           ffd840 blocks,ore
  coal:煤      méi    coal               181820 blocks
  salt:盐      yán    rock_salt          ffe8f0 blocks,ore
  jade:玉      yù     jade               70f0a0 blocks,ore
  crystal:晶   jīng   crystal            a8e8ff blocks,ore,shines=4
  // About the house.
  door:门      mén    door               f0a060 hides
  gate:门      mén    gate               f0a060 -
  table:桌     zhuō   table              c88858 blocks
  bench:凳     dèng   stool              b07848 -
  bed:床       chuáng bed                e07070 blocks
  stove:灶     zào    stove              ff9850 blocks,shines=4
  jar:缸       gāng   water_jar          8898b0 blocks
  chest:箱     xiāng  chest              d89848 blocks
  shelf:架     jià    shelf              b88860 blocks
  book:书      shū    books              e8d8a8 blocks
  wine:酒      jiǔ    wine               ffcd75 -
  cloth:布     bù     cloth              e078a8 blocks
  forge:炉     lú     forge              ff7838 blocks,shines=6
  anvil:砧     zhēn   anvil              a0a8b8 blocks
  loom:机      jī     loom               c8a070 blocks
  pillar:柱    zhù    pillar             e06050 blocks
  throne:座    zuò    throne             ffd840 blocks
  // Out of doors.
  well:井      jǐng   well               94b0c2 blocks
  lantern:灯   dēng   lantern            ffe070 blocks,shines=6.5
  fire:火      huǒ    fire               ff8840 blocks,shines=8
  fence:栏     lán    fence              b88858 blocks
  stall:摊     tān    market_stall       f0a868 blocks
  banner:旗    qí     banner             ff5048 blocks
  tent:帐      zhàng  tent               d8c098 blocks
  boat:船      chuán  boat               e0a868 blocks
  hay:垛       duò    haystack           f0d070 blocks
  mill:磨      mò     millstone          b0b0b0 blocks
  // Holy things.
  buddha:佛    fó     Buddha             ffe070 blocks
  censer:鼎    dǐng   bronze_censer      78c8a0 blocks,shines=3
  bell:钟      zhōng  great_bell         e8b850 blocks
  pagoda:塔    tǎ     pagoda             fff0b0 blocks,hides
  scripture:经 jīng   scripture          f0e0a8 blocks
  mat:席       xí     mat                c8a868 -
  // And the dead.
  grave:坟     fén    grave_mound        98a088 blocks
  stele:碑     bēi    stone_tablet       b8c0c8 blocks
  coffin:棺    guān   coffin             b06848 blocks
  warrior:俑   yǒng   terracotta_warrior d89870 blocks
  bones:骨     gǔ     bones              e8e8d8 -
  chain:链     liàn   chain              8890a0 -
  bars:牢      láo    prison_bars        9098a8 blocks
  // What people make, and what they make it with; and what is left of it.
  silkworm:蚕  cán    silkworms          f0f0e0 blocks
  cocoon:茧    jiǎn   cocoons            fff8e8 blocks
  silk:丝      sī     silk_thread        f8e8c0 blocks
  satin:绸     chóu   silk_cloth         ff80a0 blocks,dyed
  dye:染       rǎn    dye_vat            6080f0 blocks,dyed
  clayware:坯  pī     unfired_pots       b88868 blocks
  kiln:窑      yáo    kiln               ff8040 blocks,shines=6
  porcelain:瓷 cí     porcelain          e0f0ff blocks
  pottery:陶   táo    earthenware        c88058 blocks
  wheel:轮     lún    wheel              c0a080 blocks
  yeast:曲     qū     wine_yeast         e0c898 blocks
  vat:坛       tán    wine_jar           b07850 blocks
  teapot:壶    hú     teapot             d09868 -
  driedfish:鲞 xiǎng  dried_fish         e8c8a0 blocks
  pulp:浆      jiāng  paper_pulp         e8e8d8 blocks
  saw:锯       jù     saw                c8d0d8 -
  axe:斧       fǔ     axe                c8d0d8 -
  stump:桩     zhuāng stump              a08060 -
  cheese:酪    lào    cheese             fff0c0 blocks
  mortar:臼    jiù    mortar             b0a8a0 blocks
  scales:秤    chèng  scales             e0c070 -
  chisel:凿    záo    chisel             c0c8d0 -
  statue:雕    diāo   carving            d0ccc8 blocks
  granary:仓   cāng   granary            e0b868 blocks
  trough:槽    cáo    trough             a88858 blocks
  hive:蜜      mì     beehive            ffc840 blocks
  scarecrow:偶 ǒu     scarecrow          d8b060 -
  lion:狮      shī    stone_lion         d8d4d0 blocks
  arch:坊      fāng   archway            e05848 -
  pavilion:亭  tíng   pavilion           68c0a0 blocks
  signpost:牌  pái    signpost           e0b880 blocks
  niche:龛     kān    roadside_shrine    f0a050 blocks,shines=2
  rockery:假   jiǎ    rockery            b8c0c8 blocks
  rusted:锈    xiù    rusted_iron        c06838 -
  shards:碎    suì    shards             c0b8b0 -
  embers:烬    jìn    embers             ff6030 shines=2
  skull:颅     lú     skull              f0f0e0 -
  nest:巢      cháo   nest               c8a870 blocks
  ferry:渡     dù     ferry_landing      f0c080 blocks
  // Ways down and up.
  cave:洞      dòng   cave_mouth         c8b8ff -
  steps:阶     jiē    steps_down         d0d8e8 -
  ladder:梯    tī     ladder_up          f0d090 -
  靴           xuē    boots              n      -
  被           bèi    quilt              r      -
  柜           guì    cabinet            n      blocks
  椅           yǐ     chair              n      -
  炕           kàng   heated_brick_bed   o      blocks
  瓶           píng   vase               b      -
  面           miàn   noodles            w      -
  饺           jiǎo   dumplings          w      -
  油           yóu    oil_jar            a      blocks
  醋           cù     vinegar_jar        n      blocks
  仪           yí     armillary_sphere   a      blocks
  尺           chǐ    ruler              s      -
  算           suàn   abacus             n      -
  钱           qián   coins              a      -
  炮           pào    cannon             k      blocks
  帆           fān    sail               w      blocks
  筏           fá     raft               n      blocks
  舟           zhōu   small_boat         o      blocks
  碾           niǎn   stone_roller       s      blocks
  笼           lóng   cage               a      blocks
  窝           wō     coop               n      blocks
  桅           wéi    mast               n      blocks
  // In the kitchen and at table.
  锅               guō    wok                      k      blocks     kitchen
  bowl:碗          wǎn    bowl                     e8e0d8 -          kitchen
  盘               pán    dish                     w      -          kitchen
  杯               bēi    cup                      w      -          kitchen
  勺               sháo   ladle                    n      -          kitchen
  盆               pén    basin                    c      -          kitchen
  桶               tǒng   bucket                   n      -          kitchen,farm
  knife:刀         dāo    knife                    d8e0e8 -          kitchen,weapons
  蛋               dàn    eggs                     w      -          kitchen,market
  肉               ròu    meat                     r      blocks     kitchen
  饼               bǐng   flatbread                a      -          kitchen,market
  糕               gāo    cake                     p      -          kitchen,market
  盒               hé     small_box                a      -          kitchen,ladies
  盏               zhǎn   little_cup               w      -          kitchen,temple
  盅               zhōng  handleless_cup           b      -          kitchen
  瓯               ōu     tea_bowl                 c      -          kitchen
  瓮               wèng   great_urn                n      blocks     kitchen,cellar
  甑               zèng   rice_steamer             n      blocks     kitchen
  釜               fǔ     cauldron                 k      blocks     kitchen
  屉               tì     steamer_tray             y      -          kitchen
  筛               shāi   sieve                    y      -          kitchen,farm
  箅               bì     steaming_grid            y      -          kitchen
  笊               zhào   wicker_ladle             y      -          kitchen
  帚               zhǒu   broom                    y      -          kitchen,temple
  箕               jī     winnowing_basket         y      -          farm,kitchen
  米               mǐ     rice                     w      -          kitchen,market
  饭               fàn    cooked_rice              w      -          kitchen
  粥               zhōu   porridge                 w      -          kitchen
  羹               gēng   thick_soup               o      -          kitchen
  馍               mó     steamed_bun              w      -          kitchen,market
  粽               zòng   rice_dumplings_in_leaves g      -          kitchen,market
  粑               bā     sticky_cake              p      -          market
  馄               hún    wonton                   w      -          kitchen
  腊               là     cured_meat               r      -          kitchen,cellar
  脯               fǔ     jerky                    r      -          market,hunt
  脍               kuài   sliced_raw_fish          p      -          kitchen
  酱               jiàng  soybean_paste            n      blocks     cellar,market
  腌               yān    pickles                  g      blocks     cellar
  醪               láo    unstrained_wine          y      blocks     cellar
  醴               lǐ     sweet_wine               a      -          cellar,palace
  酎               zhòu   strong_wine              o      blocks     cellar
  斛               hú     grain_measure            n      blocks     farm,market
  升               shēng  pint_measure             n      -          market
  柴               chái   firewood                 n      blocks     kitchen,hunt
  皿               mǐn    vessel                   w      -          kitchen
  煲               bāo    clay_pot                 n      blocks     kitchen
  饽               bō     steamed_cake             y      -          kitchen,market
  箪               dān    rice_basket              y      -          kitchen
  埕               chéng  wine_jar                 n      blocks     cellar
  粿               guǒ    rice_cake                w      -          market
  // For the house, and to wear.
  枕               zhěn   pillow                   c      -          ladies
  镜               jìng   bronze_mirror            c      blocks     ladies
  梳               shū    comb                     n      -          ladies
  扇               shàn   fan                      p      -          ladies,market
  衣               yī     clothes                  b      blocks     ladies
  毯               tǎn    rug                      r      -          ladies,palace
  帘               lián   door_curtain             b      -          ladies
  幔               màn    hangings                 v      -          ladies,palace
  帷               wéi    curtain                  r      -          palace
  褥               rù     mattress                 r      -          ladies
  几               jī     low_table                n      blocks     study,ladies
  榻               tà     couch                    n      blocks     ladies,study
  匣               xiá    casket                   a      -          ladies,tomb
  箧               qiè    travelling_case          n      blocks     study,ladies
  篦               bì     fine_comb                y      -          ladies
  钗               chāi   hairpin                  a      -          ladies,jewels
  簪               zān    jade_hairpin             g      -          ladies,jewels
  镯               zhuó   bracelet                 g      -          jewels
  环               huán   ring                     c      -          jewels,tomb
  佩               pèi    girdle_pendant           g      -          jewels,tomb
  璎               yīng   bead_necklace            r      -          jewels
  裙               qún    skirt                    p      -          ladies,market
  袍               páo    robe                     b      -          ladies,palace
  袖               xiù    sleeve                   v      -          ladies
  襦               rú     short_jacket             o      -          ladies
  裤               kù     trousers                 k      -          market
  袜               wà     socks                    w      -          market
  裘               qiú    fur_coat                 n      -          hunt,market
  履               lǚ     cloth_shoes              r      -          ladies
  屐               jī     wooden_clogs             n      -          market
  笠               lì     rain_hat                 y      -          farm,boats
  蓑               suō    straw_raincoat           y      -          farm,boats
  绢               juàn   thin_silk                p      -          cloths
  绫               líng   patterned_silk           c      -          cloths
  缎               duàn   satin                    r      -          cloths
  绡               xiāo   raw_silk                 w      -          cloths
  纱               shā    gauze                    w      -          cloths
  绒               róng   velvet                   v      -          cloths
  绣               xiù    embroidery               r      -          cloths,ladies
  帛               bó     silk_roll                a      -          cloths,palace,tomb
  缯               zēng   heavy_silk               o      -          cloths
  线               xiàn   thread                   r      -          cloths
  针               zhēn   needle                   s      -          cloths
  杼               zhù    weaver's_shuttle         n      -          cloths
  纺               fǎng   spun_silk                w      -          cloths
  簟               diàn   fine_bamboo_mat          y      -          ladies
  纨               wán    fine_white_silk          w      -          cloths,ladies
  缇               tí     orange_silk              o      -          cloths
  // For the scholar.
  writing_brush:笔 bǐ     writing_brush            e0c0a0 -          study
  ink:墨           mò     ink_stick                505868 -          study
  inkstone:砚      yàn    inkstone                 7880a0 -          study
  paper:纸         zhǐ    paper                    ffffff blocks     study
  painting:画      huà    painting                 f0e0c0 blocks     study
  chessboard:棋    qí     chessboard               e8e0d0 blocks     study
  zither:琴        qín    zither                   d08050 blocks     study,music
  卷               juàn   scroll                   y      -          study,temple
  册               cè     bamboo_book              y      -          study,tomb
  简               jiǎn   bamboo_slips             y      -          study,tomb
  印               yìn    seal                     r      -          study,palace
  帖               tiè    model_calligraphy        w      -          study
  笺               jiān   fine_notepaper           p      -          study
  弈               yì     game_of_go               w      blocks     study
  骰               tóu    dice                     w      -          games
  筹               chóu   tally_sticks             y      -          games
  壎               xūn    ocarina                  n      -          music
  幛               zhàng  hanging_scroll           r      -          study
  鞠               jū     kick-ball                n      -          games,market
  // To play on.
  笛               dí     flute                    y      -          music
  琵               pí     pipa                     o      blocks     music
  锣               luó    gong                     a      blocks     music
  drum:鼓          gǔ     drum                     e86850 blocks     music
  铃               líng   hand_bell                a      -          music,temple
  箫               xiāo   end-blown_flute          y      -          music
  笙               shēng  mouth_organ              y      -          music
  瑟               sè     great_zither             n      blocks     music,tomb
  筝               zhēng  plucked_zither           o      blocks     music
  阮               ruǎn   moon_lute                o      -          music
  笳               jiā    reed_pipe                y      -          music
  唢               suǒ    shawm                    a      -          music
  钹               bó     cymbals                  a      -          music,temple
  磬               qìng   stone_chime              c      blocks     music,temple,tomb
  铎               duó    great_hand_bell          a      -          music,tomb
  镛               yōng   great_bronze_bell        a      blocks     music,tomb
  // To fight with.
  弩               nǔ     crossbow                 n      -          weapons
  箭               jiàn   arrows                   s      -          weapons,hunt
  spear:矛         máo    spear                    c0c8d0 -          weapons
  halberd:戟       jǐ     halberd                  c0c8d0 -          weapons
  shield:盾        dùn    shield                   b08860 -          weapons
  armour:甲        jiǎ    armour                   a8b0c0 -          weapons
  helmet:盔        kuī    helmet                   b0b8c8 -          weapons
  sword:剑         jiàn   sword                    d8e8f8 -          weapons
  戈               gē     dagger-axe               s      -          weapons,tomb
  枪               qiāng  long_spear               s      -          weapons
  戚               qī     battle_axe               s      -          weapons,tomb
  钺               yuè    great_axe                a      -          weapons,tomb
  棍               gùn    staff                    n      -          weapons
  棒               bàng   cudgel                   n      -          weapons
  杖               zhàng  walking_staff            n      -          temple,weapons
  匕               bǐ     dagger                   s      -          weapons
  鞘               qiào   scabbard                 k      -          weapons
  锏               jiǎn   iron_mace                s      -          weapons
  铠               kǎi    iron_mail                s      blocks     weapons
  胄               zhòu   war_helm                 s      -          weapons,tomb
  韬               tāo    bow-case                 n      -          weapons,hunt
  弦               xián   bowstring                w      -          weapons
  帜               zhì    pennant                  r      blocks     weapons
  旌               jīng   feathered_banner         p      blocks     weapons,palace
  麾               huī    commander's_flag         r      blocks     weapons
  纛               dào    great_army_banner        r      blocks     weapons
  // For fields and beasts.
  锄               chú    hoe                      s      -          farm
  镰               lián   sickle                   s      -          farm
  耙               pá     rake                     n      -          farm
  篮               lán    basket                   a      -          farm,market
  袋               dài    sack                     a      blocks     farm,cellar
  plough:犁        lí     plough                   c09868 blocks     farm
  耒               lěi    wooden_spade             n      -          farm
  耜               sì     ploughshare              s      -          farm
  锹               qiāo   shovel                   s      -          farm
  镐               gǎo    pickaxe                  s      -          farm,mine
  铲               chǎn   scraper                  s      -          farm,mine
  箩               luó    grain_basket             y      blocks     farm,market
  畚               běn    earth_basket             y      -          farm,mine
  扁               biǎn   carrying_pole            n      -          farm
  绳               shéng  rope                     y      -          farm,boats,tack
  种               zhǒng  seed_corn                a      -          farm
  秆               gǎn    straw                    y      blocks     farm,tack
  糠               kāng   chaff                    y      -          farm,tack
  saddle:鞍        ān     saddle                   d08850 blocks     tack
  鞭               biān   whip                     n      -          tack
  缰               jiāng  bridle_rope              n      -          tack
  辔               pèi    reins                    n      -          tack
  镫               dèng   stirrup                  s      -          tack
  轭               è      yoke                     n      -          tack,carts
  鞯               jiān   saddle_blanket           r      -          tack
  辕               yuán   cart_shaft               n      blocks     carts
  辐               fú     spokes                   n      -          carts
  毂               gǔ     hub                      k      -          carts
  舆               yú     carriage_body            r      blocks     carts,palace
  辇               niǎn   hand-drawn_carriage      a      blocks     palace,carts
  轺               yáo    light_gig                n      blocks     carts
  笸               pǒ     flat_basket              y      -          farm
  戽               hù     water_scoop              n      -          farm
  砻               lóng   rice_huller              n      blocks     farm
  // For the river and the hunt.
  net:网           wǎng   fishing_net              a8b8b8 -          boats
  creel:篓         lǒu    fish_basket              c8b078 -          boats
  oar:桨           jiǎng  oar                      c8a070 -          boats
  缆               lǎn    mooring_rope             a      -          boats
  锚               máo    anchor                   k      blocks     boats
  篙               gāo    punting_pole             y      -          boats
  舵               duò    rudder                   n      -          boats
  橹               lǔ     sculling_oar             n      -          boats
  罾               zēng   lift_net                 w      blocks     boats
  罟               gǔ     drag_net                 w      -          boats
  笱               gǒu    fish_trap                y      -          boats
  钩               gōu    hook                     s      -          boats
  竿               gān    fishing_rod              y      -          boats
  篷               péng   boat_awning              n      blocks     boats
  hide:皮          pí     hide                     c8a078 blocks     hunt
  夹               jiā    snare                    s      -          hunt
  罝               jū     hare_net                 w      -          hunt
  犄               jī     horns                    w      -          hunt
  革               gé     tanned_leather           n      blocks     hunt,tack
  艇               tǐng   light_boat               o      blocks     boats
  舶               bó     sea-going_ship           r      blocks
  楫               jí     paddle                   n      -          boats
  筌               quán   bamboo_fish_trap         y      -          boats
  碇               dìng   stone_anchor             s      -          boats
  // By the road.
  碣               jié    round-topped_stone       s      blocks     wayside
  礅               dūn    stone_seat               s      blocks     wayside
  幢               chuáng sutra_pillar             w      blocks     wayside,temple
  碉               diāo   watch_blockhouse         n      blocks     wayside
  // The signs of those who sell drink, and make it.
  酒坊:坊          fáng   brewery_sign             a      -
  酒肆:肆          sì     wine-shop_sign           r      -
  酒楼:楼          lóu    sign_of_a_great_tavern   r      -
  酒窖:窖          jiào   wine-cellar_sign         n      -
  茶坊:坊          fáng   teahouse_sign            g      -
  茶园:园          yuán   tea-garden_sign          g      -
  // In temples.
  incense:香       xiāng  incense                  f0b080 shines=2.5 temple
  candle:烛        zhú    candle                   ffe890 shines=4.5 temple
  幡               fān    prayer_flag              r      blocks     temple
  符               fú     talisman                 a      -          temple,alchemy
  钵               bō     alms_bowl                k      -          temple
  杵               chǔ    pestle                   a      -          temple,alchemy
  铙               náo    great_cymbals            a      -          temple
  偈               jì     hymn_board               n      -          temple
  舍               shè    relic_box                a      -          temple
  祭               jì     offerings                r      blocks     temple
  丹               dān    elixir                   r      -          alchemy
  medicine:药      yào    medicine                 88d888 blocks     alchemy
  雄黄:雄          xióng  realgar                  o      -          alchemy
  汞               gǒng   quicksilver              s      -          alchemy
  硫               liú    sulphur                  y      -          alchemy
  砒               pī     arsenic                  w      -          alchemy
  矾               fán    alum                     w      -          alchemy
  铅               qiān   lead                     k      -          alchemy,mine
  硝               xiāo   saltpetre                w      -          alchemy,mine
  砭               biān   stone_needle             s      -          alchemy
  // Precious stones.
  珠               zhū    pearls                   w      -          jewels,tomb
  冠               guān   crown                    a      -          jewels,palace,tomb
  珂               kē     white_agate              w      -          jewels
  琥               hǔ     amber                    o      -          jewels
  玛               mǎ     agate                    r      -          jewels
  碧               bì     green_jasper             g      -          jewels
  瑙               nǎo    banded_agate             o      -          jewels
  琅               láng   blue_coral_stone         b      -          jewels
  瑶               yáo    precious_jade            g      -          jewels,palace
  璞               pú     uncut_jade               n      -          jewels,mine
  翡               fěi    kingfisher_jade          g      -          jewels
  瑜               yú     flawless_jade            c      -          jewels
  玑               jī     uneven_pearl             w      -          jewels
  璇               xuán   star_jade                c      -          jewels
  珥               ěr     earring                  c      -          jewels
  珰               dāng   ear_pendant              w      -          jewels
  玖               jiǔ    black_jade               k      -          jewels,tomb
  // In palaces.
  玺               xǐ     imperial_seal            g      -          palace
  screen:屏        píng   folding_screen           e8c890 blocks     palace
  冕               miǎn   crown_of_beads           a      -          palace,tomb
  笏               hù     court_tablet             w      -          palace
  帑               tǎng   treasure_of_state        a      blocks     palace
  贡               gòng   tribute                  r      blocks     palace
  衮               gǔn    imperial_robe            a      -          palace
  绶               shòu   seal_ribbon              r      -          palace
  鼐               nài    greatest_tripod          g      blocks     palace,tomb
  // What is laid with the dead: bronzes and jades.
  尊               zūn    wine_vase                g      blocks     tomb
  彝               yí     sacrificial_bronze       g      blocks     tomb
  爵               jué    three-legged_wine_cup    g      -          tomb
  觚               gū     trumpet_goblet           g      -          tomb
  斝               jiǎ    three-legged_goblet      g      -          tomb
  卣               yǒu    wine_bucket              g      blocks     tomb
  罍               léi    great_wine_urn           g      blocks     tomb
  簋               guǐ    food_tureen              g      -          tomb
  簠               fǔ     square_dish              g      -          tomb
  鬲               lì     hollow-legged_pot        n      -          tomb
  甗               yǎn    bronze_steamer           g      blocks     tomb
  盉               hé     wine_kettle              g      -          tomb
  觥               gōng   beast-shaped_ewer        g      -          tomb
  瓿               bù     squat_jar                n      -          tomb
  璧               bì     jade_disc                g      -          tomb
  琮               cóng   jade_tube                y      blocks     tomb
  圭               guī    jade_tablet              c      -          tomb
  璋               zhāng  jade_blade               w      -          tomb
  璜               huáng  jade_half-ring           g      -          tomb
  玦               jué    broken_ring_of_jade      w      -          tomb
  珩               héng   girdle_jade              c      -          tomb
  琛               chēn   heirloom_treasure        a      -          tomb
  // Underground, and at the pit.
  orecart:矿       kuàng  heap_of_ore              c09078 blocks,ore mine
  charcoal:炭      tàn    charcoal                 383840 blocks     mine
  timber:材        cái    timber                   d0a068 blocks     mine
  hammer:锤        chuí   hammer                   b8c0c8 -          mine
  钻               zuàn   drill                    s      -          mine
  楔               xiē    wedge                    n      -          mine
  // In the market.
  筐               kuāng  crate                    n      blocks     market,cellar
  伞               sǎn    paper_umbrella           r      blocks     market
  鞋               xié    shoes                    r      -          market
  帽               mào    hat                      k      -          market
  糖               táng   sugar                    w      -          market
  果               guǒ    fruit                    r      -          market
  茗               míng   fine_tea                 g      -          market,study
  玩               wán    toy                      r      -          market
  饴               yí     malt_sugar               a      -          market
  钉               dīng   nails                    s      -          market
`;

// ------------------------------------------------------------ creatures
// key:character, its word, reading, name, the word that counts them, life,
// colour, what it is like, where it is met.
const BEASTS = `
  panda:猫     熊猫   xióngmāo     panda              只 8  ffffff -         bamboo:4
  tiger:虎     老虎   lǎohǔ        tiger              只 9  ffa030 foe,hunts bamboo:2,jungle:1,trees:1
  monkey:猴    猴子   hóuzi        monkey             只 3  e0a880 -         bamboo:3x4,jungle:3x5
  pheasant:雉  野鸡   yějī         pheasant           只 1  f09060 shy       bamboo:3,trees:3,grass:2
  snake:蛇     毒蛇   dúshé        venomous_snake     条 2  b0f060 foe       bamboo:2,jungle:2,desert:2
  gibbon:猿    长臂猿 chángbìyuán  gibbon             只 4  e8c890 -         jungle:4x3
  elephant:象  大象   dàxiàng      elephant           头 20 c8c8d0 -         jungle:2x5
  rhino:犀     犀牛   xīniú        rhinoceros         头 14 b8b8c0 -         jungle:1
  butterfly:蝶 蝴蝶   húdié        butterfly          只 1  ffa8f0 flies     jungle:4x3,grass:5x3,alpine:3
  cicada:蝉    蝉     chán         cicada             只 1  b8c890 -         jungle:4,trees:4
  centipede:蜈 蜈蚣   wúgōng       centipede          条 3  f07050 foe       jungle:2,cave:2
  deer:鹿      梅花鹿 méihuālù     spotted_deer       头 3  f0b878 shy       trees:4x4,grass:2x5
  hare:兔      野兔   yětù         hare               只 1  f0e8e0 shy       trees:3,grass:5,taiga:3,steppe:3,loess:3
  fox:狐       狐狸   húli         fox                只 3  ff9850 shy       trees:3,grass:2,tundra:2
  badger:獾    獾     huān         badger             只 4  d0d0d0 shy       trees:3
  hedgehog:猬  刺猬   cìwei        hedgehog           只 2  c8b090 shy       trees:3
  owl:枭       猫头鹰 māotóuyīng   owl                只 2  d8c090 flies     trees:3,taiga:2
  sparrow:雀   麻雀   máquè        sparrow            只 1  d0b090 flies     trees:4x4,grass:5x5,loess:4x4
  magpie:鹊    喜鹊   xǐquè        magpie             只 1  d8e0f8 flies     trees:3x2,grass:3x2
  muskdeer:麝  麝     shè          musk_deer          只 3  c8a080 shy       trees:2,taiga:2
  bear:熊      黑熊   hēixióng     black_bear         头 10 b08868 foe,hunts trees:1,taiga:2
  wolf:狼      狼     láng         wolf               只 5  b8c0d0 foe,hunts taiga:3x3,steppe:3x4,tundra:3x4
  sable:貂     紫貂   zǐdiāo       sable              只 2  b89080 shy       taiga:3
  leopard:豹   雪豹   xuěbào       snow_leopard       只 7  f0f0ff foe,hunts taiga:1,rock:2
  crane:鹤     白鹤   báihè        white_crane        只 2  ffffff flies     grass:1x2,marsh:5x4,shallow:3x2
  bee:蜂       蜜蜂   mìfēng       bee                只 1  ffd848 flies     grass:4x3
  swallow:燕   燕子   yànzi        swallow            只 1  90a8e0 flies     grass:4x4
  eagle:鹰     老鹰   lǎoyīng      eagle              只 3  d8b080 flies     grass:1,steppe:2,rock:3
  horse:马     马     mǎ           horse              匹 6  e0a070 herd      steppe:4x7
  sheep:羊     绵羊   miányáng     sheep              只 3  ffffff herd      steppe:3x6
  yak:牦       牦牛   máoniú       yak                头 9  b0a0a8 herd      alpine:4x5,steppe:1x4
  antelope:羚  羚羊   língyáng     antelope           只 3  f0c890 shy       steppe:3x6,rock:2x3,desert:1x3
  camel:驼     骆驼   luòtuo       camel              头 7  f0c888 herd      desert:4x3
  scorpion:蝎  蝎子   xiēzi        scorpion           只 2  e0a060 foe       desert:4
  goose:雁     大雁   dàyàn        wild_goose         只 1  d8d0c0 flies     marsh:3x5
  frog:蛙      青蛙   qīngwā       frog               只 1  88f078 -         marsh:5x2,shallow:4
  turtle:龟    乌龟   wūguī        turtle             只 5  90d090 -         marsh:2,lake:2,beach:2
  duck:鸭      鸭子   yāzi         duck               只 1  f0e8a0 -         marsh:3x4,shallow:4x4
  egret:鹭     白鹭   báilù        egret              只 1  ffffff flies     marsh:4x3,shallow:4x2
  alligator:鼍 扬子鳄 yángzǐ'è     Chinese_alligator  条 9  98b870 foe,hunts marsh:2
  fish:鱼      鱼     yú           fish               条 1  73eff7 swims     clear:5x4,lake:5x4,deep:4x5
  carp:鲤      鲤鱼   lǐyú         carp               条 1  ff9060 swims     clear:4x2,lake:5x3
  perch:鲈     鲈鱼   lúyú         perch              条 1  a8e0c0 swims     clear:3
  porpoise:豚  江豚   jiāngtún     river_porpoise     头 5  b8d0e8 swims     clear:2x3
  shrimp:虾    虾     xiā          shrimp             只 1  ffb8a0 swims     lake:3x3,deep:2x4
  mandarin:鸳  鸳鸯   yuānyāng     mandarin_duck      只 1  ffa870 flies     shallow:4x2
  softshell:鳖 甲鱼   jiǎyú        softshell_turtle   只 3  90b080 -         shallow:2
  otter:獭     水獭   shuǐtǎ       otter              只 3  c89868 shy       shallow:3x2
  crab:蟹      螃蟹   pángxiè      crab               只 1  ff8060 -         beach:6x2
  shark:鲨     鲨鱼   shāyú        shark              条 12 b0c0d8 swims     deep:1
  whale:鲸     鲸鱼   jīngyú       whale              头 20 a8c8f0 swims     deep:1
  bat:蝠       蝙蝠   biānfú       bat                只 1  b8a0c8 -         cave:6x4
  rat:鼠       老鼠   lǎoshǔ       rat                只 1  c0b0a8 -         cave:3
  spider:蛛    蜘蛛   zhīzhū       spider             只 3  e0a0a0 foe       cave:4
  toad:蟾      蟾蜍   chánchú      toad               只 1  b0b878 -         marsh:2,cave:1
  // Of the woods and hills.
  狸           狸猫   límāo        leopard_cat        只 3  n      shy       trees:2,bamboo:1
  猞           猞猁   shēlì        lynx               只 5  s      foe,hunts taiga:2,rock:1
  豺           豺     chái         dhole              只 4  o      foe,hunts trees:1x4,rock:1x3
  貉           貉     hé           raccoon_dog        只 3  k      shy       trees:2,marsh:1
  鼬           黄鼠狼 huángshǔláng weasel             只 2  o      shy       grass:2,trees:2
  獐           獐子   zhāngzi      water_deer         只 3  n      shy       marsh:2x2,grass:1x2
  麂           麂子   jǐzi         muntjac            只 3  o      shy       jungle:3,bamboo:2
  麋           麋鹿   mílù         Père_David's_deer  头 6  n      shy       marsh:2x6
  狍           狍子   páozi        roe_deer           只 4  n      shy       taiga:4x3,trees:1x2
  驯           驯鹿   xùnlù        reindeer           头 6  s      shy       tundra:6x7,taiga:1x5
  彘           野猪   yězhū        wild_boar          头 7  k      foe       trees:3x3,jungle:2x3
  猕           猕猴   míhóu        snow_monkey        只 3  n      shy       hot:9x5,rock:2x4
  獴           獴     měng         mongoose           只 3  n      shy       jungle:2
  貘           貘     mò           tapir              头 9  k      shy       jungle:1x2
  豪           豪猪   háozhū       porcupine          只 4  k      -         trees:2,jungle:1
  鼹           鼹鼠   yǎnshǔ       mole               只 1  k      shy       grass:2,loess:3
  鼯           鼯鼠   wúshǔ        flying_squirrel    只 1  o      shy       taiga:3,trees:2
  羱           羱羊   yuányáng     ibex               只 5  n      shy       rock:4x5,alpine:3x5
  獒           獒犬   áoquǎn       mastiff            条 6  k      -         alpine:1
  鲵           娃娃鱼 wáwayú       giant_salamander   条 4  n      -         shallow:1,cave:3
  犬           犬     quǎn         hound              条 4  n      -         grass:1x2
  猩           猩猩   xīngxing     orangutan          只 9  o      shy       jungle:2
  猹           猹     chá          wild_brock         只 4  k      shy       grass:1
  麖           水鹿   shuǐlù       sambar             头 6  n      shy       jungle:2x3
  麃           麃     páo          red_deer           头 7  r      shy       taiga:2x4
  罴           棕熊   zōngxióng    brown_bear         头 16 n      foe       taiga:1,alpine:1
  羝           公羊   gōngyáng     ram                只 4  w      -         alpine:2x3
  牂           母羊   mǔyáng       ewe                只 3  w      -         steppe:1x4
  犛           黑牦牛 hēimáoniú    black_yak          头 9  k      -         alpine:2x4
  荦           花牛   huāniú       brindled_ox        头 7  o      -         grass:1x3
  牤           公牛   gōngniú      bull               头 9  r      -         steppe:1
  驮           驮马   tuómǎ        packhorse          匹 6  n      -         steppe:1x2
  // Horses by their coats.
  骊           黑马   hēimǎ        black_horse        匹 6  k      herd      steppe:2x3
  骢           青骢马 qīngcōngmǎ   dappled_grey       匹 6  s      herd      steppe:2x3
  骝           骝马   liúmǎ        bay_with_black_mane 匹 6  r      herd      steppe:2x3
  骠           黄骠马 huángbiāomǎ  cream_horse        匹 6  a      herd      steppe:2x3
  骅           骅骝   huáliú       chestnut_steed     匹 7  o      herd      steppe:1x2
  骐           骐     qí           mottled_horse      匹 6  k      herd      steppe:1x3
  骓           骓     zhuī         piebald_horse      匹 6  w      herd      steppe:1x3
  骏           骏马   jùnmǎ        fine_steed         匹 8  a      herd      steppe:1
  骥           千里马 qiānlǐmǎ     thousand-li_horse  匹 9  c      -         steppe:1
  驽           驽马   númǎ         old_nag            匹 4  n      -         grass:1
  兕           兕     sì           wild_black_buffalo 头 14 k      foe       jungle:1,marsh:1
  狈           狈     bèi          lame_wolf_of_legend 只 5  s      foe       taiga:1
  尨           尨     máng         shaggy_dog         条 4  a      -         grass:1
  // Birds.
  鸽           鸽子   gēzi         pigeon             只 1  s      flies     grass:2x5,rock:2x4
  鹑           鹌鹑   ānchún       quail              只 1  n      shy       grass:3x4,loess:3x4
  鹧           鹧鸪   zhègū        partridge          只 1  n      shy       jungle:3x2,bamboo:2x2
  鹦           鹦鹉   yīngwǔ       parrot             只 1  g      flies     jungle:5x3
  莺           黄莺   huángyīng    warbler            只 1  a      flies     trees:4,bamboo:3
  鹂           黄鹂   huánglí      golden_oriole      只 1  a      flies     trees:3x2
  鸥           海鸥   hǎi'ōu       seagull            只 1  w      flies     beach:6x4,deep:4x5
  鹈           鹈鹕   tíhú         pelican            只 2  w      flies     shallow:2x4,beach:2x3
  鸬           鸬鹚   lúcí         cormorant          只 1  k      flies     clear:3x3,lake:3x3
  鹳           白鹳   báiguàn      white_stork        只 2  w      flies     marsh:3x2
  鹬           鹬     yù           sandpiper          只 1  n      flies     beach:4x5,marsh:2x4
  鸿           鸿雁   hóngyàn      swan_goose         只 1  s      flies     lake:2x7
  鹄           天鹅   tiān'é       swan               只 2  w      flies     lake:4x4
  鹫           秃鹫   tūjiù        vulture            只 3  k      flies     desert:2x3,rock:2x2
  隼           游隼   yóusǔn       falcon             只 2  s      flies     rock:2,steppe:2
  鸢           黑鸢   hēiyuān      kite               只 2  n      flies     grass:1,loess:2
  鸠           斑鸠   bānjiū       turtle_dove        只 1  p      flies     trees:3x2,grass:2x2
  鹎           白头鹎 báitóubēi    bulbul             只 1  k      flies     bamboo:2,trees:2
  孔           孔雀   kǒngquè      peacock            只 2  c      shy       jungle:3x3
  鹇           白鹇   báixián      silver_pheasant    只 1  w      shy       jungle:2x2,bamboo:2x2
  鹮           朱鹮   zhūhuán      crested_ibis       只 1  p      flies     marsh:2x3
  翠           翠鸟   cuìniǎo      kingfisher         只 1  c      flies     shallow:4
  啄           啄木鸟 zhuómùniǎo   woodpecker         只 1  r      flies     taiga:3,trees:3
  凫           野鸭   yěyā         wild_duck          只 1  g      flies     lake:3x6,shallow:2x4
  鸨           大鸨   dàbǎo        great_bustard      只 3  n      shy       steppe:3x4
  戴           戴胜   dàishèng     hoopoe             只 1  o      flies     loess:3,grass:2
  鸫           画眉鸟 huàméiniǎo   thrush             只 1  n      flies     trees:3,bamboo:2
  鹪           鹪鹩   jiāoliáo     wren               只 1  n      flies     taiga:2x2,trees:2
  鹞           鹞鹰   yàoyīng      sparrowhawk        只 2  k      flies     grass:1,trees:1
  鸱           角鸮   jiǎoxiāo     scops_owl          只 1  n      flies     jungle:2,trees:1
  鸮           雕鸮   diāoxiāo     eagle_owl          只 3  n      flies     rock:1,taiga:1
  鹜           家鸭   jiāyā        tame_duck          只 1  w      -         paddy:4x4
  翟           长尾雉 chángwěizhì  long-tailed_pheasant 只 1  a      shy       trees:2x2
  翚           锦鸡   jǐnjī        golden_pheasant    只 1  r      shy       bamboo:3x2,alpine:2x2
  鹲           鹲     méng         tropicbird         只 1  w      flies     reef:3x2,beach:1
  鹯           鹯     zhān         kestrel            只 1  o      flies     loess:2,steppe:1
  鹢           鹢     yì           sea_heron          只 1  s      flies     tidal:2x2
  鴳           鴳雀   yànquè       button-quail       只 1  n      shy       steppe:2x4
  // Fish, and what else is in the water.
  鲫           鲫鱼   jìyú         crucian_carp       条 1  s      swims     lake:4x4
  鲢           鲢鱼   liányú       silver_carp        条 1  s      swims     clear:4x4
  鳙           鳙鱼   yōngyú       bighead_carp       条 1  k      swims     lake:2x2
  鲇           鲇鱼   niányú       catfish            条 2  k      swims     clear:3,lake:2
  鳜           鳜鱼   guìyú        mandarin_fish      条 1  a      swims     clear:2
  鳝           黄鳝   huángshàn    rice_eel           条 1  n      -         paddy:5
  鳅           泥鳅   níqiu        loach              条 1  n      -         paddy:6x2,marsh:3
  鳗           鳗鱼   mányú        eel                条 1  k      swims     clear:2,deep:1
  鲟           鲟鱼   xúnyú        sturgeon           条 6  s      swims     great:3
  鲑           鲑鱼   guīyú        salmon             条 2  p      swims     great:3x5
  鳟           鳟鱼   zūnyú        trout              条 1  c      -         cool:6x2
  鳕           鳕鱼   xuěyú        cod                条 1  s      swims     deep:2x5
  鲳           鲳鱼   chāngyú      pomfret            条 1  s      swims     deep:3x5
  鲷           鲷鱼   diāoyú       sea_bream          条 1  r      swims     deep:3x4,reef:5x4
  鲭           鲭鱼   qīngyú       mackerel           条 1  b      swims     deep:3x8
  鲱           鲱鱼   fēiyú        herring            条 1  s      swims     deep:2x9
  鳐           鳐鱼   yáoyú        ray                条 2  k      swims     deep:1,reef:2
  鲀           河豚   hétún        pufferfish         条 1  y      swims     reef:4,great:1
  鲽           比目鱼 bǐmùyú       flounder           条 1  n      swims     deep:1
  鱿           鱿鱼   yóuyú        squid              条 1  p      swims     deep:2x5
  章           章鱼   zhāngyú      octopus            只 3  r      swims     reef:3,deep:1
  蜇           海蜇   hǎizhé       jellyfish          只 1  v      swims     deep:3x6
  鲎           鲎     hòu          horseshoe_crab     只 2  n      -         beach:3x2,tidal:4x2
  螺           海螺   hǎiluó       conch              只 1  p      -         beach:4,tidal:5
  蛤           蛤蜊   gélí         clam               只 1  w      -         tidal:8x3
  蚌           河蚌   hébàng       river_mussel       只 1  k      -         shallow:3
  蚝           生蚝   shēngháo     oyster             只 1  s      -         tidal:5x3
  鲮           鲮鱼   língyú       mud_carp           条 1  s      swims     clear:3x4
  鲂           鲂鱼   fángyú       triangular_bream   条 1  b      swims     clear:2x3,lake:2x3
  鳊           鳊鱼   biānyú       white_bream        条 1  w      swims     lake:3x3
  鲩           草鱼   cǎoyú        grass_carp         条 1  g      swims     lake:3x2
  鲋           鲋     fù           pond_carp          条 1  a      swims     lake:2x4
  鯮           鯮鱼   zōngyú       spiky_carp         条 1  y      swims     great:3x2
  鰅           鰅     yú           striped_fish       条 1  a      swims     reef:4x5
  鰦           鰦     zī           black_fish         条 1  k      swims     reef:3x4
  鱾           鱾鱼   jǐyú         rudderfish         条 1  b      swims     reef:3x4
  䲟           䲟鱼   yìnyú        shark_sucker       条 1  k      swims     deep:1x2
  魦           小鲨   xiǎoshā      dogfish            条 5  s      swims     deep:1x2
  鲛           大白鲨 dàbáishā     great_white_shark  条 18 w      swims     deep:1
  鼋           鼋     yuán         giant_softshell    只 9  g      swims     great:2
  鼂           海龟   hǎiguī       sea_turtle         只 8  g      -         reef:2,beach:1
  蚶           蚶子   hānzi        ark_clam           只 1  r      -         tidal:4x3
  蚬           蚬子   xiǎnzi       basket_clam        只 1  y      -         shallow:2x3
  蛎           牡蛎   mǔlì         rock_oyster        只 1  k      -         tidal:3x4
  蚵           蚵仔   ézi          small_oyster       只 1  s      -         tidal:3x4
  蜃           砗磲   chēqú        giant_clam         只 6  v      -         reef:2
  蛑           蝤蛑   yóumóu       blue_crab          只 2  b      -         mangrove:4x2,beach:2
  // That creep.
  蜥           蜥蜴   xīyì         lizard             只 1  y      shy       desert:4,rock:2,jungle:2
  蟒           蟒蛇   mǎngshé      python             条 9  g      foe,hunts jungle:1
  蝮           蝮蛇   fùshé        pit_viper          条 3  n      foe       trees:1,rock:1
  蝾           蝾螈   róngyuán     newt               只 1  o      shy       cool:3,cave:2
  鳄           鳄鱼   èyú          crocodile          条 12 g      foe,hunts mangrove:3
  蜗           蜗牛   wōniú        snail              只 1  y      -         bamboo:3,trees:3
  蚁           蚂蚁   mǎyǐ         ant                只 1  k      -         trees:2x6,loess:2x6
  蚱           蚱蜢   zhàměng      grasshopper        只 1  g      shy       grass:4x2,steppe:2x3
  蝗           蝗虫   huángchóng   locust             只 1  y      -         loess:2x8,steppe:1x9
  螳           螳螂   tángláng     mantis             只 1  g      -         grass:2,bamboo:2
  蟋           蟋蟀   xīshuài      cricket            只 1  n      shy       grass:4x2
  蜻           蜻蜓   qīngtíng     dragonfly          只 1  r      flies     shallow:5x2,paddy:5x2,marsh:3x2
  蛾           飞蛾   fēi'é        moth               只 1  s      flies     trees:2x2,taiga:2x2
  瓢           瓢虫   piáochóng    ladybird           只 1  r      flies     grass:3x2
  蜣           蜣螂   qiāngláng    dung_beetle        只 1  k      -         desert:2,steppe:2
  蚯           蚯蚓   qiūyǐn       earthworm          条 1  p      -         loess:2,paddy:2
  蛭           水蛭   shuǐzhì      leech              条 1  k      -         paddy:2,marsh:2
  蚊           蚊子   wénzi        mosquito           只 1  s      flies     marsh:4x5,paddy:2x4
  蝇           苍蝇   cāngying     fly                只 1  k      flies     grass:1x3
  虱           虱子   shīzi        louse              只 1  w      -         cave:2x3
  蚤           跳蚤   tiàozao      flea               只 1  n      -         cave:2x3
  蠹           蠹虫   dùchóng      bookworm           只 1  n      -         cave:2x2
  螟           螟虫   míngchóng    stem_borer         只 1  y      -         paddy:3x3
  蝻           蝗蝻   huángnǎn     young_locust       只 1  g      -         steppe:1x7
  蚴           幼虫   yòuchóng     larva              只 1  w      -         trees:2x2
  蜩           蜩     tiáo         great_cicada       只 1  g      -         trees:3,bamboo:2
  螓           螓     qín          small_cicada       只 1  y      -         trees:2,jungle:2
  螀           寒蝉   hánchán      autumn_cicada      只 1  s      -         taiga:1,trees:1
  蝈           蝈蝈   guōguo       katydid            只 1  g      -         grass:3x2
  蠮           蠮螉   yēwēng       thread-waisted_wasp 只 1  k      flies     loess:2,grass:1
  蛊           蛊虫   gǔchóng      poison_worm        条 4  v      foe       jungle:1
  蟥           马蟥   mǎhuáng      horse_leech        条 1  k      -         marsh:2x2
  虺           虺     huǐ          young_viper        条 2  g      foe       rock:1,loess:1
  // Young ones, among the herds.
  羔           羊羔   yánggāo      lamb               只 1  w      herd      kept:4
  犊           牛犊   niúdú        calf               头 2  n      herd      kept:3
  驹           马驹   mǎjū         foal               匹 2  o      herd      kept:3
  雏           小鸡   xiǎojī       chick              只 1  a      -         kept:5
  ox:牛        水牛   shuǐniú      water_buffalo      头 8  c0c8d8 herd
  pig:猪       猪     zhū          pig                头 3  ffb8b8 herd
  hen:鸡       母鸡   mǔjī         hen                只 1  ffffff -
  dog:狗       狗     gǒu          dog                条 3  f0b070 -
  cat:猫       猫     māo          cat                只 2  ffc890 -
  crow:鸦      乌鸦   wūyā         crow               只 1  9090b8 flies
  gander:鹅    鹅     é            domestic_goose     只 2  ffffff -
  donkey:驴    驴     lǘ           donkey             头 5  c8b8b0 herd
  mule:骡      骡子   luózi        mule               头 6  c0a090 herd
  corpse:尸    僵尸   jiāngshī     hopping_corpse     具 8  a8d890 foe
`;
const PEOPLE = `
  farmer:农     农民     nóngmín           farmer             个 5 e0c080 -              village:3,farm:9,road:2
  woman:女      女子     nǚzǐ              woman              个 5 ffa8c8 -              village:4,street:4,road:1
  child:童      孩童     háitóng           child              个 5 ffd0a0 -              village:4,street:3
  elder:翁      老翁     lǎowēng           old_man            位 5 e0e0e8 -              village:2,street:2
  nurse:婆      婆婆     pópo              old_woman          位 5 e8d8e8 -              village:2,street:2
  merchant:商   商人     shāngrén          merchant           个 5 d8a0ff -              market:9,road:5,street:3
  scholar:儒    书生     shūshēng          scholar            个 5 b8c8ff -              street:3,road:2
  beggar:丐     乞丐     qǐgài             beggar             个 5 b8a890 -              street:2,road:1
  monk:僧       僧人     sēngrén           monk               位 5 ffcd75 still=0.05     temple:9,road:2
  nun:尼        尼姑     nígū              nun                位 5 f0c8a0 -              temple:2
  daoist:道     道士     dàoshì            Daoist_priest      位 5 a0e0ff -              road:2,shrine:9
  swordsman:侠  侠客     xiákè             wandering_swordsman 位 5 ffffff -              road:2,street:1
  soldier:兵    士兵     shìbīng           soldier            名 5 ff8878 still=0.015    fort:9,street:3
  courier:驿    驿卒     yìzú              courier            名 5 ffa880 -              road:3
  fisher:渔     渔夫     yúfū              fisherman          个 5 90d0e8 still=0.04     coast:9
  boatman:艄    艄公     shāogōng          boatman            位 5 98c8e0 -              coast:4
  shepherd:牧   牧人     mùrén             shepherd           名 5 e8d8a0 -              steppe:9
  hunter:猎     猎人     lièrén            hunter             名 5 d0b070 -              wild:6
  woodcutter:樵 樵夫     qiáofū            woodcutter         名 5 b8d090 -              wild:5
  cook:厨       厨师     chúshī            cook               位 5 fff0e0 -              street:1
  actor:伶      伶人     língrén           actor              名 5 ff90e0 -              street:2
  // A family.
  父            父亲     fùqīn             father             位 5 n      -              village:3,street:2
  母            母亲     mǔqīn             mother             位 5 p      -              village:3,street:2
  兄            哥哥     gēge              elder_brother      个 5 b      -              village:2,street:1
  姐            姐姐     jiějie            elder_sister       个 5 p      -              village:2,street:2
  弟            弟弟     dìdi              younger_brother    个 5 c      -              village:2
  妹            妹妹     mèimei            younger_sister     个 5 p      -              village:2
  婴            婴儿     yīng'ér           baby               个 5 w      -              village:1
  孕            孕妇     yùnfù             pregnant_woman     位 5 p      -              village:1,street:1
  寡            寡妇     guǎfu             widow              位 5 s      -              village:1
  娘            新娘     xīnniáng          bride              位 5 r      -              street:1
  郎            新郎     xīnláng           bridegroom         位 5 r      -              street:1
  夫            丈夫     zhàngfu           husband            位 5 b      -              village:2
  妻            妻子     qīzi              wife               位 5 p      -              village:2
  妾            妾       qiè               concubine          位 5 p      -              street:1
  嫂            嫂子     sǎozi             elder_brother's_wife 位 5 p      -              village:2
  婿            女婿     nǚxu              son-in-law         位 5 c      -              village:1
  媳            媳妇     xífù              daughter-in-law    位 5 r      -              village:2
  叔            叔叔     shūshu            uncle              位 5 b      -              village:2,street:1
  婶            婶婶     shěnshen          aunt               位 5 o      -              village:2
  姑            姑姑     gūgu              father's_sister    位 5 v      -              village:1,street:1
  舅            舅舅     jiùjiu            mother's_brother   位 5 g      -              village:1
  侄            侄子     zhízi             nephew             个 5 y      -              village:1
  甥            外甥     wàishēng          sister's_son       个 5 y      -              village:1
  孙            孙子     sūnzi             grandson           个 5 w      -              village:2
  娃            娃娃     wáwa              little_one         个 5 w      -              village:2
  妞            小妞     xiǎoniū           lass               个 5 p      -              village:2,street:1
  孤            孤儿     gū'ér             orphan             个 5 s      -              street:1,ruin:1
  孀            孀妇     shuāngfù          old_widow          位 5 k      -              village:1
  耆            耆老     qílǎo             village_elder      位 5 w      -              village:1
  侏            侏儒     zhūrú             dwarf              位 5 o      -              market:1,street:1
  瞎            瞎子     xiāzi             blind_man          位 5 s      -              street:1,road:1
  聋            聋子     lóngzi            deaf_man           位 5 n      -              village:1
  哑            哑巴     yǎba              mute               位 5 n      -              village:1
  疯            疯子     fēngzi            madman             位 5 v      -              street:1,ruin:2,wild:1
  // Who work for others, and for themselves.
  仆            仆人     púrén             servant            名 5 n      -              street:2,palace:2
  婢            丫鬟     yāhuan            maid               名 5 p      -              street:2,palace:3
  佣            长工     chánggōng         farmhand           名 5 n      -              farm:4,village:1
  挑            挑夫     tiāofū            porter             名 5 n      -              road:4,market:3
  轿            轿夫     jiàofū            sedan_bearer       名 5 o      -              street:2
  车            车夫     chēfū             carter             名 5 n      -              road:4,market:2
  纤            纤夫     qiànfū            boat_hauler        名 5 n      -              coast:3
  更            更夫     gēngfū            night_watchman     名 5 s      -              street:1,village:1
  屠            屠夫     túfū              butcher            名 5 r      -              market:3,village:1
  裁            裁缝     cáifeng           tailor             位 5 v      -              street:2,market:2
  木            木匠     mùjiàng           carpenter          名 5 n      -              village:1,street:1
  瓦            瓦匠     wǎjiang           tiler              名 5 s      -              street:1
  贩            小贩     xiǎofàn           pedlar             名 5 a      -              market:6,road:3,street:2
  胡            胡商     húshāng           merchant_from_the_west 位 5 o      -              market:3,road:2,desert:6
  账            账房     zhàngfáng         bookkeeper         位 5 k      -              market:1,street:1
  牙            牙人     yárén             broker             名 5 a      -              market:2
  贾            坐贾     zuògǔ             shopkeeper         位 5 v      -              market:4,street:2
  奴            奴隶     núlì              slave              名 5 n      -              market:1,palace:1
  俗            俗人     súrén             layman             位 5 n      -              temple:2
  厮            小厮     xiǎosī            errand_boy         名 5 y      -              street:2,palace:1
  僮            书僮     shūtóng           scholar's_page     个 5 c      -              street:2
  工            工匠     gōngjiàng         artisan            名 5 n      -              street:2,market:1
  掌            掌柜     zhǎngguì          innkeeper          位 5 a      -              market:2,street:1
  // Who amuse, foretell and heal.
  乐            乐师     yuèshī            musician           位 5 v      -              street:2,palace:2
  舞            舞女     wǔnǚ              dancer             名 5 p      -              street:1,palace:2
  说            说书人   shuōshūrén        storyteller        位 5 c      -              market:2,street:1
  耍            耍猴人   shuǎhóurén        monkey_trainer     名 5 o      -              market:1
  巫            巫师     wūshī             shaman             位 5 v      -              steppe:2,wild:1,village:1
  卜            算命先生 suànmìngxiānsheng fortune_teller     位 5 v      -              market:2,street:1
  媒            媒婆     méipó             matchmaker         位 5 r      -              village:1,street:1
  // Of the court and its law.
  妃            妃子     fēizi             royal_consort      位 5 p      -              palace:3
  姬            公主     gōngzhǔ           princess           位 5 p      -              palace:1
  储            太子     tàizǐ             crown_prince       位 5 a      -              palace:1
  宦            太监     tàijiàn           eunuch             名 5 s      -              palace:4
  卫            卫士     wèishì            palace_guard       名 5 r      -              palace:5
  官            官员     guānyuán          official           位 5 v      -              street:2,palace:3,road:1
  吏            小吏     xiǎolì            clerk              名 5 k      -              street:2
  捕            捕快     bǔkuài            constable          名 5 b      -              street:2,market:1
  帝            太上皇   tàishànghuáng     retired_emperor    位 5 a      -              palace:1
  嫔            嫔妃     pínfēi            imperial_concubine 位 5 p      -              palace:3
  驸            驸马     fùmǎ              emperor's_son-in-law 位 5 c      -              palace:1
  侯            侯爷     hóuye             marquis            位 5 r      -              palace:1,street:1
  爵            伯爵     bójué             earl               位 5 v      -              palace:1
  卿            公卿     gōngqīng          high_minister      位 5 v      -              palace:2
  尹            府尹     fǔyǐn             city_prefect       位 5 b      -              street:1
  使            使者     shǐzhě            envoy              位 5 c      -              palace:1,road:2
  史            史官     shǐguān           court_historian    位 5 k      -              palace:1
  尉            校尉     xiàowèi           captain            名 5 r      -              fort:2
  帅            元帅     yuánshuài         marshal            位 5 a      -              fort:1
  倭            倭寇     wōkòu             raider_from_the_isles 名 5 k      foe            coast:1
  // Of war.
  弓            弓手     gōngshǒu          archer             名 5 g      -              fort:4
  骑            骑兵     qíbīng            cavalryman         名 5 o      -              fort:3,steppe:2
  哨            哨兵     shàobīng          sentry             名 5 b      -              fort:3
  卒            小卒     xiǎozú            foot_soldier       名 5 r      -              fort:5
  镖            镖师     biāoshī           caravan_guard      名 5 s      -              road:3
  // Of the road and the wild.
  旅            旅人     lǚrén             traveller          位 5 c      -              road:5
  客            游客     yóukè             sightseer          位 5 y      -              road:2,street:1,shrine:2
  香            香客     xiāngkè           pilgrim            位 5 a      -              temple:4,shrine:4,road:3
  采            采药人   cǎiyàorén         herb_gatherer      名 5 g      -              wild:5
  养            养蜂人   yǎngfēngrén       beekeeper          名 5 a      -              wild:2,farm:1
  淘            淘金人   táojīnrén         gold_panner        名 5 a      -              shore:5
  钓            钓鱼人   diàoyúrén         angler             位 5 b      -              shore:9
  浣            浣女     huànnǚ            washerwoman        名 5 p      -              shore:4
  // Of the schools.
  弥            小沙弥   xiǎoshāmí         novice_monk        个 5 o      -              temple:5
  禅            禅师     chánshī           Zen_master         位 5 a      -              temple:2
  拳            拳师     quánshī           boxing_master      位 5 o      -              temple:2,road:1,street:1
  仙            仙人     xiānrén           immortal           位 5 w      -              peak:1
  // Who do harm.
  盗            强盗     qiángdào          robber             名 5 r      foe            road:1,ruin:4
  贼            小偷     xiǎotōu           thief              名 5 k      foe            ruin:3
  寇            海盗     hǎidào            pirate             名 5 r      foe            coast:1
  smith:匠      铁匠     tiějiang          blacksmith         个 5 f09060 still=0.05
  healer:医     医生     yīshēng           healer             位 5 a8f0b0 -
  master:师     师父     shīfu             master             位 5 f8f0ff still=0.02
  disciple:徒   弟子     dìzǐ              disciple           名 5 a8d0ff still=0.06
  cultist:魔    教徒     jiàotú            cultist            名 5 ff4878 foe,still=0.04
  general:将    将军     jiāngjūn          general            位 5 ff6050 still=0.02
  king:王       国王     guówáng           king               位 5 ffe040 still=0
  queen:后      王后     wánghòu           queen              位 5 ffb0e0 still=0
  minister:臣   大臣     dàchén            minister           位 5 e088e0 still=0
  prisoner:囚   囚犯     qiúfàn            prisoner           名 5 c8c8a8 still=0.1
  bandit:匪     土匪     tǔfěi             bandit             个 5 ff7050 foe
  weaver:织     织女     zhīnǚ             weaver_girl        个 5 ffb8d8 -
  potter:陶     陶工     táogōng           potter             名 5 d8a080 -
  miner:矿      矿工     kuànggōng         miner              名 5 c8a890 -
  hermit:隐     隐士     yǐnshì            hermit             位 5 d8e8e0 -
  dyer:染       染匠     rǎnjiàng          dyer               名 5 a0a8ff -
  brewer:酿     酒匠     jiǔjiàng          brewer             名 5 f0b880 -
  ghost:鬼      女鬼     nǚguǐ             ghost              个 5 a0ffe8 foe
`;

// ------------------------------------------------------------ told apart

const noun = (zh, pinyin, en) => ({ zh, pinyin, en });
const rows = text => text.trim().split('\n').map(l => l.trim()).filter(l => l && !l.startsWith('//')).map(l => l.split(/\s+/));
const spaced = name => name.replace(/_/g, ' ');
const like = text => Object.fromEntries(text === '-' ? [] : text.split(',').map(t => t.split('=')).map(([k, v]) => [k, v === undefined ? true : +v]));

// The colours that lines name by a letter, each line its own shade of it.
const SHADES = {
  g: 0x58b050, y: 0xb0d058, o: 0xf09848, r: 0xff7868, p: 0xff98b8, w: 0xf0f0ec, v: 0xb890f0, b: 0x78b0f0, n: 0xc09060, k: 0xa0a8d0, c: 0x68d8d0, s: 0xb8c4d0, a: 0xf0cc58,
};
function colour(text, char) {
  if (text.length > 1) return parseInt(text, 16);
  const n = char.codePointAt(0) * 2654435761 >>> 0;
  return [16, 8, 0].reduce((c, at, i) => c | Math.min(Math.max((SHADES[text] >> at & 255) + (n >> (i * 7) & 31) - 16, 0), 255) << at, 0);
}

// Who and what is found where: lists of { key, often, many, lo, hi }.
const FLORA = {}, STOCK = {}, FAUNA = {}, FOLK = {};
function find(map, key, text = '') {
  for (const [, place, often, many = 1, lo, hi] of text.matchAll(/(\w+)(?::(\d+)(?:x(\d+))?(?:@(-?\d+)\.\.(-?\d+))?)?/g)) {
    (map(lo)[place] ??= []).push({ key, often: +often, many: +many, lo: +lo, hi: +hi });
  }
}

const GROUND = {}, KIND_OF = {}, THING = {};
for (const [head, drawn, pinyin, en, back, front, traits, called] of rows(GROUNDS_)) {
  const [key, zh] = head.split(':');
  GROUND[key] = { key, ...noun(zh, pinyin, spaced(en)), drawn: (drawn === '-' ? zh : drawn).repeat(5), colors: [colour(back), colour(front)], called: called?.split('/').map(spaced), ...like(traits) };
}
// The kinds of each ground go in among its own characters, and have words of
// their own.
for (const [zh, pinyin, en, grounds, often = 1] of rows(TERRAIN)) {
  KIND_OF[zh] = noun(zh, pinyin, spaced(en));
  for (const g of grounds.split('/')) GROUND[g].drawn += zh.repeat(often);
}
for (const [head, pinyin, en, color, traits, where] of rows(THINGS_)) {
  const [key, zh = key] = head.split(':'), is = like(traits);
  THING[key] = { key, ...noun(zh, pinyin, spaced(en)), color: colour(color, zh), blocks: is.tree, ...is };
  find(climate => climate ? FLORA : STOCK, key, where);
}
for (const place in STOCK) STOCK[place] = STOCK[place].map(e => e.key);
const WHO = { me: { ...noun('你', 'nǐ', 'you'), glyph: '我', tone: 'plain', color: 0xffffff } };
for (const [text, met] of [[BEASTS, FAUNA], [PEOPLE, FOLK]]) for (const [head, zh, pinyin, en, one, life, color, traits, where] of rows(text)) {
  const [key, glyph = key] = head.split(':'), is = like(traits);
  WHO[key] = { ...noun(zh, pinyin, spaced(en)), glyph, one, life: +life, color: colour(color, glyph), tone: is.foe ? 'foe' : 'friend', person: met === FOLK, ...is };
  find(() => met, key, where);
}
const hostile = who => WHO[who].tone === 'foe';
// Whether one can be talked to.
const talks = one => WHO[one.who].person && !hostile(one.who);

// As the map keeps them: by number, and nothing is thing 0.
const GROUNDS = Object.values(GROUND), THINGS = [null, ...Object.values(THING)];
GROUNDS.forEach((g, n) => g.n = n);
THINGS.forEach((t, n) => t && (t.n = n));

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
