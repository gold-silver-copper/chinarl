// Standing crops, seams and fruit still on the tree. A fruit glyph stays
// on its tree. The rest of the tree (shade, height, roots) stays too.
const LAND_WORDS = `
mulberry 桑树 柘 柘 葛 葛 cotton 草棉 hemp 大麻 苴 苴麻 苎 苎麻 蓝 菘蓝 栀 栀子
iron 铁矿 copper 铜矿 silver 银矿 tin 锡矿 gold 金矿 coal 煤炭 salt 岩盐
wheat 小麦 rice 稻谷 millet 小米 greens 白菜 beans 黄豆 melon 甜瓜 scallion 葱 garlic 蒜 chives 韭菜
粱 高粱 黍 黍米 荞 荞麦 芋 芋头 茄 茄子 椒 花椒 萝 萝卜 芹 芹菜 芥 芥菜 菠 菠菜 莴 莴苣 葡 葡萄 蔗 甘蔗 茴 茴香 苋 苋菜 稗 稗子 糯 糯米 粳 粳米 籼 籼米 瓠 瓠子 藕 莲藕
ginger 生姜 笋 竹笋 mushroom 蘑菇 苓 茯苓 蘑 蘑菇
chestnut 栗子 persimmon 柿子 jujube 枣子 pear 梨子 apricot 杏子 peach 桃子 plum 梅子 cherry 樱桃 tangerine 橘子 pomelo 柚子 lychee 荔枝 banana 甘蕉 coconut 椰子 榛 榛子 李 李子 楂 山楂 榴 石榴 枇 枇杷 柑 柑子 橙 橙子 橄 橄榄 槟 槟榔
tea 芽茶`;

// Additional garden crops, by temperature range.
const FIELDS = `
0 48 青稞 大麦 黑豆 赤小豆
12 69 芝麻 菜籽 绿豆 黄瓜 红花
40 96 甘蔗 菘蓝 草棉
54 96 糯米
`;
// What can be taken at a visible feature.
const SOURCES = {
  木: '松杉杨桦材榆桩', 石: '磐石', 泥: '泥', 竹: '竹', 卤水: '盐', 蜂蜜: '蜜',
  鱼: '船篓筌', 鸡: '窝', 羊: '栏槽', 牛: '栏槽', 猪: '栏槽', 马: '栏槽', 鹿: '犄',
  水: '井', 菊: '菊',
};

// Names that differ only by a testable axis. Other shapes already have
// a single attested name. Specific readings win over the bare head.
const FAMILIES = `
布 棉布 麻布 夏布 葛布
线 丝线 麻线 棉线 绒线
衣裳 麻衣 罗衣
手帕 罗帕
裙 罗裙
粥 米粥
`;
// Relations adapted from processes.tsv. Verb, visible station(s),
// inputs (+ together, / alternatives), attainable forms, uses. An @
// marks work done at the source, not at a separate station.
const WORK = `
@造 松杉杨桦材榆桩 木 织机 腰机 花机 纺车 缫车 风箱 案板 榨 梭 连枷 扇车 擀面杖 模子
@编 竹 竹 蒸笼 簸箕 蚕箔 筛子 茶焙 茶筅
@凿 磐石 石 石磨 石臼 碓 碾子 磨刀石
@烧制 泥 泥 灶 炉 染缸 酱缸 瓮 甑 砂锅 坩埚 碗 缸 酒壶 酒瓮 茶壶 茶盏 汤瓶
// Food, heat and time
收割 碓磨碾 稻谷 糙米 稻草
舂 碓臼 糙米 白米 米糠
磨 磨碾 小麦 面 麸皮
磨 磨碾 白米 米粉
磨 磨碾 糯米 糯米粉
磨 磨臼 莲藕 藕粉
磨 磨臼 葛 葛粉
磨 磨臼 绿豆 粉皮 粉丝
烘 磨碾 青稞 糌粑
烘 灶 面 炒面
煮 灶甑 白米/粳米/籼米 米饭 粥 米汤
煮 灶 小米 粟饭 粥
煮 灶 黍米/大麦 粥
煮 灶 小麦 麦饭
煮 灶 黄豆/绿豆+白米 豆粥
煮 灶 白米+红枣+赤小豆 腊八粥 :winter,rite
烘 灶 米饭 锅巴 炒米
晒干 簸碓 米饭 糒
晒干 簸碓 粟饭/麦饭 干粮
炒 灶 米饭+麻油/猪油 炒饭
蒸 甑笼 米粉 米糕
蒸 甑笼 糯米粉 年糕 :winter
捣 臼碓 糯米 糍粑
煮 灶 糯米+竹 粽子 :summer
煮 灶 糯米粉+红糖 汤圆 :winter
揉 案磨 面 面团
洗 案 面团 面筋
煮 灶 面团 面条 馎饦 汤饼 面汤
煮 灶 面团 冷淘 :summer
晒干 案 面团 挂面
煎 灶 面团+麻油 煎饼 油饼 馓子 麻花
烙 灶 面团 饼 薄饼 春饼
烤 灶 面团+芝麻 胡饼 麻饼
烤 灶 面团+芝麻+羊肉 烧饼
蒸 甑笼 面团+红枣 枣糕
蒸 甑笼 面团+酵 蒸饼
蒸 甑笼 面团+肉馅 馒头 包子
煮 灶 面团+肉馅 馄饨 饺子
烤 灶 面团+红糖 糖饼
浸泡 瓮缸 大麦 麦芽
熬 灶 麦芽+糯米 饴糖
熬 灶 饴糖 糖瓜
发酵 磨瓮 小麦 曲
发酵 瓮缸 面团 酵
发酵 甑 白米 红曲
发酵 缸瓮 白米+曲 米醋
发酵 瓮 米醋 陈醋
发酵 瓮缸 面+海盐/岩盐 甜面酱
发酵 酱瓮 黄豆/黑豆+面+海盐/岩盐 豆酱
发酵 酱瓮 黑豆+海盐/岩盐 豆豉
过滤 酱瓮 豆酱 酱油
压榨 榨磨 芝麻 麻油
压榨 榨 菜籽 菜油
压榨 榨 黄豆 豆油
磨 磨 黄豆 豆渣
煮 灶磨 黄豆 豆腐皮
煮 灶磨 黄豆+盐卤 豆腐脑
压 案榨 豆腐脑+麻布 豆腐
压 案榨 豆腐 豆腐干
冻 案 豆腐 冻豆腐 :winter
发酵 瓮酱 豆腐+海盐/岩盐 腐乳
浸泡 瓮缸 黄豆 豆芽
浸泡 瓮缸 绿豆 绿豆芽
榨 榨碾 甘蔗 蔗浆 蔗渣
熬 灶 蔗浆 红糖
过滤 缸 红糖 白糖
熬 灶 白糖+鸡蛋 冰糖
熬 灶 蜂蜜/白糖 糖浆
熬 灶 卤水 海盐 盐卤
@挤 槽栏 牛 牛乳
@挤 槽栏 羊 羊奶
@挤 槽栏 马 马奶
煮 灶 牛乳 奶皮
发酵 瓮缸 牛乳/羊奶 酪
搅 瓮 酪 酥
煮 灶 羊奶+米醋 乳饼
@取 窝 鸡 鸡蛋
宰 案 鸡 鸡肉
宰 案 羊 羊肉 羊头 羊脂
宰 案 猪 猪肉 猪蹄
宰 案 鹿 鹿肉
切 案篓 鱼 鱼肉 鱼子
切 案 鱼肉 鱼脍
晒干 篓案 鱼肉 鱼干
腌 瓮篓 鱼肉+海盐/岩盐 咸鱼
发酵 瓮 鱼肉+米饭+海盐/岩盐 鱼鲊
剁 案 猪肉/羊肉 肉馅 肉丸 肉饼
切 案 猪肉 臊子 肉丝 肉片
炙 灶 羊肉/猪肉/鹿肉 炙
烤 灶 鸡肉 烧鸡
煮 灶 鸡肉 鸡汤
煮 灶 猪肉 白肉
熬 灶 猪肉 猪油 油渣
煮 灶 羊肉/猪肉/鹿肉 肉羹 肉汤
腌 瓮案 猪肉+海盐/岩盐 火腿 腊肉 香肠
腌 瓮案 羊肉+海盐/岩盐 脯
腌 瓮案 鹿肉+海盐/岩盐 鹿脯
发酵 酱瓮 羊肉+曲+海盐/岩盐 肉酱
腌 瓮缸 白菜/萝卜/芥菜+海盐/岩盐 咸菜
发酵 瓮缸 白菜/芥菜+海盐/岩盐 酸菜
腌 酱 黄瓜+豆酱 酱瓜
晒 案簸 白菜/芥菜/萝卜 干菜
晒干 案簸 竹笋 笋干
切 案 生姜 姜丝
切 案 葱 葱花
捣 臼 蒜 蒜泥
晒 簸臼 生姜 干姜
熏 灶 梅子 乌梅
晒 簸案 枣子 红枣
晒 簸案 柿子 柿饼
刮 案 柿饼 柿霜
晒 簸案 葡萄 葡萄干
晒 簸案 橘子/柑子 陈皮
晒 簸案 梨子/桃子/杏子/李子 果干
浸 瓮 枣子+蜂蜜 蜜枣
浸 瓮 荔枝/梅子/杏子+蜂蜜 蜜煎
// Mines, furnaces and the hammer
烧 窑炉 木 木炭
烧 灶 木 草木灰
@采矿 铁铜银金锡 铁矿/铜矿/银矿/金矿/锡矿 矿石
冶 炉 铁矿+木炭/煤炭 生铁 炉渣
炼 炉 生铁 熟铁
熔炼 炉 熟铁+生铁 钢
锻 锤砧 熟铁 百炼钢 铁落
铸 炉模 生铁 铁锅 鏊子 釜 镬 铛 火盆 :cook
铸 炉模 生铁 犁铧 犁镜 :farm
铸 炉模 生铁 铁牛 :river
锻 砧锤 熟铁 铁片 铁板 铁钉 铁环 铰链 铁箍
锻 炉 熟铁 铁锤 铁砧
锻 砧锤 熟铁 铁钳 铁尺 锉 錾子 锯 斧头 凿 刨子 钻子 锥子 :craft
锻 砧锤 熟铁 铁锚 铁钩 :river
锻 砧锤 熟铁 铁链 锁 钥匙 门环 铁笼 :guard
锻 砧锤 熟铁 锄头 耙 铁锹 :farm
锻 砧锤 熟铁 马镫 马衔 :ride
敲打 砧 熟铁 铁线
切 锤砧 铁线 铁针 绣针 鱼钩
编 砧 铁线 锁子甲
锻 砧锤 钢/百炼钢 剪刀 菜刀 镰刀 柴刀 剃刀 镊子 火镰 :edge
锻 砧锤 钢/百炼钢 剑 钢刀 腰刀 朴刀 匕首 枪 矛 戟 钺 箭镞 锏
锻 砧锤 熟铁 铁鞭 铁蒺藜
制 砧 铁片 铁甲 兜鍪
锈 砧炉 铁片 铁锈
损坏 砧 铁甲/铁锚 废铁
熔炼 炉 废铁 生铁
冶 炉 铜矿+木炭 红铜 铅
冶 炉 锡矿+木炭 锡
熔 埚炉 红铜+锡 青铜
熔 埚炉 锡+铅 锡镴
铸 炉模 青铜 铜镜 菱花镜
铸 炉模 青铜 鼎 簋 彝器 匜 香炉 博山炉 爵 觚 卣 斝 盉 :rite
铸 炉模 青铜 铜钟 编钟 铎 云板 铜铃 铜鼓 :rite,music
铸 炉模 青铜 铜像 铜人 :rite
铸 炉模 青铜 铜钱 铜印 鱼符 铺首 漏壶 浑仪 :state
锤 锤砧 青铜 铜锣 铙钹 :music
铸 炉模 红铜 铜器 铜壶 手炉 灯台 烛台 汤婆子 铫子 :home
锤 锤砧 红铜 铜丝
铸 炉模 锡 锡器
铸 炉模 锡镴 匙
冶 炉 银矿+铅 银
冶 炉 金矿 金
铸 埚模 银 银锭 银器
铸 埚模 金 金锭 金器 金印
切 锤砧 银锭 碎银
熔 埚 碎银 纹银
锤 锤砧 银 银箔 银盘 银杯 银瓶
锤 锤砧 锡 锡箔
锤 锤砧 金 金箔 金钗 金钏 金步摇 金冠 金带 金杯 金盏
锤 锤砧 银/纹银 簪子 钗 步摇 手镯 耳环 戒指 带钩
磨 臼 金箔 泥金
// Fibres and colour
@摘 桑 桑树 桑叶 桑椹
养 箔 桑叶 蚕 蚕茧 蚕沙
缫 缫 蚕茧 生丝 蚕蛹
制 缫 蚕茧 丝绵
纺织 织 丝绵 绵绸
绕 缫纺 生丝 线 络丝 琴弦
绕 纺 金箔+丝线 金线
洗 缫染 生丝+草木灰 熟丝
织 织腰 生丝 绢 罗 縠
织 花织 生丝 绫
织 花 熟丝+蓝靛/红花 锦 缎 缂丝
织 花 熟丝+金线 织金锦
染 染 绢+蓝靛/红花 夹缬
洗 染 绢+草木灰 练
绣 织花 罗/绢+丝线 刺绣 绣帘 绣球 荷包 绣鞋
@摘 棉 草棉 棉铃
剥 纺 棉铃 籽棉
制 纺 籽棉 皮棉 棉籽
制 纺 皮棉 棉絮
搓 纺 棉絮 棉条
纺 纺 棉条 棉纱 线
织 腰织 棉纱 布
缝 织腰 棉布+棉絮 棉袄 棉被 褥子 坐褥 :winter
浸 染 菘蓝 蓝靛
晒 染 蓝靛 靛花
染 染 棉布+蓝靛 花布 印花布
染 染 棉布+红花 石榴裙
剥 纺 大麻/苴麻 麻
搓 纺 麻 麻绳 线
纺 纺 苎麻 线
织 腰织 麻线 布
织 腰织 苎麻 布
织 腰织 葛 布
@剪 栏槽 羊 羊毛
压 案 羊毛 毡
纺 纺 羊毛 线
织 织腰 绒线 绒 氍毹 绒毯
制 案织 毡 毡笠 毡靴 穹庐
缝 织腰 麻布 丧服 麻鞋
缝 织花 锦/织金锦 锦袍 锦囊 锦帐
缝 织花 罗 衣裳 裙 手帕 罗袜 纱帐 纱帽
缝 织花 练 襕衫 白衣 :study
缝 织花 绢/练 公服 朝服 纨绔 披帛 :state
制 织花 绢 纨扇 帛画 帛书
编 织 丝线 丝绦 绶带 流苏
编织 腰 麻线/棉线 渔网
缝 腰织 麻布/棉布 布帆 帐篷 布袋 :travel
缝 织腰 麻布/棉布/绢 旗 幡 :signal
缝 织腰 麻布/棉布 酒旗 :wine
缝 织腰 棉布/麻布/夏布/葛布/花布 衣裳 裙 布衫 夹衣 围裙 裤 布袜 布鞋 腰带 手巾 手帕 头巾 包袱 布被 枕头 门帘
缝 织腰 棉布/麻布/夏布/葛布/花布 战袍 披风 风帽 :guard
缝 织腰 棉布/麻布/夏布/葛布/花布 道袍 :dao
穿破 织腰 衣裳 破布
裁 腰织 破布 补丁
补 腰织 破布+麻线 百衲衣 袈裟

// Drinks. A row from the drinks pack keeps its output. Any other output or row is general knowledge.
@采 茶 芽茶 茶叶
发酵 磨 小麦 酒曲 酒药 酒母 :wine
发酵 酱 糯米+曲 黄酒 米酒 浊酒 白酒 醪 醴 醪糟 酒 :wine
发酵 酱 黍米+曲 酎 :wine
过滤 酱 黄酒 清酒 :wine
陈 酱 黄酒 老酒 :wine
压 酱 黄酒 酒糟
蒸馏 酱甑 酒糟+黄酒 烧酒 :wine
发酵 瓮 黄酒 醋
发酵 瓮 葡萄 葡萄酒 果酒 :wine
发酵 瓮 蜂蜜 蜜酒 :wine
发酵 瓮 黄酒+菊 菊花酒 :wine
浸 瓮 黄酒 椒酒 :wine
浸 瓮 黄酒 药酒
浸 瓮 黄酒 屠苏酒 :wine,winter
浸 瓮 黄酒 雄黄酒 :wine,summer
发酵 瓮 马奶 马奶酒
磨 磨 黄豆 豆浆
煮 灶 豆浆+盐卤 豆腐脑
煮 灶 豆浆 豆腐皮
发酵 瓮 豆腐+黄酒+海盐/岩盐 腐乳
搅 瓮 酪 酪浆
焙 焙 茶叶 茶饼 团茶 茶砖
焙 焙 茶叶 龙团 蜡茶 :state
碾 碾筛 茶饼 末茶
冲 灶盏瓶 末茶 茶汤
捣 臼 茶叶 擂茶
焙 灶 茶叶 花茶
煮 灶 茶叶+酥 酥油茶 :milk
熬 灶 蜂蜜 蜜水
煮 灶 水 熟水
`;

// Display distinctions within families, especially machines which license work.
const LETTERS = `织机织 腰机腰 花机花 缫车缫 纺车纺 染缸染 酱缸酱 模子模 铁锤锤 铁砧砧 石磨磨 石臼臼 碾子碾 簸箕簸 蚕箔箔 案板案 蒸笼笼 坩埚埚
桑树桑 桑叶叶 棉铃铃 草棉棉 菘蓝蓝 大麻麻 苴麻苴 苎麻苎 红花红 小麦麦 小米米 黄豆豆 花椒椒 白菜菜 甜瓜瓜 竹笋笋 生姜姜 莴苣莴 芥菜芥 枣子枣 松子松
铁矿铁 铜矿铜 金矿金 银矿银 锡矿锡 煤炭煤 岩盐盐 井盐井 海盐盐 稻谷稻 黍米黍 栗子栗 杏子杏 梅子梅 桃子桃 李子李 梨子梨 枇杷枇 荔枝荔 葡萄葡 柿子柿 高粱粱 绿豆绿
毡靴靴 棉布棉 葛布葛 锦袍袍 布帆帆 麻布麻 棉袄袄 绣鞋鞋 布袜袜 布袋袋 门帘帘 纱帽帽 纨扇扇 绣帘帘 地毯毯 绒毯毯 麻绳绳 棉被被 枕头枕 头巾巾 帐篷帐
末茶末 花茶花 擂茶擂 蜡茶蜡 酥油茶酥 团茶团
饺子饺 馒头馒 粽子粽 油饼饼 烧饼烧 月饼饼 鱼干鱼 米粥粥 汤圆圆 蔗浆浆 猪肉猪 羊肉羊 豆腐腐 鸡蛋蛋 乳饼乳 炉渣渣 斧头斧 锄头锄 鱼钩钩 钻子钻 箭镞镞 镰刀镰 菜刀刀 金钗钗`;

// A workplace demands capabilities. Fixed plant comes first, subject to
// the same material constraints as everything it produces.
const PLANT = `
smithy armourer goldsmith mine minehouse iron armoury : 炉 铁砧 铁锤 坩埚 模子 风箱
jeweller bank : 坩埚 铁锤
village : 石磨 纺车 腰机 灶 簸箕 石臼
capital : 炉 铁砧 蚕箔 缫车 石磨 灶
silkhouse reelery silk : 蚕箔 缫车 花机 染缸 纺车
weaver embroidery drapers dyeworks : 织机 染缸 纺车 花机
tailor sailmaker hatter : 腰机 纺车
mill barn granary tithe : 石磨 碓 石臼 簸箕
brewery cellar vineyard wine : 瓮 缸 石磨 酱缸
teahouse roastery teahill tea : 茶焙 茶盏 汤瓶 碾子 灶
butcher fishhouse fishing cabin : 案板 瓮
herding stud : 案板 纺车 腰机 瓮
kitchen bakery inn noodles cookhouse : 灶 案板 蒸笼 甑
saltworks salt saltern : 灶 缸 瓮
orchard lotusfarm : 簸箕 瓮 案板
oilshop : 榨 石磨
`;

// Positive constraints are additive; ! forbids a property through the
// entire chain of ingredients. Sites, households and livelihoods intersect.
const WANTS = `
monastery nunnery cells worship cloister pagodas : rite patched porridge tea bell banner curd !flesh !weapon !armour !wine !state !gold !ornament
shrine elixirs alchemist : dao rite powder
cult : rite weapon bell powder
altar godhouse ancestors : rite bell statue drum
sect armory duel boxing : weapon forged steel guard
fortress waterfort barracks command arsenal arsenalhouse : guard armour weapon tack ration edge
battlefield : armour weapon rust scrap banner
camp den cabin lodge : tent ration wool meat edge bag
stud saddler stables : tack ride wool milk
lodge : venison dried wool
post caravanserai : travel ration dried footwear ride
tombs : rite mirror ornament ingot seal gold silver wine
ruins : scrap rust waste patched
capital : dear state silk
court treasury manor : state dear gold brocade seal
bank : coin silver ingot
pawnshop jeweller goldsmith bower brothel : ornament mirror dear
instruments musichall theatre : music embroidered silk fan
scholar academy steles library school study garden hermitage : writing painting fan silk kerchief
observatory starroom : instrument state
paper printer : writing fibre rope
pottery chinashop : vessel mould hearth
healing healer apothecary : spice powder root fruit infused
tea teahill teahouse roastery : snack sweet fruit cake tea drink
bath bathhouse : kerchief garment footwear
harbour stilts fishing fishhouse tacklehouse : river fish net salt rope
boatyard sailmaker shipwright : sail rope anchor fitting
mill granary tithe barn : flour grain byproduct malt
mine minehouse : ore fuel slag metal scale
iron smithy armourer armoury : forged metal cast steel weapon armour
quarry mason carpenter timber : craft tool edge
silk silkhouse reelery : silk cocoon thread floss
weaver drapers dyeworks : cloth dyestuff yarn thread
embroidery tailor hatter furrier : garment footwear headwear embroidered bag
herding : milk wool mutton dairy felt blanket
orchard vineyard : fruit sweet dried
wine brewery cellar vineyard inn gambling dicehouse den brothel : starter fermented liquor wine
salt saltworks saltern : salt brine salted cured
lotusfarm : lotus-root rice glutinous-rice
estate village toolshed : farm ration grain rope
home : home bedding garment porridge vessel drink tea wine
kitchen inn cookhouse : soup cooked-grain dumpling meat cook drink
noodles : noodle dumpling wheat dough
bakery : bread cake sweet flour
butcher : meat offal sausage pork mutton
oilshop : oil pressed fat
grocer : pickle fruit condiment sauce
fair : music sweet snack toy bread
town shop warehouse guild : travel coin cloth oil dried
`;

// A custom is a pair of needs. Neighbouring households share one.
const CUSTOMS = `
monastery nunnery : patched+porridge bell+rite writing+banner tea+rite
shrine cult : dao+powder rite+bell banner+statue
village : farm+grain fermented+curd wool+bedding cloth+garment
camp battlefield fortress : armour+weapon tack+guard edge+ration
sect : steel+weapon forged+guard armour+banner
harbour stilts : fish+net anchor+sail salt+rope
mine : copper+cast iron+steel fuel+slag
academy steles garden : silk+fan painting+kerchief writing+banner
capital town : brocade+ornament silver+state music+silk
estate : gold+silk copper+lamp ration+farm
fair : sweet+toy snack+music bread+cake
wine brewery : liquor+wine
teahill teahouse : tea+drink
tombs : mirror+ornament rite+bell ingot+seal
`;

// A drying rack, casting yard or fair stall asks for a property, not a
// product. Rows belong together. A specialty can fail for lack of inputs.
const RACKS = {
  silk: 'silk', iron: 'iron', herding: 'wool', salt: 'salt', fishing: 'fish', orchard: 'fruit',
  wine: 'liquor', healing: 'spice', paper: 'fibre', timber: 'craft', tea: 'tea', pottery: 'vessel', stone: 'tool',
};

// Protected orders: only a matching patron can commission one.
const PATRONS = `
gold : court goldsmith treasury jeweller tombs estate capital silk
rite : monastery nunnery tombs shrine sect altar godhouse fair cult grotto pagodas ancestors worship cells capital
state : court capital estate observatory yamen treasury
wine : brewery inn wine gambling vineyard fair cellar den brothel dicehouse tombs
`;
