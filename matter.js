// What things are made of, what is done to them, and what they are called: all
// of it lines that grammar.js reads. To add a subject to the world is to write
// its lines here: where its stuff is had, the work that is done to it, and the
// words that are true of what comes out.
//
// A type of thing is its form and whatever else is true of it: `cloth.hemp`.

// ------------------------------------------------------------ stuff
// Word, name, type, and the things or grounds on the map that it is had from.
const SOURCES_ = `
  // For cloth.
  桑叶   mulberry_leaves      leaf.silk           mulberry
  柞     oak_leaves           leaf.silk.tussah    柞
  柘     thorn_leaves         leaf.silk.thorn     柘
  大麻   hemp                 stalk.hemp          hemp,苴
  苎麻   ramie                stalk.ramie         苎
  葛     kudzu                stalk.kudzu         葛
  甘蕉   banana_stems         stalk.banana        banana
  棉铃   cotton_bolls         boll.cotton         cotton
  羊毛   wool                 fleece.wool         fold
  棕榈   palm_fibre           coir                palm,榈
  灯心草 rushes               rushes              蔺
  蓝     indigo_plants        dyeplant.blue       蓝
  茜草   madder               dyestuff.red        madder
  红花   safflower            dyestuff.red        safflower
  苏木   sappanwood           dyestuff.red        sappan
  紫草   gromwell             dyestuff.purple     gromwell
  栀子   gardenia_pods        dyestuff.yellow     栀
  槐花   pagoda-tree_buds     dyestuff.yellow     pagodaTree
  黄栌   smoke-tree_wood      dyestuff.yellow     smoketree
  橡子   acorns               dyestuff.black      oak
  漆     lacquer              lacquer             lacquer
  毛皮   pelts                fur                 夹
  // For metal.
  铁矿   iron_ore             ore.iron            iron
  铜矿   copper_ore           ore.copper          copper
  锡矿   tin_ore              ore.tin             tin
  铅矿   lead_ore             ore.lead            lead
  银矿   silver_ore           ore.silver          silver
  金矿   gold_ore             ore.gold            gold
  朱砂   cinnabar             ore.cinnabar        cinnabar
  炉甘石 calamine             ore.calamine        calamine
  // For what the work is done with.
  陶土   clay                 clay                clay
  细沙   fine_sand            sand                sand,beach,desert,dune
  白土   white_clay           clay.porcelain      scree,hill
  回青   imported_blue        pigment.cobalt      desert,dune
  石头   boulders             boulder             boulder
  竹子   bamboo               bamboo              bamboo,篁
  松木   pine_wood            wood.pine           pine
  杉木   fir_wood             wood.fir            fir,枞
  柏木   cypress_wood         wood.cypress        cypress
  桧木   juniper_wood         wood.juniper        桧
  桦木   birch_wood           wood.birch          birch
  榆木   elm_wood             wood.elm            elm,榔
  柞木   oak_wood             wood.oak            oak,栎,槲
  榉木   zelkova_wood         wood.zelkova        zelkova
  樟木   camphor_wood         wood.camphor        camphor
  楠木   nanmu_wood           wood.nanmu          nanmu
  紫檀   red_sandalwood       wood.sandalwood     sandalwood
  泡桐   paulownia_wood       wood.paulownia      paulownia
  梧桐   parasol-tree_wood    wood.wutong         梧
  楸     catalpa_wood         wood.catalpa        楸,梓
  柳条   willow_twigs         osier               willow
  藤条   rattan               rattan              vine
  芦苇   reeds                reed                reed,芦
  桐油   tung_oil             tungoil             tung
  // Grain, beans and what else is sown.
  小麦   wheat                grain.wheat         wheat
  荞麦   buckwheat            grain.buckwheat     荞
  青稞   highland_barley      grain.barley        barley
  稻谷   unhusked_rice        paddy.rice          rice,粳,籼,禾
  稻草   rice_straw           straw               rice,粳,籼
  糯米   sticky_rice          grain.glutinous     糯
  粟     millet               paddy.millet        millet,稷
  黍米   broomcorn_millet     grain.broomcorn     黍,秬
  高粱   sorghum              grain.sorghum       粱
  黄豆   soybeans             pulse.soy           beans
  绿豆   mung_beans           pulse.mung          mung
  豌豆   peas                 pulse.pea           pea
  芝麻   sesame               seed.sesame         sesame
  甘蔗   sugar_cane           cane                蔗
  白菜   cabbage              veg.cabbage         greens
  萝卜   radishes             veg.radish          萝
  芥菜   leaf_mustard         veg.mustard         芥
  菠菜   spinach              veg.spinach         菠
  韭菜   chives               veg.chives          chives
  葱     scallions            veg.scallion        scallion
  蒜     garlic               veg.garlic          garlic
  茄子   aubergines           veg.aubergine       茄
  黄瓜   cucumbers            veg.cucumber        melon
  芹菜   celery               veg.celery          芹
  莴苣   lettuce              veg.lettuce         莴
  苋菜   amaranth             veg.amaranth        苋
  葵     mallow               veg.mallow          mallow
  瓠子   gourds               veg.gourd           瓠
  芋头   taro                 root.taro           芋
  莲藕   lotus_root           root.lotus          藕,lotus
  生姜   ginger               spice.ginger        ginger
  花椒   Sichuan_pepper       spice.pepper        椒
  茴香   fennel               spice.fennel        茴
  // What the wild gives.
  箬     bamboo_leaves        wrap                箬
  蕨菜   fern_shoots          veg.fern            fern
  竹笋   bamboo_shoots        veg.bamboo          笋
  荠菜   shepherd's_purse     veg.purse           purse
  蘑菇   mushrooms            veg.mushroom        mushroom,蘑
  茯苓   poria                veg.poria           苓
  菱角   water_caltrops       nut.caltrop         caltrop
  芡实   foxnuts              nut.foxnut          芡
  莲子   lotus_seeds          nut.lotus           lotus,荷,蕖
  栗子   chestnuts            nut.chestnut        chestnut
  榛子   hazelnuts            nut.hazel           榛
  松子   pine_nuts            nut.pine            pine
  桃子   peaches              fruit.peach         peach
  李子   plums                fruit.damson        李
  杏子   apricots             fruit.apricot       apricot
  梅子   sour_plums           fruit.plum          plum
  梨子   pears                fruit.pear          pear
  柿子   persimmons           fruit.persimmon     persimmon
  枣子   jujubes              fruit.jujube        jujube
  荔枝   lychees              fruit.lychee        lychee
  橘子   tangerines           fruit.tangerine     tangerine
  柚子   pomelos              fruit.pomelo        pomelo
  橙子   oranges              fruit.orange        橙
  枇杷   loquats              fruit.loquat        枇
  石榴   pomegranates         fruit.pomegranate   榴
  樱桃   cherries             fruit.cherry        cherry
  山楂   haws                 fruit.haw           楂
  桑椹   mulberries           fruit.mulberry      mulberry
  椰子   coconuts             fruit.coconut       coconut
  甘蕉   bananas              fruit.banana        banana
  葡萄   grapes               fruit.grape         葡
  // Beasts, fish, bees and the sea.
  猪     pigs                 animal.pork         pigsty
  羊     sheep                animal.mutton       fold
  牛     cattle               animal.beef         byre
  鸡     fowl                 animal.chicken      窝
  鹿     deer                 animal.venison      夹
  兔     hares                animal.hare         罝
  鸡蛋   hen's_eggs           egg.chicken         窝
  鸭蛋   duck_eggs            egg.duck            窝
  羊奶   ewes'_milk           milk.ewe            fold
  牛乳   cows'_milk           milk.cow            byre
  鱼     fish                 catch               笱,罾,筌
  虾     shrimps              shrimp              罾
  蟹     crabs                crab                笱
  蜂蜜   honey                honey               hive
  黄蜡   beeswax              wax                 hive
  卤水   brine                brine.sea           saltpan
  岩盐   rock_salt            salt.rock           salt
  // For drinks.
  芽茶   young_tea_leaves     tea.bud             tea
  菊花   chrysanthemums       flower.chrysanthemum chrysanthemum
  奶     mares'_milk          maremilk            trough
  水     well_water           water               well
  // For paper, and of beasts and birds.
  楮     paper-mulberry_bark  bark                楮
  羽毛   feathers             feather             窝
  // Of stone, and what is dug.
  璞玉   uncut_jade           jade                jade
  水晶   rock_crystal         crystal             crystal
  解玉砂 jade-cutting_sand    abrasive            sand
  珠母   pearl_oysters        oyster              reef
  珊瑚   coral                coral               珊
  煤炭   coal                 coalstone           coal
  石头   sulphur-bearing_stone sulphurstone       coal
  杨梅   bayberry_bark        bayberrybark        bayberry
  杨梅   bayberries           fruit.bayberry      bayberry
  桑树   mulberry_wood        wood.mulberrywood   mulberry
  硝石   saltpetre            saltpetre           alkali
  赭石   ochre                pigment.ochre       iron
  // The healers' roots, seeds and barks, each from its own plant.
  药材   medicinal_herbs      drug                薇,荏,蓟
  人参   ginseng_root         drug.rooted.ginseng ginseng
  黄耆   milkvetch_root       drug.rooted.milkvetch 芪
  川芎   lovage_root          drug.rooted.lovage  芎
  白芷   angelica_root        drug.rooted.angelica 芷
  莪术   zedoary_root         drug.rooted.zedoary 莪
  葛根   kudzu_root           drug.rooted.kudzuroot 葛
  芍药   peony_root           drug.rooted.peonyroot peony
  白及   bletilla_root        drug.rooted.bletilla 芨
  白蔹   creeper_root         drug.rooted.creeper 蔹
  石菖蒲 sweet_flag_root      drug.rooted.flag    菖
  肉苁蓉 desert_broomrape     drug.rooted.broomrape 苁
  桑白皮 mulberry_bark        drug.bark.mulberrybark mulberry
  枸杞子 goji_berries         drug.goji           杞
  山茱萸 cornel_berries       drug.cornel         茱
  菟丝子 dodder_seeds         drug.dodder         菟
  蔓荆子 chaste-tree_seeds    drug.chaste         荆
  桃仁   peach_kernels        drug.kernel         peach
  枇杷叶 loquat_leaves        drug.loquatleaf     枇
  青蒿   sweet_wormwood       drug.wormwood       wormwood
  艾叶   mugwort_leaves       drug.mugwort        mugwort
  灵芝   lingzhi_mushroom     drug.lingzhi        lingzhi
  龙骨   dragon_bones         drug.dragonbone     loess,gully
  鹿茸   velvet_antler        drug.antler         夹
  // Stuffs that dye one shade alone, and more that healers gather.
  红花   safflower            safflowers          safflower
  苏木   sappanwood           sappanwood          sappan
  黄栌   smoke-tree_wood      smokewood           smoketree
  槐花   pagoda-tree_buds     pagodabuds          pagodaTree
  柘     silkworm-thorn_wood  thornwood           柘
  蒲黄   cattail_pollen       drug.pollen         cattail
  芦根   reed_root            drug.rooted.reedroot reed,芦
  酸枣仁 wild_jujube_kernels  drug.sourkernel     thorn
  柏子仁 cypress_kernels      drug.cypresskernel  cypress
  侧柏叶 cypress_leaves       drug.cypressleaf    cypress
  蓖麻子 castor_beans         drug.castor         蓖
  苦楝子 chinaberry_seeds     drug.chinaberry     楝
  枳实   unripe_citron        drug.citron         橼
  紫菀   aster_root           drug.rooted.aster   菀
  大腹皮 betel_husk           drug.bark.betelhusk 槟
  朴硝   mirabilite           drug.mirabilite     alkali
`;

// ------------------------------------------------------------ work
// Verb, how it is said when done, the tools it is done at (`=`: it is done
// where the thing stands), what it is done to (all that is joined by `+`; `^`
// hands down what it is), what comes of it (`/`: any of them; `-` is true no
// more), and how great an art it is: 0 anybody's, 2 known in some countries, `2*`
// in one alone, 3 a secret of few and 4 of one. A tag with
// `~` is whom it is for, or when.
const WORKS_ = `
  // Silk.
  养     raised        =          leaf.silk                                worm                                                              1
  养     raised        silkworm   leaf.silk                                cocoon                                                            1
  缫     reeled        缫车       cocoon                                   yarn.gummed                                                          1
  煮     boiled_open   stove      cocoon.!tussah.!thorn                    floss                                                             1
  练     scoured       stove      yarn.silk.gummed.!tussah.!thorn             yarn.scoured.-gummed                                                  2
  练     scoured       stove      cloth.silk.tabby.!dyed.!waste                   cloth.white.dyed                                                  2
  染     dyed          dye        yarn.scoured.!dyed+^dyestuff              yarn.dyed                                                         2
  搓     twisted       纺车       yarn.silk.gummed.!tussah                    string.-gummed                                                       2
  搓     twisted       纺车       yarn.scoured.!dyed                        thread.-scoured                                                    1
  搓     twisted       纺车       leafmetal.gold+yarn.scoured.!dyed         goldthread                                                        3
  // Every other fibre.
  弹     bowed         绷弓       boll                                     wadding                                                           1
  绩     joined        纺车       stalk                                    yarn                                                              1
  纺     spun          纺车       combed                                   yarn                                                              1
  纺     spun          纺车       floss                                    yarn.waste                                                        1
  搓     twisted       纺车       stalk.hemp                               thread/rope                                                       1
  搓     twisted       纺车       coir                                     rope.coir                                                             1
  擀     rolled        mat        fleece                                   felt                                                              1
  结     knotted       shuttle    thread.hemp                              net                                                               1
  // Cloth.
  织     woven         loom       yarn.!gummed.!scoured                        cloth.tabby                                                       1
  织     woven         loom       yarn.wool                                rug                                                               2
  织     woven         loom       yarn.gummed.!tussah                         cloth.tabby.-gummed/cloth.gauze.-gummed                                 1
  织     woven         loom       yarn.gummed.tussah                          cloth.pongee.-gummed                                                 1
  织     woven         loom       yarn.gummed.!tussah.!thorn                  cloth.crepe.-gummed                                                  2
  织     woven         花机       yarn.gummed.!tussah.!thorn                  cloth.figured.-gummed                                                2
  织     woven         花机       yarn.scoured.dyed                         cloth.satin.-scoured/cloth.brocade.-scoured                         2
  织     woven         花机       yarn.scoured.dyed+goldthread              cloth.brocade.gilt.-scoured                                        3
  织     woven         loom       yarn.scoured.dyed                         cloth.tapestry.-scoured                                            3
  沤     steeped       dye        dyeplant                                 dyestuff                                                          1
  染     dyed          dye        cloth.tabby.!dyed.!wool.!waste+^dyestuff cloth.dyed                                                        1
  染     dyed          dye        cloth.gauze.!dyed+^dyestuff              cloth.dyed                                                        2
  染     dyed          dye        cloth.cotton.tabby.!dyed+^dyestuff.blue  cloth.flowered.dyed                                               2
  染     dyed          dye        cloth.cotton.tabby.!dyed+^dyestuff.blue+wax cloth.batik.dyed                                               3
  染     dyed          dye        cloth.silk.tabby.!dyed.!waste+^dyestuff         cloth.clamped.dyed.-tabby                                         3
  漂     bleached      盆         cloth.plant.tabby.!dyed                  cloth.white.dyed                                                  1
  绣     embroidered   绷子       cloth.satin/cloth.gauze.!dyed            cloth.embroidered.-satin.-gauze                                                 2
  涂      oiled         桶          cloth.hemp.tabby.!dyed+tungoil           oilcloth                                                          1
  涂     lacquered     桶         cloth.hemp.tabby.!dyed+lacquer           lacquercloth                                                      2
  // Cut and sewn.
  缝     sewn          剪刀       cloth.plant.tabby.!patterned             garment.shirt/garment.trousers/garment.skirt/curtain/quilt        1
  缝     sewn          剪刀       cloth.plant.tabby.!dyed                  headcloth/sack/wrapper/towel/apron/sock/pillow/satchel/belt       1
  缝     sewn          剪刀       cloth.hemp.tabby.!dyed                   garment.coarse.~poor/garment.mourning.~mourning/sail.~boat/tent.~camp  1
  缝     sewn          剪刀       cloth.wool                               garment.coarse.~poor                                              1
  缝     sewn          剪刀       cloth.cotton.tabby+wadding               garment.padded/quilt.padded                                       1
  缝     sewn          剪刀       cloth.silk.tabby+floss                   garment.padded/quilt                                              2
  缝     sewn          剪刀       cloth.patterned.plant                    garment.skirt/wrapper/curtain                                     2
  缝     sewn          剪刀       cloth.silk.tabby.!waste                  garment.robe/garment.skirt/garment.trousers/kerchief              2
  缝     sewn          剪刀       cloth.silk.tabby.dyed.!white             garment.bodice.~woman/garment.vest.~woman/garment.shawl.~woman    2
  缝     sewn          剪刀       cloth.silk.waste                         garment.robe/quilt                                                1
  缝     sewn          剪刀       cloth.pongee                             garment.robe                                                      1
  缝     sewn          剪刀       cloth.gauze                              garment.light/garment.skirt/kerchief/sock/curtain                 2
  缝     sewn          剪刀       cloth.gauze.black                        hat.~official                                                     2
  缝     sewn          剪刀       cloth.tabby.black                        hat.~man/hat.~scholar                                             1
  缝     sewn          剪刀       cloth.plant.white                        garment.robe.~scholar                                             1
  缝     sewn          剪刀       cloth.plant.tabby.yellow                 garment.robe.~monk                                                1
  缝     sewn          剪刀       cloth.plant.tabby.black                  garment.robe.~monk                                                1
  缝     sewn          剪刀       cloth.plant.tabby.blue.!patterned                   garment.robe.~daoist                                              1
  缝     sewn          剪刀       cloth.plant.tabby.red                    garment.robe.~soldier                                             1
  缝     sewn          剪刀       cloth.silk.tabby.red                     garment.robe.~official/veil.~bride                                2
  缝     sewn          剪刀       cloth.silk.tabby.purple                  garment.robe.~official                                            2
  缝     sewn          剪刀       cloth.figured                            garment.robe/garment.skirt                                        2
  缝     sewn          剪刀       cloth.satin                              garment.robe                                                      2
  缝     sewn          剪刀       cloth.brocade                            garment.robe/pouch/curtain                                        2
  缝     sewn          剪刀       cloth.brocade.yellow                     garment.robe.~king                                                3
  缝     sewn          剪刀       cloth.embroidered                        shoe/purse/curtain/toy/garment.stole.~bride/garment.robe.~court  2
  缝     sewn          剪刀       cloth.tabby.dyed.!white                  banner/streamer.~temple/banner.~inn                               1
  缝      sewn          剪刀         cloth.silk.tabby.!dyed.!waste+bamboo     fan                                                               2
  缝     sewn          剪刀       felt                                     hat/hat.brim/boot/tent.~steppe                                    1
  缝     sewn          剪刀       fur                                      garment.fur                                                       2
  裁     cut           剪刀       cloth.plant.tabby.!dyed                  scrap                                                             1
  缝     sewn          剪刀       scrap                                    garment.patched.~poor                                             1
  缝     sewn          剪刀       scrap+thread.hemp                        shoe                                                              1
  编     plaited       柴刀       rope.hemp                                shoe.rope                                                         1
  编     plaited       柴刀       rushes                                   raincape                                                          1
  写     written       writing_brush cloth.silk.tabby.!dyed.!waste         letter.~old                                                       3
  画     painted       writing_brush cloth.silk.tabby.!dyed.!waste         picture.~old                                                      3
  // Out of the rock.
  炼     smelted       forge      ore.!iron.!cinnabar.!calamine            ingot                                                             1
  炼     smelted       forge      ore.iron                                 ingot.pig                                                         1
  炼     roasted       forge      ore.cinnabar                             quicksilver                                                       2
  炼     smelted       =          ore.iron                                 slag                                                              1
  炼     smelted       =          ore.copper                               slag                                                              1
  搅     stirred       forge      ingot.pig                                ingot.wrought.-pig                                                1
  炼     fused         forge      ingot.wrought+ingot.pig                  ingot.steel.-wrought                                              2
  锻     forged        anvil      ingot.steel.!hundred                     ingot.hundred                                                     3
  熔     melted_together 坩埚     ingot.copper+ingot.tin                   ingot.bronze.-copper                                              1
  熔     melted_together 坩埚     ingot.copper+ore.calamine                ingot.brass.-copper                                               2
  熔     melted_together 坩埚     ingot.tin+ingot.lead                     ingot.pewter.-tin                                                 1
  铸     cast          模子       ingot.pig                                pot.-pig/cauldron.-pig/griddle.-pig/brazier.-pig/tool.plough.~farm.-pig 1
  铸     cast          模子       ingot.pig                                ox.~river.-pig                                                    3
  铸     cast          模子       ingot.bronze                             mirror/bell/censer/ding/handbell/coin                             1
  铸     cast          模子       ingot.bronze                             bronzedrum/instrument                                             3
  铸     cast          模子       ingot.brass                              kettle/candlestick/handwarmer/coin                                2
  铸     cast          模子       ingot.copper                             kettle/statue.~temple/seal.~official                              2
  铸     cast          模子       ingot.pewter                             tinware/lampstand/candlestick/flagon                                      1
  铸     cast          炉渣       ore.copper+ore.tin                       gui.~old/yi.~old/ewer.~old/bellset.~old/mirror.~old/coin.~old/knifemoney.~old/hookclasp.~old/weapon.dagger-axe.~old 1
  铸     cast          炉渣       ore.copper+ore.tin                       jue.~old/gu.~old/you.~old/jia.~old/he.~old                        1
  锻     forged        anvil      ingot.wrought                            tool.hoe.~farm/tool.sickle.~farm/tool.spade.~farm/tool.rake.~farm/tool.chopper/tool.axe/tool.hammer/tool.tongs 1
  锻     forged        anvil      ingot.wrought                            tool.anvil/tool.nail/tool.chain/tool.lock/tool.plate/tool.firetongs/tool.striker/tool.needle 1
  锻     forged        anvil      ingot.wrought                            tool.fishhook.~boat/tool.anchor.~boat/tool.stirrup.~steppe/tool.bit.~steppe/staff.~monk 1
  锻     forged        anvil      ingot.wrought                            weapon.lance/weapon.pike/weapon.arrowhead/weapon.caltrop/weapon.mace/weapon.whip/weapon.truncheon/armour/armour.plate/helmet 1
  锻     forged        anvil      ingot.wrought                            armour.mail                                                       3
  锻     forged        anvil      ingot.steel.!hundred                     tool.knife/tool.scissors/tool.razor/tool.saw/tool.chisel/tool.file 1
  锻     forged        anvil      ingot.steel                              weapon.sword                                                      1
  锻     forged        anvil      ingot.steel.!hundred                     weapon.sabre/weapon.glaive/weapon.dagger/weapon.halberd/weapon.greataxe 1
  锻     hammered      anvil      ingot.bronze                             gong/cymbals                                                      2
  打     hammered      anvil      ingot.silver                             jewel.hairpin/jewel.bracelet/jewel.earring/jewel.ring/dish/leafmetal/cup/bottle 2
  打     hammered      anvil      ingot.gold                               jewel.hairpin/jewel.bracelet/jewel.earring/jewel.ring/jewel.pendant/leafmetal/cup 2
  打     hammered      anvil      ingot.gold                               jewel.phoenix.~court/jewel.crown.~court/cup.~court                         3
  打     hammered      anvil      ingot.tin                                leafmetal                                                         1
  锈     rusted        =          ingot.wrought                            rust                                                              0
  // Grain and beans, pounded and ground.
  舂     pounded       mortar     paddy                                    grain                                                             0
  舂     hulled        mortar     paddy.rice                               bran                                                              0
  舂     pounded       mortar     grain.glutinous                          cake.pounded                                                      1
  磨     ground        mill       grain.wheat/grain.glutinous              flour                                                             0
  磨     ground        mill       grain.barley                             ration                                                            0
  磨     ground        mill       stalk.kudzu/root.lotus/pulse.mung        starch                                                            1
  泡     soaked        盆         pulse.soy/pulse.mung                     veg.sprout                                                        0
  泡     soaked        盆         grain.wheat                              malt                                                              1
  点     curdled       jar        pulse.soy                                curd                                                              1
  晒     dried         mat        curd.soy.!done                           curd.dried                                                        1
  冻     frozen        jar        curd.soy.!done                           curd.~winter.frozen                                               1
  // Cooked.
  蒸     steamed       蒸笼       flour.wheat                              bread.steamed                                                     0
  蒸     steamed       蒸笼       flour.wheat+^meat.!done                  bread.steamed/bread.steamed.pinched                               0
  蒸     steamed       蒸笼       flour.glutinous                          cake.steamed.~winter                                              0
  蒸     steamed       蒸笼       grain.broomcorn                          cake.steamed                                                      0
  蒸     steamed       蒸笼       flour.wheat+fruit.jujube.!done           cake.steamed.jujube                                               1
  煮     boiled        stove      grain.!wheat.!glutinous                  porridge                                                          0
  煮     boiled        stove      grain.rice/grain.millet                  meal                                                              0
  煮     boiled        stove      grain.rice+pulse                         porridge.beans/porridge.beans.~winter                             0
  煮     boiled        stove      flour.wheat                              noodles/noodles.soup/noodles.short/noodles.~summer                0
  煮     boiled        stove      flour.wheat+^meat.!done                  dumpling/dumpling.pinched                                         0
  煮     boiled        stove      flour.glutinous                          ball/ball.~spring                                                 0
  煮     boiled        stove      grain.glutinous+wrap                     zongzi.~summer                                                    0
  煮     boiled        stove      veg.!done                                soup                                                              0
  煮     boiled        stove      root                                     soup                                                              0
  煮     boiled        stove      meat.!done                               soup                                                              0
  煮     boiled        stove      meat.pork.!done                          meat.boiled                                                       0
  烤     roasted       stove      meat.!done                               meat.roast/meat.roast.skewered                                    0
  炒     parched       stove      grain.rice                               ration.parched                                                    0
  炒     parched       stove      grain.wheat                              ration.parched                                                    0
  炒     parched       stove      grain.millet                             ration                                                            0
  晒     dried         mat        meal.rice                                ration                                                            0
  炸     fried         stove      flour.wheat+oil                          snack/snack.twisted/snack.~spring                                 0
  烙     baked         鏊子       flour.wheat                              bread.baked/bread.baked.~spring                                   0
  烙     baked         鏊子       flour.wheat+seed.sesame                  bread.baked.sesame/bread.baked.sesame.big                         1
  烙     baked         鏊子       flour.wheat+sugar                        bread.baked.sweet/cake.moon.~autumn                               1
  // Meat, fish and milk.
  宰     butchered     砧板       animal                                   meat                                                              1
  宰     butchered     砧板       animal.mutton                            offal.head                                                        1
  宰     butchered     砧板       animal.pork                              offal.foot                                                        1
  宰     cleaned       砧板       catch                                    fish                                                              0
  切     chopped       砧板       meat.pork.!done                          meat.minced                                                       1
  切     sliced        砧板       fish.!done                               fish.raw                                                          1
  腌     salted        瓮         meat.!done+salt                          meat.salted/meat.salted.~winter                                   1
  腌     salted        瓮         meat.pork.!done+salt                     meat.salted.leg                                                   2
  腌     salted        瓮         fish.!done+salt                          fish.salted/fish.salted.pressed                                   1
  腌     salted        瓮         egg.duck.!done+salt                      egg.salted                                                        1
  腌     limed         瓮         egg.duck.!done                           egg.limed                                                         2
  腌     salted        瓮         veg.!done.!wildveg+salt                  pickle/pickle.sour                                                1
  腌     steeped       酱缸       veg.!done.!wildveg+sauce.soy             pickle.sauced                                                     1
  晒     dried         mat        meat.!done                               meat.dried                                                        1
  晒     dried         mat        fish.!done                               fish.dried/fish.dried.split.~boat                                 0
  晒     dried         mat        shrimp.!done                                   shrimp.dried                                                      0
  晒     dried         mat        veg.!done                                veg.dried                                                         0
  晒     dried         mat        spice.ginger.!done                       spice.dried                                                       0
  晒     dried         mat        noodles.!done.!soup.!short.!~summer                            noodles.dried                                                     1
  晒     dried         mat        fruit.drying.!done                       fruit.dried                                                       0
  熏     smoked        stove      fruit.plum.!done                         fruit.smoked                                                      1
  渍     steeped       罐子       fruit.sweet.!done+honey                  fruit.honeyed                                                     2
  发酵   fermented     酱缸       pulse.soy+salt                           sauce/soysauce/beans.black                                        1
  发酵   fermented     酱缸       flour.wheat+salt                         sauce                                                             1
  发酵   fermented     酱缸       meat.!done+salt                          sauce                                                             1
  发酵   fermented     酱缸       shrimp+salt                              sauce.shrimp                                                      1
  发酵   fermented     酱缸       crab+salt                                sauce.crab                                                        1
  发酵   fermented     瓮         curd.soy.!done+salt                      curd.fermented                                                    2
  发酵   soured        瓮         milk                                     dairy                                                             0
  发酵   moulded       mat        grain.wheat                              starter                                                           1
  搅     churned       瓮         dairy.!pressed.!skin                     butter/drink.churned                                                    1
  熬     simmered      stove      milk                                     dairy.skin                                                        0
  点     curdled       jar        milk                                     dairy.pressed                                                     1
  // Salt, sweet, sour and oil.
  熬     boiled_down   stove      brine                                    salt                                                              1
  榨     pressed       榨         cane                                     juice                                                             1
  熬     boiled_down   stove      juice                                    sugar.brown                                                       1
  熬     refined       stove      sugar.brown                              sugar.white.-brown/sugar.rock.-brown                              3
  熬     boiled_down   stove      malt+grain.glutinous                     sugar.malt                                                        1
  榨     pressed       榨         seed.sesame/pulse.soy                    oil                                                               1
  熬     rendered      stove      meat.pork.!done                          fat                                                               0
  酿     soured        瓮         wine.mash                                vinegar.-mash                                                     1
  // Wine: the mash, what is drawn or pressed from it, and what is made of that.
  酿     brewed        瓮         brewing+starter                          wine.mash/wine.cloudy                                             1
  酿     brewed_in_days 瓮        brewing+starter                          wine.quick.~summer                                                1
  酿     brewed        瓮         brewing+malt                             wine.malted                                                       1
  酿     brewed        瓮         brewing+starter+^flower                  wine.~autumn                                                      1
  酿     brewed        瓮         honey+starter                            wine.mead                                                         2
  酿     brewed        瓮         fruit.sweet.!done                        wine.fruity                                                       1
  酿     fermented     瓮         maremilk                                 wine.mare.~steppe                                                 1
  酿     brewed_again  瓮         wine.!done.!ownwine+brewing              wine.strong                                                       2
  酿     raised        瓮         starter.!mother+brewing                  starter.mother                                                    2
  发酵   moulded       mat        grain.rice                               starter                                                           1
  压     pressed       榨         wine.mash                                wine.-mash/lees.-mash                                             1
  澄     settled       瓮         wine.!done.!ownwine                      wine.clear                                                        1
  藏     laid_down     vat        wine.!done.!ownwine                      wine.aged                                                         2
  馏     distilled     甑         lees+wine.!done.!ownwine                 wine.distilled                                                    3
  浸     steeped       瓮         wine.!done.!ownwine+^veg.poria.!done     wine.steeped                                                      2
  浸     steeped       瓮         wine.!done.!ownwine+^spice.pepper.!done  wine.steeped/wine.steeped.~spring                                 1
  // Tea, and what else is drunk.
  焙     dried         茶焙       tea.bud                                  tea.leaf.-bud                                                     1
  蒸     steamed_and_pressed 甑   tea.leaf                                 tea.cake.-leaf/tea.brick.~steppe.-leaf                            1
  蒸     steamed_and_pressed 甑   tea.leaf                                 tea.cake.waxed.-leaf                                              2
  蒸     steamed_and_pressed 甑   tea.leaf                                 tea.cake.dragon.~court.-leaf                                      3
  碾     ground        碾         tea.cake.!waxed.!dragon                  tea.powder.-cake                                                  1
  点     whisked       汤瓶       tea.powder                               drink.whisked.-powder                                             1
  擂     pounded       mortar     tea.leaf+seed.sesame                     drink.pounded.~winter.-leaf                                       1
  煮     boiled        stove      tea.brick+butter                         drink.buttered.-brick                                             1
  磨     ground        mill       pulse.soy                                drink                                                             0
  点     curdled       jar        drink.soy                                curd                                                              1
  煮     boiled        stove      grain.rice                               drink                                                             0
  煮     boiled        stove      water                                    drink.plain                                                       0
  调     stirred       罐子       honey                                    drink.sweetened                                                   0
  酿     brewed        瓮         fruit.grape.!done                        wine                                                              1
  // Of wood: what each is good for. The fine woods are for those who know them.
  锯     sawn          saw        wood                                     timber                                                            1
  锯     joined        saw        wood.common                              furniture.table/furniture.stool/furniture.chair/furniture.bed/furniture.shelf/furniture.cabinet/furniture.chest 1
  锯     joined        saw        wood.camphor                             furniture.chest/furniture.cabinet/box                             1
  锯     joined        saw        wood.fine                                furniture.table/furniture.chair/furniture.cabinet/furniture.square/furniture.desk.~scholar/furniture.armchair/furniture.couch/furniture.stand/furniture.screen/furniture.bookcase.~scholar 2
  锯     joined        saw        wood.cypress/wood.juniper                furniture.offering.~temple/tablet.~temple                         1
  涂     sealed_with_lacquer 桶   wood.cypress+lacquer                     coffin                                                            1
  锯     joined        saw        wood.elm                                 furniture.folding/furniture.square/furniture.couch/furniture.screen 1
  锯     hooped        saw        wood.fir/wood.pine                       tub/tub.chamber                                                   1
  锯     sawn          saw        wood.birch/wood.zelkova                  comb/box/tray/clogs/abacus/spoon                                  1
  锯     joined        saw        wood.elm/wood.oak                        cart.wheel/cart.ox/cart.barrow                                    1
  锯     joined        saw        wood.fir/wood.nanmu                      cart.sedan                                                        2
  锯     sawn          saw        wood.fir/wood.oak                        boatgear.oar/boatgear.scull/boatgear.rudder/boatgear.mast         1
  锯     sawn          saw        wood.oak                                 weapon.club/pole                                                  1
  锯     sawn          saw        wood.pine/wood.cypress                   signboard                                                         0
  造     built         saw        wood.fir+tungoil                         boat/boat.fishing                                                 1
  造     built         saw        wood.camphor+tungoil                     boat/boat.tower                                                   2
  造     built         saw        wood.nanmu+tungoil                       boat.painted                                                      2
  造     built         saw        wood.oak+string                          weapon.crossbow                                                   2
  造     built         saw        wood.tone+string                         music.qin/music.zheng/music.pipa                                  2
  雕     carved        chisel     wood.camphor                             toy.puppet/music.woodfish.~temple                                 1
  雕     carved        chisel     wood.sandalwood                          music.clapper                                                     1
  涂     lacquered     桶         wood.common+lacquer                      lacquerware/lacquerware.box/lacquerware.tray                      2
  涂     lacquered     桶         wood.common+lacquer+ore.cinnabar         lacquerware.red                                                   2
  雕      carved        chisel     lacquerware.red.!carved                  lacquerware.carved                                                3
  // Of bamboo, reed and twigs.
  编     plaited       柴刀       bamboo                                   basket.crate/basket.hand/basket.rice/mat.bamboo/blind/bolster.~summer/hat.conical/cage 1
  编     plaited       柴刀       bamboo+wrap                              hat.leaf                                                          1
  编     plaited       柴刀       osier                                    basket.wicker                                                     1
  编     plaited       柴刀       reed                                     mat.reed                                                          0
  编     plaited       柴刀       straw                                    mat                                                               0
  削      whittled      柴刀         rattan                                   staff.wood                                                        1
  削      whittled      柴刀         bamboo                                   music.flute/music.xiao/weapon.shaft/finecomb/tally/pole.punt/chopsticks/teawhisk.~tea 1
  扎      bound         柴刀         bamboo+rope                              raft                                                              1
  造      built         saw        bamboo+veg.gourd.!done                   music.sheng                                                       2
  编      plaited       柴刀         bamboo                                   fan.bamboo                                                        1
  // Hides: tanned, stitched, stretched and boiled.
  剥      flayed        砧板         animal.beef                              hide.ox.-beef                                                     1
  剥      flayed        砧板         animal.mutton                            hide.sheep.-mutton                                                1
  剥      flayed        砧板         animal.venison                           hide.deer.-venison                                                1
  剥      flayed        砧板         animal.hare                              hide.harehair.-hare                                               1
  宰     butchered     砧板       animal.beef                              horn.-beef/sinew.-beef                                            1
  烧      burnt         kiln       boulder                                  lime                                                              1
  浸      limed_and_scraped 盆          hide.!harehair+lime                      dehaired.-ox.-sheep.-deer                                         1
  鞣      tanned        盆          dehaired+drug.mirabilite                 leather                                                           1
  熬      boiled_down   stove      hide.ox                                  glue.-ox                                                          1
  纳      stitched      剪刀         leather                                  belt.leather/bridle/sheath/quiver/toy.ball                        1
  编      plaited       剪刀         leather                                  whip                                                              1
  纳      stitched      剪刀         leather+wax                              boot.leather                                                      1
  纳      stitched      剪刀         leather+oil                              bag                                                               1
  纳      stitched      剪刀         leather+wood.common+felt                 saddle                                                            1
  纳      stitched      剪刀         leather+wood.common                      furniture.trunk                                                   1
  缝     sewn          剪刀       fur                                      hat.fur                                                           1
  蒙      covered_with_hide saw        hide.ox+wood.common                      drum.-ox                                                          1
  造      built         saw        bamboo+horn+sinew+glue+wood.mulberrywood weapon.bow                                                        2
  扎     bound         柴刀       feather+bamboo                           fan.feather                                                       1
  // Paper: beaten in water, dipped on a screen of bamboo, and what is done with it.
  抄     dipped        竹帘       bark                                     paper.bark                                                        1
  抄     dipped        竹帘       bamboo                                   paper.bamboo                                                      1
  抄     dipped        竹帘       straw                                    paper.straw                                                       1
  抄     dipped        竹帘       stalk.hemp                               paper                                                             1
  涂     oiled         桶         paper.bark+tungoil                       oilpaper.-bark                                                    1
  染     dyed          dye        paper.bark+^dyestuff                     notepaper.-bark                                                   2
  洒      sprinkled     writing_brush notepaper.red.!goldflecked.!printed+leafmetal.gold+glue notepaper.goldflecked                                             3
  剪     cut           剪刀       paper.bark                               papercut.-bark                                                    1
  剪     cut           剪刀       paper.bamboo/paper.straw                 papermoney.~temple                                                0
  糊      pasted        柴刀         bamboo+paper.!straw                      lantern/fan.folding/toy.kite.~spring                              1
  糊     pasted        柴刀       bamboo+oilpaper                          umbrella                                                          1
  烧     burnt         kiln       wood.pine                                soot.-pine                                                        1
  压     pressed       模子       soot+glue                                ink                                                               1
  扎      bound         柴刀         fleece.wool+bamboo+glue                  brush                                                             1
  扎      bound         柴刀         hide.harehair+bamboo+glue                brush                                                             1
  凿     hewn          chisel     boulder                                  inkstone                                                          1
  雕      carved        chisel     wood.catalpa+book.hand                   printblock                                                        1
  写     written       writing_brush paper.!straw+ink                      writing.letter/writing.contract/writing.accounts/writing.prescription/writing.notice/writing.official.~official 1
  写     written       writing_brush paper.!straw+ink                      book.hand/scripture.~temple/talisman.~daoist/model.~scholar/scroll.~scholar 1
  写     written       writing_brush bamboo+ink                            slips.~old                                                        1
  画     painted       writing_brush paper.bark+ink                        painting/writing.map                                              2
  印     printed       印版       paper.!straw+ink                         book/almanac/doorgod.~spring                                      1
  // Stone, cut and carved; jade, which only sand will cut.
  凿     hewn          chisel     boulder                                  stone.stele/stone.lion/stone.statue/stone.seat/stone.slab         1
  凿     hewn          chisel     boulder                                  stone.sutra.~temple/stone.chime.~temple/gamestones/needlestone    2
  叠     piled         =          boulder                                  stone.rockery                                                     0
  琢      cut_with_wet_sand 解玉砂        jade                                     jadeware.pendant/jadeware.ring/jadeware.hairpin/jadeware.sceptre  2
  琢      cut_with_wet_sand 解玉砂        jade                                     jadeware.disc.~court/jadeware.tablet.~court/jadeware.royalseal.~king 3
  琢      cut_with_wet_sand 解玉砂        jade                                     jadeware.disc.~old/jadeware.tube.~old/jadeware.crescent.~old/jadeware.gap.~old 1
  琢      cut_with_wet_sand 解玉砂        crystal                                  rosary.~temple                                                    2
  取     taken         砧板       oyster                                   pearl                                                             1
  串      strung        剪刀         pearl+thread.silk                        necklace.~court/curtain.pearl                                     2
  削     whittled      柴刀       bamboo                                   courttablet.~official                                             1
  炼      burnt_out_of_the_stone forge      sulphurstone+coalstone                   sulphur                                                           1
  // Medicine: sliced, ground, rolled, boiled and spread.
  铡     sliced        砧板       drug.rooted/drug.bark                    slices                                                            1
  研      ground        mortar     drug.!unground                           drugpowder                                                        1
  研     pounded       mortar     drug.mugwort                             moxa.-mugwort                                                     1
  合     rolled_with_honey mortar drugpowder+honey                         pill                                                              1
  合     rolled_with_wax mortar   drugpowder+wax                           pill.waxed                                                        2
  煎     boiled        药罐       slices+water                             decoction                                                         0
  炒      roasted       stove      ingot.lead.!tin+vinegar+sulphur+saltpetre pigment.minium.-lead                                              1
  熬      boiled_down   stove      drugpowder+oil+pigment.minium            plaster                                                           1
  炼     fired_for_days 坩埚      quicksilver+ore.cinnabar                 elixir.~daoist                                                    3
  // Colours for the face and for the brush.
  炼      sublimed      罐子         quicksilver+sulphur                      pigment.vermilion                                                 2
  蚀     whitened_over_vinegar 甑 ingot.lead+vinegar                       cosmetic.ceruse.~woman.-lead                                      2
  浸      soaked        盆          floss+safflowers+fruit.plum.smoked       cosmetic.rouge.~woman                                             2
  熬      melted_with_wax stove      wax+oil+dyestuff.purple                  cosmetic.lipsalve.~woman                                          1
  // Papers of every kind, books, and what is on a desk.
  写     written       writing_brush paper.!straw+ink                      book.medical/book.herbal/book.war.~soldier/book.chess/book.genealogy/book.register.~official 1
  写     written       writing_brush paper.!straw+ink                      writing.fielddeed/writing.housedeed/writing.marriage/writing.pawn/writing.plaint.~official/writing.pass.~soldier/writing.dispatch.~soldier 1
  写     written       writing_brush paper.!straw+ink                      writing.edict.~court/writing.memorial.~official/writing.patent.~official/writing.memo.~official/writing.ordination.~monk/writing.exam.~scholar 1
  写     written       writing_brush paper.!straw+ink                      card.name/card.greeting/card.betrothal/scroll.hanging                1
  写     written       writing_brush notepaper.red+ink                     couplet.~spring                                                   1
  印      printed       印版         paper.!straw+ink                         writing.saltpermit/writing.teapermit/writing.proclamation/writing.gazette.~official/playingcards 1
  印      printed       印版         paper.bark+ink                           papernote.-bark                                                   1
  印     printed       印版       paper.!straw+ink                         book.academy.~scholar                                             2
  印      printed       印版         notepaper.!goldflecked.!printed+ink      notepaper.printed                                                 2
  拓     rubbed        stele      paper.bark+ink                           rubbing.-bark                                                     1
  涂     waxed         stove      paper.bark+wax                           waxpaper.-bark                                                    1
  裁     cut           剪刀       paper.bark                               fanleaf.-bark                                                     1
  缝     sewn          剪刀       cloth.plant.tabby.blue.!patterned        bookwrap                                                          1
  锯     sawn          saw        wood.sandalwood/wood.birch               penrack/straightedge                                              1
  凿     hewn          chisel     boulder                                  paperweight                                                       1
  调      stirred       罐子         pigment.vermilion+oil+drug.mugwort       sealpaste.-vermilion                                              1
  // Silk by the name of its shade.
  染     dyed          dye        cloth.silk.tabby.!dyed.!waste+safflowers+fruit.plum.smoked cloth.crimson.dyed.-tabby/cloth.pink.dyed.-tabby 2
  染     dyed          dye        cloth.silk.tabby.!dyed.!waste+smokewood  cloth.golden.dyed.-tabby                                          2
  染     dyed          dye        cloth.silk.tabby.!dyed.!waste+pagodabuds+dyestuff.blue cloth.officialgreen.dyed.-tabby                      2
  染     dyed          dye        cloth.silk.tabby.!dyed.!waste+dyestuff.blue cloth.moonwhite.dyed.-tabby/cloth.skyblue.dyed.-tabby            2
  染     dyed          dye        cloth.silk.tabby.!dyed.!waste+dyestuff.blue+sappanwood cloth.darkblue.dyed.-tabby                          2
  染      dyed          dye        cloth.silk.tabby.!dyed.!waste+dyestuff.blue+smokewood+bayberrybark cloth.deepblack.dyed.-tabby                                       2
  染      dyed          dye        cloth.silk.tabby.!dyed.!waste+thornwood  cloth.thornyellow.dyed.~court.-tabby                              2
  染      dyed          dye        cloth.hemp.tabby.!dyed+dyestuff.black    cloth.inkblack.dyed.-tabby                                        1
  // More for the healer.
  宰     taken         砧板       animal.pork                              drug.gall.-pork                                                   1
  切     cut           砧板       root.lotus                               drug.lotusnode.-lotus                                             1
  削     scraped       柴刀       bamboo                                   drug.bambooscrape                                                 1
  熬     boiled_down   stove      wood.camphor                             drug.camphorcake.-camphor                                         1
  // (No book in the evidence tells what is in it: this recipe is a judgement of ours.)
  合      mixed         mortar     drug.dragonbone+drug.bletilla            woundpowder.-dragonbone                                           2
  烧     spoiled_in_the_fire kiln blank.!porcelain                         shardheap                                                         0
  // What the work is done with.
  锯      sawn          saw        wood.common                              machine.potwheel/machine.reel/machine.wheel/machine.loom/machine.bow/machine.hoop/machine.shuttle/machine.rack/machine.press/machine.bellows/machine.board/machine.granary/machine.ladle 1
  锯      sawn          saw        wood.common                              machine.drawloom                                                  2
  编      plaited       柴刀         bamboo                                   basket.steamer/basket.sieve/basket.fan/basket.strainer/basket.incense/basket.drier.~tea 1
  凿     hewn          chisel     boulder                                  stone.mill/stone.mortar/stone.roller                                     1
  // Of clay: thrown, glazed and fired. Each of the great wares is an art of its own,
  // known in some countries and not in others.
  拉     thrown        potwheel   clay                                     blank                                                             1
  烧      glazed_and_fired kiln       blank.!porcelain+glaze.ash               crock.vat/crock.urn/crock.sauce/crock.dye/crock.jar/crock.tan/crock.winejar/crock.teapot/crock.teabowl/crock.pourer/flagon 1
  烧      fired         kiln       blank.!porcelain                         crock.bowl/crock.steamer                                          1
  烧      moulded_and_fired kiln       clay.!porcelain                          crucible/mould                                                    1
  烧     fired         kiln       clay.!porcelain+sand                     crock.pot                                                         1
  烧      fired         kiln       blank.!porcelain                         crock.basin/crock.plate/crock.medicine/crock.lamp/crock.moneybox/crock.ou/crock.chamber/crock.flowerpot/crock.heap/crock.almsbowl.~monk 1
  烧      moulded_and_fired kiln       clay.!porcelain                          brick/rooftile/figure.~old                                        1
  烧      shaped_and_fired kiln       clay.!porcelain                          ocarina/inkstone.fired.~scholar                                   2
  捏      modelled_and_painted writing_brush clay.!porcelain+pigment                  clayfigure.~child/clayfigure.~autumn                              1
  塑      modelled      =          clay.!porcelain+leafmetal.gold+glue      clayfigure.gilded.~temple                                         2
  调     stirred       jar        clay.!porcelain+veg.fern.!done           glaze.ash                                                         1
  调     stirred       jar        clay.porcelain+wrap                      glaze.white                                                       1
  // (That iron makes it green is general knowledge: the evidence does not know the glaze.)
  调      stirred       jar        clay.porcelain+veg.fern.!done+ore.iron   glaze.celadon                                                     1
  烧     fired         kiln       blank.porcelain+glaze.celadon            chinaware.celadon/crock.bowl.celadon/crock.plate.celadon/crock.vase.celadon/crock.bottle.celadon/crock.teabowl.celadon/crock.phial.~monk 2*
  烧     fired         kiln       blank.porcelain+glaze.white              chinaware.whiteware/crock.bowl.whiteware/crock.plate.whiteware/crock.vase.whiteware/crock.bottle.whiteware/crock.teabowl.whiteware/crock.powderbox.~woman/crock.waterpot.~scholar 2*
  烧     fired         kiln       blank.porcelain+glaze.white+pigment.cobalt      chinaware.bluewhite/crock.bowl.bluewhite/crock.plate.bluewhite/crock.vase.bluewhite/crock.bottle.bluewhite/crock.teabowl.bluewhite 4
  烧     fired         kiln       blank.!porcelain+glaze.ash+ore.iron      chinaware.jian/crock.bowl.jian/crock.teabowl.jian/crock.vase.jian 2*
  烧     fired         kiln       blank.!porcelain+glaze.ash+ore.copper    chinaware.jun/crock.bowl.jun/crock.vase.jun/crock.flowerpot.jun   2*
  烧     crackled_in_the_fire kiln blank.porcelain+glaze.celadon+glaze.ash chinaware.ge/crock.vase.ge/crock.plate.ge                         3
  烧     fired         kiln       blank.porcelain+glaze.celadon chinaware.ru.~court/crock.vase.ru.~court                      3
  烧      burnt         kiln       wood.common                              fuel                                                              1
  砌     built         =          clay.!porcelain                          hearth/furnace/kiln/kang                                                    0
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
// Under each domain: key:word*character on the map, reading, name, what must
// be true of a thing for it to be called so, and what it is like. The key is the
// word where none is given, and the character its last. The words, readings and
// senses are those of the evidence; the one that is not is in cedict.js: 粟.
const WORDS_ = `
  == cloth
  // Silk, from the worm to the thread.
  silkworm:蚕     cán            silkworms                    worm                               blocks
  野蚕             yěcán          wild_silkworms               worm.tussah                        blocks
  cocoon:蚕茧      cánjiǎn        cocoons                      cocoon                             blocks
  silk:丝         sī             silk                         yarn.silk                          blocks
  柞蚕丝            zuòcánsī       tussah_silk                  yarn.silk.tussah                   blocks
  柘丝*柘           zhèsī          thorn-fed_silk               yarn.silk.thorn                    blocks
  生丝             shēngsī        raw_silk                     yarn.silk.gummed                      blocks
  熟丝             shúsī          boiled_silk                  yarn.silk.scoured                   blocks
  丝绵             sīmián         silk_floss                   floss.silk                         -
  // Other fibres.
  羊毛             yángmáo        wool                         fleece                             -
  棉絮             miánxù         cotton_wadding               wadding.cotton                     -
  绒线*绒           róngxiàn       woollen_yarn                 yarn.wool                          -
  棉纱             miánshā        cotton_yarn                  yarn.cotton                        -
  缕              lǚ             yarn                         yarn                               -
  麻线             máxiàn         hemp_thread                  thread.hemp                        -
  丝线             sīxiàn         silk_thread                  thread.silk                        -
  金线             jīnxiàn        gold_thread                  goldthread                         -
  琴弦             qínxián        zither_string                string.silk                        -
  麻绳             máshéng        hemp_rope                    rope.hemp                          -
  棕绳             zōngshéng      palm_rope                    rope.coir                          -
  // Cloth, by its fibre, weave and dye.
  cloth:布        bù             cloth                        cloth.plant                        blocks
  麻布             mábù           hemp_cloth                   cloth.hemp                         blocks
  夏布*夏           xiàbù          ramie_cloth                  cloth.ramie                        blocks
  葛布*葛           gébù           kudzu_cloth                  cloth.kudzu                        blocks
  蕉布*蕉           jiāobù         banana-fibre_cloth           cloth.banana                       blocks
  棉布*棉           miánbù         cotton_cloth                 cloth.cotton                       blocks
  白布*白           báibù          plain_white_cloth            cloth.plant.white                  blocks
  花布*花           huābù          patterned_cloth              cloth.flowered                     blocks
  蜡染*蜡           làrǎn          batik                        cloth.batik                        blocks
  褐              hè             coarse_woollen_cloth         cloth.wool                         blocks
  satin:绸        chóu           light_silk                   cloth.silk                         blocks
  绵绸             miánchóu       rough_silk_of_waste_floss    cloth.silk.waste                   blocks
  绢              juàn           plain_silk                   cloth.silk.tabby                   blocks
  练              liàn           white_silk                   cloth.silk.tabby.white             blocks
  罗              luó            silk_gauze                   cloth.silk.gauze                   blocks
  绉纱*绉           zhòushā        crepe                        cloth.silk.crepe                   blocks
  绫              líng           damask                       cloth.silk.figured                 blocks
  缎              duàn           satin                        cloth.silk.satin                   blocks
  锦              jǐn            brocade                      cloth.silk.brocade                 blocks
  织金锦*金          zhījīnjǐn      gold_brocade                 cloth.silk.brocade.gilt            blocks
  缂丝*缂           kèsī           silk_tapestry                cloth.silk.tapestry                blocks
  夹缬             jiáxié         clamp-dyed_silk              cloth.silk.clamped                 blocks
  刺绣             cìxiù          embroidery                   cloth.silk.embroidered             blocks
  毡              zhān           felt                         felt                               blocks
  毯子*毯           tǎnzi          blanket                      rug                                -
  油布             yóubù          oiled_cloth                  oilcloth                           blocks
  漆布*漆           qībù           varnished_cloth              lacquercloth                       blocks
  布头             bùtóu          scraps_of_cloth              scrap                              -
  // Dyes.
  蓝靛             lándiàn        indigo                       dyestuff.blue                      blocks
  // What is worn.
  布衫             bùshān         cloth_shirt                  garment.shirt                      -
  白衣             báiyī          white_clothes                garment.shirt.white                -
  麻衣             máyī           hemp_shirt                   garment.shirt.hemp                 -
  短褐             duǎnhé         short_coat_of_coarse_cloth   garment.coarse                     -
  丧服*丧           sāngfú         mourning_clothes             garment.mourning                   -
  棉袄             mián'ǎo        padded_cotton_jacket         garment.padded.cotton              -
  绵衣             miányī         coat_padded_with_floss       garment.padded.silk                -
  百衲衣*衲          bǎinàyī        garment_of_patches           garment.patched                    -
  裙              qún            skirt                        garment.skirt                      -
  罗裙             luóqún         gauze_skirt                  garment.skirt.gauze                -
  石榴裙*榴          shíliúqún      pomegranate-red_skirt        garment.skirt.silk.red             -
  裤              kù             trousers                     garment.trousers                   -
  纨绔             wánkù          silk_trousers                garment.trousers.silk              -
  罗衣             luóyī          gauze_dress                  garment.light                      -
  袍              páo            gown                         garment.robe                       -
  龙袍*龙           lóngpáo        dragon_robe                  garment.robe.~king                 -
  蟒袍*蟒           mǎngpáo        robe_of_the_high_court       garment.robe.~court                -
  锦袍             jǐnpáo         brocade_gown                 garment.robe.brocade               -
  襕衫*襕           lánshān        scholar's_white_gown         garment.robe.~scholar              -
  袈裟*袈           jiāshā         monk's_robe                  garment.robe.~monk                 -
  直裰             zhíduō         plain_black_robe             garment.robe.~monk.black           -
  道袍             dàopáo         Daoist_robe                  garment.robe.~daoist               -
  战袍             zhànpáo        battle_robe                  garment.robe.~soldier              -
  公服             gōngfú         court_robe                   garment.robe.~official             -
  抹胸             mòxiōng        bodice                       garment.bodice                     -
  比甲*比           bǐjiǎ          long_sleeveless_jacket       garment.vest                       -
  披帛*披           pībó           long_silk_scarf              garment.shawl                      -
  霞帔             xiápèi         bride's_embroidered_stole    garment.stole                      -
  裘              qiú            fur_coat                     garment.fur                        -
  蓑衣*蓑           suōyī          rush_raincoat                raincape                           -
  头巾             tóujīn         head_cloth                   headcloth                          -
  幞头*幞           fútóu          black_head_cloth             hat.~man                           -
  幅巾             fújīn          scholar's_cap                hat.~scholar                       -
  乌纱帽*纱          wūshāmào       official's_black_gauze_hat   hat.~official                      -
  毡帽             zhānmào        felt_hat                     hat.wool                           -
  毡笠             zhānlì         broad_felt_hat               hat.wool.brim                      -
  盖头*盖           gàitóu         bride's_veil                 veil                               -
  腰带             yāodài         belt                         belt                               -
  布袜             bùwà           cloth_socks                  sock                               -
  罗袜             luówà          gauze_socks                  sock.gauze                         -
  布鞋             bùxié          cloth_shoes                  shoe                               -
  麻鞋             máxié          hemp_shoes                   shoe.rope                          -
  绣鞋             xiùxié         embroidered_shoes            shoe.embroidered                   -
  毡靴               zhānxuē        felt_boots                   boot.wool                          -
  // What is carried, and what is hung.
  手巾             shǒujīn        hand_towel                   towel                              -
  手帕             shǒupà         handkerchief                 kerchief                           -
  罗帕             luópà          gauze_kerchief               kerchief.gauze                     -
  围裙             wéiqún         apron                        apron                              -
  布袋             bùdài          cloth_sack                   sack                               -
  包袱             bāofu          wrapping_cloth               wrapper                            -
  褡裢*褡           dālian         double_pouch                 satchel                            -
  荷包*荷           hébāo          embroidered_purse            purse                              -
  锦囊             jǐnnáng        brocade_bag                  pouch                              -
  绣球               xiùqiú         embroidered_ball             toy.embroidered                    -
  纨扇               wánshàn        round_silk_fan               fan.silk                           -
  被子*被           bèizi          quilt                        quilt                              -
  棉被             miánbèi        cotton_quilt                 quilt.padded.cotton                -
  枕头*枕           zhěntou        pillow                       pillow                             -
  门帘             ménlián        door_curtain                 curtain                            -
  纱帐             shāzhàng       gauze_bed_curtain            curtain.gauze                      -
  锦帐             jǐnzhàng       brocade_curtain              curtain.brocade                    -
  绣帘             xiùlián        embroidered_curtain          curtain.embroidered                -
  banner:旗       qí             flag                         banner                             blocks
  酒旗             jiǔqí          wine_flag                    banner.~inn                        blocks
  幡              fān            temple_banner                streamer                           blocks
  布帆             bùfān          cloth_sail                   sail                               blocks
  tent:帐篷        zhàngpeng      tent                         tent                               blocks
  穹庐             qiónglú        felt_yurt                    tent.wool                          blocks
  net:渔网         yúwǎng         fishing_net                  net                                -
  帛书*帛           bóshū          writing_on_silk              letter                             -
  帛画             bóhuà          painting_on_silk             picture                            -
  // What cloth is made with.
  缫车*缫           sāochē         silk_reel                    machine.reel                       blocks
  纺车*纺           fǎngchē        spinning_wheel               machine.wheel                      blocks
  loom:织机        zhījī          loom                         machine.loom                       blocks
  花机             huājī          drawloom                     machine.drawloom                   blocks
  绷弓             bēnggōng       cotton_bow                   machine.bow                        -
  绷子*绷           bēngzi         embroidery_frame             machine.hoop                       -
  shuttle:梭      suō            shuttle                      machine.shuttle                    -
  衣架             yījià          clothes_rack                 machine.rack                       blocks
  熏笼             xūnlóng        scenting_basket              basket.incense                     blocks
  dye:染缸*染       rǎngāng        dye_vat                      crock.dye                          blocks
  剪刀*剪           jiǎndāo        scissors                     tool.scissors                      -
  针              zhēn           needle                       tool.needle                        -
  == metal
  // Out of the furnace.
  生铁             shēngtiě       pig_iron                     ingot.iron.pig                     blocks
  熟铁             shútiě         wrought_iron                 ingot.iron.wrought                 blocks
  钢              gāng           steel                        ingot.iron.steel                   blocks
  百炼钢*炼          bǎiliàngāng    hundredfold_steel            ingot.iron.steel.hundred           blocks
  红铜             hóngtóng       copper                       ingot.copper                       blocks
  青铜             qīngtóng       bronze                       ingot.bronze                       blocks
  黄铜             huángtóng      brass                        ingot.brass                        blocks
  锡              xī             tin                          ingot.tin                          blocks
  铅              qiān           lead                         ingot.lead                         blocks
  锡镴             xīlà           pewter                       ingot.pewter                       blocks
  银锭             yíndìng        silver_ingot                 ingot.silver                       -
  金锭             jīndìng        gold_ingot                   ingot.gold                         -
  水银             shuǐyín        quicksilver                  quicksilver                        -
  炉渣             lúzhā          slag                         slag                               blocks
  铁锈             tiěxiù         rust                         rust                               -
  charcoal:木炭    mùtàn          charcoal                     fuel                               blocks
  金箔             jīnbó          gold_leaf                    leafmetal.gold                     -
  银箔             yínbó          silver_leaf                  leafmetal.silver                   -
  锡箔             xībó           tin_foil                     leafmetal.tin                      -
  // Cast.
  铁锅             tiěguō         iron_pot                     pot.iron                           -
  釜              fǔ             cauldron                     cauldron                           blocks
  鏊子*鏊           àozi           griddle                      griddle                            -
  火盆             huǒpén         brazier                      brazier                            blocks,shines=2
  plough:犁铧*犁    líhuá          ploughshare                  tool.plough                        -
  铁牛             tiěniú         iron_ox                      ox                                 blocks
  铜镜             tóngjìng       bronze_mirror                mirror                             -
  菱花镜*菱          línghuājìng    old_flower-edged_mirror      mirror.~old                        -
  bell:钟         zhōng          great_bell                   bell                               blocks
  编钟             biānzhōng      set_of_bells                 bellset                            blocks
  铜铃             tónglíng       bronze_bell                  handbell                           -
  铜鼓             tónggǔ         bronze_drum                  bronzedrum                         blocks
  censer:鼎       dǐng           bronze_censer                ding                               blocks,shines=3
  簋              guǐ            bronze_food_vessel           gui                                blocks
  彝器*彝           yíqì           sacrificial_vessel           yi                                 blocks
  匜              yí             bronze_water_vessel          ewer                               -
  香炉*香           xiānglú        incense_burner               censer                             shines=2
  铜钱             tóngqián       copper_coins                 coin                               -
  五铢钱*铢          wǔzhūqián      coins_of_the_Han             coin.~old                          -
  刀币             dāobì          knife_money                  knifemoney                         -
  铜像             tóngxiàng      bronze_figure                statue.copper                      blocks
  铜印             tóngyìn        copper_seal                  seal                               -
  仪:浑仪           húnyí          armillary_sphere             instrument                         blocks
  铜壶             tónghú         copper_pot                   kettle                             -
  烛台*烛           zhútái         candlestick                  candlestick                        -
  灯台*灯           dēngtái        lampstand                    lampstand                          shines=3
  手炉*手           shǒulú         hand_warmer                  handwarmer                         -
  锡器*锡           xīqì           tinware                      tinware.pewter                        -
  // Forged.
  锄头*锄           chútou         hoe                          tool.hoe                           -
  镰刀*镰           liándāo        sickle                       tool.sickle                        -
  铁锹             tiěqiāo        spade                        tool.spade                         -
  耙              pá             rake                         tool.rake                          -
  柴刀*柴           cháidāo        firewood_chopper             tool.chopper                       -
  axe:斧头*斧       fǔtóu          axe                          tool.axe                           -
  saw:锯          jù             saw                          tool.saw                           -
  chisel:凿       záo            chisel                       tool.chisel                        -
  hammer:铁锤      tiěchuí        hammer                       tool.hammer                        -
  铁钳             tiěqián        tongs                        tool.tongs                         -
  锉              cuò            file                         tool.file                          -
  anvil:铁砧       tiězhēn        anvil                        tool.anvil                         blocks
  坩埚*坩           gānguō         crucible                     crucible                           -
  模子*模           múzi           mould                        mould                              blocks
  铁钉             tiědīng        iron_nails                   tool.nail                          -
  chain:铁链       tiěliàn        iron_chain                   tool.chain                         -
  锁              suǒ            lock                         tool.lock                          -
  鱼钩             yúgōu          fish_hook                    tool.fishhook                      -
  铁锚             tiěmáo         iron_anchor                  tool.anchor                        blocks
  马镫             mǎdèng         stirrup                      tool.stirrup                       -
  马衔             mǎxián         bit                          tool.bit                           -
  铁板             tiěbǎn         iron_plate                   tool.plate                         -
  火箸             huǒzhù         fire_tongs                   tool.firetongs                     -
  火镰             huǒlián        fire_striker                 tool.striker                       -
  剃刀*剃           tìdāo          razor                        tool.razor                         -
  knife:菜刀       càidāo         kitchen_knife                tool.knife                         -
  锡杖             xīzhàng        ringed_staff                 staff                              -
  sword:剑        jiàn           sword                        weapon.sword                       -
  宝剑             bǎojiàn        precious_sword               weapon.sword.hundred               -
  腰刀*腰           yāodāo         sabre                        weapon.sabre                       -
  朴刀*朴           pōdāo          long-hilted_blade            weapon.glaive                      -
  匕首*匕           bǐshǒu         dagger                       weapon.dagger                      -
  枪              qiāng          spear                        weapon.lance                       -
  spear:矛        máo            pike                         weapon.pike                        -
  halberd:戟      jǐ             halberd                      weapon.halberd                     -
  戈              gē             dagger-axe                   weapon.dagger-axe                  -
  钺              yuè            battle-axe                   weapon.greataxe                    -
  锏              jiǎn           iron_truncheon               weapon.truncheon                   -
  铁鞭             tiěbiān        iron_whip                    weapon.whip                        -
  骨朵             gǔduǒ          mace                         weapon.mace                        -
  箭镞             jiànzú         arrowheads                   weapon.arrowhead                   -
  铁蒺藜*蒺          tiějíli        iron_caltrops                weapon.caltrop                     -
  armour:铠甲*铠    kǎijiǎ         armour                       armour                             blocks
  铁甲             tiějiǎ         iron_mail                    armour.plate                       blocks
  锁子甲            suǒzǐjiǎ       chain_mail                   armour.mail                        blocks
  helmet:兜鍪      dōumóu         helmet                       helmet                             -
  铜锣             tóngluó        gong                         gong                               -
  铙钹             náobó          cymbals                      cymbals                            -
  // Hammered of gold and silver.
  簪子*簪           zānzi          hairpin                      jewel.hairpin                      -
  金钗             jīnchāi        golden_hairpin               jewel.hairpin.gold                 -
  手镯             shǒuzhuó       bracelet                     jewel.bracelet                     -
  金钏             jīnchuàn       gold_bracelet                jewel.bracelet.gold                -
  耳环*耳           ěrhuán         earrings                     jewel.earring                      -
  戒指*戒           jièzhi         ring                         jewel.ring                         -
  步摇             bùyáo          swaying_hairpin              jewel.pendant                      -
  凤冠*凤           fèngguān       phoenix_coronet              jewel.phoenix                      -
  金冠             jīnguān        gold_crown                   jewel.crown                        -
  银盘             yínpán         silver_plate                 dish.silver                        -
  带钩             dàigōu         bronze_belt_hook             hookclasp                          -
  forge:炉        lú             furnace                      furnace                            blocks,shines=6
  风箱             fēngxiāng      bellows                      machine.bellows                    blocks
  == food
  // Grain, and what is ground from it.
  稻谷             dàogǔ          unhusked_rice                paddy.rice                         blocks
  白米             báimǐ          white_rice                   grain.rice                         -
  粟              sù             millet_in_the_husk           paddy.millet                       blocks
  小米             xiǎomǐ         millet                       grain.millet                       -
  黍米*黍           shǔmǐ          broomcorn_millet             grain.broomcorn                    -
  糯米*糯           nuòmǐ          sticky_rice                  grain.glutinous                    -
  小麦             xiǎomài        wheat                        grain.wheat                        blocks
  荞麦*荞           qiáomài        buckwheat                    grain.buckwheat                    -
  高粱             gāoliáng       sorghum                      grain.sorghum                      -
  青稞             qīngkē         highland_barley              grain.barley                       -
  米糠             mǐkāng         rice_bran                    bran                               -
  面              miàn           wheat_flour                  flour.wheat                        -
  糯米粉            nuòmǐfěn       sticky-rice_flour            flour.glutinous                    -
  葛粉             géfěn          kudzu_starch                 starch.kudzu                       -
  藕粉             ǒufěn          lotus-root_starch            starch.lotus                       -
  粉皮             fěnpí          sheets_of_bean_starch        starch.mung                        -
  麦芽             màiyá          malt                         malt                               -
  yeast:曲        qū             wine_yeast                   starter                            blocks
  稻草             dàocǎo         rice_straw                   straw                              blocks
  // Beans.
  黄豆             huángdòu       soybeans                     pulse.soy                          -
  绿豆*绿           lǜdòu          mung_beans                   pulse.mung                         -
  豌豆*豌           wāndòu         peas                         pulse.pea                          -
  芝麻*芝           zhīma          sesame_seed                  seed.sesame                        -
  豆腐             dòufu          tofu                         curd                               -
  豆腐干            dòufugān       dried_tofu                   curd.dried                         -
  冻豆腐*冻          dòngdòufu      frozen_tofu                  curd.~winter                       -
  腐乳             fǔrǔ           fermented_tofu               curd.fermented                     -
  豆芽             dòuyá          bean_sprouts                 veg.sprout                         -
  绿豆芽            lǜdòuyá        mung_bean_sprouts            veg.sprout.mung                    -
  豆豉             dòuchǐ         salted_black_beans           beans.black                        -
  酱油             jiàngyóu       soy_sauce                    soysauce                           blocks
  豆酱             dòujiàng       bean_paste                   sauce.soy                          blocks
  甜面酱*甜          tiánmiànjiàng  sweet_wheat_paste            sauce.wheat                        blocks
  肉酱             ròujiàng       meat_paste                   sauce.flesh                        blocks
  虾酱             xiājiàng       shrimp_paste                 sauce.shrimp                       blocks
  蟹酱             xièjiàng       crab_paste                   sauce.crab                         blocks
  // Cooked.
  粥              zhōu           porridge                     porridge                           -
  豆粥             dòuzhōu        porridge_with_beans          porridge.beans                     -
  米粥             mǐzhōu         rice_porridge                porridge.rice                      -
  腊八粥*腊          làbāzhōu       Laba_porridge                porridge.beans.~winter             -
  米饭             mǐfàn          cooked_rice                  meal.rice                          -
  粟饭             sùfàn          cooked_millet                meal.millet                        -
  面条             miàntiáo       noodles                      noodles.wheat                      -
  汤饼             tāngbǐng       noodle_soup                  noodles.wheat.soup                 -
  馎饦             bótuō          short_broad_noodles          noodles.wheat.short                -
  冷淘             lěngtáo        cold_noodles                 noodles.wheat.~summer              -
  挂面*挂           guàmiàn        hung_noodles                 noodles.dried                      -
  馄饨*馄           húntun         wontons                      dumpling.flesh                     -
  饺子*饺           jiǎozi         dumplings                    dumpling.flesh.pinched             -
  元宵             yuánxiāo       lantern-night_dumplings      ball.~spring                       -
  汤圆             tāngyuán       sticky-rice_balls            ball                               -
  粽子*粽           zòngzi         rice_in_leaves               zongzi                             -
  蒸饼             zhēngbǐng      steamed_bread                bread.steamed                      -
  馒头*馒           mántou         stuffed_bun                  bread.steamed.flesh                -
  包子*包           bāozi          stuffed_bun                  bread.steamed.flesh.pinched        -
  烧饼*烧           shāobing       sesame_flatbread             bread.baked.sesame                 -
  胡饼*胡           húbǐng         western_flatbread            bread.baked.sesame.big             -
  煎饼*煎           jiānbǐng       pancake                      bread.baked                        -
  春饼             chūnbǐng       spring_pancake               bread.baked.~spring                -
  糖饼*糖           tángbǐng       sugar_cake                   bread.baked.sweet                  -
  月饼*月           yuèbǐng        mooncake                     cake.moon                          -
  糕              gāo            cake                         cake                               -
  年糕             niángāo        New_Year_cake                cake.steamed.glutinous             -
  枣糕             zǎogāo         jujube_cake                  cake.steamed.jujube                -
  糍粑             cíbā           pounded_rice_cake            cake.pounded                       -
  糌粑*糌           zānba          tsampa                       ration.barley                      -
  炒米*炒           chǎomǐ         parched_rice                 ration.parched                     -
  炒面*炒           chǎomiàn       parched_flour                ration.parched.wheat               -
  糒              bèi            dried_cooked_rice            ration.rice                        -
  干粮             gānliáng       dry_rations                  ration                             -
  馓子*馓           sǎnzi          fried_noodle_cake            snack.twisted                      -
  寒具*寒           hánjù          twisted_dough_of_Cold_Food_day snack.~spring                      -
  油饼             yóubǐng        fried_dough_cake             snack                              -
  羹              gēng           thick_soup                   soup                               -
  鸡汤             jītāng         chicken_soup                 soup.chicken                       -
  肉羹             ròugēng        meat_stew                    soup.flesh                         -
  // Meat and fish.
  猪肉             zhūròu         pork                         meat.pork                          blocks
  羊肉             yángròu        mutton                       meat.mutton                        blocks
  牛肉             niúròu         beef                         meat.beef                          blocks
  鸡肉             jīròu          chicken                      meat.chicken                       blocks
  鹿肉             lùròu          venison                      meat.venison                       blocks
  兔肉             tùròu          hare                         meat.hare                          blocks
  羊头             yángtóu        sheep's_head                 offal.head                         -
  猪蹄             zhūtí          pig's_trotters               offal.foot                         -
  臊子*臊           sàozi          minced_meat                  meat.minced                        -
  白肉             báiròu         plain_boiled_pork            meat.pork.boiled                   -
  烧肉             shāoròu        roast_meat                   meat.roast                         -
  炙              zhì            meat_on_the_fire             meat.roast.skewered                -
  烧鸡             shāojī         roast_chicken                meat.roast.chicken                 -
  咸肉*咸           xiánròu        salted_meat                  meat.salted                        blocks
  腊肉*腊           làròu          winter-cured_meat            meat.salted.~winter                blocks
  火腿             huǒtuǐ         ham                          meat.salted.pork.leg               blocks
  脯              fǔ             dried_meat                   meat.dried                         -
  鹿脯             lùfǔ           dried_venison                meat.dried.venison                 -
  猪油             zhūyóu         lard                         fat.pork                           blocks
  鱼肉*鱼           yúròu          fish                         fish                               -
  鱼脍             yúkuài         sliced_raw_fish              fish.raw                           -
  咸鱼             xiányú         salted_fish                  fish.salted                        blocks
  鱼鲊             yúzhǎ          pickled_fish                 fish.salted.pressed                blocks
  鱼干             yúgān          dried_fish                   fish.dried                         blocks
  driedfish:鲞    xiǎng          dried_sea_fish               fish.dried.split                   blocks
  虾米*虾           xiāmǐ          dried_shrimps                shrimp.dried                       -
  鸡蛋             jīdàn          hen's_eggs                   egg.chicken                        -
  鸭蛋             yādàn          duck_eggs                    egg.duck                           -
  咸鸭蛋*咸          xiányādàn      salted_duck_eggs             egg.duck.salted                    -
  皮蛋             pídàn          preserved_eggs               egg.duck.limed                     -
  // Milk.
  羊奶             yángnǎi        sheep's_milk                 milk.ewe                           -
  牛乳             niúrǔ          cow's_milk                   milk.cow                           -
  cheese:酪       lào            curdled_milk                 dairy                              blocks
  酥              sū             butter                       butter                             -
  乳饼             rǔbǐng         pressed_curd                 dairy.pressed                      -
  奶皮             nǎipí          milk_skin                    dairy.skin                         -
  // Salt, sweet and sour.
  海盐             hǎiyán         sea_salt                     salt.sea                           blocks
  岩盐             yányán         rock_salt                    salt.rock                          blocks
  卤水*卤           lǔshuǐ         brine                        brine.sea                          blocks
  醋              cù             vinegar                      vinegar                            blocks
  米醋             mǐcù           rice_vinegar                 vinegar.rice                       blocks
  麻油             máyóu          sesame_oil                   oil.sesame                         blocks
  豆油             dòuyóu         soybean_oil                  oil.soy                            blocks
  甘蔗             gānzhe         sugar_cane                   cane                               -
  蔗浆             zhèjiāng       cane_juice                   juice                              blocks
  红糖             hóngtáng       brown_sugar                  sugar.brown                        -
  白糖             báitáng        white_sugar                  sugar.white                        -
  冰糖*冰           bīngtáng       crystal_sugar                sugar.rock                         -
  饴糖*饴           yítáng         malt_sugar                   sugar.malt                         -
  蜂蜜             fēngmì         honey                        honey                              blocks
  黄蜡             huánglà        beeswax                      wax                                -
  // Greens, roots and what the wild gives.
  白菜             báicài         cabbage                      veg.cabbage                        -
  萝卜*萝           luóbo          radish                       veg.radish                         -
  芥菜*芥           jiècài         leaf_mustard                 veg.mustard                        -
  菠菜*菠           bōcài          spinach                      veg.spinach                        -
  韭菜*韭           jiǔcài         garlic_chives                veg.chives                         -
  葱              cōng           scallions                    veg.scallion                       -
  蒜              suàn           garlic                       veg.garlic                         -
  茄子*茄           qiézi          aubergine                    veg.aubergine                      -
  黄瓜             huángguā       cucumber                     veg.cucumber                       -
  芹菜*芹           qíncài         celery                       veg.celery                         -
  莴苣*莴           wōjù           lettuce                      veg.lettuce                        -
  苋菜*苋           xiàncài        amaranth                     veg.amaranth                       -
  葵              kuí            mallow                       veg.mallow                         -
  瓠子*瓠           hùzi           bottle_gourd                 veg.gourd                          -
  芋头*芋           yùtou          taro                         root.taro                          -
  莲藕             lián'ǒu        lotus_root                   root.lotus                         -
  生姜             shēngjiāng     ginger                       spice.ginger                       -
  干姜             gānjiāng       dried_ginger                 spice.ginger.dried                 -
  花椒             huājiāo        Sichuan_pepper               spice.pepper                       -
  茴香*茴           huíxiāng       fennel                       spice.fennel                       -
  蕨菜*蕨           juécài         fern_shoots                  veg.fern                           -
  竹笋             zhúsǔn         bamboo_shoots                veg.bamboo                         -
  笋干             sǔngān         dried_bamboo_shoots          veg.bamboo.dried                   -
  荠菜*荠           jìcài          shepherd's_purse             veg.purse                          -
  蘑菇             mógu           mushrooms                    veg.mushroom                       -
  茯苓             fúlíng         poria                        veg.poria                          -
  干菜             gāncài         dried_greens                 veg.dried                          -
  腌菜*腌           yāncài         salted_greens                pickle                             blocks
  菹              zū             sour_pickles                 pickle.sour                        blocks
  酱菜             jiàngcài       greens_in_sauce              pickle.sauced                      blocks
  酱瓜             jiàngguā       pickled_cucumber             pickle.sauced.cucumber             blocks
  // Fruit and nuts.
  果子*果           guǒzi          fruit                        fruit                              -
  桃子*桃           táozi          peaches                      fruit.peach                        -
  李子*李           lǐzi           plums                        fruit.damson                       -
  杏子*杏           xìngzi         apricots                     fruit.apricot                      -
  梅子*梅           méizi          sour_plums                   fruit.plum                         -
  梨子*梨           lízi           pears                        fruit.pear                         -
  柿子*柿           shìzi          persimmons                   fruit.persimmon                    -
  枣子*枣           zǎozi          jujubes                      fruit.jujube                       -
  荔枝*荔           lìzhī          lychees                      fruit.lychee                       -
  橘子*橘           júzi           tangerines                   fruit.tangerine                    -
  柚子*柚           yòuzi          pomelo                       fruit.pomelo                       -
  橙子*橙           chéngzi        oranges                      fruit.orange                       -
  枇杷*枇           pípa           loquats                      fruit.loquat                       -
  石榴             shíliu         pomegranates                 fruit.pomegranate                  -
  樱桃*樱           yīngtáo        cherries                     fruit.cherry                       -
  山楂             shānzhā        haws                         fruit.haw                          -
  桑椹             sāngshèn       mulberries                   fruit.mulberry                     -
  椰子*椰           yēzi           coconut                      fruit.coconut                      -
  甘蕉             gānjiāo        bananas                      fruit.banana                       -
  葡萄*葡           pútao          grapes                       fruit.grape                        -
  栗子*栗           lìzi           chestnuts                    nut.chestnut                       -
  榛子*榛           zhēnzi         hazelnuts                    nut.hazel                          -
  松子*松           sōngzǐ         pine_nuts                    nut.pine                           -
  菱角*菱           língjiao       water_caltrops               nut.caltrop                        -
  芡实*芡           qiànshí        foxnuts                      nut.foxnut                         -
  莲子*莲           liánzǐ         lotus_seeds                  nut.lotus                          -
  柿饼             shìbǐng        dried_persimmons             fruit.persimmon.dried              -
  红枣             hóngzǎo        dried_jujubes                fruit.jujube.dried                 -
  葡萄干            pútaogān       raisins                      fruit.grape.dried                  -
  陈皮*陈           chénpí         dried_tangerine_peel         fruit.tangerine.dried              -
  果干             guǒgān         dried_fruit                  fruit.dried                        -
  乌梅*乌           wūméi          smoked_plums                 fruit.plum.smoked                  -
  蜜枣             mìzǎo          honeyed_jujubes              fruit.jujube.honeyed               -
  蜜煎             mìjiān         fruit_in_honey               fruit.honeyed                      -
  // The kitchen and the mill.
  stove:灶        zào            stove                        hearth                             blocks,shines=4
  mill:石磨        shímò          millstone                    stone.mill                         blocks
  mortar:石臼      shíjiù         stone_mortar                 stone.mortar                       blocks
  碾:碾子*碾         niǎnzi         stone_roller                 stone.roller                       blocks
  榨              zhà            press                        machine.press                      blocks
  勺              sháo           ladle                        machine.ladle                      -
  granary:仓      cāng           granary                      machine.granary                    blocks
  砧板             zhēnbǎn        chopping_board               machine.board                      -
  jar:缸          gāng           vat                          crock.vat                          blocks
  瓮              wèng           urn                          crock.urn                          blocks
  酱缸             jiànggāng      sauce_crock                  crock.sauce                        blocks
  罐子*罐           guànzi         jar                          crock.jar                          -
  砂锅*砂           shāguō         clay_pot                     crock.pot                          -
  bowl:碗         wǎn            bowl                         crock.bowl                         -
  甑              zèng           clay_steamer                 crock.steamer                      blocks
  蒸笼             zhēnglóng      steamer_basket               basket.steamer                     -
  筛子*筛           shāizi         sieve                        basket.sieve                       -
  簸箕             bòjī           winnowing_basket             basket.fan                         -
  笊篱*笊           zhàoli         strainer                     basket.strainer                    -
  箸                zhù            chopsticks                   chopsticks                         -
  == drinks
  // Wine, from the mash to the still. The more telling word comes first.
  醪糟*糟             láozāo         sweet_fermented_rice         wine.mash.glutinous                -
  醪                láo            wine_with_its_lees           wine.mash                          blocks
  浊酒*浊             zhuójiǔ        unfiltered_wine              wine.cloudy                        -
  白酒*白             báijiǔ         quickly_brewed_cloudy_wine   wine.quick                         -
  醴                lǐ             sweet_wine                   wine.malted                        -
  酎                zhòu           strong_wine                  wine.strong                        blocks
  清酒*清             qīngjiǔ        wine_strained_clear          wine.clear                         -
  老酒*老             lǎojiǔ         old_wine                     wine.aged                          blocks
  烧酒*烧             shāojiǔ        distilled_spirit             wine.distilled                     -
  屠苏酒*屠            túsūjiǔ        new_year_wine_steeped_with_herbs wine.steeped.pepper.~spring        -
  椒酒*椒             jiāojiǔ        wine_steeped_with_pepper     wine.steeped.pepper                -
  药酒*药             yàojiǔ         medicinal_wine               wine.steeped                       -
  菊花酒*菊            júhuājiǔ       wine_brewed_with_chrysanthemums wine.chrysanthemum                 -
  蜜酒*蜜             mìjiǔ          wine_brewed_from_honey       wine.mead                          -
  果酒*果             guǒjiǔ         fruit_wine                   wine.fruity                        -
  马奶酒*奶            mǎnǎijiǔ       kumis                        wine.mare                          -
  wine:酒           jiǔ            wine                         wine                               -
  黄酒*黄             huángjiǔ       yellow_wine                  wine.glutinous                     -
  米酒               mǐjiǔ          rice_wine                    wine.rice                          -
  葡萄酒*葡            pútaojiǔ       grape_wine                   wine.grape                         -
  酒糟*糟             jiǔzāo         wine_lees                    lees                               blocks
  酒母*母             jiǔmǔ          brewer's_yeast_mash          starter.mother                     blocks
  酒药*药             jiǔyào         yeast_for_rice_wine          starter.rice                       -
  // Tea.
  芽茶*芽             yáchá          young_tea_leaves             tea.bud                            -
  茶叶*叶             cháyè          tea_leaves                   tea                                -
  龙团*龙             lóngtuán       dragon_cakes_of_tribute_tea  tea.cake.dragon                    -
  蜡茶*蜡             làchá          waxy_cake_tea                tea.cake.waxed                     -
  茶饼*饼             chábǐng        cake_of_pressed_tea          tea.cake                           -
  茶砖*砖             cházhuān       tea_brick                    tea.brick                          -
  末茶*末             mòchá          powdered_tea                 tea.powder                         -
  // What else is drunk.
  茶汤*汤             chátāng        hot_whisked_tea              drink.whisked                      -
  擂茶*擂             léichá         pounded_tea                  drink.pounded                      -
  酥油茶*油            sūyóuchá       butter_tea                   drink.buttered                     -
  豆浆*豆             dòujiāng       soy_milk                     drink.soy                          -
  米汤*米             mǐtāng         rice_water                   drink.rice                         -
  熟水*熟             shúshuǐ        boiled_water                 drink.plain                        -
  蜜水*水             mìshuǐ         honey_water                  drink.sweetened                    -
  酪浆*浆             làojiāng       buttermilk                   drink.churned                      -
  // What it is made with, kept in and drunk from.
  teapot:茶壶*壶      cháhú          teapot                       crock.teapot                       -
  茶盏*盏             cházhǎn        tea_bowl                     crock.teabowl                      -
  汤瓶*瓶             tāngpíng       ewer_for_hot_water           crock.pourer                       -
  酒瓮*瓮             jiǔwèng        wine_jar                     crock.winejar                      blocks
  酒壶*壶             jiǔhú          wine_pot                     flagon                             -
  茶焙*焙             chábèi         tea-drying_frame             basket.drier                       blocks
  茶筅*筅             cháxiǎn        tea_whisk                    teawhisk                           -
  金盏*盏             jīnzhǎn        gold_wine_cup                cup.gold.~court                    -
  金杯*杯             jīnbēi         gold_cup                     cup.gold                           -
  银杯*杯             yínbēi         silver_cup                   cup.silver                         -
  银瓶*瓶             yínpíng        silver_bottle                bottle.silver                      -
  // Bronzes of the ancients: nobody casts them now.
  爵                jué            ancient_bronze_wine_cup_on_three_legs jue                                -
  觚                gū             tall_ancient_bronze_wine_beaker gu                                 -
  卣                yǒu            ancient_lidded_bronze_wine_vessel you                                blocks
  斝                jiǎ            ancient_three-legged_bronze_wine_vessel jia                                blocks
  盉                hé             ancient_spouted_bronze_vessel_for_warming_wine he                                 -
  == ceramics
  // The clay, the kiln and what comes of it; the blue and white, and the wares of the
  // great kilns.
  clayware:坯     pī             unfired_pots                 blank                              blocks
  potwheel:陶钧*钧 táojūn         potter's_wheel               machine.potwheel                   blocks
  kiln:窑         yáo            kiln                         kiln                               blocks,shines=6
  釉               yòu            glaze                        glaze                              -
  瓷釉*釉          cíyòu          porcelain_glaze              glaze.white                        -
  青釉*釉          qīngyòu        celadon_glaze                glaze.celadon                      -
  pottery:陶器*陶  táoqì          earthenware                  crock.heap                         blocks
  porcelain:白瓷  báicí          white_porcelain              chinaware.whiteware                blocks
  青瓷             qīngcí         celadon                      chinaware.celadon                  blocks
  青花             qīnghuā        blue-and-white_porcelain     chinaware.bluewhite                blocks
  建窑*建          jiànyáo        black_Jian_ware              chinaware.jian                     blocks
  钧窑*钧          jūnyáo         Jun_ware_of_changing_colours chinaware.jun                      blocks
  哥窑*哥          gēyáo          crackled_Ge_ware             chinaware.ge                       blocks
  汝窑*汝          rǔyáo          pale_Ru_ware                 chinaware.ru                       blocks
  // For the table, the kitchen and the house.
  瓷碗             cíwǎn          porcelain_bowl               crock.bowl.porcelain               -
  瓯               ōu             drinking_bowl                crock.ou                           -
  碟子*碟          diézi          small_dish                   crock.plate                        -
  瓷盘             cípán          porcelain_plate              crock.plate.porcelain              -
  瓷瓶               cípíng         porcelain_bottle             crock.bottle.porcelain             -
  瓶:花瓶          huāpíng        flower_vase                  crock.vase                         -
  胆瓶             dǎnpíng        long-necked_vase             crock.vase.celadon                 -
  盆:瓦盆          wǎpén          earthen_basin                crock.basin                        -
  vat:坛           tán            earthen_jar                  crock.tan                          blocks
  药罐*罐          yàoguàn        medicine_pot                 crock.medicine                     -
  灯盏*盏          dēngzhǎn       oil_lamp                     crock.lamp                         -
  扑满*扑          pūmǎn          clay_money_box               crock.moneybox                     -
  夜壶*壶          yèhú           chamber_pot                  crock.chamber                      -
  花盆             huāpén         flower_pot                   crock.flowerpot                    -
  粉盒*盒          fěnhé          powder_box                   crock.powderbox                    -
  水盂*盂          shuǐyú         water_pot_for_the_desk       crock.waterpot                     -
  澄泥砚*砚        chéngníyàn     inkstone_of_fired_mud        inkstone.fired                     -
  钵               bō             alms_bowl                    crock.almsbowl                     -
  净瓶*净          jìngpíng       monk's_water_bottle          crock.phial                        -
  埙               xūn            clay_ocarina                 ocarina                            -
  // To build with, to play with, to pray to, and for the dead.
  砖               zhuān          brick                        brick                              blocks
  瓦               wǎ             roof_tile                    rooftile                           blocks
  炕:土炕          tǔkàng         heated_brick_bed             kang                               blocks
  泥人             nírén          clay_figurine                clayfigure                         -
  磨喝乐*磨        móhēlè         doll_for_the_Seventh_Night   clayfigure.~autumn                 -
  泥菩萨*泥        nípúsà         clay_Bodhisattva             clayfigure.gilded                  blocks
  warrior:俑       yǒng           tomb_figurine                figure                             blocks
  == wood
  // Timber, and what is joined of it.
  timber:木料*料   mùliào         timber                       timber                             blocks
  table:桌子*桌    zhuōzi         table                        furniture.table                    blocks
  八仙桌*仙        bāxiānzhuō     square_table_for_eight       furniture.square                   blocks
  书桌             shūzhuō        desk                         furniture.desk                     blocks
  供桌*供          gòngzhuō       altar_table                  furniture.offering                 blocks
  几:香几          xiāngjī        incense_stand                furniture.stand                    blocks
  bench:凳子*凳    dèngzi         stool                        furniture.stool                    -
  椅:椅子*椅       yǐzi           chair                        furniture.chair                    -
  交椅             jiāoyǐ         folding_armchair             furniture.folding                  -
  太师椅           tàishīyǐ       Grand_Preceptor's_armchair   furniture.armchair                 -
  bed:床榻*床      chuángtà       bed                          furniture.bed                      blocks
  榻               tà             couch                        furniture.couch                    blocks
  screen:围屏      wéipíng        folding_screen               furniture.screen                   blocks
  柜:柜子*柜       guìzi          cabinet                      furniture.cabinet                  blocks
  书柜             shūguì         bookcase                     furniture.bookcase                 blocks
  chest:木箱       mùxiāng        wooden_chest                 furniture.chest                    blocks
  shelf:架子*架    jiàzi          shelf                        furniture.shelf                    blocks
  coffin:棺材*棺   guāncai        coffin                       coffin                             blocks
  牌位*位          páiwèi         memorial_tablet              tablet                             -
  signpost:木牌    mùpái          wooden_sign                  signboard                          blocks
  // Small things of wood.
  桶:水桶          shuǐtǒng       bucket                       tub                                -
  马桶             mǎtǒng         chamber_pot_of_wood          tub.chamber                        -
  盒:盒子*盒       hézi           box                          box                                -
  托盘             tuōpán         tray                         tray                               -
  梳:木梳          mùshū          wooden_comb                  comb                               -
  篦:篦子*篦       bìzi           fine-toothed_bamboo_comb     finecomb                           -
  屐:木屐          mùjī           wooden_clogs                 clogs                              -
  木勺             mùsháo         wooden_spoon                 spoon                              -
  算:算盘*算       suànpán        abacus                       abacus                             -
  筹:算筹          suànchóu       counting_rods                tally                              -
  漆器*漆          qīqì           lacquerware                  lacquerware                        -
  剔红*剔          tīhóng         carved_red_lacquer           lacquerware.carved                 -
  木偶             mù'ǒu          puppet                       toy.puppet                         -
  // Of bamboo, straw and reed.
  篮:竹篮          zhúlán         bamboo_basket                basket.hand                        -
  筐:竹筐          zhúkuāng       bamboo_crate                 basket.crate                       blocks
  筲箕             shāojī         basket_for_washing_rice      basket.rice                        -
  栲栳             kǎolǎo         round_wicker_basket          basket.wicker                      -
  笼:鸟笼          niǎolóng       birdcage                     cage                               blocks
  mat:草席         cǎoxí          straw_mat                    mat                                -
  芦席             lúxí           reed_mat                     mat.reed                           -
  簟:竹席          zhúxí          bamboo_mat                   mat.bamboo                         -
  竹帘             zhúlián        bamboo_blind                 blind                              -
  竹夫人*竹        zhúfūrén       bamboo_bolster               bolster                            -
  笠:斗笠          dǒulì          conical_bamboo_hat           hat.conical                        -
  箬笠             ruòlì          hat_of_bamboo_leaves         hat.leaf                           -
  扇:竹扇          zhúshàn        bamboo_fan                   fan.bamboo                         -
  伞:纸伞          zhǐsǎn         paper_umbrella                    umbrella                           blocks
  lantern:灯笼*灯  dēnglóng       lantern                      lantern                            blocks,shines=6.5
  // For the road and the water.
  wheel:车轮       chēlún         wheel                        cart.wheel                         blocks
  牛车             niúchē         oxcart                       cart.ox                            blocks
  独轮车           dúlúnchē       wheelbarrow                  cart.barrow                        blocks
  轿子*轿          jiàozi         sedan_chair                  cart.sedan                         blocks
  扁:扁担*扁       biǎndan        carrying_pole                pole                               -
  boat:船          chuán          boat                         boat                               blocks
  渔船             yúchuán        fishing_boat                 boat.fishing                       blocks
  楼船*楼          lóuchuán       ship_with_several_decks      boat.tower                         blocks
  画舫             huàfǎng        painted_pleasure_boat        boat.painted                       blocks
  筏:竹筏          zhúfá          bamboo_raft                  raft                               blocks
  oar:桨           jiǎng          oar                          boatgear.oar                       -
  橹               lǔ             scull                        boatgear.scull                     -
  舵               duò            rudder                       boatgear.rudder                    -
  桅               wéi            mast                         boatgear.mast                      blocks
  篙:竹篙          zhúgāo         punting_pole                 pole.punt                          -
  // To play on, and to fight with.
  zither:古琴*琴   gǔqín          seven-stringed_zither        music.qin                          blocks
  筝               zhēng          plucked_zither               music.zheng                        blocks
  琵:琵琶*琵       pípa           lute                         music.pipa                         blocks
  笛:笛子*笛       dízi           bamboo_flute                 music.flute                        -
  箫               xiāo           end-blown_flute              music.xiao                         -
  笙               shēng          mouth_organ                  music.sheng                        -
  拍板             pāibǎn         wooden_clappers              music.clapper                      -
  木鱼             mùyú           wooden_fish_to_beat_time_on  music.woodfish                     -
  弩               nǔ             crossbow                     weapon.crossbow                    -
  箭:箭杆*箭       jiàngǎn        arrow_shafts                 weapon.shaft                       -
  棍:棍子*棍       gùnzi          staff                        weapon.club                        -
  杖:拐杖          guǎizhàng      walking_stick                staff.wood                         -
  == hides
  // Hide and horn, and what is stitched of leather.
  hide:牛皮          niúpí          ox_hide                      hide.ox                            blocks
  羊皮               yángpí         sheepskin                    hide.sheep                         blocks
  鹿皮               lùpí           deerskin                     hide.deer                          blocks
  皮革*革          pígé           leather                      leather                            blocks
  牛角*角          niújiǎo        ox_horn                      horn                               -
  牛筋*筋          niújīn         ox_sinew                     sinew                              -
  胶               jiāo           glue                         glue                               -
  皮靴             píxuē          leather_boots                boot.leather                       -
  皮带             pídài          leather_belt                 belt.leather                       -
  皮帽             pímào          fur_hat                      hat.fur                            -
  皮囊*囊          pínáng         leather_bag                  bag                                -
  皮箱             píxiāng        leather_trunk                furniture.trunk                    blocks
  saddle:马鞍*鞍   mǎ'ān          saddle                       saddle                             blocks
  鞭:鞭子*鞭       biānzi         whip                         whip                               -
  缰绳*缰          jiāngshéng     reins                        bridle                             -
  刀鞘*鞘          dāoqiào        scabbard                     sheath                             -
  箭袋             jiàndài        quiver                       quiver                             -
  角弓             jiǎogōng       bow_of_horn_sinew_and_wood   weapon.bow                         -
  蹴鞠*鞠          cùjū           football                     toy.ball                           -
  drum:鼓          gǔ             drum                         drum                               blocks
  羽扇             yǔshàn         feather_fan                  fan.feather                        -
  == paper
  // Paper, by what it is made of and what was done to it.
  paper:皮纸       pízhǐ          paper_of_bark                paper.bark                         blocks
  竹纸             zhúzhǐ         bamboo_paper                 paper.bamboo                       blocks
  麻纸             mázhǐ          hemp_paper                   paper.hemp                         blocks
  草纸             cǎozhǐ         rough_straw_paper            paper.straw                        blocks
  油纸             yóuzhǐ         oiled_paper                  oilpaper                           -
  笺:笺纸*笺       jiānzhǐ        letter_paper                 notepaper                          -
  冷金笺           lěngjīnjiān    gold-flecked_letter_paper    notepaper.goldflecked              -
  剪纸*剪          jiǎnzhǐ        paper_cutting                papercut                           -
  纸钱*钱          zhǐqián        paper_money_for_the_dead     papermoney                         -
  折扇             zhéshàn        folding_fan                  fan.folding                        -
  纸鸢*鸢          zhǐyuān        kite                         toy.kite                           -
  // What is written, printed and painted, and with what.
  writing_brush:毛笔*笔 máobǐ     writing_brush                brush                              -
  兔毫*毫             tùháo          hare's-hair_brush            brush.harehair                     -
  松烟*烟          sōngyān        pine_soot                    soot                               -
  ink:墨           mò             ink_stick                    ink                                -
  inkstone:砚      yàn            inkstone                     inkstone                           -
  印版*版          yìnbǎn         printing_block               printblock                         -
  book:书          shū            book                         book                               blocks
  写本             xiěběn         handwritten_book             book.hand                          -
  scripture:佛经*经 fójīng        Buddhist_scripture           scripture                          blocks
  历日*历          lìrì           almanac                      almanac                            -
  法帖*帖          fǎtiè          model_calligraphy            model                              -
  卷:卷轴*卷       juànzhóu       scroll                       scroll                             -
  painting:画轴*画 huàzhóu        painting                     painting                           blocks
  地图*图          dìtú           map                          writing.map                        -
  书信*信          shūxìn         letter                       writing.letter                     -
  契约*契          qìyuē          contract                     writing.contract                   -
  帐簿*簿          zhàngbù        account_book                 writing.accounts                   -
  药方*方          yàofāng        prescription                 writing.prescription               -
  告示*示          gàoshi         public_notice                writing.notice                     -
  公文*文          gōngwén        official_document            writing.official                   -
  符:符箓*符       fúlù           talisman                     talisman                           -
  门神             ménshén        door_god                     doorgod                            -
  竹简*简          zhújiǎn        bamboo_slips                 slips                              -
  == stone
  // What the mason cuts.
  stele:石碑*碑    shíbēi         stone_tablet                 stone.stele                        blocks
  lion:石狮子*狮   shíshīzi       stone_lion                   stone.lion                         blocks
  statue:石像*像   shíxiàng       stone_statue                 stone.statue                       blocks
  石墩*墩          shídūn         stone_seat                   stone.seat                         blocks
  石板             shíbǎn         stone_slab                   stone.slab                         blocks
  石幢*幢          shíchuáng      sutra_pillar                 stone.sutra                        blocks
  磬               qìng           stone_chime                  stone.chime                        blocks
  rockery:假山*假  jiǎshān        rockery                      stone.rockery                      blocks
  chessboard:围棋*棋 wéiqí        game_of_go                   gamestones                         blocks
  // Jade and pearl.
  玉佩*佩          yùpèi          jade_pendant                 jadeware.pendant                   -
  玉环             yùhuán         jade_ring                    jadeware.ring                      -
  玉簪             yùzān          jade_hairpin                 jadeware.hairpin                   -
  如意             rúyì           jade_sceptre_of_good_fortune jadeware.sceptre                   -
  璧               bì             jade_disc                    jadeware.disc                      -
  圭               guī            jade_tablet                  jadeware.tablet                    -
  玉玺*玺          yùxǐ           imperial_seal_of_jade        jadeware.royalseal                 -
  琮               cóng           jade_tube                    jadeware.tube                      blocks
  璜               huáng          jade_half-ring               jadeware.crescent                  -
  玉玦*玦          yùjué          broken_ring_of_jade          jadeware.gap                       -
  数珠             shùzhū         prayer_beads                 rosary                             -
  珠:珍珠          zhēnzhū        pearls                       pearl                              -
  璎珞*璎          yīngluò        necklace_of_pearls           necklace                           -
  珠帘             zhūlián        curtain_of_pearls            curtain.pearl                      -
  珊瑚*瑚          shānhú         coral                        coral                              -
  笏               hù             court_tablet                 courttablet                        -
  硫黄*硫          liúhuáng       sulphur                      sulphur                            -
  硝石*硝          xiāoshí        saltpetre                    saltpetre                          -
  == medicine
  // As they are gathered.
  药材             yàocái         medicinal_herbs              drug                               -
  人参             rénshēn        ginseng_root                 drug.ginseng                       -
  黄耆*耆          huángqí        milkvetch_root               drug.milkvetch                     -
  川芎*芎          chuānxiōng     lovage_root                  drug.lovage                        -
  白芷             báizhǐ         angelica_root                drug.angelica                      -
  莪术*术          ézhú           zedoary_root                 drug.zedoary                       -
  葛根             gégēn          kudzu_root                   drug.kudzuroot                     -
  芍药*芍          sháoyào        peony_root                   drug.peonyroot                     -
  白及*及          báijí          bletilla_root                drug.bletilla                      -
  白蔹             báiliǎn        creeper_root                 drug.creeper                       -
  石菖蒲           shíchāngpú     sweet_flag_root              drug.flag                          -
  肉苁蓉*蓉        ròucōngróng    desert_broomrape             drug.broomrape                     -
  桑白皮           sāngbáipí      mulberry_bark                drug.mulberrybark                  -
  枸杞子*杞        gǒuqǐzǐ        goji_berries                 drug.goji                          -
  山茱萸*萸        shānzhūyú      cornel_berries               drug.cornel                        -
  菟丝子*菟        tùsīzǐ         dodder_seeds                 drug.dodder                        -
  蔓荆子*荆        mànjīngzǐ      chaste-tree_seeds            drug.chaste                        -
  桃仁             táorén         peach_kernels                drug.kernel                        -
  枇杷叶*叶        pípáyè         loquat_leaves                drug.loquatleaf                    -
  青蒿             qīnghāo        sweet_wormwood               drug.wormwood                      -
  艾叶*艾          àiyè           mugwort_leaves               drug.mugwort                       -
  灵芝             língzhī        lingzhi_mushroom             drug.lingzhi                       -
  龙骨             lónggǔ         dragon_bones                 drug.dragonbone                    -
  鹿茸*茸          lùróng         velvet_antler                drug.antler                        -
  // As they are taken.
  饮片*片          yǐnpiàn        sliced_drugs                 slices                             -
  medicine:药末*药 yàomò          powdered_medicine            drugpowder                         -
  药丸*丸          yàowán         pills                        pill                               -
  蜡丸             làwán          pills_in_wax                 pill.waxed                         -
  汤药             tāngyào        decoction                    decoction                          -
  膏药*膏          gāoyao         plaster                      plaster                            -
  艾炷*炷          àizhù          moxa_cones                   moxa                               -
  砭石*砭          biānshí        stone_needle                 needlestone                        -
  丹:金丹          jīndān         elixir_of_cinnabar           elixir                             -
  == dyes
  赭石*赭          zhěshí         ochre                        pigment.ochre                      -
  铅丹*丹          qiāndān        red_lead                     pigment.minium                     -
  银朱*朱          yínzhū         vermilion                    pigment.vermilion                  -
  铅粉*粉          qiānfěn        white_lead_for_the_face      cosmetic.ceruse                    -
  胭脂*脂          yānzhī         rouge                        cosmetic.rouge                     -
  口脂             kǒuzhī         lip_salve                    cosmetic.lipsalve                  -
  == ceramics
  瓦砾*砾          wǎlì           potsherds                    shardheap                          -
  == paper
  医书*医          yīshū          medical_book                 book.medical                       -
  本草*本          běncǎo         herbal                       book.herbal                        -
  兵书*兵          bīngshū        book_on_the_art_of_war       book.war                           -
  棋谱*谱          qípǔ           book_of_games_of_go          book.chess                         -
  家谱             jiāpǔ          genealogy                    book.genealogy                     -
  户籍*籍          hùjí           census_register              book.register                      -
  监本*监          jiànběn        Imperial_Academy_edition     book.academy                       -
  田契             tiánqì         deed_to_a_field              writing.fielddeed                  -
  房契             fángqì         deed_to_a_house              writing.housedeed                  -
  婚书*婚          hūnshū         marriage_contract            writing.marriage                   -
  当票*票          dàngpiào       pawn_ticket                  writing.pawn                       -
  状子*状          zhuàngzi       written_complaint            writing.plaint                     -
  过所*过          guòsuǒ         pass_for_the_barrier_gates   writing.pass                       -
  檄文*檄          xíwén          denunciation_of_the_enemy    writing.dispatch                   -
  诏书*诏          zhàoshū        imperial_edict               writing.edict                      -
  奏章*奏          zòuzhāng       memorial_to_the_throne       writing.memorial                   -
  告身*身          gàoshēn        certificate_of_office        writing.patent                     -
  札子*札          zházi          memorandum                   writing.memo                       -
  度牒*牒          dùdié          ordination_certificate       writing.ordination                 -
  试卷*试          shìjuàn        examination_paper            writing.exam                       -
  榜文*榜          bǎngwén        official_posting             writing.proclamation               -
  邸报*报          dǐbào          court_gazette                writing.gazette                    -
  盐引*引          yányǐn         licence_to_sell_salt         writing.saltpermit                       -
  茶引             cháyǐn         licence_to_trade_in_tea      writing.teapermit                        -
  名纸*名          míngzhǐ        visiting_card                card.name                          -
  拜帖*拜          bàitiě         card_of_greeting             card.greeting                      -
  庚帖*庚          gēngtiě        betrothal_card               card.betrothal                     -
  挂轴*轴          guàzhóu        hanging_scroll               scroll.hanging                     -
  春联*联          chūnlián       Spring_Festival_couplet      couplet                            -
  交子*交          jiāozi         paper_money                  papernote                          -
  纸牌*牌          zhǐpái         playing_cards                playingcards                       -
  花笺             huājiān        patterned_letter_paper       notepaper.printed                  -
  拓本*拓          tàběn          rubbing_of_an_inscription    rubbing                            -
  蜡纸             làzhǐ          wax_paper                    waxpaper                           -
  扇面*面          shànmiàn       paper_face_of_a_fan          fanleaf                            -
  书帙*帙          shūzhì         cloth_case_for_a_book        bookwrap                           -
  笔架             bǐjià          pen_rack                     penrack                            -
  镇纸*镇          zhènzhǐ        paperweight                  paperweight                        -
  尺:界尺          jièchǐ         straightedge                 straightedge                       -
  印色*色          yìnsè          red_paste_for_seals          sealpaste                          -
  == medicine
  蒲黄*蒲          púhuáng        cattail_pollen               drug.pollen                        -
  芦根             lúgēn          reed_root                    drug.reedroot                      -
  酸枣仁           suānzǎorén     wild_jujube_kernels          drug.sourkernel                    -
  柏子仁*柏        bǎizǐrén       cypress_kernels              drug.cypresskernel                 -
  侧柏叶*侧        cèbǎiyè        cypress_leaves               drug.cypressleaf                   -
  蓖麻子*蓖        bìmázǐ         castor_beans                 drug.castor                        -
  苦楝子*楝        kǔliànzǐ       chinaberry_seeds             drug.chinaberry                    -
  枳实*枳          zhǐshí         unripe_citron                drug.citron                        -
  紫菀*菀          zǐwǎn          aster_root                   drug.aster                         -
  大腹皮*腹        dàfùpí         betel_husk                   drug.betelhusk                     -
  朴硝             pòxiāo         mirabilite                   drug.mirabilite                    -
  猪胆*胆          zhūdǎn         pig's_gall                   drug.gall                          -
  藕节*节          ǒujié          lotus-root_nodes             drug.lotusnode                     -
  竹茹*茹          zhúrú          bamboo_shavings              drug.bambooscrape                  -
  樟脑*脑          zhāngnǎo       camphor                      drug.camphorcake                   -
  金疮药*疮        jīnchuāngyào   powder_for_wounds            woundpowder                        -
  == dyes
  大红*红             dàhóng         crimson-dyed_silk            cloth.silk.crimson                 blocks
  桃红               táohóng        pink-dyed_silk               cloth.silk.pink                    blocks
  金黄*黄             jīnhuáng       golden-yellow-dyed_silk      cloth.silk.golden                  blocks
  官绿*绿             guānlǜ         official-green-dyed_silk     cloth.silk.officialgreen           blocks
  月白*白             yuèbái         pale-blue-dyed_silk          cloth.silk.moonwhite               blocks
  天蓝*蓝             tiānlán        sky-blue-dyed_silk           cloth.silk.skyblue                 blocks
  天青*青             tiānqīng       dark-blue-dyed_silk          cloth.silk.darkblue                blocks
  玄色*玄             xuánsè         deep-black-dyed_silk         cloth.silk.deepblack               blocks
  柘黄               zhèhuáng       imperial-yellow-dyed_silk    cloth.silk.thornyellow             blocks
  皂                zào            black-dyed_hemp_cloth        cloth.hemp.inkblack                blocks
  == hides
  兽皮             shòupí         hare_skin                    hide                               -
  革               gé             dehaired_hide                dehaired                           blocks
  == cloth
  石灰*灰          shíhuī         lime                         lime                               -
  == stone
  解玉砂*砂        jiěyùshā       jade-cutting_sand            abrasive                           -
  == food
  杨梅*梅          yángméi        bayberries                   fruit.bayberry                     -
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
