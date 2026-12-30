// What a thing is by its name, as its card says it: the word if it is here, or
// else its last character that is. A plain script, so that the fakes sort
// things as the measure does.
const ORDER = (() => {
  // Made and movable, by what it belongs with.
  const KINDS = `
    cloth  布绸绢练罗纱绫缎锦丝线绒绵絮缕毡毯绣缬袄衫衣褐服裙裤绔袍裟裰胸帛帔裘蓑巾帽笠带袜鞋靴履屐袖襦袱裢包囊帕扇被枕帘幔帷褥针绷毛绡缯杼纺纨缇靛伞茧绉簟 比甲 盖头 布头 剪刀 绣球 桑叶 纱帐 锦帐 幞头 头巾 蜡染
    food   粥饭面饼饺馄饨馍馒粽糕糍粑糌糒粮馓羹汤肉腿蹄臊炙鸡脯脍鱼鲊鲞虾蛋奶乳酪酥卤醋油糖蜡酱豉腐粉曲糟母酒醪醴酎水米糠干果腌菹饴饽粿茗腊宵圆淘饦团叶馎萁锅釜鏊碗盘杯勺桶盒盏盅瓯瓮甑屉筛箅笊箸箕皿煲箪埕缸罐坛壶瓶筅焙柴 海盐 寒具 羊头 粉皮 奶皮 陈皮 皮蛋 酒药 蔗浆 豆浆 酪浆 蜂蜜 茶砖 芽茶 末茶 蜡茶 擂茶 酥油茶 麦芽 豆芽 绿豆芽 干菜 腌菜 酱菜 酱瓜 红枣 蜜枣 蜜煎 乌梅 桃子 李子 杏子 梅子 梨子 柿子 枣子 荔枝 橘子 柚子 橙子 枇杷 石榴 樱桃 山楂 桑椹 椰子 甘蕉 栗子 榛子 松子 莲子 菜刀 蒸笼 包子
    farm   锄镰锹耙犁铧耒耜镐铲箩畚扁种秆篮筐袋笸戽砻斛升 稻草 镰刀
    metal  锭钢镴箔渣锈炭锤钳锉钉链锁板埚模矿楔钻 生铁 熟铁 红铜 青铜 黄铜
    arms   剑刀枪矛戟戈钺戚锏朵镞藜甲铠鍪盔胄弩箭弓弦盾棍棒匕鞘韬 铁鞭
    study  书笔墨砚纸画卷册简帖笺棋弈骰筹幛尺算秤印玺
    music  琴笛琵箫笙瑟筝阮笳唢磬铃锣钹鼓铎镛壎铙 编钟 琴弦
    holy   香烛符钵杵偈舍祭经杖匜 香炉
    jewel  珠珂琥玛碧瑙琅瑶璞翡瑜玑璇珥珰玖钗簪镯钏环指摇冠佩璎镜梳篦钱币冕笏帑贡衮绶璧琮圭璋璜玦珩琛尊彝觚斝卣罍簋簠鬲甗盉觥瓿鼐爵匣 带钩 彝器
    physic 药丹汞硫砒矾硝砭 水银
    tack   鞍鞭缰辔镫衔轭鞯辕辐毂舆辇轺皮革犄
    boat   网篓桨缆绳锚篙舵橹罾罟笱钩竿篷帆楫筌碇
    wood   材锯斧凿 柴刀
    clay   坯瓷陶
    house  笼盆帚箧玩鞠器 烛台 灯台 手炉 火盆 熏笼 火箸 火镰 剃刀`;
  // What stays where it is: what it is to things beside it, and whose work or
  // use it is.
  const FIXED = `
    seat  桌椅凳几        food study
    bed   床炕榻席        cloth
    store 柜架箱 衣架     -
    work  灶榨 砧板       food
    work  磨臼碾仓        food farm
    work  炉砧 风箱 铁砧  metal physic jewel arms
    work  机染蚕 缫车 纺车 绷弓 野蚕 染缸  cloth
    work  窑轮            clay tack
    work  浆              study
    stall 摊              -
    pen   栏圈窝槽垛 牛栏 farm tack
    altar 佛鼎龛碑俑幢钟像 holy
    grave 棺坟            holy jewel
    none  门牢柱井灯火旗幡旌帜纛麾塔亭坊牌狮假雕碣礅碉渡船舟舶艇筏桅洞阶梯巢蜜偶炮座屏帐篷庐仪骨颅碎烬桩磐晶夹罝 铁牛 帐篷 穹庐 浑仪 -`;
  // What grows or lies in rock: goods, and of this kind, only inside a house.
  const WILD = `
    food  松杉桦柏杨榆橡枫槐榉栗漆桐椿柿枣梨杏桃梅樱桑竹桂樟楠檀橘柚棕榕荔蕉椰椴榛桧桤栎槭楸梓楝樗柘栾楮槠梧榧棠李杜楂榴枇柑橙橼柠橄桫槟桄柽槲柞楷枞桕榔榈檵杞樆枥篁箬筱菇蕨藤参芝姜兰菌苓薇萱芷芎芪葛蔓莓笋蓟荨藓堇菟茱栀荆鹃芨蘑莽莪蘖荏荪蔹萚桠根株枝芽花菊芍蔷艾蒿葵棉芸茉芙菀薰苜莠芒莎蓬蓍荼苔葶蒺苁棘苗蕾葩稂稊菁苞茨芗柳苇蒲莲萍菱芦荻蓼菖蔺菰荷荇芡莼藻珊苕葭蒹萑蒯蒻菡蕖莙麦稻粟菜豆瓜麻葱蒜韭粱黍荞薯芋茄椒萝芹芥菠莴葡蔗苎蓝茴芫苋稗秧糯粳籼秬稷禾蓖苴瓠匏瓞藕葫茶枯树草稞豌栌苏荠萄角实谷梁盐 岩盐 黍米 糯米 粳米 籼米 菰米 茴香
    metal 铁铜铅金煤石砂 锡 银 煤炭 铁矿 铜矿 锡矿 铅矿 银矿 金矿 朱砂 炉甘石
    jewel 玉
    cloth 梭`;
  const table = new Map(), rows = text => text.trim().split('\n').map(l => l.trim().split(/\s+/));
  const add = (list, is) => { for (const [n, word] of list.entries()) for (const w of n ? [word] : [...word]) if (!table.has(w)) table.set(w, is); };
  for (const [kind, ...list] of rows(KINDS)) add(list, { kind, loose: true });
  const last = {};
  for (const row of rows(FIXED)) {
    const at = row.findIndex((w, i) => i && /^([a-z]+|-)$/.test(w));
    add(row.slice(1, at), last[row[0] + row[at]] ??= { fixed: row[0], serves: row.slice(at).filter(k => k !== '-') });
  }
  for (const [kind, ...list] of rows(WILD)) add(list, { kind, wild: true });
  // `inside` a house what grew is goods.
  const known = new Map();
  function sort(word) {
    if (!known.has(word)) known.set(word, table.get(word) ?? [...word].reverse().map(c => table.get(c)).find(Boolean) ?? null);
    return known.get(word);
  }
  return { sort, movable(word, inside) { const is = sort(word); return is && (is.loose || (is.wild && inside)) ? is.kind : null; } };
})();
