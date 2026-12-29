"""Find possible physical senses. Families may overlap, even within one gloss."""
import re
from collections import defaultdict

# English words and phrases, Chinese definition cues, Chinese compound heads.
# Keep single characters out of the definition search (e.g. 金 in 金融).
_FAMILIES = {
    'clothing': (
        'clothing clothes apparel garment costume uniform dress robe gown tunic cloak cape coat jacket shirt blouse vest skirt pants trousers shorts underwear sleeve collar sash belt girdle scarf shawl glove mitten sock hat cap crown turban headgear veil raincoat apron',
        '衣服 服裝 服装 衣物 衣裳 頭巾 头巾 帽子 穿著 穿戴',
        '衣裳裙褲裤袍衫襖袄褂袖領领裘襪袜帽冠笠巾襦 披風 披风 腰帶 腰带 手套'),
    'footwear': (
        'footwear shoe boot sandal slipper clog sneaker sole insole shoelace',
        '鞋子 鞋類 鞋类 穿在腳 穿在脚', '鞋靴屐履'),
    'jewellery': (
        'jewelry jewellery jewel necklace bracelet bangle pendant locket ring earring brooch bead anklet tiara',
        '首飾 首饰 珠寶 珠宝 玉飾 玉饰', '鐲镯珮珥璜 項鍊 项链 戒指 耳環 耳环 玉佩'),
    'adornments': (
        'ornament adornment decoration accessory hairpin comb ribbon tassel badge insignia buckle headdress garland wreath embroidery',
        '裝飾品 装饰品 飾物 饰物 髮飾 发饰 佩戴', '簪釵钗飾饰纓缨'),
    'weapons': (
        'weapon sword saber sabre blade knife dagger cutlass spear lance pike halberd bow crossbow arrow arrowhead bowstring quiver mace cudgel whip scabbard sheath ammunition firearm gun rifle pistol cannon grenade bomb',
        '武器 兵器 兵刃 火器 弓箭 彈藥 弹药', '刀劍剑戟矛槍枪弓弩箭鞭錘锤炮銃铳鏢镖戈鞘'),
    'armour': (
        'armour armor helmet helm shield cuirass breastplate chainmail gauntlet greave',
        '盔甲 鎧甲 铠甲 護具 护具 盾牌', '盔鎧铠盾胄 戰甲 战甲'),
    'foods': (
        'food edible dish meal cuisine snack delicacy bread flatbread bun dumpling wonton noodle rice porridge congee soup stew cake biscuit cookie pastry dessert sweet candy confection tofu pickle jerky sausage cheese meat seafood',
        '食物 食品 食用 小吃 菜餚 菜肴 點心 点心 麵食 面食 糕點 糕点',
        '飯饭餅饼糕餃饺粥湯汤羹粽 包子 饅頭 馒头 餛飩 馄饨 麵條 面条'),
    'drinks': (
        'drink beverage tea juice milk coffee wine liquor beer ale spirit cider mead broth drinking_water',
        '飲料 饮料 飲品 饮品 飲用 饮用 酒類 酒类', '茶酒醪釀酿 果汁 牛奶'),
    'ingredients': (
        'ingredient seasoning condiment spice herb vegetable fruit nut grain cereal wheat millet barley flour starch bean soybean pea seed pepper ginger garlic onion scallion mushroom fish pork beef chicken duck egg honey sugar salt vinegar sauce cooking_oil sesame_oil lard butter yeast',
        '食材 調味 调味 蔬菜 水果 穀物 谷物 香料', '菜豆米粉果糖醬酱醋鹽盐肉蛋菇瓜蔥葱蒜薑姜'),
    'furniture': (
        'furniture chair armchair stool bench table desk cabinet cupboard chest wardrobe shelf shelves bookcase bed couch sofa throne screen dresser drawer',
        '家具 傢俱 桌子 椅子', '桌椅凳櫃柜床榻櫥橱几 屏風 屏风'),
    'household': (
        'household utensil cookware tableware cutlery chopstick spoon ladle fork spatula wok steamer stove oven kettle cauldron pan sieve tray broom mop towel soap lamp lantern candle mat carpet rug curtain pillow bedding blanket quilt mattress cushion',
        '日用品 家用品 炊具 廚具 厨具 餐具 寢具 寝具 照明用',
        '鍋锅爐炉釜筷匙勺帚燈灯燭烛席毯簾帘枕被褥墊垫'),
    'containers': (
        'container vessel receptacle jar urn pot teapot bottle flask jug pitcher vase cup goblet bowl plate dish saucer basin bucket pail tub barrel basket bag sack pouch box casket trunk crate hamper canister tank',
        '容器 器皿 盛器 盛水 盛酒 盛裝 盛装', '瓶罐壺壶杯盞盏碗盤盘碟盆桶甕瓮籃篮籠笼盒匣箱袋囊簍篓'),
    'tools': (
        'tool implement anvil wedge hammer axe ax hatchet adze chisel saw awl file drill pliers tongs scissors shears needle spindle shuttle hoe rake plow plough spade shovel pickaxe sickle scythe scraper pestle mortar whetstone',
        '工具 農具 农具 用具 刀具', '斧鑿凿鋸锯剪針针錐锥鉗钳鏟铲鋤锄鐮镰犁耙'),
    'equipment': (
        'equipment apparatus device appliance machine machinery engine mechanism loom wheel pulley gear pump bellows mill scale compass telescope clock chain rope net trap hook saddle bridle harness stirrup yoke rudder mast oar paddle sail anchor cart carriage boat raft banner flag tent',
        '器具 器材 裝置 装置 機械 机械 設備 设备 馬具 马具 漁具 渔具', '機机器秤鞍轡辔帆槳桨舟船車车旗帳帐'),
    'materials': (
        'material mineral alum ore metal iron copper bronze brass steel silver gold tin alloy jade pearl gem gemstone crystal amber coral turquoise stone coal clay brick tile porcelain ceramic pottery glass timber wood bamboo firewood charcoal leather hide fur wool silk cotton linen hemp cloth fabric textile brocade gauze satin damask velvet yarn thread fiber fibre resin wax glue lacquer dye oil',
        '材料 原料 金屬 金属 礦物 矿物 寶石 宝石 木材 織物 织物 布料 皮革',
        '礦矿鐵铁銅铜鋼钢銀银玉石珠木炭磚砖布綢绸絲丝絹绢紗纱緞缎絨绒錦锦線线'),
    'medicine': (
        'medicine medicinal ginseng medication drug remedy pill ointment salve plaster antidote poison tonic decoction elixir prescription poultice bandage',
        '藥物 药物 藥材 药材 入藥 入药 藥用 药用 中藥 中药', '藥药丸膏丹'),
    'instruments': (
        'musical_instrument percussion stringed_instrument flute whistle trumpet horn shawm oboe pipe ocarina lute harp fiddle zither guqin erhu pipa violin guitar piano drum cymbal gong bell chime',
        '樂器 乐器 吹奏 彈奏 弹奏 打擊樂 打击乐', '琴笛簫箫箏筝笙瑟鼓鑼锣鐘钟鈴铃磬'),
    'scholarly': (
        'stationery book manuscript scroll document letter map painting calligraphy tablet bamboo_slip paper brush ink inkstone inkstick pen pencil seal stamp ruler abacus',
        '文具 書籍 书籍 書寫 书写 書畫 书画 字畫 字画', '筆笔墨硯砚紙纸書书冊册卷簡简箋笺帖畫画 印章'),
    'religious': (
        'ritual_vessel ceremonial_vessel incense censer altar idol statue figurine icon relic amulet talisman rosary scripture sutra offering coffin funerary votive',
        '禮器 礼器 法器 祭器 祭品 供品 神像 佛像 陪葬 冥器', '鼎磬棺 香爐 香炉 護符 护符 念珠'),
    'personal': (
        'personal_effects mirror comb razor cosmetic makeup perfume rouge powder handkerchief fan umbrella parasol cane walking_stick purse wallet key lock watch coin money token medal charm',
        '隨身 随身 化妝品 化妆品 錢幣 钱币', '鏡镜梳篦扇傘伞杖匙鎖锁幣币'),
    'curiosities': (
        'artifact artefact antique curio treasure collectible keepsake souvenir sculpture carving jade_disk jade_disc bronze_vessel toy doll puppet kite dice chessboard chess_piece playing_card puzzle fossil specimen',
        '器物 文物 古物 古董 玩具 古玩 收藏品 玉器 銅器 铜器', '璧琮彝觚爵 偶人 風箏 风筝 骰子'),
}

# Index terms once rather than scanning every family for every sense.
_english = defaultdict(set)
_chinese = defaultdict(set)
_heads = defaultdict(set)
for family, (terms, cues, heads) in _FAMILIES.items():
    for term in terms.split():
        _english[term].add(family)
        plural = term + ('es' if term.endswith(('s', 'x', 'ch', 'sh')) else 's')
        _english[plural].add(family)
    for cue in cues.split():
        _chinese[cue].add(family)
    letters, *compounds = heads.split()
    for head in [*letters, *compounds]:
        _heads[head].add(family)

_cues = re.compile('|'.join(_chinese))
_skip = re.compile(r'^(?:\([^)]*\)\s*)*(?:to |classifier for |surname |see |variant of |abbr\. for )')


def categories(word, pos, gloss) -> list[str]:
    """Return candidate families for one definition, not all readings of word."""
    pos = (pos or '').lower().strip()
    text = gloss.lower().strip()
    if not text or pos in {'verb', 'adj', 'adv', 'name', 'proper noun', 'classifier', '動', '形', '副', '量'}:
        return []
    if _skip.match(text) or text.startswith(('植物名', '動物名', '人名', '地名', '比喻', '參見', '参见')):
        return []

    found = set()
    tokens = re.findall(r'[a-z]+', text)
    for token in tokens:
        found.update(_english.get(token, ()))
    for left, right in zip(tokens, tokens[1:]):
        found.update(_english.get(left + '_' + right, ()))

    # CEDICT embeds Chinese cross-references and readings in English glosses.
    # Only use head characters for Chinese definitions, not unrelated translations.
    if not tokens and re.search(r'[一-鿿]', text):
        for match in _cues.finditer(text):
            found.update(_chinese[match.group()])
        for length in (1, 2):
            found.update(_heads.get(word[-length:], ()))
    return sorted(found)
