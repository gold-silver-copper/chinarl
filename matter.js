// What things are made of, what is done to them, and what they are called: all
// of it lines that grammar.js reads. To add a subject to the world is to write
// its lines here: where its stuff is had, the work that is done to it, and the
// words that are true of what comes out.
//
// A type of thing is its form and whatever else is true of it: `cloth.hemp`.

// ------------------------------------------------------------ stuff
// Word, type, and the things or grounds on the map that it is had from.
const SOURCES_ = `
  // For cloth.
  桑叶  leaf.silk              mulberry
  柞   leaf.silk.tussah       柞
  柘   leaf.silk.thorn        柘
  大麻  stalk.hemp             hemp,苴
  苎麻  stalk.ramie            苎
  葛   stalk.kudzu            葛
  香蕉  stalk.banana           banana
  棉铃  boll.cotton            cotton
  羊毛  fleece.wool            fold
  棕榈  coir                   palm,榈
  灯心草 rushes                 蔺
  蓝   dyeplant.blue          蓝
  茜草  dyestuff.red           madder
  红花  dyestuff.red           safflower
  苏木  dyestuff.red           sappan
  紫草  dyestuff.purple        gromwell
  栀子  dyestuff.yellow        栀
  槐花  dyestuff.yellow        pagodaTree
  栌   dyestuff.yellow        smoketree
  橡子  dyestuff.black         oak
  漆   lacquer                lacquer
  毛皮  fur                    夹
  // For metal.
  铁矿  ore.iron               iron
  铜矿  ore.copper             copper
  锡矿  ore.tin                tin
  铅矿  ore.lead               lead
  银矿  ore.silver             silver
  金矿  ore.gold               gold
  朱砂  ore.cinnabar           cinnabar
  锌矿  ore.calamine           calamine
  // For what the work is done with.
  陶土  clay                   clay
  细沙  sand                   sand,beach,desert,dune
  高岭土 clay.porcelain         scree,hill
  回回青 pigment.cobalt         desert,dune
  石头  boulder                boulder
  竹子  bamboo                 bamboo,篁
  松木  wood.pine              pine
  杉木  wood.fir               fir,枞
  柏木  wood.cypress           cypress
  桧木  wood.juniper           桧
  桦木  wood.birch             birch
  榆木  wood.elm               elm,榔
  柞木  wood.oak               oak,栎,槲
  榉木  wood.zelkova           zelkova
  樟木  wood.camphor           camphor
  楠木  wood.nanmu             nanmu
  紫檀  wood.sandalwood        sandalwood
  泡桐  wood.paulownia         paulownia
  梧桐  wood.wutong            梧
  楸   wood.catalpa           楸,梓
  柳条  osier                  willow
  藤条  rattan                 vine
  芦苇  reed                   reed,芦
  桐油  tungoil                tung
  // Grain, beans and what else is sown.
  小麦  grain.wheat            wheat
  荞麦  grain.buckwheat        荞
  青稞  grain.barley           barley
  稻谷  paddy.rice             rice,粳,籼,禾
  稻草  straw                  rice,粳,籼
  糯米  grain.glutinous        糯
  粟   paddy.millet           millet,稷
  黍   grain.broomcorn        黍,秬
  高粱  grain.sorghum          粱
  黄豆  pulse.soy              beans
  绿豆  pulse.mung             mung
  豌豆  pulse.pea              pea
  芝麻  seed.sesame            sesame
  甘蔗  cane                   蔗
  白菜  veg.cabbage            greens
  萝卜  veg.radish             萝
  芥菜  veg.mustard            芥
  菠菜  veg.spinach            菠
  韭菜  veg.chives             chives
  葱   veg.scallion           scallion
  蒜   veg.garlic             garlic
  茄子  veg.aubergine          茄
  黄瓜  veg.cucumber           melon
  芹菜  veg.celery             芹
  莴苣  veg.lettuce            莴
  苋菜  veg.amaranth           苋
  锦葵  veg.mallow             mallow
  瓠   veg.gourd              瓠
  芋头  root.taro              芋
  莲藕  root.lotus             藕,lotus
  生姜  spice.ginger           ginger
  花椒  spice.pepper           椒
  茴香  spice.fennel           茴
  // What the wild gives.
  箬   wrap                   箬
  蕨菜  veg.fern               fern
  竹笋  veg.bamboo             笋
  荠菜  veg.purse              purse
  蘑菇  veg.mushroom           mushroom,蘑
  茯苓  veg.poria              苓
  菱角  nut.caltrop            caltrop
  芡实  nut.foxnut             芡
  莲子  nut.lotus              lotus,荷,蕖
  栗子  nut.chestnut           chestnut
  榛子  nut.hazel              榛
  松子  nut.pine               pine
  桃子  fruit.peach            peach
  李子  fruit.damson           李
  杏子  fruit.apricot          apricot
  梅子  fruit.plum             plum
  梨子  fruit.pear             pear
  柿子  fruit.persimmon        persimmon
  枣子  fruit.jujube           jujube
  荔枝  fruit.lychee           lychee
  橘子  fruit.tangerine        tangerine
  柚子  fruit.pomelo           pomelo
  橙子  fruit.orange           橙
  枇杷  fruit.loquat           枇
  石榴  fruit.pomegranate      榴
  樱桃  fruit.cherry           cherry
  山楂  fruit.haw              楂
  桑葚  fruit.mulberry         mulberry
  椰子  fruit.coconut          coconut
  香蕉  fruit.banana           banana
  葡萄  fruit.grape            葡
  // Beasts, fish, bees and the sea.
  猪   animal.pork            pigsty
  羊   animal.mutton          fold
  牛   animal.beef            byre
  鸡   animal.chicken         窝
  鹿   animal.venison         夹
  兔   animal.hare            罝
  鸡蛋  egg.chicken            窝
  鸭蛋  egg.duck               窝
  羊奶  milk.ewe               fold
  牛乳  milk.cow               byre
  鱼   catch                  笱,罾,筌
  虾   shrimp                 罾
  蟹   crab                   笱
  蜂蜜  honey                  hive
  黄蜡  wax                    hive
  卤水  brine.sea              saltpan
  岩盐  salt.rock              salt
  // For drinks.
  芽茶  tea.bud                tea
  菊花  flower.chrysanthemum   chrysanthemum
  奶   maremilk               trough
  水   water                  well
  // For paper, and of beasts and birds.
  构树  bark                   楮
  羽毛  feather                窝
  // Of stone, and what is dug.
  璞   jade                   jade
  水晶  crystal                crystal
  解玉砂 abrasive               sand
  珠母  oyster                 reef
  珊瑚  coral                  珊
  煤炭  coalstone              coal
  石头  sulphurstone           coal
  杨梅  bayberrybark           bayberry
  杨梅  fruit.bayberry         bayberry
  桑树  wood.mulberrywood      mulberry
  硝石  saltpetre              alkali
  赭石  pigment.ochre          iron
  // The healers' roots, seeds and barks, each from its own plant.
  药材  drug                   薇,荏,蓟
  人参  drug.rooted.ginseng    ginseng
  黄耆  drug.rooted.milkvetch  芪
  川芎  drug.rooted.lovage     芎
  白芷  drug.rooted.angelica   芷
  莪   drug.rooted.zedoary    莪
  葛根  drug.rooted.kudzuroot  葛
  芍药  drug.rooted.peonyroot  peony
  芨   drug.rooted.bletilla   芨
  白蔹  drug.rooted.creeper    蔹
  石菖蒲 drug.rooted.flag       菖
  苁   drug.rooted.broomrape  苁
  桑白皮 drug.bark.mulberrybark mulberry
  枸杞子 drug.goji              杞
  山茱萸 drug.cornel            茱
  菟丝子 drug.dodder            菟
  蔓荆子 drug.chaste            荆
  桃仁  drug.kernel            peach
  枇杷叶 drug.loquatleaf        枇
  青蒿  drug.wormwood          wormwood
  艾叶  drug.mugwort           mugwort
  灵芝  drug.lingzhi           lingzhi
  龙骨  drug.dragonbone        loess,gully
  鹿茸  drug.antler            夹
  // Stuffs that dye one shade alone, and more that healers gather.
  红花  safflowers             safflower
  苏木  sappanwood             sappan
  栌   smokewood              smoketree
  槐花  pagodabuds             pagodaTree
  柘   thornwood              柘
  蒲黄  drug.pollen            cattail
  芦根  drug.rooted.reedroot   reed,芦
  酸枣仁 drug.sourkernel        thorn
  柏子仁 drug.cypresskernel     cypress
  侧柏叶 drug.cypressleaf       cypress
  蓖麻子 drug.castor            蓖
  苦楝子 drug.chinaberry        楝
  枳实  drug.citron            橼
  紫菀  drug.rooted.aster      菀
  槟榔皮 drug.bark.betelhusk    槟
  朴硝  drug.mirabilite        alkali
`;

// ------------------------------------------------------------ work
// Verb, the tools it is done at (`=`: it is done where the thing stands), what it
// is done to (all that is joined by `+`; `^` hands down what it is), what comes of
// it (`/`: any of them; `-` is true no more), and how great an art it is: 0
// anybody's, 2 known in some countries, `2*` in one alone, 3 a secret of few and 4
// of one. A tag with `~` is whom it is for, or when.
const WORKS_ = `
  // Silk.
  养  =             leaf.silk                          worm                               1
  养  silkworm      leaf.silk                          cocoon                             1
  缫  缫车            cocoon                             yarn.gummed                        1
  煮  stove         cocoon.!tussah.!thorn              floss                              1
  练  stove         yarn.silk.gummed.!tussah.!thorn    yarn.scoured.-gummed               2
  练  stove         cloth.silk.tabby.!dyed.!waste      cloth.white.dyed                   2
  染  dye           yarn.scoured.!dyed+^dyestuff       yarn.dyed                          2
  搓  纺车            yarn.silk.gummed.!tussah           string.-gummed                     2
  搓  纺车            yarn.scoured.!dyed                 thread.-scoured                    1
  搓  纺车            leafmetal.gold+yarn.scoured.!dyed  goldthread                         3
  // Every other fibre.
  弹  绷弓            boll                               wadding                            1
  绩  纺车            stalk                              yarn                               1
  纺  纺车            combed                             yarn                               1
  纺  纺车            floss                              yarn.waste                         1
  搓  纺车            stalk.hemp                         thread/rope                        1
  搓  纺车            coir                               rope.coir                          1
  擀  mat           fleece                             felt                               1
  结  shuttle       thread.hemp                        net                                1
  // Cloth.
  织  loom          yarn.!gummed.!scoured              cloth.tabby                        1
  织  loom          yarn.wool                          rug                                2
  织  loom          yarn.gummed.!tussah                cloth.tabby.-gummed/cloth.gauze.-gummed 1
  织  loom          yarn.gummed.tussah                 cloth.pongee.-gummed               1
  织  loom          yarn.gummed.!tussah.!thorn         cloth.crepe.-gummed                2
  织  花机            yarn.gummed.!tussah.!thorn         cloth.figured.-gummed              2
  织  花机            yarn.scoured.dyed                  cloth.satin.-scoured/cloth.brocade.-scoured 2
  织  花机            yarn.scoured.dyed+goldthread       cloth.brocade.gilt.-scoured        3
  织  loom          yarn.scoured.dyed                  cloth.tapestry.-scoured            3
  沤  dye           dyeplant                           dyestuff                           1
  染  dye           cloth.tabby.!dyed.!wool.!waste+^dyestuff cloth.dyed                         1
  染  dye           cloth.gauze.!dyed+^dyestuff        cloth.dyed                         2
  染  dye           cloth.cotton.tabby.!dyed+^dyestuff.blue cloth.flowered.dyed                2
  染  dye           cloth.cotton.tabby.!dyed+^dyestuff.blue+wax cloth.batik.dyed                   3
  染  dye           cloth.silk.tabby.!dyed.!waste+^dyestuff cloth.clamped.dyed.-tabby          3
  漂  盆             cloth.plant.tabby.!dyed            cloth.white.dyed                   1
  绣  绷子            cloth.satin/cloth.gauze.!dyed      cloth.embroidered.-satin.-gauze    2
  涂  桶             cloth.hemp.tabby.!dyed+tungoil     oilcloth                           1
  涂  桶             cloth.hemp.tabby.!dyed+lacquer     lacquercloth                       2
  // Cut and sewn.
  缝  剪刀            cloth.plant.tabby.!patterned       garment.shirt/garment.trousers/garment.skirt/curtain/quilt 1
  缝  剪刀            cloth.plant.tabby.!dyed            headcloth/sack/wrapper/towel/apron/sock/pillow/satchel/belt 1
  缝  剪刀            cloth.hemp.tabby.!dyed             garment.coarse.~poor/garment.mourning.~mourning/sail.~boat/tent.~camp 1
  缝  剪刀            cloth.wool                         garment.coarse.~poor               1
  缝  剪刀            cloth.cotton.tabby+wadding         garment.padded/quilt.padded        1
  缝  剪刀            cloth.silk.tabby+floss             garment.padded/quilt               2
  缝  剪刀            cloth.patterned.plant              garment.skirt/wrapper/curtain      2
  缝  剪刀            cloth.silk.tabby.!waste            garment.robe/garment.skirt/garment.trousers/kerchief 2
  缝  剪刀            cloth.silk.tabby.dyed.!white       garment.bodice.~woman/garment.vest.~woman/garment.shawl.~woman 2
  缝  剪刀            cloth.silk.waste                   garment.robe/quilt                 1
  缝  剪刀            cloth.pongee                       garment.robe                       1
  缝  剪刀            cloth.gauze                        garment.light/garment.skirt/kerchief/sock/curtain 2
  缝  剪刀            cloth.gauze.black                  hat.~official                      2
  缝  剪刀            cloth.tabby.black                  hat.~man/hat.~scholar              1
  缝  剪刀            cloth.plant.white                  garment.robe.~scholar              1
  缝  剪刀            cloth.plant.tabby.yellow           garment.robe.~monk                 1
  缝  剪刀            cloth.plant.tabby.black            garment.robe.~monk                 1
  缝  剪刀            cloth.plant.tabby.blue.!patterned  garment.robe.~daoist               1
  缝  剪刀            cloth.plant.tabby.red              garment.robe.~soldier              1
  缝  剪刀            cloth.silk.tabby.red               garment.robe.~official/veil.~bride 2
  缝  剪刀            cloth.silk.tabby.purple            garment.robe.~official             2
  缝  剪刀            cloth.figured                      garment.robe/garment.skirt         2
  缝  剪刀            cloth.satin                        garment.robe                       2
  缝  剪刀            cloth.brocade                      garment.robe/pouch/curtain         2
  缝  剪刀            cloth.brocade.yellow               garment.robe.~king                 3
  缝  剪刀            cloth.embroidered                  shoe/purse/curtain/toy/garment.stole.~bride/garment.robe.~court 2
  缝  剪刀            cloth.tabby.dyed.!white            banner/streamer.~temple/banner.~inn 1
  缝  剪刀            cloth.silk.tabby.!dyed.!waste+bamboo fan                                2
  缝  剪刀            felt                               hat/hat.brim/boot/tent.~steppe     1
  缝  剪刀            fur                                garment.fur                        2
  裁  剪刀            cloth.plant.tabby.!dyed            scrap                              1
  缝  剪刀            scrap                              garment.patched.~poor              1
  缝  剪刀            scrap+thread.hemp                  shoe                               1
  编  柴刀            rope.hemp                          shoe.rope                          1
  编  柴刀            rushes                             raincape                           1
  写  writing_brush cloth.silk.tabby.!dyed.!waste      letter.~old                        3
  画  writing_brush cloth.silk.tabby.!dyed.!waste      picture.~old                       3
  // Out of the rock.
  炼  forge         ore.!iron.!cinnabar.!calamine      ingot                              1
  炼  forge         ore.iron                           ingot.pig                          1
  炼  forge         ore.cinnabar                       quicksilver                        2
  炼  =             ore.iron                           slag                               1
  炼  =             ore.copper                         slag                               1
  搅  forge         ingot.pig                          ingot.wrought.-pig                 1
  炼  forge         ingot.wrought+ingot.pig            ingot.steel.-wrought               2
  锻  anvil         ingot.steel.!hundred               ingot.hundred                      3
  熔  坩埚            ingot.copper+ingot.tin             ingot.bronze.-copper               1
  熔  坩埚            ingot.copper+ore.calamine          ingot.brass.-copper                2
  熔  坩埚            ingot.tin+ingot.lead               ingot.pewter.-tin                  1
  铸  模子            ingot.pig                          pot.-pig/cauldron.-pig/griddle.-pig/brazier.-pig/tool.plough.~farm.-pig 1
  铸  模子            ingot.pig                          ox.~river.-pig                     3
  铸  模子            ingot.bronze                       mirror/bell/censer/ding/handbell/coin 1
  铸  模子            ingot.bronze                       bronzedrum/instrument              3
  铸  模子            ingot.brass                        kettle/candlestick/handwarmer/coin 2
  铸  模子            ingot.copper                       kettle/statue.~temple/seal.~official 2
  铸  模子            ingot.pewter                       tinware/lampstand/candlestick/flagon 1
  铸  炉渣            ore.copper+ore.tin                 gui.~old/yi.~old/ewer.~old/bellset.~old/mirror.~old/coin.~old/knifemoney.~old/hookclasp.~old/weapon.dagger-axe.~old 1
  铸  炉渣            ore.copper+ore.tin                 jue.~old/gu.~old/you.~old/jia.~old/he.~old 1
  锻  anvil         ingot.wrought                      tool.hoe.~farm/tool.sickle.~farm/tool.spade.~farm/tool.rake.~farm/tool.chopper/tool.axe/tool.hammer/tool.tongs 1
  锻  anvil         ingot.wrought                      tool.anvil/tool.nail/tool.chain/tool.lock/tool.plate/tool.firetongs/tool.striker/tool.needle 1
  锻  anvil         ingot.wrought                      tool.fishhook.~boat/tool.anchor.~boat/tool.stirrup.~steppe/tool.bit.~steppe/staff.~monk 1
  锻  anvil         ingot.wrought                      weapon.lance/weapon.pike/weapon.arrowhead/weapon.caltrop/weapon.mace/weapon.whip/weapon.truncheon/armour/armour.plate/helmet 1
  锻  anvil         ingot.wrought                      armour.mail                        3
  锻  anvil         ingot.steel.!hundred               tool.knife/tool.scissors/tool.razor/tool.saw/tool.chisel/tool.file 1
  锻  anvil         ingot.steel                        weapon.sword                       1
  锻  anvil         ingot.steel.!hundred               weapon.sabre/weapon.glaive/weapon.dagger/weapon.halberd/weapon.greataxe 1
  锻  anvil         ingot.bronze                       gong/cymbals                       2
  打  anvil         ingot.silver                       jewel.hairpin/jewel.bracelet/jewel.earring/jewel.ring/dish/leafmetal/cup/bottle 2
  打  anvil         ingot.gold                         jewel.hairpin/jewel.bracelet/jewel.earring/jewel.ring/jewel.pendant/leafmetal/cup 2
  打  anvil         ingot.gold                         jewel.phoenix.~court/jewel.crown.~court/cup.~court 3
  打  anvil         ingot.tin                          leafmetal                          1
  锈  =             ingot.wrought                      rust                               0
  // Grain and beans, pounded and ground.
  舂  mortar        paddy                              grain                              0
  舂  mortar        paddy.rice                         bran                               0
  舂  mortar        grain.glutinous                    cake.pounded                       1
  磨  mill          grain.wheat/grain.glutinous        flour                              0
  磨  mill          grain.barley                       ration                             0
  磨  mill          stalk.kudzu/root.lotus/pulse.mung  starch                             1
  泡  盆             pulse.soy/pulse.mung               veg.sprout                         0
  泡  盆             grain.wheat                        malt                               1
  点  jar           pulse.soy                          curd                               1
  晒  mat           curd.soy.!done                     curd.dried                         1
  冻  jar           curd.soy.!done                     curd.~winter.frozen                1
  // Cooked.
  蒸  蒸笼            flour.wheat                        bread.steamed                      0
  蒸  蒸笼            flour.wheat+^meat.!done            bread.steamed/bread.steamed.pinched 0
  蒸  蒸笼            flour.glutinous                    cake.steamed.~winter               0
  蒸  蒸笼            grain.broomcorn                    cake.steamed                       0
  蒸  蒸笼            flour.wheat+fruit.jujube.!done     cake.steamed.jujube                1
  煮  stove         grain.!wheat.!glutinous            porridge                           0
  煮  stove         grain.rice/grain.millet            meal                               0
  煮  stove         grain.rice+pulse                   porridge.beans/porridge.beans.~winter 0
  煮  stove         flour.wheat                        noodles/noodles.soup/noodles.short/noodles.~summer 0
  煮  stove         flour.wheat+^meat.!done            dumpling/dumpling.pinched          0
  煮  stove         flour.glutinous                    ball/ball.~spring                  0
  煮  stove         grain.glutinous+wrap               zongzi.~summer                     0
  煮  stove         veg.!done                          soup                               0
  煮  stove         root                               soup                               0
  煮  stove         meat.!done                         soup                               0
  煮  stove         meat.pork.!done                    meat.boiled                        0
  烤  stove         meat.!done                         meat.roast/meat.roast.skewered     0
  炒  stove         grain.rice                         ration.parched                     0
  炒  stove         grain.wheat                        ration.parched                     0
  炒  stove         grain.millet                       ration                             0
  晒  mat           meal.rice                          ration                             0
  炸  stove         flour.wheat+oil                    snack/snack.twisted/snack.~spring  0
  烙  鏊子            flour.wheat                        bread.baked/bread.baked.~spring    0
  烙  鏊子            flour.wheat+seed.sesame            bread.baked.sesame/bread.baked.sesame.big 1
  烙  鏊子            flour.wheat+sugar                  bread.baked.sweet/cake.moon.~autumn 1
  // Meat, fish and milk.
  宰  砧板            animal                             meat                               1
  宰  砧板            animal.mutton                      offal.head                         1
  宰  砧板            animal.pork                        offal.foot                         1
  宰  砧板            catch                              fish                               0
  切  砧板            meat.pork.!done                    meat.minced                        1
  切  砧板            fish.!done                         fish.raw                           1
  腌  瓮             meat.!done+salt                    meat.salted/meat.salted.~winter    1
  腌  瓮             meat.pork.!done+salt               meat.salted.leg                    2
  腌  瓮             fish.!done+salt                    fish.salted/fish.salted.pressed    1
  腌  瓮             egg.duck.!done+salt                egg.salted                         1
  腌  瓮             egg.duck.!done                     egg.limed                          2
  腌  瓮             veg.!done.!wildveg+salt            pickle/pickle.sour                 1
  腌  酱缸            veg.!done.!wildveg+sauce.soy       pickle.sauced                      1
  晒  mat           meat.!done                         meat.dried                         1
  晒  mat           fish.!done                         fish.dried/fish.dried.split.~boat  0
  晒  mat           shrimp.!done                       shrimp.dried                       0
  晒  mat           veg.!done                          veg.dried                          0
  晒  mat           spice.ginger.!done                 spice.dried                        0
  晒  mat           noodles.!done.!soup.!short.!~summer noodles.dried                      1
  晒  mat           fruit.drying.!done                 fruit.dried                        0
  熏  stove         fruit.plum.!done                   fruit.smoked                       1
  渍  罐子            fruit.sweet.!done+honey            fruit.honeyed                      2
  发酵 酱缸            pulse.soy+salt                     sauce/soysauce/beans.black         1
  发酵 酱缸            flour.wheat+salt                   sauce                              1
  发酵 酱缸            meat.!done+salt                    sauce                              1
  发酵 酱缸            shrimp+salt                        sauce.shrimp                       1
  发酵 酱缸            crab+salt                          sauce.crab                         1
  发酵 瓮             curd.soy.!done+salt                curd.fermented                     2
  发酵 瓮             milk                               dairy                              0
  发酵 mat           grain.wheat                        starter                            1
  搅  瓮             dairy.!pressed.!skin               butter/drink.churned               1
  熬  stove         milk                               dairy.skin                         0
  点  jar           milk                               dairy.pressed                      1
  // Salt, sweet, sour and oil.
  熬  stove         brine                              salt                               1
  榨  榨             cane                               juice                              1
  熬  stove         juice                              sugar.brown                        1
  熬  stove         sugar.brown                        sugar.white.-brown/sugar.rock.-brown 3
  熬  stove         malt+grain.glutinous               sugar.malt                         1
  榨  榨             seed.sesame/pulse.soy              oil                                1
  熬  stove         meat.pork.!done                    fat                                0
  酿  瓮             wine.mash                          vinegar.-mash                      1
  // Wine: the mash, what is drawn or pressed from it, and what is made of that.
  酿  瓮             brewing+starter                    wine.mash/wine.cloudy              1
  酿  瓮             brewing+starter                    wine.quick.~summer                 1
  酿  瓮             brewing+malt                       wine.malted                        1
  酿  瓮             brewing+starter+^flower            wine.~autumn                       1
  酿  瓮             honey+starter                      wine.mead                          2
  酿  瓮             fruit.sweet.!done                  wine.fruity                        1
  酿  瓮             maremilk                           wine.mare.~steppe                  1
  酿  瓮             wine.!done.!ownwine+brewing        wine.strong                        2
  酿  瓮             starter.!mother+brewing            starter.mother                     2
  发酵 mat           grain.rice                         starter                            1
  压  榨             wine.mash                          wine.-mash/lees.-mash              1
  澄  瓮             wine.!done.!ownwine                wine.clear                         1
  藏  vat           wine.!done.!ownwine                wine.aged                          2
  馏  甑             lees+wine.!done.!ownwine           wine.distilled                     3
  浸  瓮             wine.!done.!ownwine+^veg.poria.!done wine.steeped                       2
  浸  瓮             wine.!done.!ownwine+^spice.pepper.!done wine.steeped/wine.steeped.~spring  1
  // Tea, and what else is drunk.
  焙  茶焙            tea.bud                            tea.leaf.-bud                      1
  蒸  甑             tea.leaf                           tea.cake.-leaf/tea.brick.~steppe.-leaf 1
  蒸  甑             tea.leaf                           tea.cake.waxed.-leaf               2
  蒸  甑             tea.leaf                           tea.cake.dragon.~court.-leaf       3
  碾  碾             tea.cake.!waxed.!dragon            tea.powder.-cake                   1
  点  汤瓶            tea.powder                         drink.whisked.-powder              1
  擂  mortar        tea.leaf+seed.sesame               drink.pounded.~winter.-leaf        1
  煮  stove         tea.brick+butter                   drink.buttered.-brick              1
  磨  mill          pulse.soy                          drink                              0
  点  jar           drink.soy                          curd                               1
  煮  stove         grain.rice                         drink                              0
  煮  stove         water                              drink.plain                        0
  调  罐子            honey                              drink.sweetened                    0
  酿  瓮             fruit.grape.!done                  wine                               1
  // Of wood: what each is good for. The fine woods are for those who know them.
  锯  saw           wood                               timber                             1
  锯  saw           wood.common                        furniture.table/furniture.stool/furniture.chair/furniture.bed/furniture.shelf/furniture.cabinet/furniture.chest 1
  锯  saw           wood.camphor                       furniture.chest/furniture.cabinet/box 1
  锯  saw           wood.fine                          furniture.table/furniture.chair/furniture.cabinet/furniture.square/furniture.desk.~scholar/furniture.armchair/furniture.couch/furniture.stand/furniture.screen/furniture.bookcase.~scholar 2
  锯  saw           wood.cypress/wood.juniper          furniture.offering.~temple/tablet.~temple 1
  涂  桶             wood.cypress+lacquer               coffin                             1
  锯  saw           wood.elm                           furniture.folding/furniture.square/furniture.couch/furniture.screen 1
  锯  saw           wood.fir/wood.pine                 tub/tub.chamber                    1
  锯  saw           wood.birch/wood.zelkova            comb/box/tray/clogs/abacus/spoon   1
  锯  saw           wood.elm/wood.oak                  cart.wheel/cart.ox/cart.barrow     1
  锯  saw           wood.fir/wood.nanmu                cart.sedan                         2
  锯  saw           wood.fir/wood.oak                  boatgear.oar/boatgear.scull/boatgear.rudder/boatgear.mast 1
  锯  saw           wood.oak                           weapon.club/pole                   1
  锯  saw           wood.pine/wood.cypress             signboard                          0
  造  saw           wood.fir+tungoil                   boat/boat.fishing                  1
  造  saw           wood.camphor+tungoil               boat/boat.tower                    2
  造  saw           wood.nanmu+tungoil                 boat.painted                       2
  造  saw           wood.oak+string                    weapon.crossbow                    2
  造  saw           wood.tone+string                   music.qin/music.zheng/music.pipa   2
  雕  chisel        wood.camphor                       toy.puppet/music.woodfish.~temple  1
  雕  chisel        wood.sandalwood                    music.clapper                      1
  涂  桶             wood.common+lacquer                lacquerware/lacquerware.box/lacquerware.tray 2
  涂  桶             wood.common+lacquer+ore.cinnabar   lacquerware.red                    2
  雕  chisel        lacquerware.red.!carved            lacquerware.carved                 3
  // Of bamboo, reed and twigs.
  编  柴刀            bamboo                             basket.crate/basket.hand/basket.rice/mat.bamboo/blind/bolster.~summer/hat.conical/cage 1
  编  柴刀            bamboo+wrap                        hat.leaf                           1
  编  柴刀            osier                              basket.wicker                      1
  编  柴刀            reed                               mat.reed                           0
  编  柴刀            straw                              mat                                0
  削  柴刀            rattan                             staff.wood                         1
  削  柴刀            bamboo                             music.flute/music.xiao/weapon.shaft/finecomb/tally/pole.punt/chopsticks/teawhisk.~tea 1
  扎  柴刀            bamboo+rope                        raft                               1
  造  saw           bamboo+veg.gourd.!done             music.sheng                        2
  编  柴刀            bamboo                             fan.bamboo                         1
  // Hides: tanned, stitched, stretched and boiled.
  剥  砧板            animal.beef                        hide.ox.-beef                      1
  剥  砧板            animal.mutton                      hide.sheep.-mutton                 1
  剥  砧板            animal.venison                     hide.deer.-venison                 1
  剥  砧板            animal.hare                        hide.harehair.-hare                1
  宰  砧板            animal.beef                        horn.-beef/sinew.-beef             1
  烧  kiln          boulder                            lime                               1
  浸  盆             hide.!harehair+lime                dehaired.-ox.-sheep.-deer          1
  鞣  盆             dehaired+drug.mirabilite           leather                            1
  熬  stove         hide.ox                            glue.-ox                           1
  纳  剪刀            leather                            belt.leather/bridle/sheath/quiver/toy.ball 1
  编  剪刀            leather                            whip                               1
  纳  剪刀            leather+wax                        boot.leather                       1
  纳  剪刀            leather+oil                        bag                                1
  纳  剪刀            leather+wood.common+felt           saddle                             1
  纳  剪刀            leather+wood.common                furniture.trunk                    1
  缝  剪刀            fur                                hat.fur                            1
  蒙  saw           hide.ox+wood.common                drum.-ox                           1
  造  saw           bamboo+horn+sinew+glue+wood.mulberrywood weapon.bow                         2
  扎  柴刀            feather+bamboo                     fan.feather                        1
  // Paper: beaten in water, dipped on a screen of bamboo, and what is done with it.
  捞  竹帘            bark                               paper.bark                         1
  捞  竹帘            bamboo                             paper.bamboo                       1
  捞  竹帘            straw                              paper.straw                        1
  捞  竹帘            stalk.hemp                         paper                              1
  涂  桶             paper.bark+tungoil                 oilpaper.-bark                     1
  染  dye           paper.bark+^dyestuff               notepaper.-bark                    2
  洒  writing_brush notepaper.red.!goldflecked.!printed+leafmetal.gold+glue notepaper.goldflecked              3
  剪  剪刀            paper.bark                         papercut.-bark                     1
  剪  剪刀            paper.bamboo/paper.straw           papermoney.~temple                 0
  糊  柴刀            bamboo+paper.!straw                lantern/fan.folding/toy.kite.~spring 1
  糊  柴刀            bamboo+oilpaper                    umbrella                           1
  烧  kiln          wood.pine                          soot.-pine                         1
  压  模子            soot+glue                          ink                                1
  扎  柴刀            fleece.wool+bamboo+glue            brush                              1
  扎  柴刀            hide.harehair+bamboo+glue          brush                              1
  凿  chisel        boulder                            inkstone                           1
  雕  chisel        wood.catalpa+book.hand             printblock                         1
  写  writing_brush paper.!straw+ink                   writing.letter/writing.contract/writing.accounts/writing.prescription/writing.notice/writing.official.~official 1
  写  writing_brush paper.!straw+ink                   book.hand/scripture.~temple/talisman.~daoist/model.~scholar/scroll.~scholar 1
  写  writing_brush bamboo+ink                         slips.~old                         1
  画  writing_brush paper.bark+ink                     painting/writing.map               2
  印  印版            paper.!straw+ink                   book/almanac/doorgod.~spring       1
  // Stone, cut and carved; jade, which only sand will cut.
  凿  chisel        boulder                            stone.stele/stone.lion/stone.statue/stone.seat/stone.slab 1
  凿  chisel        boulder                            stone.sutra.~temple/stone.chime.~temple/gamestones/needlestone 2
  叠  =             boulder                            stone.rockery                      0
  琢  解玉砂           jade                               jadeware.pendant/jadeware.ring/jadeware.hairpin/jadeware.sceptre 2
  琢  解玉砂           jade                               jadeware.disc.~court/jadeware.tablet.~court/jadeware.royalseal.~king 3
  琢  解玉砂           jade                               jadeware.disc.~old/jadeware.tube.~old/jadeware.crescent.~old/jadeware.gap.~old 1
  琢  解玉砂           crystal                            rosary.~temple                     2
  取  砧板            oyster                             pearl                              1
  串  剪刀            pearl+thread.silk                  necklace.~court/curtain.pearl      2
  削  柴刀            bamboo                             courttablet.~official              1
  炼  forge         sulphurstone+coalstone             sulphur                            1
  // Medicine: sliced, ground, rolled, boiled and spread.
  铡  砧板            drug.rooted/drug.bark              slices                             1
  研  mortar        drug.!unground                     drugpowder                         1
  研  mortar        drug.mugwort                       moxa.-mugwort                      1
  合  mortar        drugpowder+honey                   pill                               1
  合  mortar        drugpowder+wax                     pill.waxed                         2
  炖  药罐            slices+water                       decoction                          0
  炒  stove         ingot.lead.!tin+vinegar+sulphur+saltpetre pigment.minium.-lead               1
  熬  stove         drugpowder+oil+pigment.minium      plaster                            1
  炼  坩埚            quicksilver+ore.cinnabar           elixir.~daoist                     3
  // Colours for the face and for the brush.
  炼  罐子            quicksilver+sulphur                pigment.vermilion                  2
  蚀  甑             ingot.lead+vinegar                 cosmetic.ceruse.~woman.-lead       2
  浸  盆             floss+safflowers+fruit.plum.smoked cosmetic.rouge.~woman              2
  熬  stove         wax+oil+dyestuff.purple            cosmetic.lipsalve.~woman           1
  // Papers of every kind, books, and what is on a desk.
  写  writing_brush paper.!straw+ink                   book.medical/book.herbal/book.war.~soldier/book.chess/book.genealogy/book.register.~official 1
  写  writing_brush paper.!straw+ink                   writing.fielddeed/writing.housedeed/writing.marriage/writing.pawn/writing.plaint.~official/writing.pass.~soldier/writing.dispatch.~soldier 1
  写  writing_brush paper.!straw+ink                   writing.edict.~court/writing.memorial.~official/writing.patent.~official/writing.memo.~official/writing.ordination.~monk/writing.exam.~scholar 1
  写  writing_brush paper.!straw+ink                   card.name/card.greeting/card.betrothal/scroll.hanging 1
  写  writing_brush notepaper.red+ink                  couplet.~spring                    1
  印  印版            paper.!straw+ink                   writing.saltpermit/writing.teapermit/writing.proclamation/writing.gazette.~official/playingcards 1
  印  印版            paper.bark+ink                     papernote.-bark                    1
  印  印版            paper.!straw+ink                   book.academy.~scholar              2
  印  印版            notepaper.!goldflecked.!printed+ink notepaper.printed                  2
  拓  stele         paper.bark+ink                     rubbing.-bark                      1
  涂  stove         paper.bark+wax                     waxpaper.-bark                     1
  裁  剪刀            paper.bark                         fanleaf.-bark                      1
  缝  剪刀            cloth.plant.tabby.blue.!patterned  bookwrap                           1
  锯  saw           wood.sandalwood/wood.birch         penrack/straightedge               1
  凿  chisel        boulder                            paperweight                        1
  调  罐子            pigment.vermilion+oil+drug.mugwort sealpaste.-vermilion               1
  // Silk by the name of its shade.
  染  dye           cloth.silk.tabby.!dyed.!waste+safflowers+fruit.plum.smoked cloth.crimson.dyed.-tabby/cloth.pink.dyed.-tabby 2
  染  dye           cloth.silk.tabby.!dyed.!waste+smokewood cloth.golden.dyed.-tabby           2
  染  dye           cloth.silk.tabby.!dyed.!waste+pagodabuds+dyestuff.blue cloth.officialgreen.dyed.-tabby    2
  染  dye           cloth.silk.tabby.!dyed.!waste+dyestuff.blue cloth.moonwhite.dyed.-tabby/cloth.skyblue.dyed.-tabby 2
  染  dye           cloth.silk.tabby.!dyed.!waste+dyestuff.blue+sappanwood cloth.darkblue.dyed.-tabby         2
  染  dye           cloth.silk.tabby.!dyed.!waste+dyestuff.blue+smokewood+bayberrybark cloth.deepblack.dyed.-tabby        2
  染  dye           cloth.silk.tabby.!dyed.!waste+thornwood cloth.thornyellow.dyed.~court.-tabby 2
  染  dye           cloth.hemp.tabby.!dyed+dyestuff.black cloth.inkblack.dyed.-tabby         1
  // More for the healer.
  宰  砧板            animal.pork                        drug.gall.-pork                    1
  切  砧板            root.lotus                         drug.lotusnode.-lotus              1
  削  柴刀            bamboo                             drug.bambooscrape                  1
  熬  stove         wood.camphor                       drug.camphorcake.-camphor          1
  // (No book in the evidence tells what is in it: this recipe is a judgement of ours.)
  合  mortar        drug.dragonbone+drug.bletilla      woundpowder.-dragonbone            2
  烧  kiln          blank.!porcelain                   shardheap                          0
  // What the work is done with.
  锯  saw           wood.common                        machine.potwheel/machine.reel/machine.wheel/machine.loom/machine.bow/machine.hoop/machine.shuttle/machine.rack/machine.press/machine.bellows/machine.board/machine.granary/machine.ladle 1
  锯  saw           wood.common                        machine.drawloom                   2
  编  柴刀            bamboo                             basket.steamer/basket.sieve/basket.fan/basket.strainer/basket.incense/basket.drier.~tea 1
  凿  chisel        boulder                            stone.mill/stone.mortar/stone.roller 1
  // Of clay: thrown, glazed and fired. Each of the great wares is an art of its own,
  // known in some countries and not in others.
  拉  potwheel      clay                               blank                              1
  烧  kiln          blank.!porcelain+glaze.ash         crock.vat/crock.urn/crock.sauce/crock.dye/crock.jar/crock.tan/crock.winejar/crock.teapot/crock.teabowl/crock.pourer/flagon 1
  烧  kiln          blank.!porcelain                   crock.bowl/crock.steamer           1
  烧  kiln          clay.!porcelain                    crucible/mould                     1
  烧  kiln          clay.!porcelain+sand               crock.pot                          1
  烧  kiln          blank.!porcelain                   crock.basin/crock.plate/crock.medicine/crock.lamp/crock.moneybox/crock.ou/crock.chamber/crock.flowerpot/crock.heap/crock.almsbowl.~monk 1
  烧  kiln          clay.!porcelain                    brick/rooftile/figure.~old         1
  烧  kiln          clay.!porcelain                    ocarina/inkstone.fired.~scholar    2
  捏  writing_brush clay.!porcelain+pigment            clayfigure.~child/clayfigure.~autumn 1
  塑  =             clay.!porcelain+leafmetal.gold+glue clayfigure.gilded.~temple          2
  调  jar           clay.!porcelain+veg.fern.!done     glaze.ash                          1
  调  jar           clay.porcelain+wrap                glaze.white                        1
  // (That iron makes it green is general knowledge: the evidence does not know the glaze.)
  调  jar           clay.porcelain+veg.fern.!done+ore.iron glaze.celadon                      1
  烧  kiln          blank.porcelain+glaze.celadon      chinaware.celadon/crock.bowl.celadon/crock.plate.celadon/crock.vase.celadon/crock.bottle.celadon/crock.teabowl.celadon/crock.phial.~monk 2*
  烧  kiln          blank.porcelain+glaze.white        chinaware.whiteware/crock.bowl.whiteware/crock.plate.whiteware/crock.vase.whiteware/crock.bottle.whiteware/crock.teabowl.whiteware/crock.powderbox.~woman/crock.waterpot.~scholar 2*
  烧  kiln          blank.porcelain+glaze.white+pigment.cobalt chinaware.bluewhite/crock.bowl.bluewhite/crock.plate.bluewhite/crock.vase.bluewhite/crock.bottle.bluewhite/crock.teabowl.bluewhite 4
  烧  kiln          blank.!porcelain+glaze.ash+ore.iron chinaware.jian/crock.bowl.jian/crock.teabowl.jian/crock.vase.jian 2*
  烧  kiln          blank.!porcelain+glaze.ash+ore.copper chinaware.jun/crock.bowl.jun/crock.vase.jun/crock.flowerpot.jun 2*
  烧  kiln          blank.porcelain+glaze.celadon+glaze.ash chinaware.ge/crock.vase.ge/crock.plate.ge 3
  烧  kiln          blank.porcelain+glaze.celadon      chinaware.ru.~court/crock.vase.ru.~court 3
  烧  kiln          wood.common                        fuel                               1
  砌  =             clay.!porcelain                    hearth/furnace/kiln/kang           0
`;

// ------------------------------------------------------------ kinds
// A group, and what is of it: forms by their name (or whole groups), and
// qualities with a dot before them, which count only `on` the forms that follow. So
// a dumpling is cooked and so is meat that is `.roast`; but a football, whose
// quality is `ball`, is neither cooked nor fresh.
const KINDS_ = `
  common     .pine .fir .cypress .juniper .birch .elm .oak on wood
  fine       .nanmu .sandalwood .zelkova on wood
  tone       .paulownia .wutong .catalpa on wood
  licence    .saltpermit .teapermit on writing
  household  almanac couplet .fielddeed .housedeed .marriage .genealogy .greeting on writing book card
  shade      .crimson .pink .golden .officialgreen .moonwhite .skyblue .darkblue .deepblack .thornyellow .inkblack on cloth
  dressing   cosmetic comb finecomb box fan
  plant      .hemp .ramie .kudzu .banana .cotton on cloth
  patterned  .flowered .batik .clamped on cloth
  combed     fleece wadding
  flesh      .pork .mutton .beef .chicken .venison .hare on meat offal soup dumpling bread sauce fat
  done       .salted .dried .roast .boiled .minced .raw .smoked .honeyed .fermented .sprout .limed .frozen .mash .cloudy .quick .malted .strong .clear .aged .distilled .steeped
  ownwine    .grape .mare .mead .fruity .chrysanthemum on wine
  brewing    grain
  sweet      .jujube .lychee .plum .apricot .peach on fruit
  drying     .persimmon .jujube .grape .tangerine .apricot .lychee on fruit
  wildveg    .fern .purse .mushroom .poria on veg
  unground   .gall .castor .pollen .bambooscrape .camphorcake .mirabilite .mugwort on drug
  meatless   porridge meal noodles bread soup curd cake
  cooked     porridge meal noodles bread soup dumpling cake snack ball zongzi .roast .boiled .raw on meat fish
  fresh      porridge meal noodles soup dumpling ball milk drink .roast .boiled .raw on meat fish
  kept       pickle sauce soysauce beans flour starch grain oil sugar fat curd salt vinegar honey dairy butter veg fruit nut root spice egg pulse tea .salted .dried .smoked .honeyed .limed on meat fish shrimp noodles
  wear       garment hat headcloth shoe boot sock belt raincape
  linen      towel kerchief apron wrapper sack satchel purse pouch
  bedding    quilt pillow rug
  arms       weapon armour helmet
  crockery   chinaware crock basket pot kettle dish tinware cauldron griddle flagon chopsticks teawhisk
  cookware   pot griddle cauldron .steamer on basket crock
  staple     paddy grain flour
  everyday   tool crock basket pot griddle kettle rope net sack fuel grain salt bedding chopsticks
  comfort    lampstand candlestick handwarmer brazier censer
  ware       jadeware pearl cosmetic rosary coral notepaper papercut bag book fan chinaware clayfigure box tray comb clogs lacquerware umbrella cloth oilcloth lacquercloth tinware comfort wear linen felt floss rug jewel mirror tool crock basket pot kettle kept snack bread cake cup bottle flagon chopsticks teawhisk
`;

// ------------------------------------------------------------ words
// Under each domain: key:word*character on the map, what must be true of a thing
// for it to be called so, and what it is like. The key is the word where none is
// given, and the character its last. What the words mean is in glosses.js.
const WORDS_ = `
  == cloth
  // Silk, from the worm to the thread.
  silkworm:蚕       worm                        blocks
  野蚕               worm.tussah                 blocks
  cocoon:蚕茧        cocoon                      blocks
  silk:丝           yarn.silk                   blocks
  柞蚕丝              yarn.silk.tussah            blocks
  柘丝:柘蚕丝*柘         yarn.silk.thorn             blocks
  生丝               yarn.silk.gummed            blocks
  熟丝               yarn.silk.scoured           blocks
  丝绵               floss.silk                  -
  // Other fibres.
  羊毛               fleece                      -
  棉絮               wadding.cotton              -
  绒线*绒             yarn.wool                   -
  棉纱               yarn.cotton                 -
  缕                yarn                        -
  麻线               thread.hemp                 -
  丝线               thread.silk                 -
  金线               goldthread                  -
  琴弦               string.silk                 -
  麻绳               rope.hemp                   -
  棕绳               rope.coir                   -
  // Cloth, by its fibre, weave and dye.
  cloth:布          cloth.plant                 blocks
  麻布               cloth.hemp                  blocks
  夏布*夏             cloth.ramie                 blocks
  葛布*葛             cloth.kudzu                 blocks
  蕉布*蕉             cloth.banana                blocks
  棉布*棉             cloth.cotton                blocks
  白布*白             cloth.plant.white           blocks
  花布*花             cloth.flowered              blocks
  蜡染*蜡             cloth.batik                 blocks
  褐                cloth.wool                  blocks
  satin:绸          cloth.silk                  blocks
  绵绸               cloth.silk.waste            blocks
  绢                cloth.silk.tabby            blocks
  练:缟              cloth.silk.tabby.white      blocks
  罗                cloth.silk.gauze            blocks
  绉纱*绉             cloth.silk.crepe            blocks
  绫                cloth.silk.figured          blocks
  缎                cloth.silk.satin            blocks
  锦                cloth.silk.brocade          blocks
  织金锦*金            cloth.silk.brocade.gilt     blocks
  缂丝*缂             cloth.silk.tapestry         blocks
  夹缬:扎染*扎          cloth.silk.clamped          blocks
  刺绣               cloth.silk.embroidered      blocks
  毡                felt                        blocks
  毯子*毯             rug                         -
  油布               oilcloth                    blocks
  漆布*漆             lacquercloth                blocks
  布头               scrap                       -
  // Dyes.
  蓝靛               dyestuff.blue               blocks
  // What is worn.
  布衫               garment.shirt               -
  白衣               garment.shirt.white         -
  麻衣               garment.shirt.hemp          -
  短褐               garment.coarse              -
  丧服*丧             garment.mourning            -
  棉袄               garment.padded.cotton       -
  绵衣               garment.padded.silk         -
  百衲衣*衲            garment.patched             -
  裙                garment.skirt               -
  罗裙               garment.skirt.gauze         -
  石榴裙*榴            garment.skirt.silk.red      -
  裤                garment.trousers            -
  纨绔:纨裤              garment.trousers.silk       -
  罗衣               garment.light               -
  袍                garment.robe                -
  龙袍*龙             garment.robe.~king          -
  蟒袍:蟒衣*蟒          garment.robe.~court         -
  锦袍               garment.robe.brocade        -
  襕衫*襕             garment.robe.~scholar       -
  袈裟*袈             garment.robe.~monk          -
  直裰               garment.robe.~monk.black    -
  道袍               garment.robe.~daoist        -
  战袍               garment.robe.~soldier       -
  公服:朝服*朝          garment.robe.~official      -
  抹胸               garment.bodice              -
  比甲:坎肩*坎          garment.vest                -
  披帛*披             garment.shawl               -
  霞帔               garment.stole               -
  裘                garment.fur                 -
  蓑衣*蓑             raincape                    -
  头巾               headcloth                   -
  幞头*幞             hat.~man                    -
  幅巾               hat.~scholar                -
  乌纱帽*纱            hat.~official               -
  毡帽               hat.wool                    -
  毡笠               hat.wool.brim               -
  盖头*盖             veil                        -
  腰带               belt                        -
  布袜               sock                        -
  罗袜               sock.gauze                  -
  布鞋               shoe                        -
  麻鞋               shoe.rope                   -
  绣鞋               shoe.embroidered            -
  毡靴               boot.wool                   -
  // What is carried, and what is hung.
  手巾               towel                       -
  手帕               kerchief                    -
  罗帕               kerchief.gauze              -
  围裙               apron                       -
  布袋               sack                        -
  包袱               wrapper                     -
  褡裢*褡             satchel                     -
  荷包*荷             purse                       -
  锦囊               pouch                       -
  绣球               toy.embroidered             -
  纨扇               fan.silk                    -
  被子*被             quilt                       -
  棉被               quilt.padded.cotton         -
  枕头*枕             pillow                      -
  门帘               curtain                     -
  纱帐               curtain.gauze               -
  锦帐               curtain.brocade             -
  绣帘               curtain.embroidered         -
  banner:旗         banner                      blocks
  酒旗               banner.~inn                 blocks
  幡                streamer                    blocks
  布帆               sail                        blocks
  tent:帐篷          tent                        blocks
  穹庐               tent.wool                   blocks
  net:渔网           net                         -
  帛书*帛             letter                      -
  帛画               picture                     -
  // What cloth is made with.
  缫车*缫             machine.reel                blocks
  纺车*纺             machine.wheel               blocks
  loom:织机          machine.loom                blocks
  花机               machine.drawloom            blocks
  绷弓               machine.bow                 -
  绷子*绷             machine.hoop                -
  shuttle:梭        machine.shuttle             -
  衣架               machine.rack                blocks
  熏笼               basket.incense              blocks
  dye:染缸*染         crock.dye                   blocks
  剪刀*剪             tool.scissors               -
  针                tool.needle                 -
  == metal
  // Out of the furnace.
  生铁               ingot.iron.pig              blocks
  熟铁               ingot.iron.wrought          blocks
  钢                ingot.iron.steel            blocks
  百炼钢*炼            ingot.iron.steel.hundred    blocks
  红铜               ingot.copper                blocks
  青铜               ingot.bronze                blocks
  黄铜               ingot.brass                 blocks
  锡                ingot.tin                   blocks
  铅                ingot.lead                  blocks
  锡镴               ingot.pewter                blocks
  银锭               ingot.silver                -
  金锭               ingot.gold                  -
  水银               quicksilver                 -
  炉渣               slag                        blocks
  铁锈               rust                        -
  charcoal:木炭      fuel                        blocks
  金箔               leafmetal.gold              -
  银箔               leafmetal.silver            -
  锡箔               leafmetal.tin               -
  // Cast.
  铁锅               pot.iron                    -
  釜                cauldron                    blocks
  鏊子*鏊             griddle                     -
  火盆               brazier                     blocks,shines=2
  plough:犁铧*犁      tool.plough                 -
  铁牛               ox                          blocks
  铜镜               mirror                      -
  菱花镜*菱            mirror.~old                 -
  bell:钟           bell                        blocks
  编钟               bellset                     blocks
  铜铃               handbell                    -
  铜鼓               bronzedrum                  blocks
  censer:鼎         ding                        blocks,shines=3
  簋                gui                         blocks
  彝器*彝             yi                          blocks
  匜                ewer                        -
  香炉*香             censer                      shines=2
  铜钱               coin                        -
  五铢钱*铢            coin.~old                   -
  刀币               knifemoney                  -
  铜像               statue.copper               blocks
  铜印               seal                        -
  仪:浑天仪*仪          instrument                  blocks
  铜壶               kettle                      -
  烛台*烛             candlestick                 -
  灯台*灯             lampstand                   shines=3
  手炉*手             handwarmer                  -
  锡器*锡             tinware.pewter              -
  // Forged.
  锄头*锄             tool.hoe                    -
  镰刀*镰             tool.sickle                 -
  铁锹               tool.spade                  -
  耙                tool.rake                   -
  柴刀*柴             tool.chopper                -
  axe:斧头*斧         tool.axe                    -
  saw:锯子*锯         tool.saw                    -
  chisel:凿         tool.chisel                 -
  hammer:铁锤        tool.hammer                 -
  铁钳               tool.tongs                  -
  锉                tool.file                   -
  anvil:铁砧         tool.anvil                  blocks
  坩埚*坩             crucible                    -
  模子*模             mould                       blocks
  铁钉               tool.nail                   -
  chain:铁链         tool.chain                  -
  锁                tool.lock                   -
  鱼钩               tool.fishhook               -
  铁锚               tool.anchor                 blocks
  马镫               tool.stirrup                -
  马衔               tool.bit                    -
  铁板               tool.plate                  -
  火箸               tool.firetongs              -
  火镰               tool.striker                -
  剃刀*剃             tool.razor                  -
  knife:菜刀         tool.knife                  -
  锡杖               staff                       -
  sword:剑          weapon.sword                -
  宝剑               weapon.sword.hundred        -
  腰刀*腰             weapon.sabre                -
  朴刀*朴             weapon.glaive               -
  匕首*匕             weapon.dagger               -
  枪                weapon.lance                -
  spear:矛          weapon.pike                 -
  halberd:戟        weapon.halberd              -
  戈                weapon.dagger-axe           -
  钺                weapon.greataxe             -
  锏                weapon.truncheon            -
  铁鞭               weapon.whip                 -
  骨朵               weapon.mace                 -
  箭镞               weapon.arrowhead            -
  铁蒺藜*蒺            weapon.caltrop              -
  armour:铠甲*铠      armour                      blocks
  铁甲               armour.plate                blocks
  锁子甲:链甲           armour.mail                 blocks
  helmet:兜鍪        helmet                      -
  铜锣               gong                        -
  铙钹               cymbals                     -
  // Hammered of gold and silver.
  簪子:簪             jewel.hairpin               -
  金钗               jewel.hairpin.gold          -
  手镯               jewel.bracelet              -
  金钏               jewel.bracelet.gold         -
  耳环*耳             jewel.earring               -
  戒指*戒             jewel.ring                  -
  步摇               jewel.pendant               -
  凤冠*凤             jewel.phoenix               -
  金冠               jewel.crown                 -
  银盘               dish.silver                 -
  带钩               hookclasp                   -
  forge:炉          furnace                     blocks,shines=6
  风箱               machine.bellows             blocks
  == food
  // Grain, and what is ground from it.
  稻谷               paddy.rice                  blocks
  白米               grain.rice                  -
  粟                paddy.millet                blocks
  小米               grain.millet                -
  黍米:黍             grain.broomcorn             -
  糯米*糯             grain.glutinous             -
  小麦               grain.wheat                 blocks
  荞麦*荞             grain.buckwheat             -
  高粱               grain.sorghum               -
  青稞               grain.barley                -
  米糠               bran                        -
  面                flour.wheat                 -
  糯米粉              flour.glutinous             -
  葛粉               starch.kudzu                -
  藕粉               starch.lotus                -
  粉皮               starch.mung                 -
  麦芽               malt                        -
  yeast:曲          starter                     blocks
  稻草               straw                       blocks
  // Beans.
  黄豆               pulse.soy                   -
  绿豆*绿             pulse.mung                  -
  豌豆*豌             pulse.pea                   -
  芝麻*芝             seed.sesame                 -
  豆腐               curd                        -
  豆腐干:豆干*干         curd.dried                  -
  冻豆腐*冻            curd.~winter                -
  腐乳               curd.fermented              -
  豆芽               veg.sprout                  -
  绿豆芽              veg.sprout.mung             -
  豆豉               beans.black                 -
  酱油               soysauce                    blocks
  豆酱               sauce.soy                   blocks
  甜面酱*甜            sauce.wheat                 blocks
  肉酱               sauce.flesh                 blocks
  虾酱               sauce.shrimp                blocks
  蟹酱               sauce.crab                  blocks
  // Cooked.
  粥                porridge                    -
  豆粥               porridge.beans              -
  米粥               porridge.rice               -
  腊八粥*腊            porridge.beans.~winter      -
  米饭               meal.rice                   -
  粟饭               meal.millet                 -
  面条               noodles.wheat               -
  汤饼               noodles.wheat.soup          -
  馎饦               noodles.wheat.short         -
  冷淘:凉面*凉          noodles.wheat.~summer       -
  挂面*挂             noodles.dried               -
  馄饨*馄             dumpling.flesh              -
  饺子*饺             dumpling.flesh.pinched      -
  元宵               ball.~spring                -
  汤圆               ball                        -
  粽子*粽             zongzi                      -
  蒸饼               bread.steamed               -
  馒头*馒             bread.steamed.flesh         -
  包子*包             bread.steamed.flesh.pinched -
  烧饼*烧             bread.baked.sesame          -
  胡饼*胡             bread.baked.sesame.big      -
  煎饼*煎             bread.baked                 -
  春饼               bread.baked.~spring         -
  糖饼*糖             bread.baked.sweet           -
  月饼*月             cake.moon                   -
  糕                cake                        -
  年糕               cake.steamed.glutinous      -
  枣糕               cake.steamed.jujube         -
  糍粑               cake.pounded                -
  糌粑*糌             ration.barley               -
  炒米*炒             ration.parched              -
  炒面:糗             ration.parched.wheat        -
  糒                ration.rice                 -
  干粮               ration                      -
  馓子*馓             snack.twisted               -
  寒具:麻花*花          snack.~spring               -
  油饼               snack                       -
  羹                soup                        -
  鸡汤               soup.chicken                -
  肉羹               soup.flesh                  -
  // Meat and fish.
  猪肉               meat.pork                   blocks
  羊肉               meat.mutton                 blocks
  牛肉               meat.beef                   blocks
  鸡肉               meat.chicken                blocks
  鹿肉               meat.venison                blocks
  兔肉               meat.hare                   blocks
  羊头               offal.head                  -
  猪蹄               offal.foot                  -
  臊子*臊             meat.minced                 -
  白肉               meat.pork.boiled            -
  烧肉               meat.roast                  -
  炙                meat.roast.skewered         -
  烧鸡               meat.roast.chicken          -
  咸肉*咸             meat.salted                 blocks
  腊肉*腊             meat.salted.~winter         blocks
  火腿               meat.salted.pork.leg        blocks
  脯                meat.dried                  -
  鹿脯               meat.dried.venison          -
  猪油               fat.pork                    blocks
  鱼肉*鱼             fish                        -
  鱼脍               fish.raw                    -
  咸鱼               fish.salted                 blocks
  鱼鲊               fish.salted.pressed         blocks
  鱼干               fish.dried                  blocks
  driedfish:鲞      fish.dried.split            blocks
  虾米*虾             shrimp.dried                -
  鸡蛋               egg.chicken                 -
  鸭蛋               egg.duck                    -
  咸鸭蛋*咸            egg.duck.salted             -
  皮蛋               egg.duck.limed              -
  // Milk.
  羊奶               milk.ewe                    -
  牛乳               milk.cow                    -
  cheese:酪         dairy                       blocks
  酥:酥油*酥           butter                      -
  乳饼               dairy.pressed               -
  奶皮               dairy.skin                  -
  // Salt, sweet and sour.
  海盐               salt.sea                    blocks
  岩盐               salt.rock                   blocks
  卤水*卤             brine.sea                   blocks
  醋                vinegar                     blocks
  米醋               vinegar.rice                blocks
  麻油               oil.sesame                  blocks
  豆油               oil.soy                     blocks
  甘蔗               cane                        -
  蔗浆               juice                       blocks
  红糖               sugar.brown                 -
  白糖               sugar.white                 -
  冰糖*冰             sugar.rock                  -
  饴糖*饴             sugar.malt                  -
  蜂蜜               honey                       blocks
  黄蜡               wax                         -
  // Greens, roots and what the wild gives.
  白菜               veg.cabbage                 -
  萝卜*萝             veg.radish                  -
  芥菜*芥             veg.mustard                 -
  菠菜*菠             veg.spinach                 -
  韭菜*韭             veg.chives                  -
  葱                veg.scallion                -
  蒜                veg.garlic                  -
  茄子*茄             veg.aubergine               -
  黄瓜               veg.cucumber                -
  芹菜*芹             veg.celery                  -
  莴苣*莴             veg.lettuce                 -
  苋菜*苋             veg.amaranth                -
  葵:锦葵*葵           veg.mallow                  -
  瓠子:瓠             veg.gourd                   -
  芋头*芋             root.taro                   -
  莲藕               root.lotus                  -
  生姜               spice.ginger                -
  干姜               spice.ginger.dried          -
  花椒               spice.pepper                -
  茴香*茴             spice.fennel                -
  蕨菜*蕨             veg.fern                    -
  竹笋               veg.bamboo                  -
  笋干               veg.bamboo.dried            -
  荠菜*荠             veg.purse                   -
  蘑菇               veg.mushroom                -
  茯苓               veg.poria                   -
  干菜               veg.dried                   -
  腌菜*腌             pickle                      blocks
  菹                pickle.sour                 blocks
  酱菜               pickle.sauced               blocks
  酱瓜               pickle.sauced.cucumber      blocks
  // Fruit and nuts.
  果子*果             fruit                       -
  桃子*桃             fruit.peach                 -
  李子*李             fruit.damson                -
  杏子*杏             fruit.apricot               -
  梅子*梅             fruit.plum                  -
  梨子*梨             fruit.pear                  -
  柿子*柿             fruit.persimmon             -
  枣子*枣             fruit.jujube                -
  荔枝*荔             fruit.lychee                -
  橘子*橘             fruit.tangerine             -
  柚子*柚             fruit.pomelo                -
  橙子*橙             fruit.orange                -
  枇杷*枇             fruit.loquat                -
  石榴               fruit.pomegranate           -
  樱桃*樱             fruit.cherry                -
  山楂               fruit.haw                   -
  桑椹:桑葚*葚          fruit.mulberry              -
  椰子*椰             fruit.coconut               -
  甘蕉:香蕉            fruit.banana                -
  葡萄*葡             fruit.grape                 -
  栗子*栗             nut.chestnut                -
  榛子*榛             nut.hazel                   -
  松子*松             nut.pine                    -
  菱角*菱             nut.caltrop                 -
  芡实*芡             nut.foxnut                  -
  莲子*莲             nut.lotus                   -
  柿饼               fruit.persimmon.dried       -
  红枣               fruit.jujube.dried          -
  葡萄干              fruit.grape.dried           -
  陈皮*陈             fruit.tangerine.dried       -
  果干               fruit.dried                 -
  乌梅*乌             fruit.plum.smoked           -
  蜜枣               fruit.jujube.honeyed        -
  蜜煎:蜜饯*饯          fruit.honeyed               -
  // The kitchen and the mill.
  stove:灶          hearth                      blocks,shines=4
  mill:石磨          stone.mill                  blocks
  mortar:石臼        stone.mortar                blocks
  碾:碾子*碾           stone.roller                blocks
  榨                machine.press               blocks
  勺                machine.ladle               -
  granary:仓        machine.granary             blocks
  砧板               machine.board               -
  jar:缸            crock.vat                   blocks
  瓮                crock.urn                   blocks
  酱缸               crock.sauce                 blocks
  罐子*罐             crock.jar                   -
  砂锅*砂             crock.pot                   -
  bowl:碗           crock.bowl                  -
  甑                crock.steamer               blocks
  蒸笼               basket.steamer              -
  筛子*筛             basket.sieve                -
  簸箕               basket.fan                  -
  笊篱*笊             basket.strainer             -
  箸                chopsticks                  -
  == drinks
  // Wine, from the mash to the still. The more telling word comes first.
  醪糟*糟             wine.mash.glutinous         -
  醪                wine.mash                   blocks
  浊酒*浊             wine.cloudy                 -
  白酒*白             wine.quick                  -
  醴                wine.malted                 -
  酎                wine.strong                 blocks
  清酒*清             wine.clear                  -
  老酒*老             wine.aged                   blocks
  烧酒:烈酒*烈          wine.distilled              -
  屠苏酒:春酒*春         wine.steeped.pepper.~spring -
  椒酒*椒             wine.steeped.pepper         -
  药酒*药             wine.steeped                -
  菊花酒*菊            wine.chrysanthemum          -
  蜜酒*蜜             wine.mead                   -
  果酒*果             wine.fruity                 -
  马奶酒*奶            wine.mare                   -
  wine:酒           wine                        -
  黄酒*黄             wine.glutinous              -
  米酒               wine.rice                   -
  葡萄酒*葡            wine.grape                  -
  酒糟*糟             lees                        blocks
  酒母*母             starter.mother              blocks
  酒药*药             starter.rice                -
  // Tea.
  芽茶*芽             tea.bud                     -
  茶叶*叶             tea                         -
  龙团*龙             tea.cake.dragon             -
  蜡茶*蜡             tea.cake.waxed              -
  茶饼*饼             tea.cake                    -
  茶砖*砖             tea.brick                   -
  末茶*末             tea.powder                  -
  // What else is drunk.
  茶汤*汤             drink.whisked               -
  擂茶*擂             drink.pounded               -
  酥油茶*油            drink.buttered              -
  豆浆*豆             drink.soy                   -
  米汤*米             drink.rice                  -
  熟水:开水*开          drink.plain                 -
  蜜水*水             drink.sweetened             -
  酪浆:酪乳*乳          drink.churned               -
  // What it is made with, kept in and drunk from.
  teapot:茶壶*壶      crock.teapot                -
  茶盏*盏             crock.teabowl               -
  汤瓶*瓶             crock.pourer                -
  酒瓮*瓮             crock.winejar               blocks
  酒壶*壶             flagon                      -
  茶焙*焙             basket.drier                blocks
  茶筅*筅             teawhisk                    -
  金盏*盏             cup.gold.~court             -
  金杯*杯             cup.gold                    -
  银杯*杯             cup.silver                  -
  银瓶*瓶             bottle.silver               -
  // Bronzes of the ancients: nobody casts them now.
  爵                jue                         -
  觚                gu                          -
  卣                you                         blocks
  斝                jia                         blocks
  盉                he                          -
  == ceramics
  // The clay, the kiln and what comes of it; the blue and white, and the wares of the
  // great kilns.
  clayware:坯       blank                       blocks
  potwheel:辘轳      machine.potwheel            blocks
  kiln:窑           kiln                        blocks,shines=6
  釉                glaze                       -
  瓷釉*釉             glaze.white                 -
  青釉*釉             glaze.celadon               -
  pottery:陶器*陶     crock.heap                  blocks
  porcelain:白瓷     chinaware.whiteware         blocks
  青瓷               chinaware.celadon           blocks
  青花               chinaware.bluewhite         blocks
  建窑:黑瓷*黑          chinaware.jian              blocks
  钧窑:紫瓷*紫          chinaware.jun               blocks
  哥窑:裂纹瓷*裂         chinaware.ge                blocks
  汝窑:天蓝瓷*蓝         chinaware.ru                blocks
  // For the table, the kitchen and the house.
  瓷碗               crock.bowl.porcelain        -
  瓯                crock.ou                    -
  碟子*碟             crock.plate                 -
  瓷盘               crock.plate.porcelain       -
  瓷瓶               crock.bottle.porcelain      -
  瓶:花瓶             crock.vase                  -
  胆瓶               crock.vase.celadon          -
  盆:陶盆             crock.basin                 -
  vat:坛            crock.tan                   blocks
  药罐*罐             crock.medicine              -
  灯盏*盏             crock.lamp                  -
  扑满*扑             crock.moneybox              -
  夜壶*壶             crock.chamber               -
  花盆               crock.flowerpot             -
  粉盒*盒             crock.powderbox             -
  水盂*盂             crock.waterpot              -
  澄泥砚*砚            inkstone.fired              -
  钵                crock.almsbowl              -
  净瓶*净             crock.phial                 -
  埙                ocarina                     -
  // To build with, to play with, to pray to, and for the dead.
  砖                brick                       blocks
  瓦                rooftile                    blocks
  炕:土炕             kang                        blocks
  泥人               clayfigure                  -
  磨喝乐:玩偶*偶         clayfigure.~autumn          -
  泥菩萨*泥            clayfigure.gilded           blocks
  warrior:俑        figure                      blocks
  == wood
  // Timber, and what is joined of it.
  timber:木料*料      timber                      blocks
  table:桌子*桌       furniture.table             blocks
  八仙桌*仙            furniture.square            blocks
  书桌               furniture.desk              blocks
  供桌*供             furniture.offering          blocks
  几:香几             furniture.stand             blocks
  bench:凳子*凳       furniture.stool             -
  椅:椅子*椅           furniture.chair             -
  交椅               furniture.folding           -
  太师椅              furniture.armchair          -
  bed:床榻*床         furniture.bed               blocks
  榻                furniture.couch             blocks
  screen:围屏        furniture.screen            blocks
  柜:柜子*柜           furniture.cabinet           blocks
  书柜               furniture.bookcase          blocks
  chest:木箱         furniture.chest             blocks
  shelf:架子*架       furniture.shelf             blocks
  coffin:棺材*棺      coffin                      blocks
  牌位*位             tablet                      -
  signpost:木牌      signboard                   blocks
  // Small things of wood.
  桶:水桶             tub                         -
  马桶               tub.chamber                 -
  盒:盒子*盒           box                         -
  托盘               tray                        -
  梳:木梳             comb                        -
  篦:篦子*篦           finecomb                    -
  屐:木屐             clogs                       -
  木勺               spoon                       -
  算:算盘*算           abacus                      -
  筹:算筹             tally                       -
  漆器*漆             lacquerware                 -
  剔红:雕漆*雕          lacquerware.carved          -
  木偶               toy.puppet                  -
  // Of bamboo, straw and reed.
  篮:竹篮             basket.hand                 -
  筐:竹筐             basket.crate                blocks
  筲箕               basket.rice                 -
  栲栳               basket.wicker               -
  笼:鸟笼             cage                        blocks
  mat:草席           mat                         -
  芦席               mat.reed                    -
  簟:竹席             mat.bamboo                  -
  竹帘               blind                       -
  竹夫人*竹            bolster                     -
  笠:斗笠             hat.conical                 -
  箬笠               hat.leaf                    -
  扇:竹扇             fan.bamboo                  -
  伞:纸伞             umbrella                    blocks
  lantern:灯笼*灯     lantern                     blocks,shines=6.5
  // For the road and the water.
  wheel:车轮         cart.wheel                  blocks
  牛车               cart.ox                     blocks
  独轮车              cart.barrow                 blocks
  轿子*轿             cart.sedan                  blocks
  扁:扁担*扁           pole                        -
  boat:船           boat                        blocks
  渔船               boat.fishing                blocks
  楼船*楼             boat.tower                  blocks
  画舫               boat.painted                blocks
  筏:竹筏             raft                        blocks
  oar:桨            boatgear.oar                -
  橹                boatgear.scull              -
  舵                boatgear.rudder             -
  桅                boatgear.mast               blocks
  篙:竹篙             pole.punt                   -
  // To play on, and to fight with.
  zither:古琴*琴      music.qin                   blocks
  筝:古筝*筝           music.zheng                 blocks
  琵:琵琶*琵           music.pipa                  blocks
  笛:笛子*笛           music.flute                 -
  箫                music.xiao                  -
  笙                music.sheng                 -
  拍板               music.clapper               -
  木鱼               music.woodfish              -
  弩                weapon.crossbow             -
  箭:箭杆*箭           weapon.shaft                -
  棍:棍子*棍           weapon.club                 -
  杖:拐杖             staff.wood                  -
  == hides
  // Hide and horn, and what is stitched of leather.
  hide:牛皮          hide.ox                     blocks
  羊皮               hide.sheep                  blocks
  鹿皮               hide.deer                   blocks
  皮革*革             leather                     blocks
  牛角*角             horn                        -
  牛筋*筋             sinew                       -
  胶                glue                        -
  皮靴               boot.leather                -
  皮带               belt.leather                -
  皮帽               hat.fur                     -
  皮囊*囊             bag                         -
  皮箱               furniture.trunk             blocks
  saddle:马鞍*鞍      saddle                      blocks
  鞭:鞭子*鞭           whip                        -
  缰绳*缰             bridle                      -
  刀鞘*鞘             sheath                      -
  箭袋               quiver                      -
  角弓               weapon.bow                  -
  蹴鞠*鞠             toy.ball                    -
  drum:鼓           drum                        blocks
  羽扇               fan.feather                 -
  == paper
  // Paper, by what it is made of and what was done to it.
  paper:皮纸         paper.bark                  blocks
  竹纸               paper.bamboo                blocks
  麻纸               paper.hemp                  blocks
  草纸               paper.straw                 blocks
  油纸               oilpaper                    -
  笺:笺纸*笺           notepaper                   -
  冷金笺              notepaper.goldflecked       -
  剪纸*剪             papercut                    -
  纸钱*钱             papermoney                  -
  折扇               fan.folding                 -
  纸鸢*鸢             toy.kite                    -
  // What is written, printed and painted, and with what.
  writing_brush:毛笔*笔 brush                       -
  兔毫*毫             brush.harehair              -
  松烟*烟             soot                        -
  ink:墨            ink                         -
  inkstone:砚       inkstone                    -
  印版*版             printblock                  -
  book:书           book                        blocks
  写本               book.hand                   -
  scripture:佛经*经   scripture                   blocks
  历日:历书*历          almanac                     -
  法帖:字帖*帖          model                       -
  卷:卷轴*卷           scroll                      -
  painting:画轴*画    painting                    blocks
  地图*图             writing.map                 -
  书信*信             writing.letter              -
  契约*契             writing.contract            -
  帐簿:账簿*簿          writing.accounts            -
  药方*方             writing.prescription        -
  告示*示             writing.notice              -
  公文*文             writing.official            -
  符                talisman                    -
  门神               doorgod                     -
  竹简*简             slips                       -
  == stone
  // What the mason cuts.
  stele:石碑*碑       stone.stele                 blocks
  lion:石狮子*狮       stone.lion                  blocks
  statue:石像*像      stone.statue                blocks
  石墩*墩             stone.seat                  blocks
  石板               stone.slab                  blocks
  石幢:经幢             stone.sutra                 blocks
  磬                stone.chime                 blocks
  rockery:假山*假     stone.rockery               blocks
  chessboard:围棋*棋  gamestones                  blocks
  // Jade and pearl.
  玉佩*佩             jadeware.pendant            -
  玉环               jadeware.ring               -
  玉簪               jadeware.hairpin            -
  如意               jadeware.sceptre            -
  璧                jadeware.disc               -
  圭                jadeware.tablet             -
  玉玺*玺             jadeware.royalseal          -
  琮                jadeware.tube               blocks
  璜                jadeware.crescent           -
  玉玦*玦             jadeware.gap                -
  数珠               rosary                      -
  珠:珍珠             pearl                       -
  璎珞*璎             necklace                    -
  珠帘               curtain.pearl               -
  珊瑚*瑚             coral                       -
  笏                courttablet                 -
  硫黄*硫             sulphur                     -
  硝石*硝             saltpetre                   -
  == medicine
  // As they are gathered.
  药材               drug                        -
  人参               drug.ginseng                -
  黄耆*耆             drug.milkvetch              -
  川芎*芎             drug.lovage                 -
  白芷               drug.angelica               -
  莪术:莪             drug.zedoary                -
  葛根               drug.kudzuroot              -
  芍药*芍             drug.peonyroot              -
  白及:芨             drug.bletilla               -
  白蔹               drug.creeper                -
  石菖蒲              drug.flag                   -
  肉苁蓉:苁            drug.broomrape              -
  桑白皮              drug.mulberrybark           -
  枸杞子*杞            drug.goji                   -
  山茱萸*萸            drug.cornel                 -
  菟丝子*菟            drug.dodder                 -
  蔓荆子*荆            drug.chaste                 -
  桃仁               drug.kernel                 -
  枇杷叶*叶            drug.loquatleaf             -
  青蒿               drug.wormwood               -
  艾叶*艾             drug.mugwort                -
  灵芝               drug.lingzhi                -
  龙骨               drug.dragonbone             -
  鹿茸*茸             drug.antler                 -
  // As they are taken.
  饮片:草药片           slices                      -
  medicine:药末*药    drugpowder                  -
  药丸*丸             pill                        -
  蜡丸               pill.waxed                  -
  汤药               decoction                   -
  膏药*膏             plaster                     -
  艾炷*炷             moxa                        -
  砭石*砭             needlestone                 -
  丹:金丹             elixir                      -
  == dyes
  赭石*赭             pigment.ochre               -
  铅丹*丹             pigment.minium              -
  银朱*朱             pigment.vermilion           -
  铅粉*粉             cosmetic.ceruse             -
  胭脂*脂             cosmetic.rouge              -
  口脂               cosmetic.lipsalve           -
  == ceramics
  瓦砾*砾             shardheap                   -
  == paper
  医书*医             book.medical                -
  本草*本             book.herbal                 -
  兵书*兵             book.war                    -
  棋谱*谱             book.chess                  -
  家谱               book.genealogy              -
  户籍*籍             book.register               -
  监本:善本*善          book.academy                -
  田契               writing.fielddeed           -
  房契               writing.housedeed           -
  婚书*婚             writing.marriage            -
  当票*票             writing.pawn                -
  状子:诉状*状          writing.plaint              -
  过所:路条*条          writing.pass                -
  檄文*檄             writing.dispatch            -
  诏书*诏             writing.edict               -
  奏章:奏折*奏          writing.memorial            -
  告身:委任书*任 writing.patent              -
  札子:札             writing.memo                -
  度牒*牒             writing.ordination          -
  试卷*试             writing.exam                -
  榜文*榜             writing.proclamation        -
  邸报*报             writing.gazette             -
  盐引:盐票*票          writing.saltpermit          -
  茶引:茶票*票          writing.teapermit           -
  名纸:名帖*名          card.name                   -
  拜帖*拜             card.greeting               -
  庚帖*庚             card.betrothal              -
  挂轴*轴             scroll.hanging              -
  春联*联             couplet                     -
  交子:纸币*币          papernote                   -
  纸牌*牌             playingcards                -
  花笺               notepaper.printed           -
  拓本*拓             rubbing                     -
  蜡纸               waxpaper                    -
  扇面*面             fanleaf                     -
  书帙*帙             bookwrap                    -
  笔架               penrack                     -
  镇纸*镇             paperweight                 -
  尺:界尺             straightedge                -
  印色:印泥*泥          sealpaste                   -
  == medicine
  蒲黄*蒲             drug.pollen                 -
  芦根               drug.reedroot               -
  酸枣仁              drug.sourkernel             -
  柏子仁*柏            drug.cypresskernel          -
  侧柏叶*侧            drug.cypressleaf            -
  蓖麻子*蓖            drug.castor                 -
  苦楝子*楝            drug.chinaberry             -
  枳实*枳             drug.citron                 -
  紫菀*菀             drug.aster                  -
  大腹皮:槟榔皮*槟        drug.betelhusk              -
  朴硝               drug.mirabilite             -
  猪胆*胆             drug.gall                   -
  藕节*节             drug.lotusnode              -
  竹茹*茹             drug.bambooscrape           -
  樟脑*脑             drug.camphorcake            -
  金疮药:伤药*伤         woundpowder                 -
  == dyes
  大红*红             cloth.silk.crimson          blocks
  桃红               cloth.silk.pink             blocks
  金黄*黄             cloth.silk.golden           blocks
  官绿*绿             cloth.silk.officialgreen    blocks
  月白*白             cloth.silk.moonwhite        blocks
  天蓝*蓝             cloth.silk.skyblue          blocks
  天青*青             cloth.silk.darkblue         blocks
  玄色*玄             cloth.silk.deepblack        blocks
  柘黄:柘黄色*柘         cloth.silk.thornyellow      blocks
  皂                cloth.hemp.inkblack         blocks
  == hides
  兽皮               hide                        -
  革                dehaired                    blocks
  == cloth
  石灰*灰             lime                        -
  == stone
  解玉砂*砂            abrasive                    -
  == food
  杨梅*梅             fruit.bayberry              -
`;

// What grows or lies on the map by itself, of each domain (catalogue.js).
const WILD_ = `
  stone  jade crystal 珊
  medicine ginseng 芪 芎 芷 莪 芨 蔹 菖 苁 杞 菟 荆 lingzhi mugwort wormwood peony
  cloth  mulberry 柘 hemp 苴 苎 葛 cotton 蓝 madder safflower sappan gromwell 栀 smoketree
  metal  iron copper tin lead silver gold coal cinnabar calamine
  drinks tea
  food   wheat rice millet greens beans melon scallion garlic chives 粱 黍 荞 芋 茄 椒 萝 芹 芥 菠 莴 葡 蔗 茴 苋 稗 糯 粳 籼 稷 秬 瓠 藕 mallow ginger fern mushroom 蘑 笋 苓 芡 caltrop 菰 茱 barley mung pea sesame purse salt
`;

// ------------------------------------------------------------ colours
// The first of these that is true of a thing is its colour: a form by its name, a
// quality with a dot before it.
const TINTS_ = `
  dehaired e8dcc8
  lime f4f4f0
  abrasive d8c8a0
  .crimson f03848
  .pink ff98b0
  .golden ffc838
  .officialgreen 58b868
  .moonwhite c8dcf0
  .skyblue 78b8f0
  .darkblue 5068a8
  .deepblack 70687c
  .thornyellow e89840
  .inkblack 706c70
  couplet f05048
  papernote d8d8a8
  playingcards f0d8b8
  card f8e0d8
  rubbing 888888
  waxpaper f0e8b8
  fanleaf f8f0e0
  bookwrap 6880b8
  penrack c89868
  straightedge c89868
  paperweight a8b0b8
  sealpaste f04038
  woundpowder d89888
  shardheap b08870
  jadeware a0f0c0
  gamestones e8e8d8
  pearl f8f4ff
  .pearl f8f4ff
  necklace f8e8ff
  coral ff8878
  rosary c8ecff
  courttablet d8d090
  sulphur f0e060
  saltpetre f0f4f4
  slices d8c890
  drugpowder a8d888
  pill b87848
  decoction a87848
  plaster 987858
  moxa b8c898
  elixir ff6050
  drug a8c078
  needlestone b0b8c0
  .ochre c87848
  .minium ff8040
  .mulberrywood d8b050
  .vermilion ff5838
  .ceruse f8f8f4
  .rouge ff6878
  .lipsalve e85868
  .goldflecked ffd860
  hide c8a078
  leather a8784c
  horn c8b898
  glue d8a850
  sinew e8d8c0
  saddle c07840
  bag b08058
  whip b08058
  bridle b08058
  sheath 98785c
  quiver a88058
  drum e86850
  feather f0f0e8
  oilpaper e8c878
  papercut f05858
  papermoney e8c860
  .kite f08898
  soot 686870
  ink 787c90
  brush e0c0a0
  printblock b89070
  scripture f0e0a8
  almanac e8d0b0
  painting f0e0c0
  talisman ffe070
  doorgod f06850
  slips c8c078
  book e8d8a8
  scroll f0e4c0
  model f0ece0
  writing f8f0dc
  .sandalwood b06858
  .nanmu d8a848
  .zelkova c88050
  .camphor b0b870
  .pine e8c890
  .fir d8b888
  .cypress d0b068
  .juniper c89080
  .birch f0e4c8
  .elm c89c70
  .oak b89058
  .paulownia e8d4b0
  .wutong d8dc9c
  .catalpa b8a890
  .carved e85848
  lacquerware d05040
  lantern ffe070
  mat c8a868
  cage a8c060
  blind a8c060
  bolster b0c878
  umbrella e89860
  raft a8c060
  finecomb c0c870
  tally c8c878
  pole b8c070
  music a8c868
  .celadon 88cca4
  .whiteware f8f8f4
  .bluewhite 88a8ff
  .jian 8c7468
  .jun b498e0
  .ge c0d0b8
  .ru a8dce0
  blank c0987c
  brick 98a0ac
  rooftile 7c8c9c
  kiln ff8040
  kang e8a060
  figure d89870
  clayfigure e0a880
  .gilded ffd860
  glaze d0dcb0
  ocarina b88060
  inkstone 98886c
  chinaware e0f0ff
  .red d84848
  .blue 5078d8
  .yellow f0c840
  .purple b070d0
  .black 6c7488
  .white f4f4f0
  rust c06838
  slag 88786c
  fuel 505860
  .gold ffd840
  .silver e8eef8
  quicksilver d8e0e8
  .brass e0b848
  .bronze a8b060
  .copper e08850
  .pewter b8c0c8
  .tin c8d0d8
  .lead 8890a0
  .steel d8e8f8
  .iron a8b0b8
  .silk f4dcb8
  .wool e8dcc0
  .cotton f0f0e8
  .hemp d0c088
  .ramie d8e0a8
  .kudzu c8c070
  .banana c8b868
  felt e0d8c8
  coir b08850
  rushes c0b860
  clay c08860
  crock b87850
  crucible b87850
  mould b08868
  stone b0b4b8
  machine c89860
  basket d8bc70
  furnace ff7838
  hearth ff9850
  fruit ff9058
  nut c89058
  veg 80d068
  root c8a880
  spice d8a050
  pickle 98b850
  honey f0b030
  wax e8c860
  sugar f8e8d0
  salt f4f0f4
  brine b0d8e8
  meat e87870
  offal e89080
  fish a8c8d8
  shrimp ffb090
  egg f4e8d0
  milk f8f4ec
  dairy fff0c0
  butter ffe890
  fat f8f0d8
  oil e8c048
  sauce b87048
  soysauce 986048
  beans b09058
  vinegar a87058
  curd f8f4e8
  wine ffcd75
  grain f0d890
  paddy e8c860
  bran d0b070
  straw e8d080
  .straw e8d080
  notepaper f8d8d0
  paper fcf8ec
  flour f8f0e0
  starch f0e8e0
  soup d8b870
  bread f0c888
  cake f8d0c0
  snack f0b858
  ration d8b880
  porridge f4ecd8
  meal fcf8f0
  noodles f8e8c0
  dumpling f8f0dc
  ball fcf4f4
  zongzi 90b860
  seed e0d0a0
  pulse d0c060
  starter d8c090
  malt c8b070
  worm f0f0e0
  tea 78a850
  drink ece4cc
  lees c8a878
  dyestuff 5078d8
`;

// How dear what is so is, and how warm.
const VALUE = { jadeware: 2, '.royalseal': 2, pearl: 2, coral: 2, '.ginseng': 1, '.lingzhi': 1, '.goldflecked': 1, painting: 1, '.sandalwood': 2, '.nanmu': 1, '.zelkova': 1, lacquerware: 1, '.carved': 2, '.porcelain': 1, '.ge': 2, '.ru': 3, '.gold': 4, '.silver': 2, '.silk': 2, fur: 2, '.fur': 2, '.brocade': 1, '.gilt': 1, '.bronze': 1, '.copper': 1, '.brass': 1, '.steel': 1, sugar: 1, '.honeyed': 1, honey: 1, flesh: 1, '.purple': 1, '.hundred': 1, armour: 1, wine: 1, '.mash': -1, '.cloudy': -1, '.quick': -1, '.clear': 1, '.aged': 1, '.strong': 1, '.distilled': 1, '.mead': 1, '.sweetened': 1, '.waxed': 1, '.dragon': 2 };
// How common what is so is, where it is not as common as anything else.
const OFTEN = { '.fruity': 0.4, wildveg: 0.4, cake: 0.35, snack: 0.6, bran: 0.5, straw: 0.5, letter: 0.4, picture: 0.4, statue: 0.5 };
const WARM = { '.padded': 3, fur: 3, '.fur': 3, '.wool': 2, felt: 2, quilt: 2, '.silk': 1, '.hemp': 1, '.cotton': 1 };

// ------------------------------------------------------------ people
// How they live: [how rich, whom things are for there, what they have a mind
// to, what they will not have, what stands in the open, a row of so many to each].
const LIFE_ = `
  capital          3 man,woman,official,scholar,inn .silk,jewel,tea                         -                                        柴*3,?writing.notice*2,?writing.proclamation*1,?basket.crate*3,?crock*3
  village          1 man,woman,farm,poor,inn      -                                      .brocade                                  柴*3,柴*3,柴*2,?tool.~farm*3,?doorgod*1,?couplet*1,?crock*2,?basket*2
  town             2 man,woman,inn                cloth,bread                            -                                        柴*3,?writing.notice*2,?doorgod*1,?couplet*1,?basket.crate*3
  harbour          1 man,woman,boat,inn,river     fish,.salted,rope                       -                                        ?crock.winejar*4,?machine.granary*2,?sack*4,?rope*3,?rope*3,?net*3,?net*3,?tool.anchor*2,?cloth.plant*3,?basket.crate*4,?boatgear*3,?tub*3,?ox
  monastery        2 monk,temple                  .bronze,curd,tea                        flesh,fish,.silk,arms,wine,offal,fur,.fur      ?streamer*2,?streamer*2,?fruit*3,?fruit*3
  nunnery          1 monk,temple                  curd,veg,tea                           flesh,fish,.silk,arms,wine,offal,fur,.fur      ?streamer*2,?fruit*3
  shrine           2 daoist,temple                .bronze,.steeped                         flesh,fish,arms,offal,fur,.fur                ?streamer*2,?fruit*3,?wine.steeped*3
  sect             2 daoist                       .steel                                  offal                                    ?weapon*4,?weapon*4
  cult             1 poor,temple                  .black                                  -                                        ?streamer*2,?cauldron
  academy          2 scholar,man                  .white,tea                              arms,offal                               -
  fortress         1 soldier,man,inn              arms,ration                            .silk                                     ?arms*4,?arms*4,?arms*3,?arms*3
  camp             1 poor,camp,man                .roast                                  .silk                                     ?arms*4,?arms*3,?meat.roast*2,柴*2
  waterfort        1 boat,camp,man                fish                                   .silk                                     ?arms*3,?net*3,?rope*3
  mine             0 poor,man                     .iron,.copper                            .silk                                     ?slag*4,?fuel*4,?ingot*3,?timber*4,?tool.hammer*2,?basket*2
  mill             1 farm,man,river               flour,grain                            -                                        ?sack*3,?machine.granary*2,?ox
  hermitage        0 poor,daoist                  .fern,.mushroom,.plain                    flesh,fish,.silk,arms                     柴*3,?crock*2
  lodge            1 man,poor                     fur,.fur,.venison,.hare                       .silk                                     柴*4,?hide*3,?meat.dried*2,?tool.chopper
  stud             1 man,steppe                   .wool,felt,.mare                         -                                        ?straw*4,?tool.stirrup*2
  orchard          1 farm,man,woman               fruit                                  -                                        ?fruit*3,?fruit*3,?basket*2
  teahill          1 farm,woman,man,tea           cake,tea                               -                                        ?tea*3,?basket*3
  vineyard         1 farm,man                     .grape                                  -                                        ?fruit.grape*4,?crock.urn*3
  saltworks        0 poor,boat,man                fish                                   .silk                                     ?salt*4,?salt*4,柴*4,?crock*2
  stilts           1 boat,man,woman               fish                                   .silk                                     ?net*3,?fish*3,?rope*2
  estate           3 man,woman,official,bride     .silk,.clear,.aged                        -                                        柴*3
  fair             2 man,woman,child,inn          snack,sweet,ball                       -                                        -
  kilns            1 man,woman                    crock,chinaware                        .silk                                     =烧*4,=烧*4,?shardheap*3,?crock*4,?brick*4,柴*4
  quarry           0 poor,man                     stone,.iron                             .silk                                     ?stone.stele*3,?stone.statue*2,?tool.chisel*2,?tool.hammer*2
  lotusfarm        1 farm,woman                   .lotus                                  -                                        ?root.lotus*4,?nut.lotus*3,?basket*2
  garden           3 man,woman,scholar            .silk,.clear                             arms                                     ?wine*2,?fruit*2
  observatory      2 daoist,scholar               .bronze                                 -                                        -
  caravanserai     2 steppe,man,woman,inn         .wool,.mutton,.mare,.buttered,.brick        -                                        ?rug*3,?meat.roast*2,?drink.buttered
  bath             2 man,woman,inn                linen                                  -                                        ?linen*3,?wear*2
  post             1 man,inn                      ration                                 -                                        ?straw*3
  battlefield      1 soldier,man                  arms                                   -                                        -
  duel             1 man,inn                      arms                                   -                                        -
  ruins            1 man                          -                                      -                                        ?crock*2,?crock*2
  tombs            3 old                          .bronze                                 -                                        ?fruit*3,?wine*3,?cake*2
  altar            3 temple,official              .bronze,.malted                          -                                        ?fruit*3,?cooked*3
  steles           2 scholar                      -                                      -                                        -
  pagodas          2 monk,temple                  -                                      flesh                                    ?fruit*3,?fruit*3,?streamer*2
  grotto           2 monk,temple                  .bronze                                 flesh                                    ?fruit*3,?fruit*3,?streamer*2
  cave             0 man,poor                     -                                      -                                        -
  // What a village lives by.
  silk-village     1 -                            .silk,worm,cocoon                       -                                        ?basket*3
  wine-village     1 -                            wine,grain,starter                     -                                        ?crock.winejar*4,?lees*2
  tea-village      1 tea                          tea,cake                               -                                        ?tea*3,?basket*3
  iron-village     0 -                            .iron,.steel                             -                                        ?ingot.iron*4,?slag*4,?fuel*4
  bronze-village   1 -                            .bronze,.copper,.brass                    -                                        ?ingot.copper*4,?slag*4,?fuel*3
  cloth-village    0 -                            cloth,yarn,thread                      -                                        ?cloth.plant*3,?cloth.plant*3
  fishing-village  0 boat                         fish,net,shrimp                        -                                        ?net*3,?fish*3
  salt-village     0 boat                         salt,.salted                            -                                        ?salt*4
  herding-village  0 steppe                       .wool,.mutton,milk,dairy,felt,.mare,.churned,.buttered -                                        ?fleece*3,?milk*2,?tent.wool*2
  orchard-village  0 -                            fruit,honey,.dried                      -                                        ?fruit*3,?fruit*3
  stone-village    0 -                            stone                                  -                                        ?stone.stele*3,?tool.chisel*2
  timber-village   0 -                            machine,veg                            -                                        ?timber*4,?timber*3,?machine*2
  healing-village  0 -                            drug,pill                              -                                        ?drug*4,?drug*4
  pottery-village  0 -                            crock,chinaware                        -                                        ?crock*4,?brick*4,?rooftile*4
  // What has befallen a country.
  war              0 soldier                      arms,.steel,ration,.black                .silk,fruit                               ?arms*3
  plenty           1 -                            flesh,wine,sugar,.red,cake              -                                        ?crock.winejar*3
  dearth          -1 poor                         bran,.fern,.mallow,.coarse,porridge,.plain sugar,wine,.roast                         ?straw*2
  mourning         0 mourning                     .white,.mourning                         .red,snack                                -
  // The seasons.
  spring           0 -                            veg,worm,cocoon,.tabby                  -                                        -
  summer           0 -                            .gauze,.ramie,.kudzu,fruit,fan,.quick,.plain -                                        -
  autumn           0 -                            paddy,grain,nut,.persimmon,.jujube,.chrysanthemum -                                        -
  winter           0 -                            .padded,floss,fur,.fur,felt,.wool,.salted,brazier,.strong,.pounded -                                        -
`;
