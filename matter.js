// Matter: what the land gives, how one thing becomes another, and the words
// for what comes of it. This is all that the world knows of cloth, metal,
// food and drinks. The engine reads the data and knows no trade by name.
// The words and what is true of them are from the evidence of the bake-off
// (words.tsv, processes.tsv). Additional processes are general knowledge.
// Raw materials not in the packs use CC-CEDICT, including 雄黄 (115111).

// The words of cloth, metal, food and drinks that the world can make, from the
// evidence: word, reading, domain, what is true of it, the character it is
// drawn with and its reading, its colour, and what it means.
const WORDS_ = `
  桑树 sāngshù cloth form=plant 桑 sāng v mulberry_tree
  柘 zhè cloth form=plant 柘 zhè v (bound_form)_Chinese_mulberry_(Maclura_tricuspidata)
  蚕 cán cloth form=animal;fibre=silk 蚕 cán p silkworm
  草棉 cǎomián cloth form=plant;fibre=cotton 棉 mián w Levant_cotton
  矿石 kuàngshí metal form=ore 矿 kuàng s ore
  桑叶 sāngyè cloth form=leaf 叶 yè v mulberry_leaf
  桑椹 sāngshèn food form=fruit 椹 shèn o variant_of_桑葚[sang1_shen4]
  籽棉 zǐmián cloth form=fibre;fibre=cotton;finish=raw 棉 mián w unginned_cotton
  大麻 dàmá cloth form=plant;fibre=hemp 麻 má n hemp_(Cannabis_sativa)
  苎麻 zhùmá cloth form=plant;fibre=ramie 苎 zhù g (botany)_ramie_(Boehmeria_nivea)
  葛 gé cloth form=plant;fibre=kudzu 葛 gé g kudzu_(Pueraria_lobata)
  蓝 lán cloth form=dyestuff;dye=blue 蓝 lán b indigo_plant
  羊毛 yángmáo cloth form=fibre;fibre=wool 毛 máo n wool;_fleece
  铁矿 tiěkuàng metal form=ore;metal=iron 铁 tiě k iron_ore
  铜矿 tóngkuàng metal form=ore;metal=copper 铜 tóng c copper_ore
  锡矿 xīkuàng metal form=ore;metal=tin 锡 xī s tin_ore
  银矿 yínkuàng metal form=ore;metal=silver 银 yín w silver_ore
  金矿 jīnkuàng metal form=ore;metal=gold 金 jīn a gold_ore
  煤炭 méitàn metal form=fuel 煤 méi s coal
  岩盐 yányán food form=salt;seasoning=salty 盐 yán o rock_salt
  卤水 lǔshuǐ food form=brine;seasoning=salty 卤 lǔ o brine
  冰 bīng food form=ice 冰 bīng o ice
  蜂蜜 fēngmì food form=honey;seasoning=sweet 蜜 mì o honey
  黄蜡 huánglà metal form=wax 蜡 là s beeswax
  稻谷 dàogǔ food form=grain;ingredient=rice 稻 dào o unhusked_rice
  糯米 nuòmǐ food form=grain;ingredient=glutinous-rice 糯 nuò o glutinous_rice_(Oryza_sativa_var._glutinosa)
  小麦 xiǎomài food form=grain;ingredient=wheat 麦 mài o wheat
  小米 xiǎomǐ food form=grain;ingredient=millet 米 mǐ o millet
  黍米 shǔmǐ food form=grain;ingredient=millet 黍 shǔ o husked_proso_millet_grain
  高粱 gāoliáng food form=grain;ingredient=sorghum 粱 liáng o sorghum
  荞麦 qiáomài food form=grain;ingredient=buckwheat 荞 qiáo o buckwheat
  稗子 bàizi food form=grain;ingredient=barnyard-millet 稗 bài o barnyard_grass
  黄豆 huángdòu food form=pulse;ingredient=soybean 豆 dòu o soybean
  黑豆 hēidòu food form=pulse;ingredient=soybean 豆 dòu o black_soybean
  绿豆 lǜdòu food form=pulse;ingredient=mung-bean 豆 dòu o mung_bean
  赤小豆 chìxiǎodòu food form=pulse;ingredient=red-bean 豆 dòu o rice_bean_(Vigna_umbellata)
  菜籽 càizǐ food form=oilseed;ingredient=rapeseed 籽 zǐ o rapeseed
  甘蔗 gānzhe food form=plant;ingredient=sugar-cane 蔗 zhè o sugar_cane
  白菜 báicài food form=vegetable 菜 cài o Chinese_cabbage,_esp._napa_cabbage_(Brassica_rapa_subsp._pekinensis)
  芥菜 jiècài food form=vegetable 芥 jiè o leaf_mustard_(Brassica_juncea)
  萝卜 luóbo food form=vegetable 萝 luó o radish_(Raphanus_sativus),_esp._daikon
  菠菜 bōcài food form=vegetable 菠 bō o spinach
  韭菜 jiǔcài food form=vegetable 韭 jiǔ o garlic_chives_(Allium_tuberosum),_aka_Chinese_chives
  葱 cōng food form=vegetable 葱 cōng o scallion
  蒜 suàn food form=vegetable 蒜 suàn o garlic
  芹菜 qíncài food form=vegetable 芹 qín o celery_(Apium_graveolens)
  莴苣 wōjù food form=vegetable 莴 wō o lettuce_(Lactuca_sativa)
  苋菜 xiàncài food form=vegetable 苋 xiàn o amaranth_greens_(genus_Amaranthus)
  茄子 qiézi food form=vegetable 茄 qié o eggplant_(Solanum_melongena_L.)
  黄瓜 huángguā food form=vegetable 瓜 guā o cucumber
  甜瓜 tiánguā food form=fruit 瓜 guā o muskmelon
  芋头 yùtou food form=root 芋 yù o taro
  生姜 shēngjiāng food form=spice 姜 jiāng o fresh_ginger
  花椒 huājiāo food form=spice 椒 jiāo o Sichuan_pepper
  茴香 huíxiāng food form=spice 茴 huí o fennel_(Foeniculum_vulgare)
  胡荽 húsuī food form=vegetable 荽 suī o coriander;_cilantro
  紫苏 zǐsū food form=vegetable 苏 sū o perilla;_shiso
  竹笋 zhúsǔn food form=vegetable;ingredient=bamboo-shoot 笋 sǔn o bamboo_shoot
  蕨菜 juécài food form=vegetable 蕨 jué o edible_fern_fronds_(fiddleheads),_esp._bracken_fern_(Pteridium_aquilinum)
  蘑菇 mógu food form=fungus 菇 gū o mushroom
  茯苓 fúlíng food form=fungus 苓 líng o Wolfiporia_extensa_(a_wood-decay_fungus);_fu_ling;_tuckahoe
  莲藕 lián'ǒu food form=root;ingredient=lotus-root 藕 ǒu o lotus_root
  莲子 liánzǐ food form=nut;ingredient=lotus-seed 莲 lián o lotus_seed
  菱角 língjiao food form=nut;ingredient=water-caltrop 菱 líng o water_caltrop_(Trapa_species),_aquatic_plant_with_edible_seeds
  芡实 qiànshí food form=grain;ingredient=euryale 芡 qiàn o Gorgon_fruit
  菰米 gūmǐ food form=grain;ingredient=wild-rice 菰 gū o grain_of_the_water_plant_gu
  梅子 méizi food form=fruit;seasoning=sour 梅 méi o plum
  桃子 táozi food form=fruit 桃 táo o peach
  李子 lǐzi food form=fruit 李 lǐ o plum
  杏子 xìngzi food form=fruit 杏 xìng o apricot
  梨子 lízi food form=fruit 梨 lí o pear
  柿子 shìzi food form=fruit;ingredient=persimmon 柿 shì o persimmon
  枣子 zǎozi food form=fruit;ingredient=jujube 枣 zǎo o jujube
  栗子 lìzi food form=nut 栗 lì o chestnut
  榛子 zhēnzi food form=nut 榛 zhēn o hazelnut
  松子 sōngzǐ food form=nut 松 sōng o pine_nut
  葡萄 pútao food form=fruit;ingredient=grape 葡 pú o grape
  石榴 shíliu food form=fruit 榴 liú o pomegranate
  樱桃 yīngtáo food form=fruit 樱 yīng o cherry
  枇杷 pípa food form=fruit 枇 pí o loquat_fruit
  山楂 shānzhā food form=fruit 楂 zhā o Chinese_hawthorn_(Crataegus_pinnatifida)
  橘子 júzi food form=fruit;ingredient=citrus 橘 jú o mandarin_orange;_tangerine;_(loosely)_orange
  柑子 gānzi food form=fruit;ingredient=citrus 柑 gān o mandarin_orange
  橙子 chéngzi food form=fruit;ingredient=citrus 橙 chéng o orange
  柚子 yòuzi food form=fruit;ingredient=citrus 柚 yòu o pomelo_(Citrus_maxima_or_C._grandis)
  荔枝 lìzhī food form=fruit 荔 lì o litchi_or_lychee_fruit_(Litchi_chinensis_Sonn.)
  橄榄 gǎnlǎn food form=fruit 橄 gǎn o Chinese_olive
  槟榔 bīnglang food form=nut 槟 bīng o betel_palm_(Areca_catechu);_betel_nut
  椰子 yēzi food form=fruit 椰 yē o a_coconut
  甘蕉 gānjiāo food form=fruit 蕉 jiāo o a_type_of_banana_(Musa_×_paradisiaca)
  茱萸 zhūyú food form=spice 茱 zhū o cornel_(Cornus_spp.)
  猪肉 zhūròu food form=meat;ingredient=pork 肉 ròu o pork
  羊肉 yángròu food form=meat;ingredient=mutton 羊 yáng o mutton
  牛肉 niúròu food form=meat;ingredient=beef 牛 niú o beef
  马肉 mǎròu food form=meat;ingredient=horse 马 mǎ o horsemeat
  驴肉 lǘròu food form=meat;ingredient=donkey 驴 lǘ o donkey_meat
  牛乳 niúrǔ food form=milk;ingredient=milk 乳 rǔ o cow's_milk
  羊奶 yángnǎi food form=milk;ingredient=milk 奶 nǎi o sheep's_milk
  马奶 mǎnǎi food form=milk;ingredient=milk 奶 nǎi o mare's_milk
  鸡蛋 jīdàn food form=egg;ingredient=chicken 蛋 dàn o hen's_egg
  鸡肉 jīròu food form=meat;ingredient=chicken 鸡 jī o chicken_(as_food)
  鹿肉 lùròu food form=meat;ingredient=venison 鹿 lù o venison
  兔肉 tùròu food form=meat;ingredient=hare 兔 tù o rabbit_meat
  鱼肉 yúròu food form=meat;ingredient=fish 鱼 yú o flesh_of_fish
  蚕茧 cánjiǎn cloth form=cocoon;fibre=silk 茧 jiǎn p silkworm_cocoon
  蚕沙 cánshā cloth form=waste 沙 shā v silkworm_guano_(excrement)
  生丝 shēngsī cloth form=yarn;fibre=silk;finish=raw 丝 sī p raw_silk
  蚕蛹 cányǒng cloth form=waste 蛹 yǒng v silkworm_chrysalis;_silkworm_pupa
  熟丝 shúsī cloth form=yarn;fibre=silk;finish=degummed 丝 sī p silk_raw_material_(prepared_by_boiling_in_soap)
  绢 juàn cloth form=cloth;fibre=silk;weave=plain 绢 juàn p fine_silk_tabby;_thin,_tough_silk_fabric.
  练 liàn cloth form=cloth;fibre=silk;dye=white;finish=degummed 练 liàn p (literary)_white_silk
  丝绵 sīmián cloth form=floss;fibre=silk 绵 mián p silk_floss
  棉絮 miánxù cloth form=floss;fibre=cotton 絮 xù w cotton_wadding
  棉籽 miánzǐ cloth form=waste 籽 zǐ v cottonseed
  丝线 sīxiàn cloth form=thread;fibre=silk 线 xiàn p silk_thread_(for_sewing);_silk_yarn_(for_weaving)
  棉纱 miánshā cloth form=yarn;fibre=cotton 纱 shā w cotton_yarn
  棉线 miánxiàn cloth form=thread;fibre=cotton 线 xiàn w cotton_thread
  绒线 róngxiàn cloth form=thread;fibre=wool 绒 róng n woolen_thread
  麻线 máxiàn cloth form=thread;fibre=hemp 线 xiàn n thread_twisted_from_hemp
  麻绳 máshéng cloth form=rope;fibre=hemp 绳 shéng n rope_made_of_hemp,_flax,_jute,_etc.
  棕绳 zōngshéng cloth form=rope;fibre=coir 棕 zōng v rope_of_palm_fiber
  罗 luó cloth form=cloth;fibre=silk;weave=gauze 罗 luó p gauze
  纱 shā cloth form=cloth;weave=gauze 纱 shā v muslin
  绉纱 zhòushā cloth form=cloth;weave=crepe 绉 zhòu v crepe_(fabric)
  绫 líng cloth form=cloth;fibre=silk;weave=figured 绫 líng p a_thin_type_of_silk_fabric_resembling_satin;_damask
  绸 chóu cloth form=cloth;fibre=silk 绸 chóu p (light)_silk
  缎 duàn cloth form=cloth;fibre=silk;weave=satin 缎 duàn p satin
  锦 jǐn cloth form=cloth;fibre=silk;weave=brocade;dye=patterned 锦 jǐn p brocade
  缂丝 kèsī cloth form=cloth;fibre=silk;weave=tapestry;dye=patterned 缂 kè p kesi_or_k’o-ssu,_Chinese_silk_tapestry_woven_in_a_pictorial_design
  绵绸 miánchóu cloth form=cloth;fibre=waste-silk 绸 chóu v rough-textured_fabric_of_waste_silk
  棉布 miánbù cloth form=cloth;fibre=cotton 布 bù w cotton_cloth
  夏布 xiàbù cloth form=cloth;fibre=ramie 夏 xià g ramie_cloth_for_summer_clothes
  葛布 gébù cloth form=cloth;fibre=kudzu 布 bù g hemp_cloth
  麻布 mábù cloth form=cloth;fibre=hemp 布 bù n linen_cloth;_hemp_cloth
  褐 hè cloth form=cloth;fibre=wool 褐 hè n coarse_hemp_cloth
  渔网 yúwǎng cloth form=net;weave=net 网 wǎng v fishing_net
  毡 zhān cloth form=felt;fibre=wool 毡 zhān n felt_(fabric)
  蓝靛 lándiàn cloth form=dyestuff;dye=blue 靛 diàn b indigo
  花布 huābù cloth form=cloth;dye=patterned 布 bù v printed_cloth
  夹缬 jiáxié cloth form=cloth;dye=clamp-resist 缬 xié v cloth_dyed_between_two_carved_boards
  袍 páo cloth form=garment 袍 páo v gown_(lined)
  衫 shān cloth form=garment;finish=unlined 衫 shān v garment
  裙 qún cloth form=garment 裙 qún v (bound_form)_skirt
  裤 kù cloth form=garment 裤 kù v trousers
  袜 wà cloth form=footwear 袜 wà v socks
  衣裳 yīshang cloth form=garment 衣 yī v (coll.)_clothes
  被子 bèizi cloth form=bedding 被 bèi v blanket;_quilt
  头巾 tóujīn cloth form=headwear 巾 jīn v cloth_head_covering_worn_by_men_in_ancient_times
  手巾 shǒujīn cloth form=kerchief 巾 jīn v hand_towel
  手帕 shǒupà cloth form=kerchief 帕 pà v handkerchief
  包袱 bāofu cloth form=wrapper 袱 fú v wrapping_cloth
  腰带 yāodài cloth form=belt 带 dài v belt
  布袋 bùdài cloth form=bag 袋 dài v sack
  门帘 ménlián cloth form=hanging 帘 lián v door_curtain;_portière
  帐子 zhàngzi cloth form=hanging 帐 zhàng v mosquito_net
  围裙 wéiqún cloth form=garment 裙 qún v apron
  汗衫 hànshān cloth form=garment 衫 shān v undershirt
  里衣 lǐyī cloth form=garment 衣 yī v garment_worn_next_to_the_skin
  旗 qí cloth form=banner 旗 qí v flag
  褥子 rùzi cloth form=bedding;finish=padded 褥 rù v cotton-padded_mattress
  枕头 zhěntou cloth form=bedding 枕 zhěn v pillow
  道袍 dàopáo cloth form=garment 袍 páo v Taoist_robe
  袈裟 jiāshā cloth form=garment;finish=patched 裟 shā v kasaya_(robe_of_a_Buddhist_monk_or_nun)_(loanword_from_Sanskrit)
  公服 gōngfú cloth form=garment 服 fú v court_robes;_imperial_uniform
  朝服 cháofú cloth form=garment 朝 cháo v court_dress_in_former_times
  战袍 zhànpáo cloth form=garment 战 zhàn v (old)_combat_robe
  直裰 zhíduō cloth form=garment 裰 duō v everyday_robe_worn_at_home_in_ancient_times
  深衣 shēnyī cloth form=garment 深 shēn v shenyi_(a_type_of_Han_Chinese_clothing_commonly_worn_from_the_pre-Shang_dynasty_periods_to_the_Han_dynasty)
  襁褓 qiǎngbǎo cloth form=garment 褓 bǎo v swaddling_clothes
  盖头 gàitou cloth form=headwear 盖 gài v kerchief_(used_to_cover_the_head_of_a_bride)
  披风 pīfēng cloth form=garment 披 pī v cape
  酒旗 jiǔqí cloth form=banner 旗 qí v shop_sign_for_a_liquor-selling_establishment
  香囊 xiāngnáng cloth form=bag 囊 náng v spice_bag
  褡裢 dālian cloth form=bag 裢 lián v cloth_pouch_open_in_the_middle,_forming_two_bags
  帷幕 wéimù cloth form=hanging 幕 mù v heavy_curtain
  幡 fān cloth form=banner 幡 fān v banner
  布帆 bùfān cloth form=sail 帆 fān v cloth_sail
  帐篷 zhàngpeng cloth form=tent 帐 zhàng v tent
  抹胸 mòxiōng cloth form=garment 抹 mò v old_feminine_garment,_covering_chest_and_abdomen
  幞头 fútóu cloth form=headwear 幞 fú v a_kind_of_headscarf_worn_by_men_in_ancient_China
  丧服 sāngfú cloth form=garment 丧 sāng v mourning_garment
  棉袄 mián'ǎo cloth form=garment;fibre=cotton;finish=padded 袄 ǎo w cotton-padded_jacket
  棉被 miánbèi cloth form=bedding;fibre=cotton;finish=padded 被 bèi w comforter;_quilt
  棉衣 miányī cloth form=garment;fibre=cotton;finish=padded 衣 yī w cotton-padded_clothes
  绵衣 miányī cloth form=garment;finish=padded 衣 yī v garment_padded_with_floss
  纱帽 shāmào cloth form=headwear;weave=gauze 帽 mào v gauze_hat
  纱帐 shāzhàng cloth form=hanging;weave=gauze 帐 zhàng v gauze_bed_curtain_against_mosquitoes
  罗衣 luóyī cloth form=garment;fibre=silk;weave=gauze 罗 luó p garment_of_silk_gauze
  麻衣 máyī cloth form=garment;fibre=hemp 衣 yī n hemp_garment
  麻鞋 máxié cloth form=footwear;fibre=hemp 鞋 xié n hempen_shoes
  毡笠 zhānlì cloth form=headwear;fibre=wool 笠 lì n felt_hat
  毡帽 zhānmào cloth form=headwear;fibre=wool 帽 mào n felt_hat
  毡靴 zhānxuē cloth form=footwear;fibre=wool 靴 xuē n felt_boots
  穹庐 qiónglú cloth form=tent 庐 lú v yurt_(round_tent)
  破布 pòbù cloth form=waste 破 pò v rag
  百衲衣 bǎinàyī cloth form=garment;finish=patched 衲 nà v heavily_patched_garment;_patchy_garment
  袼褙 gēbei cloth form=sheet;finish=pasted 褙 bèi v odd_bits_of_cloth_pasted_together_for_making_cloth_shoes_or_other_items
  布鞋 bùxié cloth form=footwear 鞋 xié v cloth_shoes
  刺绣 cìxiù cloth form=embroidery;finish=embroidered 绣 xiù v embroidery
  绣鞋 xiùxié cloth form=footwear;finish=embroidered 鞋 xié v embroidered_shoe_traditionally_worn_by_women
  霞帔 xiápèi cloth form=garment;finish=embroidered 帔 pèi v woman's_stole_embroidered_with_bright_clouds
  绣帘 xiùlián cloth form=hanging;finish=embroidered 帘 lián v ornate_embroidered_curtain
  荷包 hébāo cloth form=bag;finish=embroidered 包 bāo v embroidered_pouch_for_carrying_loose_change_etc
  蟒袍 mǎngpáo cloth form=garment;finish=embroidered 蟒 mǎng v official_robe_worn_by_ministers_during_the_Ming_明_(1368-1644)_and_Qing_清_(1644-1911)_dynasties
  绣球 xiùqiú cloth form=toy;finish=embroidered 球 qiú v embroidered_ball_(traditional_ornament)
  纨扇 wánshàn cloth form=fan;fibre=silk 扇 shàn p round_silk_fan
  帛书 bóshū cloth form=writing;fibre=silk 帛 bó p silk_manuscript
  木炭 mùtàn metal form=fuel 炭 tàn s charcoal
  缸 gāng food form=vessel 缸 gāng o vat
  瓮 wèng food form=vessel 瓮 wèng o earthen_jar
  甑 zèng food form=vessel;method=steamed 甑 zèng o rice_pot
  罐子 guànzi food form=vessel 罐 guàn o jar
  砂锅 shāguō food form=vessel 砂 shā o earthenware_pot
  碗 wǎn food form=vessel 碗 wǎn o bowl
  酱缸 jiànggāng food form=vessel 缸 gāng o large_pottery_container_for_making_and_storing_soy_sauce,_thick_sauces_made_from_fermented_soybeans,_and_vegetables_pickled_in_sauces
  染缸 rǎngāng cloth form=vessel 染 rǎn v dye_vat
  坩埚 gānguō metal form=vessel 埚 guō s crucible
  模 mú metal form=mould 模 mú s mold
  生铁 shēngtiě metal form=metal;metal=iron;smelting=pig 铁 tiě k pig_iron
  炉渣 lúzhā metal form=slag 渣 zhā s furnace_slag
  熟铁 shútiě metal form=metal;metal=iron;smelting=wrought 熟 shú k wrought_iron
  红铜 hóngtóng metal form=metal;metal=copper;smelting=refined 铜 tóng c copper_(chemistry)
  银 yín metal form=metal;metal=silver 银 yín w silver
  铅 qiān metal form=metal;metal=lead 铅 qiān k lead_(chemistry)
  锡 xī metal form=metal;metal=tin 锡 xī s tin_(chemistry)
  金 jīn metal form=metal;metal=gold 金 jīn a gold
  青铜 qīngtóng metal form=metal;alloy=bronze 青 qīng c bronze_(alloy_of_copper_铜_and_tin_锡[xi1])
  锡镴 xīlà metal form=metal;alloy=pewter 镴 là s pewter_(alloy_of_tin_锡,_lead_铅_and_other_metals)
  钢 gāng metal form=metal;alloy=steel 钢 gāng s steel
  铁钉 tiědīng metal form=fitting;metal=iron 钉 dīng k iron_nail;_wire_nail
  铁线 tiěxiàn metal form=wire;metal=iron;working=drawn 线 xiàn k iron_wire
  锯 jù metal form=tool 锯 jù s a_saw
  铁锚 tiěmáo metal form=anchor;metal=iron;working=forged 锚 máo k iron_anchor
  铁链 tiěliàn metal form=chain;metal=iron 链 liàn k iron_chain
  铁片 tiěpiàn metal form=sheet;metal=iron 片 piàn k thin_flat_piece_of_iron
  锄头 chútou metal form=tool 锄 chú s hoe
  镰刀 liándāo metal form=tool 镰 lián s sickle
  斧头 fǔtóu metal form=tool 斧 fǔ s hatchet
  铁锹 tiěqiāo metal form=tool;metal=iron 锹 qiāo k spade
  铁钩 tiěgōu metal form=tool;metal=iron 钩 gōu k iron_hook
  鱼钩 yúgōu metal form=tool 钩 gōu s fishhook
  铁钳 tiěqián metal form=tool;metal=iron 钳 qián k iron_pliers
  铁锤 tiěchuí metal form=tool;metal=iron 锤 chuí k hammer_(with_an_iron_head)
  铁砧 tiězhēn metal form=tool;metal=iron 砧 zhēn k anvil
  马镫 mǎdèng metal form=tack 镫 dèng s stirrup
  铁环 tiěhuán metal form=fitting;metal=iron 环 huán k an_iron_ring
  锁 suǒ metal form=lock 锁 suǒ s a_lock
  门环 ménhuán metal form=fitting 环 huán s door_knocker_(in_the_shape_of_a_ring)
  火镰 huǒlián metal form=tool 镰 lián s fire_striker
  耙 pá metal form=tool 耙 pá s a_rake
  铁尺 tiěchǐ metal form=tool;metal=iron 尺 chǐ k iron_ruler
  刨子 bàozi metal form=tool 刨 bào s plane
  錾子 zànzi metal form=tool 錾 zàn s chisel
  戥子 děngzi metal form=instrument 戥 děng s small_steelyard_for_weighing_money_and_similar_items
  铁落 tiěluò metal form=scale;metal=iron;working=forged 落 luò k scale_that_falls_when_iron_is_hammered
  刀 dāo metal form=weapon;working=forged 刀 dāo s knife;_blade;_single-edged_sword;_cutlass
  剪刀 jiǎndāo cloth form=tool 剪 jiǎn v scissors
  剑 jiàn metal form=weapon;working=forged 剑 jiàn s double-edged_sword
  菜刀 càidāo metal form=tool 刀 dāo s kitchen_knife
  柴刀 cháidāo metal form=tool 柴 chái s firewood_axe_or_machete
  剃刀 tìdāo metal form=tool 剃 tì s razor
  匕首 bǐshǒu metal form=weapon 匕 bǐ s dagger
  枪 qiāng metal form=weapon 枪 qiāng s spear
  矛 máo metal form=weapon 矛 máo s spear;_lance;_pike
  戟 jǐ metal form=weapon 戟 jǐ s halberd
  钺 yuè metal form=weapon 钺 yuè s battle-ax
  锏 jiǎn metal form=weapon 锏 jiǎn s ancient_weapon_like_a_long_solid_metal_truncheon
  腰刀 yāodāo metal form=weapon 腰 yāo s sabre_worn_at_the_waist
  朴刀 pōdāo metal form=weapon 朴 pō s sword_with_a_curved_blade_and_a_long_hilt,_wielded_with_both_hands
  箭镞 jiànzú metal form=weapon 镞 zú s arrowhead
  锉 cuò metal form=tool 锉 cuò s file_(tool_used_for_smoothing)
  凿 záo metal form=tool 凿 záo s (bound_form)_chisel
  锥子 zhuīzi metal form=tool 锥 zhuī s awl
  钻子 zuànzi metal form=tool 钻 zuàn s drill_(tool)
  镊子 nièzi metal form=tool 镊 niè s tweezers;_forceps
  铡刀 zhádāo metal form=tool 铡 zhá s lever-style_guillotine_(for_chopping_fodder_etc)
  针 zhēn cloth form=tool 针 zhēn v needle
  锁子甲 suǒzǐjiǎ metal form=armour 甲 jiǎ s coat_of_linked_rings
  铁甲 tiějiǎ metal form=armour;metal=iron 铁 tiě k mail_plating
  铠甲 kǎijiǎ metal form=armour 甲 jiǎ s armor
  铜锣 tóngluó metal form=gong;alloy=bronze;working=hammered 锣 luó c gong
  铙钹 náobó metal form=cymbal 钹 bó s large_cymbals;_bo
  银盘 yínpán metal form=vessel;metal=silver 盘 pán w silver_plate
  锅 guō metal form=vessel 锅 guō s pot;_pan;_wok;_cauldron
  犁铧 líhuá metal form=tool;metal=iron 犁 lí k plowshare
  釜 fǔ metal form=vessel 釜 fǔ s cauldron
  鏊子 àozi metal form=vessel 鏊 ào s griddle
  铛 chēng metal form=vessel 铛 chēng s griddle
  铁牛 tiěniú metal form=statue;metal=iron;working=cast 牛 niú k iron_ox_(thrown_into_rivers_in_ancient_times_as_a_ritual_for_warding_off_floods)
  铜镜 tóngjìng metal form=mirror;alloy=bronze;working=cast 镜 jìng c bronze_mirror
  钟 zhōng metal form=bell;working=cast 钟 zhōng s a_(large)_bell
  铃 líng metal form=bell 铃 líng s (small)_bell
  铜钱 tóngqián metal form=coin;metal=copper;working=cast 钱 qián c copper_coin_(round_with_a_square_hole_in_the_middle,_used_in_former_times_in_China)
  香炉 xiānglú metal form=vessel 炉 lú s incense_burner
  烛台 zhútái metal form=lamp 烛 zhú s candlestick
  灯台 dēngtái metal form=lamp 灯 dēng s lampstand
  云板 yúnbǎn metal form=gong;working=cast 板 bǎn s cloud-shaped_sounding_plate
  鼎 dǐng metal form=vessel;alloy=bronze;working=cast 鼎 dǐng c ancient_cooking_cauldron_with_two_looped_handles_and_three_or_four_legs
  簋 guǐ metal form=vessel;alloy=bronze 簋 guǐ c ancient_bronze_food_vessel_with_a_round_mouth_and_two_or_four_handles
  彝器 yíqì metal form=vessel;alloy=bronze 彝 yí c sacrificial_vessel
  编钟 biānzhōng metal form=bell;alloy=bronze;working=cast 编 biān c set_of_bells_(old_Chinese_music_instrument)
  铜鼓 tónggǔ metal form=drum;alloy=bronze 鼓 gǔ c bronze_drum
  五铢钱 wǔzhūqián metal form=coin;metal=copper;working=cast 铢 zhū c five-zhu_coin_of_the_Han_to_Sui
  刀币 dāobì metal form=coin;alloy=bronze 币 bì c knife_money_(bronze,_knife-shaped_commodity_money_used_during_the_Zhou_dynasty)
  铜壶 tónghú metal form=vessel;metal=copper 壶 hú c copper_pot_(for_containing_water)
  铜铃 tónglíng metal form=bell;metal=copper 铃 líng c bell_made_of_copper_or_bronze
  手炉 shǒulú metal form=vessel 炉 lú s handwarmer
  火盆 huǒpén metal form=vessel 盆 pén s brazier
  铜器 tóngqì metal form=vessel;metal=copper 器 qì c copper_ware
  铜像 tóngxiàng metal form=statue;metal=copper;working=cast 像 xiàng c bronze_statue
  铜印 tóngyìn metal form=seal;metal=copper;working=cast 印 yìn c copper_seal_of_office
  铜钟 tóngzhōng metal form=bell;metal=copper;working=cast 钟 zhōng c copper_bell
  铜人 tóngrén metal form=statue;metal=copper;working=cast 铜 tóng c figure_cast_in_bronze
  银锭 yíndìng metal form=ingot;metal=silver 锭 dìng w silver_ingot
  银器 yínqì metal form=vessel;metal=silver 银 yín w article_made_of_silver
  金锭 jīndìng metal form=ingot;metal=gold 锭 dìng a gold_bar;_gold_ingot
  金器 jīnqì metal form=vessel;metal=gold 金 jīn a article_made_of_gold
  金印 jīnyìn metal form=seal;metal=gold 印 yìn a golden_seal
  马蹄金 mǎtíjīn metal form=ingot;metal=gold 蹄 tí a gold_cast_in_the_shape_of_horse's_hoofs
  锡器 xīqì metal form=vessel;metal=tin 锡 xī s tin_object;_tinware
  碎银 suìyín metal form=scrap;metal=silver 碎 suì w loose_bits_of_silver_used_as_money
  金箔 jīnbó metal form=leaf;metal=gold;working=beaten 箔 bó a gold_leaf
  钗 chāi metal form=ornament 钗 chāi s hairpin
  钏 chuàn metal form=ornament 钏 chuàn s bracelet
  戒指 jièzhi metal form=ornament 戒 jiè s (finger)_ring
  指环 zhǐhuán metal form=ornament 环 huán s (finger)_ring
  耳环 ěrhuán metal form=ornament 耳 ěr s earring
  簪子 zānzi metal form=ornament 簪 zān s hairpin;_hair_clasp
  手镯 shǒuzhuó metal form=ornament 镯 zhuó s bracelet
  步摇 bùyáo metal form=ornament 摇 yáo s dangling_ornament_worn_by_women
  金冠 jīnguān metal form=ornament;metal=gold 冠 guān a cap_which_is_ornamented_with_gold
  凤冠 fèngguān metal form=ornament 冠 guān s phoenix_coronet_worn_by_imperial_wives_and_concubines
  金带 jīndài metal form=belt;metal=gold 带 dài a belt_trimmed_with_gold
  银箔 yínbó metal form=leaf;metal=silver;working=beaten 箔 bó w silver_foil
  锡箔 xībó metal form=leaf;metal=tin;working=beaten 箔 bó s tinfoil
  金线 jīnxiàn cloth form=thread;fibre=gold 线 xiàn a gold_thread
  铁锈 tiěxiù metal form=rust;metal=iron 锈 xiù k rust
  废铁 fèitiě metal form=scrap;metal=iron 废 fèi k scrap_iron
  织机 zhījī cloth form=machine 机 jī v loom
  腰机 yāojī cloth form=machine 机 jī v loom_braced_by_the_weaver's_waist
  花机 huājī cloth form=machine;weave=figured 机 jī v large_drawloom_for_patterned_silk
  纺车 fǎngchē cloth form=machine 纺 fǎng v spinning_wheel
  缫车 sāochē cloth form=machine;fibre=silk 缫 sāo p wheel_for_reeling_silk
  蚕箔 cánbó cloth form=tool 箔 bó v bamboo_tray_for_raising_silkworms
  榨 zhà food form=machine;method=pressed 榨 zhà o device_for_extracting_juice,_oils_etc
  风箱 fēngxiāng metal form=tool 箱 xiāng s bellows
  连枷 liánjiā food form=tool 枷 jiā o flail
  碓 duì food form=tool 碓 duì o pestle
  衣架 yījià cloth form=furniture 架 jià v clothes_rack
  案板 ànbǎn food form=tool 案 àn o kneading_or_chopping_board
  砧板 zhēnbǎn food form=tool 板 bǎn o cutting_board;_chopping_block
  擀面杖 gǎnmiànzhàng food form=tool 擀 gǎn o rolling_pin
  蒸笼 zhēnglóng food form=vessel;method=steamed 笼 lóng o steamer_basket_(e.g._for_dim_sum)
  食盒 shíhé food form=vessel 盒 hé o wooden_box_for_carrying_food
  梭 suō cloth form=tool 梭 suō v (textiles)_shuttle
  绷子 bēngzi cloth form=tool 绷 bēng v embroidery_frame
  绣架 xiùjià cloth form=tool 架 jià v embroidery_frame
  筛子 shāizi food form=tool 筛 shāi o sieve
  簸箕 bòjī food form=tool 箕 jī o wicker_or_bamboo_winnowing_basket
  绷弓 bēnggōng cloth form=tool;fibre=cotton 弓 gōng w bow-shaped_tool_used_to_fluff_cotton
  捣衣杵 dǎoyīchǔ cloth form=tool 杵 chǔ v mallet_for_beating_cloth
  纺锤 fǎngchuí cloth form=tool 纺 fǎng v spindle
  水碓 shuǐduì food form=machine 碓 duì o tool_that_uses_water_power_for_husking_rice_with_a_mortar_and_pestle,_a_trip_hammer
  石磨 shímò food form=tool 磨 mò o grindstone
  石臼 shíjiù food form=tool 臼 jiù o stone_mortar
  碾子 niǎnzi food form=tool 碾 niǎn o roller_(used_for_milling_or_crushing)
  磨刀石 módāoshí metal form=tool 磨 mó s whetstone_(for_honing_knives)
  水碾 shuǐniǎn food form=machine 碾 niǎn o water_mill
  灶 zào food form=hearth 灶 zào o kitchen_stove
  炉 lú metal form=furnace 炉 lú s furnace
  仓 cāng food form=workplace 仓 cāng o granary
  白米 báimǐ food form=grain;ingredient=rice 米 mǐ o (polished)_rice
  糙米 cāomǐ food form=grain;ingredient=rice 糙 cāo o brown_rice
  米糠 mǐkāng food form=byproduct;ingredient=rice 糠 kāng o rice_bran
  稻草 dàocǎo food form=byproduct;ingredient=rice 草 cǎo o rice_straw
  面 miàn food form=flour;ingredient=wheat 面 miàn o flour
  麸皮 fūpí food form=byproduct;ingredient=wheat 麸 fū o bran_(esp._of_wheat)
  糯米粉 nuòmǐfěn food form=flour;ingredient=glutinous-rice 粉 fěn o glutinous_rice_flour
  米粉 mǐfěn food form=flour;ingredient=rice 粉 fěn o rice_flour
  粉皮 fěnpí food form=noodle;ingredient=mung-bean 粉 fěn o thin_sheets_made_from_mung_bean_starch
  盐卤 yánlǔ food form=brine 卤 lǔ o brine
  豆腐脑 dòufunǎo food form=curd;ingredient=soybean;method=curdled 腐 fǔ o soft_bean_curd
  豆渣 dòuzhā food form=byproduct;ingredient=soybean 渣 zhā o okara_(i.e._soy_pulp,_a_by-product_of_making_soymilk_or_tofu)
  豆腐 dòufu food form=curd;ingredient=soybean;method=curdled 腐 fǔ o tofu
  豆腐干 dòufugān food form=curd;ingredient=soybean;method=pressed 干 gān o see_豆干[dou4_gan1]
  菜油 càiyóu food form=oil;ingredient=rapeseed;method=pressed 油 yóu o rapeseed_oil;_canola_oil
  豆油 dòuyóu food form=oil;ingredient=soybean;method=pressed 油 yóu o soy_bean_oil
  蔗浆 zhèjiāng food form=juice;ingredient=sugar-cane;method=pressed 浆 jiāng o juice_pressed_from_sugar_cane
  蔗渣 zhèzhā food form=byproduct;ingredient=sugar-cane;method=pressed 蔗 zhè o bagasse_(sugar_cane_waste)
  面团 miàntuán food form=dough;ingredient=wheat 团 tuán o dough
  浆糊 jiànghu cloth form=paste 糊 hū v paste
  面条 miàntiáo food form=noodle;ingredient=wheat 条 tiáo o noodles
  饭 fàn food form=cooked-grain 饭 fàn o cooked_rice
  粥 zhōu food form=porridge;method=boiled 粥 zhōu o congee
  豆粥 dòuzhōu food form=porridge;method=boiled 粥 zhōu o porridge_boiled_with_beans
  馎饦 bótuō food form=noodle;ingredient=wheat;method=boiled 饦 tuō o a_type_of_short_and_wide_noodle
  汤饼 tāngbǐng food form=noodle;ingredient=wheat;method=boiled 汤 tāng o boiled_dough_in_soup,_like_noodle_soup
  肉馅 ròuxiàn food form=filling;ingredient=meat 馅 xiàn o ground_meat
  馄饨 húntun food form=dumpling;ingredient=wheat;method=boiled 饨 tún o wonton;_Chinese_ravioli_(served_in_soup)
  粽子 zòngzi food form=dumpling;ingredient=glutinous-rice;method=boiled 粽 zòng o glutinous_rice_and_choice_of_filling_wrapped_in_leaves_and_steamed_or_boiled
  红糖 hóngtáng food form=sugar;ingredient=sugar-cane;seasoning=sweet 糖 táng o brown_sugar
  白糖 báitáng food form=sugar;ingredient=sugar-cane;seasoning=sweet 糖 táng o (refined)_white_sugar
  冰糖 bīngtáng food form=sugar;ingredient=sugar-cane;seasoning=sweet 糖 táng o crystal_sugar
  海盐 hǎiyán food form=salt;seasoning=salty 盐 yán o sea_salt
  奶皮 nǎipí food form=dairy;ingredient=milk;method=boiled 奶 nǎi o skin_formed_on_boiled_milk
  酪 lào food form=dairy;ingredient=milk;method=fermented 酪 lào o (bound_form)_semi-solid_food_made_from_milk_(junket,_cheese_etc)
  白肉 báiròu food form=meat;ingredient=pork;method=boiled 肉 ròu o plain_boiled_pork
  肉汤 ròutāng food form=soup;ingredient=meat 汤 tāng o broth
  猪油 zhūyóu food form=fat;ingredient=pork 油 yóu o lard
  油渣 yóuzhā food form=byproduct 渣 zhā o crisp_residue_left_after_rendering_animal_fat;_(esp.)_pork_cracklings
  鸡汤 jītāng food form=soup;ingredient=chicken 汤 tāng o chicken_soup
  豆腐皮 dòufupí food form=curd;ingredient=soybean;keeping=dried 皮 pí o tofu_skin_(made_by_drying_the_skin_that_forms_on_the_surface_of_soymilk_during_cooking,_and_therefore_not_actually_made_from_tofu)
  蒸饼 zhēngbǐng food form=bread;ingredient=wheat;method=steamed 蒸 zhēng o mantou
  馒头 mántou food form=bread;ingredient=wheat;method=steamed 馒 mán o steamed_bun_(with_or_without_filling)
  包子 bāozi food form=bread;ingredient=wheat;method=steamed 包 bāo o baozi;_bao_(steamed_stuffed_bun)
  糍粑 cíbā food form=cake;ingredient=glutinous-rice;method=pounded 粑 bā o ciba,_glutinous_rice_cake
  红曲 hóngqū food form=starter;ingredient=rice 曲 qū o red_yeast_(so_called,_although_it's_actually_a_mold,_not_a_yeast),_a_fermentation_product_created_by_culturing_rice_with_the_mold_Monascus_purpureus,_producing_red_pigments_and_bioactive_compounds,_used_in_food_for_its_color,_as_a_flavor_enhancer,_and_for_its_health_benefits
  蒸糕 zhēnggāo food form=cake;method=steamed 糕 gāo o steamed_cake
  枣糕 zǎogāo food form=cake;ingredient=jujube;method=steamed 糕 gāo o steamed_wheat_cake_with_jujubes
  饼 bǐng food form=bread;ingredient=wheat 饼 bǐng o round_flat_cake
  烧饼 shāobing food form=bread;ingredient=wheat;method=baked 饼 bǐng o baked_sesame_seed-coated_cake
  胡饼 húbǐng food form=bread;ingredient=wheat;method=baked 胡 hú o a_baked_cake_of_wheat_flour_usually_topped_with_sesame
  寒具 hánjù food form=snack;method=fried 寒 hán o thin_twisted_dough_fried_in_oil
  馓子 sǎnzi food form=snack;method=fried 馓 sǎn o deep-fried_noodle_cake
  油饼 yóubǐng food form=bread;method=fried 饼 bǐng o deep-fried_doughcake
  烧肉 shāoròu food form=meat;method=roasted 烧 shāo o barbecue_meat;_yakiniku
  烧鸡 shāojī food form=meat;ingredient=chicken;method=roasted 鸡 jī o roast_chicken;_grilled_chicken
  腌菜 yāncài food form=pickle;keeping=salted 腌 yān o pickled_vegetables
  咸菜 xiáncài food form=pickle;keeping=salted;seasoning=salty 咸 xián o salted_vegetables
  腊肉 làròu food form=meat;keeping=cured 腊 là o meat_that_has_been_cured_and_air-dried_in_the_cold_(esp._during_the_12th_lunar_month)
  火腿 huǒtuǐ food form=meat;ingredient=pork;keeping=cured 腿 tuǐ o ham
  咸肉 xiánròu food form=meat;keeping=salted;seasoning=salty 肉 ròu o salt-cured_meat
  咸鱼 xiányú food form=meat;ingredient=fish;keeping=salted;seasoning=salty 鱼 yú o salted_fish
  鱼鲊 yúzhǎ food form=meat;ingredient=fish;method=fermented;keeping=salted 鲊 zhǎ o pickled_fish
  豆酱 dòujiàng food form=sauce;ingredient=soybean;method=fermented;seasoning=salty 酱 jiàng o fermented_bean_paste;_miso
  酱瓜 jiàngguā food form=pickle;keeping=sauce;seasoning=salty 瓜 guā o pickled_cucumber
  酱菜 jiàngcài food form=pickle;keeping=sauce;seasoning=salty 菜 cài o vegetables_pickled_in_sauces_(especially_soy_sauce)
  腐乳 fǔrǔ food form=curd;ingredient=soybean;method=fermented 乳 rǔ o fermented_tofu
  甜面酱 tiánmiànjiàng food form=sauce;ingredient=wheat;method=fermented;seasoning=sweet 甜 tián o sweet_bean_sauce_(Chinese_condiment)
  酱油 jiàngyóu food form=sauce;ingredient=soybean;method=fermented;seasoning=salty 油 yóu o soy_sauce
  豆豉 dòuchǐ food form=condiment;ingredient=soybean;method=fermented;seasoning=salty 豉 chǐ o black_bean
  曲 qū food form=starter 曲 qū o fermentation_starter;_leaven_(molds,_yeasts_or_bacteria_used_in_fermenting_soy_products_or_brewing_etc)
  米醋 mǐcù food form=condiment;ingredient=rice;method=fermented;seasoning=sour 醋 cù o rice_vinegar
  醋 cù food form=condiment;method=fermented;seasoning=sour 醋 cù o vinegar
  糟 zāo food form=byproduct;method=fermented 糟 zāo o dregs
  肉酱 ròujiàng food form=sauce;ingredient=meat;method=fermented 酱 jiàng o minced_meat_sauce
  虾酱 xiājiàng food form=sauce;ingredient=shrimp;method=fermented 虾 xiā o shrimp_paste
  柿饼 shìbǐng food form=fruit;ingredient=persimmon;keeping=dried 柿 shì o dried_persimmon
  红枣 hóngzǎo food form=fruit;ingredient=jujube;keeping=dried 枣 zǎo o jujube
  葡萄干 pútaogān food form=fruit;ingredient=grape;keeping=dried 干 gān o raisin
  鱼干 yúgān food form=meat;ingredient=fish;keeping=dried 干 gān o dried_fish
  鲞 xiǎng food form=meat;ingredient=fish;keeping=dried 鲞 xiǎng o dried_fish
  虾米 xiāmǐ food form=meat;ingredient=shrimp;keeping=dried 虾 xiā o small_shrimp;_dried,_shelled_shrimps
  干姜 gānjiāng food form=spice;keeping=dried 姜 jiāng o dried_ginger
  陈皮 chénpí food form=spice;ingredient=citrus;keeping=dried 皮 pí o dried_tangerine_peel_(used_in_cuisine_and_traditional_Chinese_medicine)
  糒 bèi food form=ration;keeping=dried 糒 bèi o food_for_a_journey
  挂面 guàmiàn food form=noodle;ingredient=wheat;keeping=dried 面 miàn o wheat_noodles_dried_by_hanging,_typically_sold_in_bundles
  笋干 sǔngān food form=vegetable;ingredient=bamboo-shoot;keeping=dried 笋 sǔn o dried_bamboo_shoots
  果干 guǒgān food form=fruit;keeping=dried 果 guǒ o dried_fruit
  干菜 gāncài food form=vegetable;keeping=dried 菜 cài o dried_vegetable
  脯 fǔ food form=meat;keeping=dried 脯 fǔ o dried_meat
  鹿脯 lùfǔ food form=meat;ingredient=venison;keeping=dried 脯 fǔ o dried_venison
  乌梅 wūméi food form=fruit;keeping=smoked 梅 méi o smoked_ume;_dark_plum
  蜜枣 mìzǎo food form=fruit;ingredient=jujube;keeping=sugared;seasoning=sweet 蜜 mì o candied_jujube
  蜜煎 mìjiān food form=fruit;keeping=sugared;seasoning=sweet 煎 jiān o fruit_steeped_in_honey
  臊子 sàozi food form=meat;cut=minced 臊 sào o (dialect)_minced_or_diced_meat_(as_part_of_a_dish)
  肉丝 ròusī food form=meat;cut=shredded 肉 ròu o shredded_meat
  鱼脍 yúkuài food form=meat;ingredient=fish;cut=sliced;method=raw 脍 kuài o kuai_(a_Chinese_dish_consisting_of_finely_cut_strips_of_raw_fish_or_meat)
  姜丝 jiāngsī food form=condiment;cut=shredded 姜 jiāng o shredded_ginger
  铁锅 tiěguō metal form=vessel;metal=iron;working=cast 锅 guō k iron_cooking_pot
  彩缎 cǎiduàn cloth form=cloth;fibre=silk;weave=satin;dye=patterned 彩 cǎi p five-colored_silk
  锦袍 jǐnpáo cloth form=garment;fibre=silk;weave=brocade 袍 páo p a_brocade_robe;_a_brocade_gown
  缊袍 yùnpáo cloth form=garment;finish=padded 袍 páo v padded_gown
  罗裙 luóqún cloth form=garment;fibre=silk;weave=gauze 裙 qún p dress_made_of_silk_gauze
  石榴裙 shíliúqún cloth form=garment;dye=red 裙 qún r pomegranate-red_skirt_which_was_especially_popular_during_the_Tang_dynasty
  百褶裙 bǎizhěqún cloth form=garment;finish=pleated 裙 qún v pleated_skirt
  罗袜 luówà cloth form=footwear;fibre=silk 袜 wà p socks_made_from_silk
  乌纱帽 wūshāmào cloth form=headwear;weave=gauze;dye=black 帽 mào k black_gauze_hat_(worn_by_an_imperial_official_as_a_sign_of_his_position)
  纹银 wényín metal form=metal;metal=silver;smelting=refined 纹 wén w fine_silver
  雪花银 xuěhuāyín metal form=metal;metal=silver;smelting=refined 雪 xuě w white_silver_of_full_purity
  赤金 chìjīn metal form=metal;metal=gold;smelting=refined 赤 chì a pure_gold
  纯金 chúnjīn metal form=metal;metal=gold;smelting=refined 纯 chún a pure_gold
  百炼钢 bǎiliàngāng metal form=metal;alloy=steel;working=forged 炼 liàn s high-grade_well-tempered_steel
  金钗 jīnchāi metal form=ornament;metal=gold 钗 chāi a golden_hairpin
  金钏 jīnchuàn metal form=ornament;metal=gold 钏 chuàn a gold_bracelet
  金步摇 jīnbùyáo metal form=ornament;metal=gold 摇 yáo a a_type_of_head_ornament_that_was_inserted_just_beneath_a_hair_bun,_it_had_gold_and_pearls_which_dangled_from_it_as_one_walked
  米饭 mǐfàn food form=cooked-grain;ingredient=rice 饭 fàn o (cooked)_rice
  炒饭 chǎofàn food form=cooked-grain;method=stir-fried 炒 chǎo o fried_rice
  麦饭 màifàn food form=cooked-grain;ingredient=wheat 饭 fàn o coarse_meal_of_boiled_cracked_wheat
  米粥 mǐzhōu food form=porridge;ingredient=rice;method=boiled 粥 zhōu o congee
  陈醋 chéncù food form=condiment;method=fermented;seasoning=sour;keeping=aged 醋 cù o mature_vinegar
  雄黄 xiónghuáng other form=mineral 雄 xióng r realgar
  酥油 sūyóu food form=fat;ingredient=milk 酥 sū o butter
  杵臼 chǔjiù food form=tool 杵 chǔ n mortar_and_pestle
  爵 jué drinks form=vessel;alloy=bronze 爵 jué c ancient_three-legged_bronze_wine_cup
  觚 gū drinks form=vessel;alloy=bronze 觚 gū c tall_bronze_wine_vessel_with_a_flared_mouth
  卣 yǒu drinks form=vessel;alloy=bronze 卣 yǒu c lidded_bronze_jar_for_ritual_wine_offerings
  斝 jiǎ drinks form=vessel;alloy=bronze 斝 jiǎ c three-legged_bronze_ritual_wine_vessel
  盉 hé drinks form=vessel;alloy=bronze 盉 hé c lidded_bronze_vessel_for_warming_wine_or_water
  金杯 jīnbēi drinks form=vessel;metal=gold 金 jīn a gold_cup
  银杯 yínbēi drinks form=vessel;metal=silver 杯 bēi w silver_cup
  金盏 jīnzhǎn drinks form=vessel;metal=gold 盏 zhǎn a gold_wine_cup
  银瓶 yínpíng drinks form=vessel;metal=silver 瓶 píng w silver_bottle
  酒壶 jiǔhú drinks form=vessel 壶 hú o wine_pot
  豆浆 dòujiāng drinks form=drink;ingredient=soybean;method=ground 浆 jiāng o soy_milk
  蜜水 mìshuǐ drinks form=drink;ingredient=honey;seasoning=sweet 蜜 mì o honey-sugar_water
  酪浆 làojiāng drinks form=drink;ingredient=milk 酪 lào o buttermilk
  马奶酒 mǎnǎijiǔ drinks form=liquor;ingredient=milk;method=fermented 奶 nǎi a kumis
  酒 jiǔ drinks form=liquor;method=fermented 酒 jiǔ a wine_(esp._rice_wine)
  黄酒 huángjiǔ drinks form=liquor;method=fermented 黄 huáng a yellow_rice_wine,_often_served_warm
  米酒 mǐjiǔ drinks form=liquor;ingredient=rice;method=fermented 米 mǐ a rice_wine
  浊酒 zhuójiǔ drinks form=liquor;method=fermented 浊 zhuó a unfiltered_rice_wine
  清酒 qīngjiǔ drinks form=liquor;method=fermented 清 qīng a wine_strained_clear
  白酒 báijiǔ drinks form=liquor;method=fermented 白 bái a quickly_brewed_cloudy_white_wine
  醪 láo drinks form=liquor;method=fermented 醪 láo a wine_or_liquor_with_sediment
  醪糟 láozāo drinks form=liquor;ingredient=glutinous-rice;method=fermented;seasoning=sweet 糟 zāo a sweet_fermented_rice
  醴 lǐ drinks form=liquor;seasoning=sweet;method=fermented 醴 lǐ a sweet_wine
  酎 zhòu drinks form=liquor;method=fermented 酎 zhòu a strong_wine
  老酒 lǎojiǔ drinks form=liquor;method=fermented;keeping=aged 老 lǎo a aged_wine
  烧酒 shāojiǔ drinks form=liquor;method=distilled 烧 shāo a distilled_grain_spirit_(Yuan_or_later)
  葡萄酒 pútaojiǔ drinks form=liquor;ingredient=grape;method=fermented 葡 pú a (grape)_wine
  药酒 yàojiǔ drinks form=liquor;method=infused 药 yào a medicinal_liquor;_tincture
  屠苏酒 túsūjiǔ drinks form=liquor;method=infused 苏 sū a new_year_wine_steeped_with_herbs
  雄黄酒 xiónghuángjiǔ drinks form=liquor;method=infused 雄 xióng a realgar_wine_for_the_Dragon_Boat_Festival_(toxic)
  菊花酒 júhuājiǔ drinks form=liquor;ingredient=chrysanthemum;method=fermented 菊 jú a wine_brewed_with_chrysanthemums
  椒酒 jiāojiǔ drinks form=liquor;method=infused 椒 jiāo a wine_steeped_with_pepper
  蜜酒 mìjiǔ drinks form=liquor;ingredient=honey;method=fermented 蜜 mì a sweet_wine_brewed_from_honey
  果酒 guǒjiǔ drinks form=liquor;ingredient=fruit;method=fermented 果 guǒ a fruit_wine
  酒糟 jiǔzāo drinks form=byproduct;method=fermented 糟 zāo o wine_lees
  酒曲 jiǔqū drinks form=starter 曲 qū o brewing_starter
  酒药 jiǔyào drinks form=starter 药 yào o yeast_for_fermenting_rice_wine
  酒母 jiǔmǔ drinks form=starter 母 mǔ o starter_culture_for_brewing
  茶叶 cháyè drinks form=tea;ingredient=tea 叶 yè g tea_leaves
  芽茶 yáchá drinks form=tea;ingredient=tea 芽 yá g young_tea_leaves
  末茶 mòchá drinks form=tea;ingredient=tea;cut=powder 末 mò g powdered_tea
  团茶 tuánchá drinks form=tea;ingredient=tea;method=pressed 团 tuán g tea_pressed_into_round_cakes
  茶饼 chábǐng drinks form=tea;ingredient=tea;method=pressed 饼 bǐng g dried_tea_leaves_pressed_into_the_shape_of_a_disc
  蜡茶 làchá drinks form=tea;ingredient=tea;method=pressed 蜡 là g Fujian_cake_tea_with_a_waxy_froth
  龙团 lóngtuán drinks form=tea;ingredient=tea;method=pressed 龙 lóng g round_cakes_of_tribute_tea_stamped_with_a_dragon
  茶砖 cházhuān drinks form=tea;ingredient=tea;method=pressed 砖 zhuān g tea_brick
  花茶 huāchá drinks form=tea;ingredient=tea 花 huā g scented_tea
  擂茶 léichá drinks form=drink;ingredient=tea;method=ground 擂 léi g ground_tea
  酥油茶 sūyóuchá drinks form=drink;ingredient=tea 酥 sū g butter_tea
  茶汤 chátāng drinks form=drink;ingredient=tea 汤 tāng g hot_tea_(of_an_average_quality)
  米汤 mǐtāng drinks form=drink;ingredient=rice;method=boiled 米 mǐ o water_in_which_rice_has_been_boiled_and_then_strained_out
  熟水 shúshuǐ drinks form=drink;method=boiled 熟 shú o cool_boiled_water
  酒坊 jiǔfāng drinks form=workplace 坊 fāng o house_serving_wine
  酒肆 jiǔsì drinks form=workplace 肆 sì o wine_shop
  酒楼 jiǔlóu drinks form=workplace 楼 lóu o wine_restaurant
  酒窖 jiǔjiào drinks form=workplace 窖 jiào o wine_cellar
  茶坊 cháfáng drinks form=workplace 茶 chá g teahouse
  茶园 cháyuán drinks form=workplace 园 yuán g tea_plantation
  酒瓮 jiǔwèng drinks form=vessel 瓮 wèng o wine_jar
  茶壶 cháhú drinks form=vessel;ingredient=tea 壶 hú g teapot_for_steeping_leaves_(Ming)
  茶盏 cházhǎn drinks form=vessel;ingredient=tea 盏 zhǎn g tea_bowl
  茶筅 cháxiǎn drinks form=tool;ingredient=tea 筅 xiǎn g bamboo_whisk_for_tea
  汤瓶 tāngpíng drinks form=vessel;ingredient=tea 瓶 píng g ewer_for_hot_water
  茶焙 chábèi drinks form=tool;ingredient=tea 焙 bèi g bamboo_frame_for_drying_tea_over_a_fire
`;

// What marks each kind of work: the tools that stand where it is done, and
// what the work makes true of the thing. A tool after a colon is of the
// catalogue; `*` is what was made, itself. Where a tool is what such work
// leaves over, as slag is, it marks where the work was once done.
const VERBS_ = `
  养 蚕箔
  缫 缫车
  练 捣衣杵
  弹 绷弓
  纺 纺车,纺锤
  搓 纺车
  织 织机,腰机,花机
  结 梭
  揉 釜
  沤 染缸
  染 染缸
  缝 针,剪刀
  绣 绣架,绷子 finish=embroidered
  绷 绷子
  糊 浆糊
  穿 衣架
  写 :writing_brush
  烧 :kiln
  炼 炉,风箱,炉渣
  锻 铁砧,铁锤,炉渣 working=forged
  铸 模,坩埚,炉渣 working=cast
  打 戥子 working=beaten
  剪 戥子
  锈 *
  做 锯,刨子,斧头
  凿 凿,錾子
  砌 *
  舂 碓,石臼,水碓
  磨 石磨,水碾,碾子
  榨 榨 method=pressed
  和 案板
  擀 擀面杖
  煮 锅,釜,砂锅 method=boiled
  蒸 甑,蒸笼 method=steamed
  烙 鏊子,铛 method=baked
  炸 铛 method=fried
  炙 火盆 method=roasted
  腌 瓮,罐子
  酿 酱缸,缸 method=fermented
  晒 簸箕 keeping=dried
  熏 灶
  渍 罐子
  切 菜刀,砧板
  建 *
  锤 铁锤,铁砧
  搅 瓮
  调 汤瓶
  酿制 酒瓮 method=fermented
  发酵 酒瓮 method=fermented
  压榨 布袋
  藏 酒瓮 keeping=aged
  蒸馏 甑 method=distilled
  浸 酒壶 method=infused
  焙 茶焙
  压 茶焙 method=pressed
  窨 茶焙
  碾 碾子
  沏 汤瓶,茶筅
  擂 杵臼
`;

// What the land gives, and where it is had from: things of the catalogue,
// grounds after `_`, and pens by the beast in them.
const YIELDS_ = `
  桑树 mulberry
  柘 柘
  蚕 silkworm
  草棉 cotton
  矿石 orecart
  桑叶 mulberry
  桑椹 mulberry
  籽棉 cotton
  大麻 hemp,苴
  苎麻 苎
  葛 葛
  蓝 蓝
  羊毛 pen:sheep
  棕 palm
  木 stump,timber,柴,dead,株,枝,桠
  石头 _rock,boulder
  泥 _clay,clayware
  铁矿 iron
  铜矿 copper
  锡矿 tin
  银矿 silver
  金矿 gold
  煤炭 coal
  岩盐 salt
  卤水 _saltpan
  冰 _glacier
  水 _spring,_brook
  竹 bamboo,篁
  茶 tea
  茉莉 茉
  菊花 chrysanthemum
  雄黄 +雄
  蜂蜜 hive
  黄蜡 hive
  稻谷 rice,粳,籼
  糯米 糯
  小麦 wheat
  小米 millet,稷
  黍米 黍
  高粱 粱
  荞麦 荞
  稗子 稗
  黄豆 beans
  黑豆 beans
  绿豆 beans
  赤小豆 beans
  菜籽 greens,芥
  甘蔗 蔗
  白菜 greens
  芥菜 芥
  萝卜 萝
  菠菜 菠
  韭菜 chives
  葱 scallion
  蒜 garlic
  芹菜 芹
  莴苣 莴
  苋菜 苋
  茄子 茄
  黄瓜 melon
  甜瓜 melon,瓞
  芋头 芋
  生姜 ginger
  花椒 椒
  茴香 茴
  胡荽 芫
  紫苏 荏
  竹笋 笋
  蕨菜 fern
  蘑菇 mushroom,蘑
  茯苓 苓
  莲藕 藕,lotus
  莲子 lotus
  菱角 caltrop
  芡实 芡
  菰米 菰
  梅子 plum
  桃子 peach
  李子 李
  杏子 apricot
  梨子 pear
  柿子 persimmon
  枣子 jujube
  栗子 chestnut
  榛子 榛
  松子 pine
  葡萄 葡
  石榴 榴
  樱桃 cherry
  枇杷 枇
  山楂 楂
  橘子 tangerine
  柑子 柑
  橙子 橙
  柚子 pomelo
  荔枝 lychee
  橄榄 橄
  槟榔 槟
  椰子 coconut
  甘蕉 banana
  茱萸 茱
  猪肉 pen:pig
  羊肉 pen:sheep
  牛肉 pen:ox
  马肉 pen:horse
  驴肉 pen:donkey
  牛乳 pen:ox
  羊奶 pen:sheep
  马奶 pen:horse
  鸡蛋 窝
  鸡肉 窝
  鹿肉 夹
  兔肉 罝
  鱼肉 boat,舟,笱
  虾 boat,舟
`;

// How one thing becomes another: the work, what goes in (`+` together, `|`
// either, `@` any of a form), what comes out (each a way of its own; `!` only
// for who asks for it by name), and after `+` what is left over.
const RECIPES_ = `
  养 桑叶 蚕茧 +蚕沙
  缫 蚕茧 生丝 +蚕蛹
  练 生丝 熟丝
  练 绢 练
  练 蚕茧 丝绵
  弹 籽棉 棉絮 +棉籽
  纺 生丝 丝线
  纺 棉絮 棉纱,棉线
  纺 羊毛 绒线
  纺 大麻 麻线
  搓 大麻 麻绳
  搓 棕 棕绳
  织 生丝 绢,罗,纱,绉纱,绫,绸
  织 熟丝 缎,锦,缂丝
  织 丝绵 绵绸
  织 棉纱 棉布
  织 苎麻 夏布
  织 葛 葛布
  织 大麻 麻布
  织 绒线 褐
  结 麻线 渔网
  揉 羊毛 毡
  沤 蓝 蓝靛
  染 棉布+蓝靛 花布
  染 绢+蓝靛 夹缬
  缝 @cloth 袍,衫,裙,裤,袜,衣裳,被子,头巾,手巾,手帕,包袱,腰带,布袋,门帘,帐子,围裙,汗衫,里衣,旗,褥子,枕头
  缝 @cloth !道袍,!袈裟,!公服,!朝服,!战袍,!直裰,!深衣,!襁褓,!盖头,!披风,!酒旗,!香囊,!褡裢,!帷幕,!幡,!布帆,!帐篷,!抹胸,!幞头,!丧服
  缝 棉布+棉絮 棉袄,棉被,棉衣
  缝 绢+丝绵 绵衣
  缝 纱 纱帽,纱帐
  缝 罗 罗衣
  缝 麻布 麻衣,麻鞋
  缝 毡 毡笠,毡帽,毡靴,!穹庐
  缝 破布 百衲衣
  缝 袼褙 布鞋
  缝 刺绣 绣鞋,霞帔,绣帘,荷包,!蟒袍,绣球
  绣 罗+丝线 刺绣
  绷 绢 纨扇
  写 绢 !帛书
  糊 破布 袼褙
  穿 衣裳 破布
  烧 木 木炭
  烧 泥 缸,瓮,甑,罐子,砂锅,碗,酱缸,染缸,坩埚,模
  炼 铁矿+木炭|煤炭 生铁 +炉渣
  炼 生铁 熟铁
  炼 铜矿+木炭|煤炭 红铜 +炉渣
  炼 银矿+木炭|煤炭 银 +铅
  炼 锡矿+木炭|煤炭 锡
  炼 金矿 金
  炼 红铜+锡 青铜
  炼 锡+铅 锡镴
  锻 熟铁+生铁 钢
  锻 熟铁 铁钉,铁线,锯,铁锚,铁链,铁片,锄头,镰刀,斧头,铁锹,铁钩,鱼钩,铁钳,铁锤,铁砧,马镫,铁环,锁,门环,火镰,耙,铁尺,刨子,錾子,戥子 +铁落
  锻 钢 刀,剪刀,剑,菜刀,柴刀,剃刀,匕首,枪,矛,戟,钺,锏,腰刀,朴刀,箭镞,锉,凿,锥子,钻子,镊子,铡刀
  锻 铁线 针,!锁子甲
  锻 铁片 铁甲,铠甲
  锻 青铜 铜锣,铙钹
  锻 银 银盘
  铸 生铁 锅,犁铧,釜,鏊子,铛,!铁牛
  铸 青铜 铜镜,钟,铃,铜钱,香炉,烛台,灯台,云板,!鼎,!簋,!彝器,!编钟,!铜鼓,!五铢钱,!刀币
  铸 红铜 铜壶,铜铃,手炉,火盆,铜器,!铜像,!铜印,!铜钟,!铜人
  铸 银 银锭,银器
  铸 金 金锭,金器,!金印,!马蹄金
  铸 锡 锡器
  铸 锡镴 烛台
  剪 银锭 碎银
  打 金 金箔,钗,钏,戒指,指环,耳环,簪子,手镯,步摇,!金冠,!凤冠,!金带
  打 银 银箔
  打 锡 锡箔
  打 金箔+丝线 金线
  锈 熟铁 铁锈
  锈 铁片 废铁
  做 木 织机,腰机,花机,纺车,缫车,蚕箔,榨,风箱,连枷,碓,衣架,案板,砧板,擀面杖,蒸笼,食盒,梭,绷子,绣架,筛子,簸箕,绷弓,捣衣杵,纺锤,水碓
  凿 石头 石磨,石臼,碾子,磨刀石,水碾
  砌 泥 灶,炉,仓
  舂 稻谷 白米,糙米 +米糠,稻草
  磨 小麦 面 +麸皮
  磨 糯米 糯米粉
  磨 白米 米粉
  磨 绿豆 粉皮
  磨 黄豆+水 豆浆 +豆渣
  煮 豆浆+盐卤 !豆腐脑
  榨 豆腐脑 豆腐
  榨 豆腐 豆腐干
  榨 菜籽 菜油
  榨 黄豆 豆油
  榨 甘蔗 蔗浆 +蔗渣
  和 面 面团
  煮 面 浆糊
  擀 面团 面条
  煮 白米|糙米|小米|小麦|黍米|高粱 饭
  煮 白米|小米 粥
  煮 白米+赤小豆 豆粥
  煮 面团 馎饦,汤饼
  煮 面团+肉馅 馄饨
  煮 糯米 粽子
  煮 蔗浆 红糖
  煮 红糖 白糖
  煮 白糖+鸡蛋 冰糖
  煮 卤水 海盐 +盐卤
  煮 牛乳|羊奶 奶皮
  煮 牛乳|羊奶|马奶 酪
  煮 猪肉 白肉,肉汤,猪油 +油渣
  煮 鸡肉 鸡汤
  煮 豆浆 !豆腐皮
  蒸 面团 蒸饼
  蒸 面团+肉馅 馒头,包子
  蒸 糯米 糍粑
  蒸 白米 红曲
  蒸 米粉 蒸糕
  蒸 面+枣子 枣糕
  烙 面团 饼,烧饼,胡饼
  炸 面团 寒具,馓子,油饼
  炙 猪肉|羊肉 烧肉
  炙 鸡肉 烧鸡
  腌 白菜|芥菜|萝卜+@salt 腌菜,咸菜
  腌 猪肉+@salt 腊肉,火腿,咸肉
  腌 鱼肉+@salt 咸鱼
  腌 鱼肉+饭 鱼鲊
  腌 黄瓜+豆酱 酱瓜
  腌 萝卜+豆酱 酱菜
  腌 豆腐+@salt+黄酒 腐乳
  酿 黄豆+面 豆酱
  酿 面 甜面酱
  酿 豆酱 酱油
  酿 黑豆+@salt 豆豉
  酿 小麦 曲
  酿 白米 米醋
  酿 酒|黄酒 醋 +糟
  酿 羊肉+@salt 肉酱
  酿 虾+@salt 虾酱
  晒 柿子 柿饼
  晒 枣子 红枣
  晒 葡萄 葡萄干
  晒 鱼肉 鱼干,鲞
  晒 虾 虾米
  晒 生姜 干姜
  晒 橘子 陈皮
  晒 饭 糒
  晒 面条 挂面
  晒 竹笋 笋干
  晒 @fruit 果干
  晒 白菜|芥菜 干菜
  晒 羊肉|猪肉 脯
  晒 鹿肉 鹿脯
  熏 梅子 乌梅
  渍 枣子+蜂蜜 蜜枣
  渍 荔枝|梅子|橘子+蜂蜜 蜜煎
  切 猪肉|羊肉 肉馅,臊子,肉丝
  切 鱼肉 鱼脍
  切 生姜 姜丝
  建 木+泥 !酒楼,!酒肆,!酒坊,!酒窖,!茶坊
  建 茶+木 !茶园
  铸 青铜 !爵,!觚,!卣,!斝,!盉
  锤 银 !银杯,!银瓶
  锤 金 !金杯,!金盏
  烧 泥 酒瓮,酒壶,茶盏,汤瓶,!茶壶
  做 竹 茶筅,茶焙
  凿 石头 杵臼
  搅 酪 !酥油 +!酪浆
  调 蜂蜜+水 蜜水
  煮 白米+水 !米汤
  煮 水 !熟水
  发酵 小麦+水 酒曲
  发酵 米粉+水 酒药
  发酵 白米+曲+水 酒母
  酿制 黍米|小米+曲|酒曲+水 酒
  酿制 黍米+曲 醴
  酿制 白米+酒药|酒母+水 米酒
  酿制 白米+曲+水 浊酒
  酿制 糯米+曲+水 黄酒
  酿制 糯米+酒母+水 醪
  酿制 糯米+酒药 醪糟
  酿制 黍米+酒曲+水 白酒
  酿制 酒+黍米+曲 酎
  压榨 黄酒 !清酒 +!酒糟
  藏 黄酒|米酒 !老酒
  蒸馏 酒糟+黄酒 !烧酒
  酿制 葡萄 葡萄酒
  酿制 李子|桃子|梨子|荔枝 果酒
  酿制 蜂蜜+水 蜜酒
  酿制 菊花+糯米+曲+水 菊花酒
  搅 马奶 !马奶酒
  浸 酒+茯苓|干姜 !药酒
  浸 酒+茯苓+花椒 !屠苏酒
  浸 酒+雄黄 !雄黄酒
  浸 酒+花椒 !椒酒
  焙 茶 茶叶,芽茶
  压 茶叶 茶饼,团茶,茶砖
  压 芽茶 蜡茶,!龙团
  窨 茶叶+茉莉 花茶
  碾 茶饼|团茶|蜡茶 末茶
  沏 末茶+水 茶汤
  擂 茶叶+生姜+水 擂茶
  搅 茶砖+酥油+水 !酥油茶
`;

// Things of the catalogue that have a word here: what stands or grows by
// the land's or a builder's doing, and is then accounted for like the rest.
const STAND_ = `
  stove 灶  jar 缸  forge 炉  anvil 铁砧  loom 织机  mill 石磨  bell 钟  censer 鼎  banner 旗  tent 帐篷  chain 铁链
  silkworm 蚕  cocoon 蚕茧  silk 生丝  satin 绸  dye 染缸  yeast 曲  driedfish 鲞  saw 锯  axe 斧头  cheese 酪  mortar 石臼
  chisel 凿  granary 仓  rusted 铁锈  knife 刀  sword 剑  spear 矛  halberd 戟  armour 铠甲  plough 犁铧  hammer 铁锤
  charcoal 木炭  coal 煤炭  orecart 矿石  iron 铁矿  copper 铜矿  tin 锡矿  silver 银矿  gold 金矿  salt 岩盐  net 渔网
  bowl 碗  碾 碾子  锚 铁锚  锅 锅  幡 幡  wheat 小麦  rice 稻谷  beans 黄豆  hemp 大麻  cotton 草棉  mulberry 桑树
  scallion 葱  garlic 蒜  chives 韭菜  ginger 生姜  melon 甜瓜  greens 白菜  糯 糯米  粱 高粱  黍 黍米  荞 荞麦  蔗 甘蔗
  苎 苎麻  蓝 蓝  葛 葛  稗 稗子  芋 芋头  茄 茄子  萝 萝卜  芹 芹菜  芥 芥菜  菠 菠菜  莴 莴苣  苋 苋菜  茴 茴香
  葡 葡萄  笋 竹笋  柘 柘
  +楼 酒楼  +肆 酒肆  +坊 酒坊  +窖 酒窖  +茶 茶坊  +园 茶园
  teapot 茶壶  +雄 雄黄
`;

// What each kind of house works with, and what its people want. A want is
// a word, any of a form (`@`), or one of several (`|`); the world answers it
// with what it can make, from the nearest cause. Last, how many kinds of
// thing a house with tools makes to sell: six, where nothing is said.
const HOUSEHOLD_ = `
  home        灶,锅|釜|砂锅     @cooked-grain|@porridge|@bread|@noodle,@cooked-grain|@porridge|@dumpling,@pickle|@sauce|@condiment,@vegetable|@fruit|@pulse,@garment,@garment|@bedding,@footwear|@headwear|@kerchief,菜刀|刀,碗,针|剪刀|纺车,锄头|镰刀|斧头|铁锹,米汤|豆浆|醪糟 0
  manor       灶,锅                  袍|罗衣|绵衣,绣帘|纱帐|帐子,铜镜,钗|簪子|手镯|耳环|戒指,香炉|手炉,烛台|灯台,@cake|@dumpling|@snack,蜜煎|蜜枣|果干|柿饼,银器|锡器|铜壶,纨扇,被子,枕头,@sugar|@honey,银杯|金盏,菊花酒|屠苏酒,花茶|芽茶 0
  inn         灶,锅,蒸笼,火盆             酒旗,@noodle|@dumpling,@bread,烧肉|白肉|烧鸡|脯,豆酱|酱油|醋,碗,饭|粥,浊酒|酒,米酒,白酒|黄酒,酒壶 2
  smithy      炉,铁砧                木炭|煤炭,生铁|熟铁
  foundry     炉,模                  木炭|煤炭,青铜|红铜|生铁
  shop        -                      @cloth,@cloth,@kerchief|@bag,@sugar|@fruit,铜钱,茶壶|茶盏
  healer      石臼                   干姜|陈皮|茯苓|乌梅,蜂蜜,药酒,蜜水 0
  weaver      织机,纺车,梭,绷弓           -
  barn        石磨|碓,簸箕           稻草|米糠|麸皮,@grain
  dairy       灶,锅,瓮               牛乳|羊奶|马奶,@salt,酪浆,酥油,马奶酒,酥油茶
  barracks    -                      刀|枪|矛,战袍,铁甲|铠甲,糒|饼,被子
  armory      -                      剑,剑,刀|枪,戟|钺|锏
  cells       -                      袈裟|百衲衣,被子,粥|饭,豆腐|豆腐干|腌菜,茶汤|熟水
  library     -                      烛台|灯台
  den         -                      刀|朴刀|腰刀,脯|腊肉|咸鱼,碎银|铜钱,匕首,浊酒|醪,酒
  silkhouse   蚕箔                   桑叶
  reelery     缫车,灶                蚕茧
  dyeworks    染缸,捣衣杵            蓝靛,@cloth
  pottery     :kiln                  -
  brewery     酒瓮,布袋,甑,缸          曲,糟,醋,酒糟,酒母,黄酒,清酒,烧酒,醪糟,蜜酒|果酒 4
  roastery    茶焙,杵臼,甑,碾子,筛子   茶饼,末茶,@tea:method=pressed,花茶
  teahouse    汤瓶,茶盏,茶筅,杵臼,灶    @cake|@snack|@bread,铜壶,蜜煎|蜜枣|果干,末茶,茶汤,擂茶,蜜水 2
  armoury     铁砧,铁锤              铁甲,铠甲,剑,枪,戟,刀,箭镞,锁子甲
  mason       凿,錾子                铁锤
  carpenter   锯,刨子                铁钉,斧头,锉
  boatyard    -                      铁锚,麻绳|棕绳,布帆,铁钉
  fishhouse   簸箕,瓮                渔网,鱼钩,菜刀,@salt
  saltern     灶,釜                  木炭|煤炭
  granary     碓,石臼                @grain,@grain,@pulse
  kitchen     灶,锅,蒸笼,案板,菜刀,擀面杖,瓮,铛  @salt,@oil,酱油|豆酱|醋 2
  theatre     -                      铜锣,铙钹,袍
  study       -                      烛台|灯台,帛书,花茶|芽茶,茶盏
  mill        石磨,碓|水碓           @grain
  hut         灶                     粥|饭,衫|麻衣|衣裳,茶盏|茶壶,茶汤|熟水 0
  post        灶                     糒|饼,被子,马镫,茶砖,熟水,茶盏 0
  tailor      针,剪刀,衣架           @cloth,@cloth,丝线|棉线|麻线
  butcher     菜刀,砧板              猪肉|羊肉|牛肉,猪肉|羊肉|驴肉,腊肉|火腿|咸肉,猪油
  bakery      灶,鏊子,蒸笼,案板,铛      面,@sugar|@honey
  noodles     灶,锅,案板,擀面杖      醋|酱油,碗,面
  oilshop     榨                     瓮,醋
  tofu        石磨,榨,灶,锅          黄豆,盐卤,豆浆,豆腐皮,豆腐脑
  sugar       榨,灶,锅               甘蔗
  fruitery    簸箕,罐子,灶           蜂蜜,@fruit
  hatter      针,剪刀,釜             毡,@cloth
  jeweller    -                      @ornament,@ornament,@ornament,银盘,金箔|银箔
  bank        -                      铜钱,银锭,碎银,金锭
  pawnshop    -                      铜钱,@garment,@ornament,铜镜,剑
  instruments -                      铜锣,铃,铙钹,云板
  brothel     -                      铜镜,纱帐,罗衣|裙,钗,银瓶,清酒|醴
  gambling    -                      铜钱,碎银,酒|白酒
  bathhouse   灶                     手巾,手巾 0
  boxing      -                      枪,戟,刀
  yamen       -                      公服,铜印,铁链,锁
  gaol        -                      铁链,锁,粥
  guild       -                      铜钱,银锭,@cloth
  godhouse    -                      香炉,烛台,幡,铃
  fortune     -                      铃
  alchemist   炉,坩埚                铅,锡,银 0
  stables     -                      马镫,铡刀
  arsenal     -                      箭镞,枪,铁甲,刀
  warehouse   -                      布袋,麻绳,@cloth,@salt,@sugar,@grain
  sailmaker   针,织机                麻线,布帆
  shipwright  -                      铁锚,铁钉,锯
  toolshed    -                      锄头,镰刀,耙,铁锹,犁铧,连枷
  cabin       灶                     脯|鹿脯,刀|柴刀 0
  cookhouse   灶,锅,蒸笼,案板,菜刀,火盆   @salt,@grain 2
  ancestors   -                      香炉,烛台,醴|清酒,酒壶
  cellar      酱缸,瓮,酒瓮            @salt,黄豆|黑豆,老酒,酒糟,醪|酎,酒母
  grocer      -                      @fruit,@fruit,@vegetable,@sugar|@honey,@spice,@pickle,@sauce,@oil,@nut
  armourer    炉,铁砧                铁片,钢
  saddler     -                      马镫
  cartwright  -                      铁钉,铁环
  drapers     -                      @cloth,@cloth,@cloth,@cloth,被子
  embroidery  绣架,绷子,针           罗,丝线
  goldsmith   坩埚,戥子,模           金|银,金箔
  musichall   -                      铜锣,铙钹
  dicehouse   -                      铜钱,酒旗,醪|白酒,浊酒|酒,酒壶
  apothecary  石臼,酒壶              干姜|陈皮,蜂蜜,药酒,屠苏酒|雄黄酒 0
  tacklehouse -                      渔网,鱼钩,麻绳|棕绳
  bower       -                      铜镜,钗,绣鞋,纱帐,霞帔
  treasury    -                      金锭,银锭,金器,马蹄金
  tithe       -                      @grain,@grain,@grain,布袋
  minehouse   灶                     铁锤,凿,饭|粥 0
  court       -                      朝服,金印,编钟,鼎,龙团,金盏|金杯,银瓶,老酒|酎
  worship     汤瓶,茶筅              香炉,烛台,幡,茶盏,茶汤 0
  elixirs     炉,酒壶                香炉,道袍,菊花酒,药酒|椒酒,雄黄酒 0
  command     -                      战袍,铜印,铜鼓,旗,剑,旗
  hall        -                      剑
`;

// What a village may live by, of these kinds of thing: how well a
// place suits it (a worth, and what must be so), what is sown, the houses
// the work is done in, who does it, and what is kept in pens or stands in
// the yard. Which of its goods it makes most of is the world's affair.
const LIVINGS_ = `
  tea     2.9:high&warm>0.45&!dry;1.4:warm>0.45&!dry tea,tea,tea       teahouse,roastery                 woman,farmer     -          creel
  wine    1.5:warm>0.3;0.5:      糯,黍,rice,wheat                            brewery,inn,brewery                brewer,brewer    -          yeast
  silk    3:warm>0.42&wet        mulberry,mulberry,mulberry,rice           silkhouse,reelery,weaver,dyeworks  weaver,dyer      -          -
  cotton  2.2:warm>0.4&!cold&!dry cotton,cotton,蓝,cotton                  weaver,dyeworks,tailor             weaver,dyer      -          -
  hemp    1.2:!dry&!cold         hemp,hemp,苎,葛                           weaver,tailor,sailmaker            weaver,woman     -          -
  herding 5:dry;1.2:cold         millet,hemp                               dairy,hatter                       shepherd,shepherd sheep,ox,sheep -
  iron    2:high                 millet,greens                             smithy,smithy,foundry,armoury      smith,miner      -          -
  copper  1.7:high               millet,greens                             smithy,foundry,foundry             smith,miner      -          -
  salt    3.8:sea                greens                                    saltern                            farmer,farmer    -          _saltpan
  fishing 4:sea;1.6:water>60     greens,beans                              fishhouse,boatyard                 fisher,fisher,boatman -     _sand
  orchard 1.2:                   pear,persimmon,tangerine,jujube,apricot,lychee,葡,plum fruitery              farmer,child     -          hive
  grain   1.35:                   wheat,rice,wheat,rice,黍                  mill,noodles,bakery,granary        farmer,cook      pig        -
  soy     1.25:                   beans,beans,beans,greens                  tofu,cellar,oilshop                cook,farmer      -          -
  sugar   2.5:warm>0.66          蔗,蔗,蔗                                  sugar,bakery                       farmer,farmer    -          -
`;


// What a thing keeps of what it was made of. A thing is given the finest word
// that ends in its own and is true of it, but for these, which say more than
// what they are made of.
const PASSED_ = 'fibre weave dye finish metal alloy ingredient';
const COARSE_ = '蟒袍 编钟 红曲 百炼钢';

// What time leaves in a kind of place: whether it was made long ago, the
// state it is in, what work once done there has left over, and what lies
// about.
const LEAVINGS_ = `
  tombs       old buried -     鼎,簋,彝器,编钟,铜镜,剑,刀币|五铢钱,金器|银器,铜鼓,铜钱,钗|钏,爵|觚,斝|盉,卣
  vineyard    now new    -     葡萄酒,葡萄酒,酒壶
  caravanserai now kept  -     茶砖,酥油茶,马奶酒
  teahill     now new    -     茶叶,芽茶,团茶|蜡茶
  ruins       old broken 炉渣  锅|釜,刀,锄头|镰刀,铜钱,碗,铁钉
  battlefield now lost   -     箭镞,箭镞,刀|枪|矛,铁甲,战袍,箭镞,旗
  mine        now new    炉渣,雄黄  铁锤,凿
  monastery   now kept   -     铜钟,铜像,云板,末茶,茶盏
  altar       now kept   -     鼎,编钟,铜人
  harbour     now kept   -     铁牛,铁锚
`;
