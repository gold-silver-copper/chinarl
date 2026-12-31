// Everything there is, a line each: the grounds, the things that stand on
// them, and who walks about. Its word, how it looks, what it is like and where
// it is found are said here and nowhere else, so that to add something to the
// world is to write its line. How the word is read and what it means are the
// dictionary's to say (glosses.js).
//
// `key:字` is what the code calls a thing and its character on the map; only
// the character, where they are the same; and `key:word*字` where its word is
// longer. What it is like: `blocks` stops feet, `hides` stops eyes, `shines=` is
// how far its light reaches in tiles. Where it is found: `place:often`, with `x` how many together and `@` the coldest and
// the warmest it bears (0 the snows, 100 the far south).

// ------------------------------------------------------------ grounds
// key:character, the characters it is drawn with, colours of the ground and of
// its character, what it is like, and what a stretch of it is called.
// `soft` ground runs into its neighbours, `sways` in the wind, stands `high=` or `rises` with the land, and is `green=` by the climate. A
// `road` leads somewhere, a `span` over water; a `wall` is built, and `rock` is not.
const GROUNDS_ = `
  void:空          -    0c0d16 0c0d16 blocks,hides
  // The land.
  deep:海          海海洋波 20407c 3560a4 blocks,wet,soft                    大海
  shallow:浅       浅水   3f94c0 68b8d8 wet,soft                           水边
  water:水         水水河波 2f5ab0 4a80d0 blocks,wet,soft                    河边
  lake:湖          湖水水波 2c6aa8 4a90c8 blocks,wet,soft                    湖上
  falls:瀑         -    6ab0e0 e0f4ff blocks,wet,soft,rises              瀑布
  beach:滩         沙沙滩  e4c488 f4daa4 soft                               海滩
  sand:沙          沙沙砂  d0a468 e4c088 soft                               河滩
  desert:漠        漠沙沙  d89c54 ecb870 soft                               大漠
  steppe:草原*原        原草草  a8a050 c0b868 soft,sways                         草原
  grass:草         -    2a6a4a 3f8a58 soft,sways,green=0
  moss:苔          苔草   225a48 327a56 soft,sways,green=-0.08
  marsh:沼泽*沼      沼泥   3c5a50 587868 wet,soft,sways                     沼泽
  soil:土          -    6a4a44 866058 soft
  rock:石          -    5c6478 7c869a soft,rises                         山脚
  mountain:山      山山岭岳 46506c 6a7698 blocks,soft,tall,rises,rock        群山
  peak:峰          峰峰巅  a8b8d4 7890b8 blocks,soft,tall,rises,rock        高峰
  snow:雪          -    bccedc 90aac0 soft,rises                         雪原
  // What people have made of it.
  road:路          路路道  8a6a5a a88470 soft,road                          路上
  street:街        -    7c7078 948890 road
  plaza:砖         -    8c8088 a49aa0 -
  slab:石板*板       -    b4aeb0 ccc8c8 -
  mosaic:纹        -    8c4048 b46068 -
  brocade:锦       -    b48838 dcb458 -
  array:阵         -    10405c 58e0ff -
  bridge:桥        -    8c5038 b07050 road,span
  paddy:水田*田      -    3a7a78 58a09a wet,sways
  field:垄         垄土   7a5a3c 94704c sways
  floor:地板*地      -    5c4048 785660 -
  wall:墙          -    94707a b8949a blocks,hides,tall,high=1.6,wall
  rampart:城       -    5a5c6c 82869a blocks,hides,tall,high=2.6,wall
  palace:宫        -    a03038 d05850 blocks,hides,tall,high=1.8,wall
  palisade:栅      -    6c4830 9c7048 blocks,hides,tall,high=1.5,wall
  earth:夯土*夯      -    a07048 c49468 blocks,hides,tall,high=2,wall
  window:窗        -    4c4454 c8b088 blocks,hides,tall
  // Roofs, over what is inside.
  tiles:瓦         -    333c57 54607e tall
  thatch:茅        -    8c6c3c b08c50 tall
  gilded:琉璃瓦*琉    琉璃   b87820 f0b840 tall
  felt:毡          -    d8d4cc f0ece4 blocks,hides,tall
  ridge:屋脊*脊      -    4c5674 7c88a8 tall
  // The finer kinds of water, of land, of road, and what ruin leaves.
  brook:溪         溪溪水  3f94c0 68b8d8 wet,soft                           溪边
  ravine:涧        涧水   5ca8d0 a8dcf0 wet,soft,rises                     山涧
  great:江         江江水浪 26509c 4474c0 blocks,wet,soft                    大江
  spring:泉        -    70c8e0 d8f8ff wet,soft                           泉边
  pool:潭          -    1c4c80 3c74ac blocks,wet,soft                    深潭
  bay:湾           湾水海  2c6098 4c88bc blocks,wet,soft                    海湾
  islet:洲         洲草沙  8c9c58 a8b870 soft,sways                         小洲
  canal:渠         -    3c88a8 6cb4cc wet
  pond:池          池水   2f74a0 58a0c4 blocks,wet,soft
  cliff:崖         崖崖壁  3c4258 5c6480 blocks,hides,soft,tall,rises,rock  悬崖
  slope:坡         坡草   3c7850 559468 soft,sways,green=0.1               山坡
  hill:丘          丘丘草  4c8854 68a468 soft,sways,green=0.2               丘陵
  ridgeway:岗      -    5c8c58 78a86c soft,sways,green=0.3               山岗
  valley:谷        谷草   1f5c44 34785c soft,sways,green=-0.2              山谷
  gully:沟         -    8c6840 a88458 soft                               沟壑
  clay:泥          -    7c5444 9a7060 soft                               泥滩
  path:径          -    7c6450 9a8068 soft,road                          小径
  highway:道       -    9c7c68 b89880 soft,road                          大道
  cliffway:栈      -    7c5838 a87c50 road                               栈道
  causeway:堤      -    8c7c60 a89878 road                               长堤
  lane:巷          -    74686c 8c8084 road
  terrace:台       -    c0b8b4 d8d0cc -
  stairs:级        -    a49c9c c0b8b8 -
  gallery:廊       -    8c5444 b0745c -
  saltpan:盐田*盐    盐卤   b8c8d0 e8f4f8 wet
  rubble:砾        砾碎瓦  5c5458 7c7478 soft
  ash:灰           -    4c484c 68646a soft                               火山
  char:焦土*焦       -    2c2424 4c3c38 soft
  waste:荒地*荒      荒草   5c6844 788458 soft,sways,green=-0.12
  frieze:照壁*壁     -    a89890 c8b8b0 blocks,hides,tall,wall
  plaque:牌匾*匾     -    3c2c34 f0c050 blocks,hides
  finial:吻        -    4c5674 f0d060 -
  couplet:对联*联    -    a83038 ffd070 blocks,hides
  // Water that has been led, held or crossed.
  waterway:漕      漕漕水  2c68a0 58a0d0 blocks,wet
  reservoir:塘     塘水   347c98 64acc0 blocks,wet                         水塘
  rapids:湍        湍水   58a4d4 d0ecfc wet                                急流
  estuary:浦       浦江水  2c5c98 5088bc blocks,wet                         江口
  dyke:圩          -    8c8058 b0a474 road
  dam:坝           -    8c8c90 b4b4b8 -
  weir:堰          -    94908c c0bcb4 road
  lock:闸          -    745040 d09868 road
  wharf:埠         -    9c8c84 bcaca0 road
  ford:津          -    7c9ca0 b0ccc8 road,span
  pontoon:浮桥*浮    -    946040 c89060 road,span
  ropebridge:索    -    80603c b89058 road,span
  archbridge:拱桥*拱 -    a8a4a4 d0ccc8 road,span
  // Ways that few go.
  balk:田埂*埂       -    74683c 988c58 road
  track:车辙*辙      -    a48050 846038 road
  steps:磴         -    787c84 a0a4ac road
  trail:蹊         -    545438 78784c road
  // Rarer country.
  dune:沙丘*丘       -    ecb474 ffd898 soft                               沙丘
  scree:砾         -    85839a abb0c0 soft,rises                         碎石坡
  litter:叶        -    59553b 847a4e soft                               林间
  tundra:冻土*冻     冻冻雪  8c9c9c a8b8b8 soft                               冻原
  alpine:草甸*甸     甸草   5c9c58 7cb870 soft,sways,rises                   高山草甸
  loess:塬         塬土   b8904c d0a864 soft                               黄土高原
  alkali:碱        -    c8c4b0 e4e0d0 soft                               盐碱地
  karst:峦         峦峦岫  2c6050 4c8c70 blocks,hides,soft,tall,high=4.5,rock 石林
  glacier:冰       冰冰雪  88c0e0 c4ecfc blocks,soft,rises,rock             冰川
  tidal:潮         潮沙泥  8c8c78 a8a890 wet,soft                           潮滩
  reef:礁          礁水   2c98a0 58c4c4 blocks,wet,soft                    珊瑚礁
  hotspring:汤     -    58c0b0 a8f0e0 wet,soft                           温泉
  lava:熔岩*熔       -    c83810 ffb030 blocks,soft,rises,shines=5         火山
  crater:焰        焰熔   f06010 ffe060 blocks,soft,rises,shines=9
  // Walls by what the country has to build with.
  logs:木          -    6c4830 946844 blocks,hides,tall,high=1.6,wall
  masonry:砌       -    787880 9c9ca4 blocks,hides,tall,high=1.6,wall
  wattle:篱笆*篱     -    8c8840 b4b05c blocks,hides,tall,high=1.4,wall
  shingle:椽       -    5c4438 7c6050 tall
  slate:石板*板      -    54606c 74808c tall
  sod:草           -    4c7c40 6c9c58 tall
  pier:栈桥*栈       -    7c5838 a07850 -
  // Under it.
  cavern:穴        穴石土  3c3848 524e62 soft
  stone:岩         -    1c1c28 2c2c3c blocks,hides,tall,rock
  crypt:墓         墓砖砖  484454 5e5a6e -
  slabs:壁         -    2a2838 444258 blocks,hides,tall
`;

// ------------------------------------------------------------ kinds of ground
// character (or word*character), the grounds it is a kind of, how often.
const TERRAIN = `
  岭      mountain        0
  岳      mountain        0
  巅      peak            0
  洋      deep            0
  波      deep            0
  河      water           0
  浪      great           0
  砂      sand            0
  卤      saltpan         0
  碎      rubble          0
  璃      gilded          0
  岫      karst           0
  嶂      mountain/cliff  2
  岑      karst/hill      3
  岵      hill            2
  屺      rock/loess      1
  冈      ridgeway/hill   2
  峤      peak/karst      2
  崮      loess/mountain  1
  嵎      mountain        1
  峪      valley/mountain 1
  麓      slope           2
  阪      slope           2
  坳      valley          2
  坪      alpine          2
  壑      gully/valley    2
  堑      gully           2
  矶:磊    rock            1
  砾      rock/rubble     2
  碛:沙碛*碛 desert          2
  壤      soil/field      3
  尘      desert/loess    1
  埃      loess           1
  坷:坎坷*坷 loess/soil      1
  圹:野    waste/steppe    1
  垠:陆    steppe          1
  隰      moss/marsh      2
  泽:沼泽*泽 marsh           3
  洼      marsh/moss      2
  薮      marsh           2
  淖      marsh           2
  淤      clay/tidal      3
  滨      beach           2
  湄      shallow         1
  浒      sand/shallow    1
  汀      sand/islet      2
  渚      islet           3
  汐      tidal           3
  涛      deep/great      3
  澜      deep/lake       2
  溟      deep            2
  漪      lake/pond       3
  涟      lake/pond       2
  泊      lake            2
  淀      lake            2
  渊      pool/lake       2
  涡      great/water     2
  漩      great/bay       1
  流:流水*流 water/great     3
  涓      brook/spring    3
  沫      falls/shallow   1
  汊      shallow/brook   1
  浜      brook           2
  泷      rapids/ravine   2
  涞      brook           1
  潴      reservoir       2
  陂      reservoir       2
  堤      dyke            3
  岬      reef            1
  阡      balk            1
  垄      balk            0
  渍      paddy           2
  塍      paddy           1
  畦      field           3
  圃      field           2
  畴      field           1
  霰      snow            1
  皑      snow            1
  凌      glacier/snow    1
  冽      tundra          1
  陌      balk            2
  途      road            2
  衢      street          2
  磡      reef/cliff      1
  垣      wall/earth      2
  墉      rampart         2
  堞      rampart         3
  甍      ridge           2
  椽      shingle         0
  甓      plaza           2
  墀      slab/terrace    2
  陛      stairs          3
  牖      window          3
  庭      slab            1
  棂      window          2
  窟      cavern          2
  罅      cavern/stone    1
  隧      cavern/crypt    1
  茔      crypt           2
  圬      slabs           1
`;

// ------------------------------------------------------------ things
// key:character (or key:word*character), colour, what it is like, where it is
// found: in the wild by its climate, and in the stores that
// houses and tombs are filled from. An `ore` glints in the rock. What is of
// cloth, metal or food is not here but in matter.js: it is made, not found.
const THINGS_ = `
  // Trees of the forest.
  pine:松          4cb868 tree,hides wood:7@-60..38
  fir:杉           38a070 tree,hides wood:7@-60..34
  birch:桦         d8e0b0 tree       wood:6@-60..30
  cypress:柏       58a888 tree,hides wood:4@-10..48
  poplar:杨        b8d060 tree       wood:4@-10..50,steppe:4@-10..50
  elm:榆           88c858 tree       wood:5@14..56
  oak:橡           a0a848 tree       wood:6@16..58
  maple:枫         ff5c3c tree       wood:8@18..60
  pagodaTree:槐    9cd070 tree       wood:3@24..62,open:3@24..62
  zelkova:榉木*榉    c89850 tree       wood:4@30..64
  chestnut:栗      c08850 tree       wood:4@28..62
  lacquer:漆       d04838 tree       wood:3@34..66
  paulownia:泡桐*桐  c0a8e0 tree       wood:4@34..72
  toon:椿          d88868 tree       wood:3@34..68
  tung:油桐*桐       d8b8d0 tree       wood:4@44..90
  persimmon:柿     f09048 tree       wood:3@30..66,open:3@30..66
  jujube:枣        d07050 tree       wood:3@20..54,open:3@20..54
  pear:梨          f0f0d8 tree       wood:3@26..58,open:3@26..58
  apricot:杏       ffc890 tree       wood:3@20..54,open:3@20..54
  peach:桃         ff9ab0 tree       wood:5@30..72,open:5@30..72
  plum:梅          ff7898 tree       wood:4@34..74,open:4@34..74
  cherry:樱        ffc0dc tree       wood:5@30..60
  mulberry:桑树*桑   78b850 tree       wood:3@34..80,open:3@34..80
  bamboo:竹        a7f070 tree,hides wood:9@40..120
  osmanthus:桂花*桂     f0c848 tree       wood:5@50..90
  camphor:樟       5cc050 tree,hides wood:6@54..120
  nanmu:楠         58a068 tree,hides wood:4@56..110
  sandalwood:檀    a87860 tree,hides wood:3@62..120
  tangerine:橘     ffb040 tree       wood:3@60..110,open:3@60..110
  pomelo:柚        d8e060 tree       wood:3@66..120
  palm:棕          98c060 tree       wood:3@62..120
  banyan:榕        48a848 tree,hides wood:6@68..130
  lychee:荔        ff7080 tree       wood:4@74..130
  banana:蕉        90e060 tree       wood:5@72..130
  coconut:椰       b0e058 tree       beach:9@62..130
  椴               y      tree       wood:4@-20..40
  榛               n      tree       wood:3@-10..42,under:3@-10..42
  桧               g      tree       wood:3@-30..44
  桤               g      tree       wood:3@10..56,shore:3@10..56
  栎               n      tree       wood:4@14..58
  槭               o      tree       wood:5@4..50
  楸               v      tree       wood:3@20..56
  梓               y      tree       wood:3@28..62
  楝:苦楝*楝          v      tree       wood:3@46..86
  樗               r      tree       wood:3@28..62
  柘               a      tree       wood:2@34..66
  栾               a      tree       wood:4@32..66
  楮:构树*构          g      tree       wood:3@40..80
  槠               g      tree       wood:3@54..88
  梧:梧桐*梧          y      tree       wood:4@44..80
  榧               g      tree       wood:2@48..78
  棠               p      tree       wood:4@24..58,open:4@24..58
  李               w      tree       wood:3@32..66,open:3@32..66
  杜               w      tree       wood:2@22..54
  楂:山楂*楂          r      tree       wood:3@18..52,open:3@18..52
  榴               r      tree       wood:3@44..80,open:3@44..80
  bayberry:杨梅*杨   d84868 tree       wood:3@62..110
  枇:枇杷树*枇         o      tree       wood:3@54..92
  柑               o      tree       wood:3@58..100,open:3@58..100
  橙               o      tree       wood:3@62..110
  橼:香橼*橼          a      tree       wood:2@66..110
  柠:柠檬*柠          a      tree       wood:2@68..120
  橄:橄榄*橄          g      tree       wood:3@72..120
  桫:桫椤*桫          g      tree       wood:4@74..130
  槟:槟榔*槟          y      tree       wood:3@78..130
  桄:桄榔*桄          g      tree       wood:2@78..130
  柽               p      tree       desert:3@10..70,shore:3@10..70,loess:3@10..70
  梭:梭梭*梭          n      tree       desert:5@0..80
  槲               n      tree       wood:3@6..48
  柞               g      tree       wood:2@12..52
  楷               r      tree       wood:3@34..70
  枞               g      tree       wood:3@-40..34
  桕               r      tree       wood:3@48..90
  榔:榔榆*榔          g      tree       wood:2@36..74
  榈               y      tree       wood:3@70..130
  檵               p      -          under:3@48..90,open:3@48..90
  杞               r      -          open:3@0..60,loess:3@0..60,shore:3@0..60
  樆               r      tree       wood:2@-20..36,alpine:2@-20..36
  枥               n      tree       wood:2@16..50
  篁               y      tree       wood:3@46..120
  箬               g      -          under:3@48..110
  筱               y      -          under:3@20..90
  // On the forest floor.
  mushroom:蘑菇*菇   ff8a68 -          under:5@-60..130
  fern:蕨菜*蕨       68b868 -          under:6@0..130
  vine:藤          78a850 -          under:4@34..130
  ginseng:参       e8c890 -          under:1@-10..44
  lingzhi:灵芝*芝    d86848 -          under:1@20..120
  ginger:生姜*姜     e8c070 -          under:2@60..120,farm:2@54..120
  orchid:兰        c890ff -          under:4@46..120,open:4@46..120
  菌               r      -          under:4@-40..120
  苓:茯苓*苓          n      -          under:1@20..90
  薇               g      -          under:3@10..90
  萱:萱草*萱          o      -          under:4@16..80,open:4@16..80
  芷               w      -          under:2@10..60
  芎:川芎*芎          w      -          under:1@40..70
  芪:黄芪*芪          a      -          steppe:2@0..46,open:2@0..46
  葛               v      -          under:3@40..120
  蔓               g      -          under:3@20..120
  莓               r      -          under:4@-20..60,open:4@-20..60
  笋:竹笋*笋          y      -          under:2@44..120
  蓟               v      -          open:3@0..60,steppe:3@0..60
  荨:荨麻*荨          g      -          under:2@-20..56
  藓               c      -          under:3@-60..60
  堇               v      -          under:4@-10..70,open:4@-10..70
  菟               a      -          under:1@20..90
  茱:茱萸*茱          r      -          under:3@30..70
  栀:栀子*栀          w      -          under:4@54..120,open:4@54..120
  荆               v      -          under:3@24..80,rock:3@24..80
  鹃:杜鹃花*鹃         p      -          under:5@26..90,rock:5@26..90,alpine:5@26..90
  芨               v      -          under:2@50..110
  蘑:蘑菇*蘑          w      -          under:3@-30..80,steppe:3@-30..80
  莽               k      -          under:1@44..100
  莪               a      -          under:1@56..120
  蘖               y      -          under:2@-20..120
  荏               v      -          under:2@20..80,farm:2@20..80
  荪               g      -          shore:2@30..90,under:2@30..90
  蔹               r      -          under:2@30..90
  萚               n      -          under:4@-40..60
  桠               n      -          under:1@-40..90
  根               n      -          under:2@-20..130
  株               a      -          under:1@-30..90
  枝               y      -          under:2@-40..100
  芽               g      -          under:2@-10..120
  // In the open.
  flower:花        ffc0d0 -          open:4@-10..130
  chrysanthemum:菊 ffd840 -          open:4@14..66
  peony:芍         ff88b8 -          open:3@14..58
  rose:蔷薇*蔷       ff7898 -          open:4@20..80
  mugwort:艾       88b888 -          open:3@14..76
  wormwood:蒿      a0b080 -          open:4@-40..60,steppe:4@-40..60,loess:4@-40..60
  mallow:锦葵*葵     68b858 -          open:3@14..56,loess:3@14..56
  cotton:棉花*棉     f0f0f0 -          farm:4@40..90
  芸:芸香*芸          a      -          open:3@14..60
  茉:茉莉*茉          w      -          open:4@56..120
  芙:木芙蓉*芙         p      -          open:4@52..120,shore:4@52..120
  菀:紫菀*菀          v      -          open:4@-10..54,alpine:4@-10..54
  薰               v      -          open:2@30..80
  苜:苜蓿*苜          v      -          open:4@0..56,steppe:4@0..56
  莠               y      -          open:3@4..90,steppe:3@4..90
  芒:芒草*芒          s      -          open:4@34..110,shore:4@34..110
  莎:莎草*莎          g      -          open:3@-10..100,marsh:3@-10..100
  蓬               n      -          steppe:5@-10..70,desert:5@-10..70,loess:5@-10..70
  蓍               w      -          open:3@-20..50,alpine:3@-20..50
  荼               a      -          open:2@10..80
  苔               s      -          tundra:8@-60..24
  葶               a      -          tundra:4@-60..34,alpine:4@-60..34
  蒺:蒺藜*蒺          a      -          desert:4@10..90,steppe:4@10..90
  苁               v      -          desert:2@-10..70
  thorn:棘         a08850 -          desert:4@-20..90,steppe:4@-20..90,loess:4@-20..90
  苗               y      -          open:2@0..110
  蕾               p      -          open:3@10..110
  葩               r      -          open:2@30..120
  稂               y      -          open:2@-10..70,steppe:2@-10..70
  稊               y      -          open:2@0..70,loess:2@0..70
  菁               w      -          open:2@-10..60,steppe:2@-10..60
  苞               p      -          open:2@10..120
  茨               y      -          desert:3@10..110,steppe:3@10..110
  芗               g      -          open:2@20..90
  // By the water, and on it.
  willow:柳        c0e060 tree       shore:9@-60..90
  reed:苇          b8d070 -          shore:8@-60..130,marsh:8@-60..130
  cattail:蒲       a8b868 -          shore:5@-20..120,marsh:5@-20..120
  lotus:莲         ffa0d8 -          pond:7@30..120,marsh:7@30..120
  duckweed:萍      80c870 -          pond:3@20..130,marsh:3@20..130
  caltrop:菱角*菱    a8c880 -          pond:3@34..100
  芦               y      -          marsh:4@-20..90,shore:4@-20..90
  荻               s      -          shore:4@14..80
  蓼               p      -          shore:4@0..90,marsh:4@0..90
  菖:菖蒲*菖          g      -          shore:3@20..90
  蔺               g      -          marsh:3@-10..80,shore:3@-10..80
  菰               a      -          marsh:4@34..110
  荷               p      -          pond:5@34..130
  荇               a      -          pond:3@20..90
  芡:芡实*芡          v      -          pond:3@44..110
  莼:莼菜*莼          g      -          pond:2@44..90
  藻               g      -          pond:3@-20..130,reef:3@-20..130
  珊               r      blocks     reef:9@50..140
  苕               n      -          marsh:3@10..90
  葭               y      -          marsh:3@0..80,shore:3@0..80
  蒹               s      -          marsh:3@0..80,shore:3@0..80
  萑               s      -          marsh:2@0..70
  蒯               n      -          marsh:2@0..80,shore:2@0..80
  蒻               y      -          marsh:2@10..90
  菡               p      -          pond:3@34..120
  蕖               r      -          pond:3@34..120
  莙               g      -          pond:2@0..80
  // Sown.
  wheat:小麦*麦      f0c060 -          farm:6@-20..58
  rice:稻谷*稻       f0e060 -          farm:7@44..130
  millet:粟        e8c868 -          farm:4@-10..56
  greens:白菜*菜     8ce068 -          farm:4@-20..130
  beans:黄豆*豆      98d078 -          farm:4@0..100
  melon:黄瓜*瓜      68d078 -          farm:3@20..100
  hemp:大麻*麻       a8c870 -          farm:2@0..70,open:1@0..70
  scallion:葱      a0f0a0 -          farm:2@-10..90
  garlic:蒜        f0e8e0 -          farm:2@-10..80
  chives:韭菜*韭     70d070 -          farm:2@-10..90
  粱:高粱*粱          r      -          farm:5@0..60
  黍               a      -          farm:4@-10..50
  荞:荞麦*荞          p      -          farm:4@-20..44
  芋:芋头*芋          g      -          farm:4@56..130
  茄:茄子*茄          v      -          farm:3@34..110
  椒:花椒*椒          r      -          farm:3@30..80,under:3@30..80
  萝:萝卜*萝          w      -          farm:4@-20..80
  芹:芹菜*芹          g      -          farm:3@10..90
  芥:芥菜*芥          a      -          farm:4@0..90
  菠:菠菜*菠          g      -          farm:3@-10..80
  莴:莴苣*莴          y      -          farm:3@10..90
  葡:葡萄*葡          v      -          farm:4@14..56
  蔗:甘蔗*蔗          y      -          farm:5@66..130
  苎:苎麻*苎          g      -          farm:2@50..110
  蓝               b      -          farm:3@30..100
  茴:茴香*茴          y      -          farm:2@10..70
  芫:芫荽*芫          g      -          farm:2@10..90
  苋:苋菜*苋          r      -          farm:3@24..120
  稗:稗子*稗          y      -          farm:2@10..90,marsh:2@10..90
  秧               g      -          farm:4@50..130
  糯:糯米*糯          w      -          farm:3@54..130
  粳:粳米*粳          y      -          farm:3@40..90
  籼:籼米*籼          a      -          farm:3@64..130
  秬               k      -          farm:2@-10..50
  稷               y      -          farm:3@-10..46
  禾               y      -          farm:3@0..80
  蓖:蓖麻*蓖          r      -          farm:2@20..90
  苴:苴麻*苴          g      -          farm:1@0..70
  瓠               w      -          farm:2@20..110
  匏               a      -          farm:1@30..110
  瓞               g      -          farm:2@20..100
  藕:莲藕*藕          p      -          farm:2@44..120
  葫:葫芦*葫          y      -          farm:3@20..110
  barley:青稞*稞     a      -          farm:3@-30..24,alpine:2@-30..34
  mung:绿豆*绿       g      -          farm:3@20..90
  pea:豌豆*豌        g      -          farm:3@0..60
  sesame:芝麻*芝     w      -          farm:3@20..90
  // For the dyer.
  safflower:红花*红  r      -          farm:3@14..70
  madder:茜草*茜     r      -          under:3@10..70,open:3@10..70
  gromwell:紫草*紫   v      -          open:3@0..56,steppe:3@0..56
  smoketree:栌     o      tree       wood:3@20..60
  sappan:苏木*苏     r      tree       wood:3@70..130
  purse:荠菜*荠      w      -          open:3@0..80
  tea:茶           68b060 -
  dead:枯          a09080 tree
  // Stones and ores.
  lead:铅矿*铅       98a0b8 blocks,ore
  cinnabar:朱砂*朱   e84838 blocks,ore
  calamine:锌矿*锌   d8d0b8 blocks,ore
  boulder:磐石*磐    a8bccc blocks
  iron:铁矿*铁       e08060 blocks,ore
  copper:铜矿*铜     58d8a8 blocks,ore
  tin:锡矿*锡        c8d0d8 blocks,ore
  silver:银矿*银     f0f4ff blocks,ore
  gold:金矿*金       ffd840 blocks,ore
  coal:煤炭*煤       181820 blocks
  salt:岩盐*盐       ffe8f0 blocks,ore
  jade:玉          70f0a0 blocks,ore
  crystal:晶       a8e8ff blocks,ore,shines=4
  // About the house.
  door:门          f0a060 hides
  gate:门          f0a060 -
  pillar:柱        e06050 blocks
  throne:宝座*座     ffd840 blocks
  // Out of doors.
  well:井          94b0c2 blocks
  fire:火          ff8840 blocks,shines=8
  fence:栏         b88858 blocks
  stall:摊         f0a868 blocks
  hay:垛           f0d070 blocks
  // Holy things.
  buddha:佛        ffe070 blocks
  pagoda:塔        fff0b0 blocks,hides
  // And the dead.
  grave:坟         98a088 blocks
  bones:骨         e8e8d8 -
  bars:牢          9098a8 blocks
  // What people make, and what they make it with; and what is left of it.
  stump:桩         a08060 -
  scales:秤        e0c070 -
  trough:槽        a88858 blocks
  // Where beasts are kept.
  pigsty:猪圈*猪     ffb8b8 blocks
  fold:圈          f0ece0 blocks
  byre:牛栏*牛       c0c8d8 blocks
  hive:蜜          ffc840 blocks
  scarecrow:偶     d8b060 -
  arch:牌坊*坊       e05848 -
  pavilion:亭      68c0a0 blocks
  niche:龛         f0a050 blocks,shines=2
  shards:碎        c0b8b0 -
  embers:烬        ff6030 shines=2
  skull:颅         f0f0e0 -
  nest:巢          c8a870 blocks
  ferry:渡口*渡      f0c080 blocks
  // Ways down and up.
  cave:洞          c8b8ff -
  steps:阶         d0d8e8 -
  ladder:梯        f0d090 -
  炮               k      blocks
  窝               n      blocks
  // In the kitchen and at table.
  柴               n      blocks     kitchen,hunt
  // For the house, and to wear.
  // For the scholar.
  骰               w      -          games
  // To play on.
  // To fight with.
  shield:盾        b08860 -          weapons
  // For fields and beasts.
  // For the river and the hunt.
  creel:篓         c8b078 -          boats
  罾               w      blocks     boats
  笱               y      -          boats
  夹:夹子*夹          s      -          hunt
  罝               w      -          hunt
  犄               w      -          hunt
  筌               y      -          boats
  碇               s      -          boats
  // By the road.
  碉:碉堡*碉          n      blocks     wayside
  // In temples.
  incense:香       f0b080 shines=2.5 temple
  candle:烛        ffe890 shines=4.5 temple
  杵               a      -          temple,alchemy
  偈               n      -          temple
  舍:舍利*舍          a      -          temple
  祭:祭品*祭          r      blocks     temple
  // Precious stones.
  // In palaces.
  // What is laid with the dead: bronzes and jades.
  // Underground, and at the pit.
  orecart:矿石*矿    c09078 blocks,ore mine
  // In the market.
  玩:玩具*玩          r      -          market
`;

// ------------------------------------------------------------ creatures
// key:character, its word, life, colour, what it is like, where it is met.
const BEASTS = `
  panda:猫     熊猫  8  ffffff -         bamboo:4
  tiger:虎     老虎  9  ffa030 foe,hunts bamboo:2,jungle:1,trees:1
  monkey:猴    猴子  3  e0a880 -         bamboo:3x4,jungle:3x5
  pheasant:雉  野鸡  1  f09060 shy       bamboo:3,trees:3,grass:2
  snake:蛇     毒蛇  2  b0f060 foe       bamboo:2,jungle:2,desert:2
  gibbon:猿    长臂猿 4  e8c890 -         jungle:4x3
  elephant:象  大象  20 c8c8d0 -         jungle:2x5
  rhino:犀     犀牛  14 b8b8c0 -         jungle:1
  butterfly:蝶 蝴蝶  1  ffa8f0 flies     jungle:4x3,grass:5x3,alpine:3
  cicada:蝉    蝉   1  b8c890 -         jungle:4,trees:4
  centipede:蜈 蜈蚣  3  f07050 foe       jungle:2,cave:2
  deer:鹿      梅花鹿 3  f0b878 shy       trees:4x4,grass:2x5
  hare:兔      野兔  1  f0e8e0 shy       trees:3,grass:5,taiga:3,steppe:3,loess:3
  fox:狐       狐狸  3  ff9850 shy       trees:3,grass:2,tundra:2
  badger:獾    獾   4  d0d0d0 shy       trees:3
  hedgehog:猬  刺猬  2  c8b090 shy       trees:3
  owl:枭       猫头鹰 2  d8c090 flies     trees:3,taiga:2
  sparrow:雀   麻雀  1  d0b090 flies     trees:4x4,grass:5x5,loess:4x4
  magpie:鹊    喜鹊  1  d8e0f8 flies     trees:3x2,grass:3x2
  muskdeer:麝  麝   3  c8a080 shy       trees:2,taiga:2
  bear:熊      黑熊  10 b08868 foe,hunts trees:1,taiga:2
  wolf:狼      狼   5  b8c0d0 foe,hunts taiga:3x3,steppe:3x4,tundra:3x4
  sable:貂     紫貂  2  b89080 shy       taiga:3
  leopard:豹   雪豹  7  f0f0ff foe,hunts taiga:1,rock:2
  crane:鹤     白鹤  2  ffffff flies     grass:1x2,marsh:5x4,shallow:3x2
  bee:蜂       蜜蜂  1  ffd848 flies     grass:4x3
  swallow:燕   燕子  1  90a8e0 flies     grass:4x4
  eagle:鹰     老鹰  3  d8b080 flies     grass:1,steppe:2,rock:3
  horse:马     马   6  e0a070 herd      steppe:4x7
  sheep:羊     绵羊  3  ffffff herd      steppe:3x6
  yak:牦       牦牛  9  b0a0a8 herd      alpine:4x5,steppe:1x4
  antelope:羚  羚羊  3  f0c890 shy       steppe:3x6,rock:2x3,desert:1x3
  camel:驼     骆驼  7  f0c888 herd      desert:4x3
  scorpion:蝎  蝎子  2  e0a060 foe       desert:4
  goose:雁     大雁  1  d8d0c0 flies     marsh:3x5
  frog:蛙      青蛙  1  88f078 -         marsh:5x2,shallow:4
  turtle:龟    乌龟  5  90d090 -         marsh:2,lake:2,beach:2
  duck:鸭      鸭子  1  f0e8a0 -         marsh:3x4,shallow:4x4
  egret:鹭     白鹭  1  ffffff flies     marsh:4x3,shallow:4x2
  alligator:鼍 扬子鳄 9  98b870 foe,hunts marsh:2
  fish:鱼      鱼   1  73eff7 swims     clear:5x4,lake:5x4,deep:4x5
  carp:鲤      鲤鱼  1  ff9060 swims     clear:4x2,lake:5x3
  perch:鲈     鲈鱼  1  a8e0c0 swims     clear:3
  porpoise:豚  江豚  5  b8d0e8 swims     clear:2x3
  shrimp:虾    虾   1  ffb8a0 swims     lake:3x3,deep:2x4
  mandarin:鸳  鸳鸯  1  ffa870 flies     shallow:4x2
  softshell:鳖 甲鱼  3  90b080 -         shallow:2
  otter:獭     水獭  3  c89868 shy       shallow:3x2
  crab:蟹      螃蟹  1  ff8060 -         beach:6x2
  shark:鲨     鲨鱼  12 b0c0d8 swims     deep:1
  whale:鲸     鲸鱼  20 a8c8f0 swims     deep:1
  bat:蝠       蝙蝠  1  b8a0c8 -         cave:6x4
  rat:鼠       老鼠  1  c0b0a8 -         cave:3
  spider:蛛    蜘蛛  3  e0a0a0 foe       cave:4
  toad:蟾      蟾蜍  1  b0b878 -         marsh:2,cave:1
  // Of the woods and hills.
  狸           狸猫  3  n      shy       trees:2,bamboo:1
  猞           猞猁  5  s      foe,hunts taiga:2,rock:1
  豺           豺   4  o      foe,hunts trees:1x4,rock:1x3
  貉           貉   3  k      shy       trees:2,marsh:1
  鼬           黄鼬  2  o      shy       grass:2,trees:2
  獐           獐   3  n      shy       marsh:2x2,grass:1x2
  麂           麂   3  o      shy       jungle:3,bamboo:2
  麋           麋鹿  6  n      shy       marsh:2x6
  狍           狍子  4  n      shy       taiga:4x3,trees:1x2
  驯           驯鹿  6  s      shy       tundra:6x7,taiga:1x5
  彘           野猪  7  k      foe       trees:3x3,jungle:2x3
  猕           猕猴  3  n      shy       hot:9x5,rock:2x4
  獴           獴   3  n      shy       jungle:2
  貘           貘   9  k      shy       jungle:1x2
  豪           豪猪  4  k      -         trees:2,jungle:1
  鼹           鼹鼠  1  k      shy       grass:2,loess:3
  鼯           鼯鼠  1  o      shy       taiga:3,trees:2
  羱           羱羊  5  n      shy       rock:4x5,alpine:3x5
  獒           獒犬  6  k      -         alpine:1
  鲵           娃娃鱼 4  n      -         shallow:1,cave:3
  犬           犬   4  n      -         grass:1x2
  猩           猩猩  9  o      shy       jungle:2
  猹           猹   4  k      shy       grass:1
  麖           水鹿  6  n      shy       jungle:2x3
  麃           麃   7  r      shy       taiga:2x4
  罴           棕熊  16 n      foe       taiga:1,alpine:1
  羝           公羊  4  w      -         alpine:2x3
  牂           母羊  3  w      -         steppe:1x4
  犛           黑牦牛 9  k      -         alpine:2x4
  荦           荦   7  o      -         grass:1x3
  牤           公牛  9  r      -         steppe:1
  驮           驮马  6  n      -         steppe:1x2
  // Horses by their coats.
  骊           骊   6  k      herd      steppe:2x3
  骢           骢   6  s      herd      steppe:2x3
  骝           骝   6  r      herd      steppe:2x3
  骠           骠   6  a      herd      steppe:2x3
  骅           骅   7  o      herd      steppe:1x2
  骐           骐   6  k      herd      steppe:1x3
  骓           骓   6  w      herd      steppe:1x3
  骏           骏马  8  a      herd      steppe:1
  骥           千里马 9  c      -         steppe:1
  驽           驽马  4  n      -         grass:1
  兕           兕   14 k      foe       jungle:1,marsh:1
  狈           狈   5  s      foe       taiga:1
  尨           尨   4  a      -         grass:1
  // Birds.
  鸽           鸽子  1  s      flies     grass:2x5,rock:2x4
  鹑           鹌鹑  1  n      shy       grass:3x4,loess:3x4
  鹧           鹧鸪  1  n      shy       jungle:3x2,bamboo:2x2
  鹦           鹦鹉  1  g      flies     jungle:5x3
  莺           黄莺  1  a      flies     trees:4,bamboo:3
  鹂           黄鹂  1  a      flies     trees:3x2
  鸥           海鸥  1  w      flies     beach:6x4,deep:4x5
  鹈           鹈鹕  2  w      flies     shallow:2x4,beach:2x3
  鸬           鸬鹚  1  k      flies     clear:3x3,lake:3x3
  鹳           白鹳  2  w      flies     marsh:3x2
  鹬           鹬   1  n      flies     beach:4x5,marsh:2x4
  鸿           鸿雁  1  s      flies     lake:2x7
  鹄           天鹅  2  w      flies     lake:4x4
  鹫           秃鹫  3  k      flies     desert:2x3,rock:2x2
  隼           游隼  2  s      flies     rock:2,steppe:2
  鸢           黑鸢  2  n      flies     grass:1,loess:2
  鸠           斑鸠  1  p      flies     trees:3x2,grass:2x2
  鹎           白头鹎 1  k      flies     bamboo:2,trees:2
  孔           孔雀  2  c      shy       jungle:3x3
  鹇           白鹇  1  w      shy       jungle:2x2,bamboo:2x2
  鹮           朱鹮  1  p      flies     marsh:2x3
  翠           翠鸟  1  c      flies     shallow:4
  啄           啄木鸟 1  r      flies     taiga:3,trees:3
  凫           野鸭  1  g      flies     lake:3x6,shallow:2x4
  鸨           大鸨  3  n      shy       steppe:3x4
  戴           戴胜  1  o      flies     loess:3,grass:2
  鸫           鸫   1  n      flies     trees:3,bamboo:2
  鹪           鹪鹩  1  n      flies     taiga:2x2,trees:2
  鹞           鹞   2  k      flies     grass:1,trees:1
  鸱           角鸮  1  n      flies     jungle:2,trees:1
  鸮           雕鸮  3  n      flies     rock:1,taiga:1
  鹜           家鸭  1  w      -         paddy:4x4
  翟           翟   1  a      shy       trees:2x2
  翚           锦鸡  1  r      shy       bamboo:3x2,alpine:2x2
  鹲           鹲   1  w      flies     reef:3x2,beach:1
  鹯           鹯   1  o      flies     loess:2,steppe:1
  鹢           鹢   1  s      flies     tidal:2x2
  鴳           鴳   1  n      shy       steppe:2x4
  // Fish, and what else is in the water.
  鲫           鲫鱼  1  s      swims     lake:4x4
  鲢           鲢鱼  1  s      swims     clear:4x4
  鳙           鳙鱼  1  k      swims     lake:2x2
  鲇           鲇   2  k      swims     clear:3,lake:2
  鳜           鳜鱼  1  a      swims     clear:2
  鳝           黄鳝  1  n      -         paddy:5
  鳅           泥鳅  1  n      -         paddy:6x2,marsh:3
  鳗           鳗鱼  1  k      swims     clear:2,deep:1
  鲟           鲟鱼  6  s      swims     great:3
  鲑           鲑鱼  2  p      swims     great:3x5
  鳟           鳟鱼  1  c      -         cool:6x2
  鳕           鳕鱼  1  s      swims     deep:2x5
  鲳           鲳鱼  1  s      swims     deep:3x5
  鲷           鲷鱼  1  r      swims     deep:3x4,reef:5x4
  鲭           鲭鱼  1  b      swims     deep:3x8
  鲱           鲱鱼  1  s      swims     deep:2x9
  鳐           鳐鱼  2  k      swims     deep:1,reef:2
  鲀           河豚  1  y      swims     reef:4,great:1
  鲽           比目鱼 1  n      swims     deep:1
  鱿           鱿鱼  1  p      swims     deep:2x5
  章           章鱼  3  r      swims     reef:3,deep:1
  蜇           海蜇  1  v      swims     deep:3x6
  鲎           鲎   2  n      -         beach:3x2,tidal:4x2
  螺           海螺  1  p      -         beach:4,tidal:5
  蛤           蛤蜊  1  w      -         tidal:8x3
  蚌           河蚌  1  k      -         shallow:3
  蚝           生蚝  1  s      -         tidal:5x3
  鲮           鲮   1  s      swims     clear:3x4
  鲂           鲂   1  b      swims     clear:2x3,lake:2x3
  鳊           鳊鱼  1  w      swims     lake:3x3
  鲩           草鱼  1  g      swims     lake:3x2
  鲋           鲋   1  a      swims     lake:2x4
  鯮           鯮   1  y      swims     great:3x2
  鰅           鰅   1  a      swims     reef:4x5
  鰦           鰦   1  k      swims     reef:3x4
  鱾           鱾   1  b      swims     reef:3x4
  䲟           䲟   1  k      swims     deep:1x2
  魦           小鲨  5  s      swims     deep:1x2
  鲛           大白鲨 18 w      swims     deep:1
  鼋           鼋鱼  9  g      swims     great:2
  鼂           海龟  8  g      -         reef:2,beach:1
  蚶           蚶子  1  r      -         tidal:4x3
  蚬           蚬   1  y      -         shallow:2x3
  蛎           牡蛎  1  k      -         tidal:3x4
  蚵           蚵仔  1  s      -         tidal:3x4
  蜃           砗磲  6  v      -         reef:2
  蛑           蛑   2  b      -         mangrove:4x2,beach:2
  // That creep.
  蜥           蜥蜴  1  y      shy       desert:4,rock:2,jungle:2
  蟒           蟒蛇  9  g      foe,hunts jungle:1
  蝮           蝮蛇  3  n      foe       trees:1,rock:1
  蝾           蝾螈  1  o      shy       cool:3,cave:2
  鳄           鳄鱼  12 g      foe,hunts mangrove:3
  蜗           蜗牛  1  y      -         bamboo:3,trees:3
  蚁           蚂蚁  1  k      -         trees:2x6,loess:2x6
  蚱           蚱蜢  1  g      shy       grass:4x2,steppe:2x3
  蝗           蝗虫  1  y      -         loess:2x8,steppe:1x9
  螳           螳螂  1  g      -         grass:2,bamboo:2
  蟋           蟋蟀  1  n      shy       grass:4x2
  蜻           蜻蜓  1  r      flies     shallow:5x2,paddy:5x2,marsh:3x2
  蛾           飞蛾  1  s      flies     trees:2x2,taiga:2x2
  瓢           瓢虫  1  r      flies     grass:3x2
  蜣           蜣螂  1  k      -         desert:2,steppe:2
  蚯           蚯蚓  1  p      -         loess:2,paddy:2
  蛭           水蛭  1  k      -         paddy:2,marsh:2
  蚊           蚊子  1  s      flies     marsh:4x5,paddy:2x4
  蝇           苍蝇  1  k      flies     grass:1x3
  虱           虱子  1  w      -         cave:2x3
  蚤           跳蚤  1  n      -         cave:2x3
  蠹           蠹虫  1  n      -         cave:2x2
  螟           螟虫  1  y      -         paddy:3x3
  蝻           蝗蝻  1  g      -         steppe:1x7
  蚴           幼虫  1  w      -         trees:2x2
  蜩           蜩   1  g      -         trees:3,bamboo:2
  螓           螓   1  y      -         trees:2,jungle:2
  螀           寒蝉  1  s      -         taiga:1,trees:1
  蝈           蝈蝈  1  g      -         grass:3x2
  蠮           蠮螉  1  k      flies     loess:2,grass:1
  蛊           蛊   4  v      foe       jungle:1
  蟥           蟥   1  k      -         marsh:2x2
  虺           虺   2  g      foe       rock:1,loess:1
  // Young ones, among the herds.
  羔           羊羔  1  w      herd      kept:4
  犊           牛犊  2  n      herd      kept:3
  驹           马驹  2  o      herd      kept:3
  雏           小鸡  1  a      -         kept:5
  ox:牛        水牛  8  c0c8d8 herd
  pig:猪       猪   3  ffb8b8 herd
  hen:鸡       母鸡  1  ffffff -
  dog:狗       狗   3  f0b070 -
  cat:猫       猫   2  ffc890 -
  crow:鸦      乌鸦  1  9090b8 flies
  gander:鹅    鹅   2  ffffff -
  donkey:驴    驴   5  c8b8b0 herd
  mule:骡      骡子  6  c0a090 herd
  corpse:尸    僵尸  8  a8d890 foe
`;
const PEOPLE = `
  farmer:农     农民   5 e0c080 -           village:3,farm:9,road:2
  woman:女      女子   5 ffa8c8 -           village:4,street:4,road:1
  child:童      孩童   5 ffd0a0 -           village:4,street:3
  elder:翁      老翁   5 e0e0e8 -           village:2,street:2
  nurse:婆      婆婆   5 e8d8e8 -           village:2,street:2
  merchant:商   商人   5 d8a0ff -           market:9,road:5,street:3
  scholar:儒    书生   5 b8c8ff -           street:3,road:2,wise:2
  beggar:丐     乞丐   5 b8a890 -           street:2,road:1
  monk:僧       僧人   5 ffcd75 still=0.05  temple:9,road:4,street:1,village:1,wise:3
  nun:尼        尼姑   5 f0c8a0 -           temple:2,road:1,village:1,wise:1
  daoist:道     道士   5 a0e0ff -           road:4,street:1,village:1,shrine:9,wise:3
  swordsman:侠  侠客   5 ffffff -           road:2,street:1,wise:2
  soldier:兵    士兵   5 ff8878 still=0.015 fort:9,street:3
  courier:驿    信使   5 ffa880 -           road:3
  fisher:渔     渔夫   5 90d0e8 still=0.04  coast:9
  boatman:艄    艄公   5 98c8e0 -           coast:4
  shepherd:牧   牧人   5 e8d8a0 -           steppe:9
  hunter:猎     猎人   5 d0b070 -           wild:6
  woodcutter:樵 樵夫   5 b8d090 -           wild:5
  cook:厨       厨师   5 fff0e0 -           street:1
  actor:伶      伶人   5 ff90e0 -           street:2
  // A family.
  父            父亲   5 n      -           village:3,street:2
  母            母亲   5 p      -           village:3,street:2
  兄            哥哥   5 b      -           village:2,street:1
  姐            姐姐   5 p      -           village:2,street:2
  弟            弟弟   5 c      -           village:2
  妹            妹妹   5 p      -           village:2
  婴            婴儿   5 w      -           village:1
  孕            孕妇   5 p      -           village:1,street:1
  寡            寡妇   5 s      -           village:1
  娘            新娘   5 r      -           street:1
  郎            新郎   5 r      -           street:1
  夫            丈夫   5 b      -           village:2
  妻            妻子   5 p      -           village:2
  妾            妾    5 p      -           street:1
  嫂            嫂子   5 p      -           village:2
  婿            女婿   5 c      -           village:1
  媳            媳妇   5 r      -           village:2
  叔            叔叔   5 b      -           village:2,street:1
  婶            婶婶   5 o      -           village:2
  姑            姑姑   5 v      -           village:1,street:1
  舅            舅舅   5 g      -           village:1
  侄            侄子   5 y      -           village:1
  甥            外甥   5 y      -           village:1
  孙            孙子   5 w      -           village:2
  娃            娃娃   5 w      -           village:2
  妞            妞    5 p      -           village:2,street:1
  孤            孤儿   5 s      -           street:1,ruin:1
  孀            孀妇   5 k      -           village:1
  耆            耆    5 w      -           village:1
  侏            侏儒   5 o      -           market:1,street:1
  瞎            瞎子   5 s      -           street:1,road:1
  聋            聋子   5 n      -           village:1
  哑            哑巴   5 n      -           village:1
  疯            疯子   5 v      -           street:1,ruin:2,wild:1
  // Who work for others, and for themselves.
  仆            仆人   5 n      -           street:2,palace:2
  婢            丫鬟   5 p      -           street:2,palace:3
  佣            长工   5 n      -           farm:4,village:1
  挑            挑夫   5 n      -           road:4,market:3
  轿            轿夫   5 o      -           street:2
  车            车夫   5 n      -           road:4,market:2
  纤            纤夫   5 n      -           coast:3
  更            更夫   5 s      -           street:1,village:1
  屠            屠夫   5 r      -           market:3,village:1
  裁            裁缝   5 v      -           street:2,market:2
  木            木匠   5 n      -           village:1,street:1
  瓦            瓦匠   5 s      -           street:1
  贩            小贩   5 a      -           market:6,road:3,street:2
  胡            胡商   5 o      -           market:3,road:2,desert:6
  账            账房   5 k      -           market:1,street:1
  牙            牙人   5 a      -           market:2
  贾            店主   5 v      -           market:4,street:2
  奴            奴隶   5 n      -           market:1,palace:1
  俗            俗人   5 n      -           temple:2
  厮            小厮   5 y      -           street:2,palace:1
  僮            书僮   5 c      -           street:2
  工            工匠   5 n      -           street:2,market:1
  掌            掌柜   5 a      -           market:2,street:1
  // Who amuse, foretell and heal.
  乐            乐师   5 v      -           street:2,palace:2
  舞            舞者   5 p      -           street:1,palace:2
  说            说书人  5 c      -           market:3,street:2,road:1,village:1,wise:2
  耍            耍猴人  5 o      -           market:1
  巫            巫师   5 v      -           steppe:2,wild:1,village:1
  卜            算命先生 5 v      -           market:2,street:1
  媒            媒婆   5 r      -           village:1,street:1
  // Of the court and its law.
  妃            妃子   5 p      -           palace:3
  姬            公主   5 p      -           palace:1
  储            太子   5 a      -           palace:1
  宦            太监   5 s      -           palace:4
  卫            卫士   5 r      -           palace:5
  官            官员   5 v      -           street:2,palace:3,road:1
  吏            吏   5 k      -           street:2
  捕            捕快   5 b      -           street:2,market:1
  帝            太上皇  5 a      -           palace:1
  嫔            嫔妃   5 p      -           palace:3
  驸            驸马   5 c      -           palace:1
  侯            侯爵   5 r      -           palace:1,street:1
  爵            伯爵   5 v      -           palace:1
  卿            卿    5 v      -           palace:2
  尹            府尹   5 b      -           street:1
  使            使者   5 c      -           palace:1,road:2
  史            史官   5 k      -           palace:1
  尉            校尉   5 r      -           fort:2
  帅            元帅   5 a      -           fort:1
  倭            倭寇   5 k      foe         coast:1
  // Of war.
  弓            射手   5 g      -           fort:4
  骑            骑兵   5 o      -           fort:3,steppe:2
  哨            哨兵   5 b      -           fort:3
  卒            小卒   5 r      -           fort:5
  镖            镖客   5 s      -           road:3
  // Of the road and the wild.
  旅            旅人   5 c      -           road:5
  客            游客   5 y      -           road:2,street:1,shrine:2
  香            香客   5 a      -           temple:4,shrine:4,road:3
  采            采药人  5 g      -           wild:5
  养            养蜂人  5 a      -           wild:2,farm:1
  淘            淘金者  5 a      -           shore:5
  钓            钓鱼人  5 b      -           shore:9
  浣            浣女   5 p      -           shore:4
  // Of the schools.
  弥            沙弥   5 o      -           temple:5
  禅            禅师   5 a      -           temple:2,road:2,wise:1
  拳            拳师   5 o      -           temple:2,road:2,street:2,village:1,wise:2
  仙            仙人   5 w      -           peak:1
  // Who do harm.
  盗            强盗   5 r      foe         road:1,ruin:4
  贼            小偷   5 k      foe         ruin:3
  寇            海盗   5 r      foe         coast:1
  smith:匠      铁匠   5 f09060 still=0.05
  healer:医     医生   5 a8f0b0 -           road:3,street:2,village:2,wise:3
  master:师     师父   5 f8f0ff still=0.02
  disciple:徒   弟子   5 a8d0ff still=0.06
  cultist:魔    教徒   5 ff4878 foe,still=0.04
  general:将    将军   5 ff6050 still=0.02
  king:王       国王   5 ffe040 still=0
  queen:后      王后   5 ffb0e0 still=0
  minister:臣   大臣   5 e088e0 still=0
  prisoner:囚   囚犯   5 c8c8a8 still=0.1
  bandit:匪     土匪   5 ff7050 foe
  weaver:织     织女   5 ffb8d8 -
  potter:陶     陶工   5 d8a080 -
  miner:矿      矿工   5 c8a890 -
  hermit:隐     隐士   5 d8e8e0 -           road:1,wild:2,wise:1
  dyer:染       染匠   5 a0a8ff -
  brewer:酿     酒匠   5 f0b880 -
  ghost:鬼      女鬼   5 a0ffe8 foe
`;

// ------------------------------------------------------------ told apart

// A word with its reading and its English: both are the dictionary's.
function noun(zh) {
  if (!GLOSS[zh]) throw Error(`${zh} is not in glosses.js: run tools/glosses.py`);
  return { zh, pinyin: SOUND[zh], en: GLOSS[zh] };
}
// A name put together from words of the dictionary, unless it has the whole of it.
function compound(...zh) {
  const all = zh.map(noun), one = zh.join(''), of = (key, by) => all.map(w => w[key]).join(by);
  return GLOSS[one] ? noun(one) : { zh: one, pinyin: of('pinyin', ' '), en: of('en', ' + ') };
}
const rows = text => text.trim().split('\n').map(l => l.trim()).filter(l => l && !l.startsWith('//')).map(l => l.split(/\s+/));
const like = text => Object.fromEntries(text === '-' ? [] : text.split(',').map(t => t.split('=')).map(([k, v]) => [k, v === undefined ? true : +v]));

// `key:word*character`: the key is the word where there is none, and the
// character its last.
function headed(head) {
  const at = head.indexOf(':'), [zh, glyph = [...zh].at(-1)] = head.slice(at + 1).split('*');
  return { key: at < 0 ? zh : head.slice(0, at), zh, glyph };
}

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
for (const [head, drawn, back, front, traits, called] of rows(GROUNDS_)) {
  const { key, zh, glyph } = headed(head);
  GROUND[key] = { key, ...noun(zh), glyph, drawn: (drawn === '-' ? glyph : drawn).repeat(5), colors: [colour(back), colour(front)], called: called && noun(called), ...like(traits) };
}
// The kinds of each ground go in among its own characters, and have words of
// their own.
for (const [head, grounds, often = 1] of rows(TERRAIN)) {
  const { zh, glyph } = headed(head);
  KIND_OF[glyph] = { ...noun(zh), glyph };
  for (const g of grounds.split('/')) GROUND[g].drawn += glyph.repeat(often);
}
for (const [head, color, traits, where] of rows(THINGS_)) {
  const { key, zh, glyph } = headed(head), is = like(traits);
  THING[key] = { key, ...noun(zh), glyph, color: colour(color, glyph), blocks: is.tree, ...is };
  find(climate => climate ? FLORA : STOCK, key, where);
}
// What is made (matter.js): its word, the domain it is of, and what must be
// true of a thing for it to be called so.
const LEXICON = {}, TINTS = rows(TINTS_), tint = tags => parseInt(TINTS.find(([tag]) => tag[0] === '.' ? tags.indexOf(tag.slice(1)) > 0 : tags[0] === tag)?.[1] ?? 'd0c0a0', 16);
let domain_ = '';
for (const [head, tags, traits] of rows(WORDS_)) {
  if (head === '==') { domain_ = tags; continue; }
  const { key, zh, glyph } = headed(head);
  LEXICON[key] = { domain: domain_, tags: tags.split('.') };
  THING[key] = { key, ...noun(zh), glyph, color: tint(LEXICON[key].tags), ...like(traits) };
}
for (const place in STOCK) STOCK[place] = STOCK[place].map(e => e.key);
const WHO = { me: { ...noun('你'), glyph: '我', tone: 'plain', color: 0xffffff } };
for (const [text, met] of [[BEASTS, FAUNA], [PEOPLE, FOLK]]) for (const [head, zh, life, color, traits, where] of rows(text)) {
  const [key, glyph = key] = head.split(':'), is = like(traits);
  WHO[key] = { ...noun(zh), glyph, life: +life, color: colour(color, glyph), tone: is.foe ? 'foe' : 'friend', person: met === FOLK, ...is };
  find(() => met, key, where);
}
const hostile = who => WHO[who].tone === 'foe';
// Whether one can be talked to.
const talks = one => WHO[one.who].person && !hostile(one.who);

// As the map keeps them: by number, and nothing is thing 0.
const GROUNDS = Object.values(GROUND), THINGS = [null, ...Object.values(THING)];
GROUNDS.forEach((g, n) => g.n = n);
THINGS.forEach((t, n) => t && (t.n = n));
// A thing as a tile shows it: by its one character.
const SHOWN_AS = THINGS.map(t => t && (t.glyph === t.zh ? t : { ...t, zh: t.glyph }));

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
