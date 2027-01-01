#!/usr/bin/env python3
"""Makes glosses.js: what each word that the game shows means, and how it is read.

Nothing here is English of ours. A gloss is a sense of the word in cedict.js
(CC-CEDICT), whole or an unbroken part of it between its own marks (; , and
brackets). A word that is not listed below has the first part of its first sense.
One that is listed has the shortest part with those words in it, for they only
pick it out; a word that the dictionary has not is glossed by its parts, the
longest that it has, joined by ` + `.

  python3 tools/glosses.py
"""
import re
from pathlib import Path

here = Path(__file__).parent.parent
read = lambda name: (here / name).read_text()

# `word: which sense`, and `word = part + part`, where a part may have `: which sense`
# as well, if it means something else there than by itself.
CHOICES = """
藏书: library collection
读: to read
目录: table of contents
海: sea
浅: shallow
瀑: waterfall
沙: sand
石: stone
纹: pattern
深潭: deep pit
洲: island in a river
渠: ditch
崖: cliff
悬崖: overhanging cliff
谷: valley
沟: gully
泥: clay
径: path
栈: wood or bamboo trestlework
台: terrace
级: step
吻: mouth
漕: canal
塘: pool or pond
浦: shore
坝: dam
闸: sluice gate
津: a ford
索: large rope
磴: stone step
蹊: footpath
叶: leaf
碱: alkali
汤: hot or boiling water
熔: to fuse
木: wood
岩: rock
墓: tomb
岳: high mountain
浪: breaker
卤: brine
碎: broken
璃: colored glaze
岫: mountain peak
阪: hillside
坳: hollow
堑: chasm
隰: marshy land
洼: low-lying area
淖: mud
湄: bank
溟: sea
泊: lake
涡: eddy
浜: creek
陂: pond
岬: headland
霰: snow pellet
凌: thick ice
甍: ridge of a roof
牖: lattice window
庭: front courtyard
棂: window
圬: whitewash
柏: cypress
槐: Japanese pagoda tree
栗: chestnut
漆: lacquer
橘: tangerine
椰: coconut palm
橙: orange
樆: rowan or mountain ash
箬: skin of bamboo
藤: vine
参: ginseng
菌: mushroom
茯苓: tuckahoe
薇: a species of fern
蔓: vine
蓟: thistle
堇: violet
蔹: wild vine
芽: sprout
苗: seedling
稊: tares
蒲: common cattail
荻: pearly everlasting reed
蓼: smartweed
蒻: a kind of cattail
茄子: aubergine
蓝: indigo plant
秧: rice seedling
铜矿: copper ore
金矿: gold ore
门: door
摊: vendor's stand
垛: pile
佛: Buddha
牢: prison
秤: steelyard balance
圈: livestock enclosure
偶: image
龛: shrine
颅: skull
阶: stairs
炮: cannon
香: joss or incense stick
矿: ore
熟丝: silk raw material (prepared by boiling in soap)
绒线: woolen thread
布: cloth
褐: coarse hemp cloth
绸: (light) silk
绢: thin, tough silk fabric
练: to boil and scour raw silk
缂丝: Chinese silk tapestry woven in a pictorial design
刺绣: embroidery
裤: trousers
袈裟: robe of a Buddhist monk or nun
直裰: robe worn by priests, monks and scholars
抹胸: old feminine garment, covering chest and abdomen
裘: fur coat
盖头: veil
布袋: sack
荷包: purse
被子: quilt
棉被: quilt
衣架: clothes rack
水银: quicksilver
釜: cauldron
钟: bell
鼎: pot
香炉: incense burner
耙: a rake
锯: to saw
凿: to chisel
锉: file
锁: a lock
菜刀: kitchen knife
锡杖: staff topped with metal rings
枪: spear
矛: pike
骨朵: club
炉: furnace
面: flour
曲: fermentation starter
粥: porridge
米饭: (cooked) rice
元宵: sticky rice dumplings
包子: steamed stuffed bun
煎饼: pancake
年糕: New Year cake
糍粑: glutinous rice cake
鸡汤: chicken soup
炙: to roast
咸肉: salt-cured meat
虾米: dried, shelled shrimps
鸡蛋: hen's egg
皮蛋: preserved egg
菹: salted or pickled vegetables
枣子: jujube
橘子: tangerine
枇杷: loquat fruit
椰子: a coconut
勺: ladle
仓: granary
缸: vat
瓮: urn
砂锅: earthenware pot
甑: rice pot
白酒: white wine
葡萄酒: (grape) wine
酒糟: wine lees
茶叶: tea leaves
擂茶: a beverage or gruel made from tea leaves
坯: unfired brick, tile or pottery
青花: blue and white (porcelain)
碟子: small dish
坛: earthen jar
灯盏: uncovered oil lamp
钵: a monk's alms bowl
木料: timber
柜子: cabinet
舵: rudder
竹篙: bamboo pole (used to punt a boat)
古琴: a long zither with seven strings
琵琶: Chinese lute
箫: a vertical bamboo flute
笙: a free reed wind instrument with vertical bamboo pipes
木鱼: wooden fish
拐杖: walking stick
皮带: leather belt
蹴鞠: ancient Chinese football
佛经: Buddhist scripture
画轴: scroll painting
契约: contract
石碑: stone tablet
假山: rockery
如意: ruyi scepter
数珠: prayer beads
白芷: root of Dahurian angelica
白蔹: creeper with root used in TCM
汤药: decoction
本草: herbal
棋谱: record of a game of go or shogi
房契: deed (for a house)
檄文: official denunciation
皂: black
鲈鱼: perch
豺: dhole
麃: a type of deer
骏马: steed
千里马: fine steed
兕: animal cited in ancient texts, resembling a buffalo
海鸥: seagull
鹬: sandpiper
孔雀: peacock
鲷鱼: sea bream
鳐鱼: ray
比目鱼: flounder
海蜇: an edible jellyfish
海螺: conch
蝮蛇: pit viper
蝾螈: newt
鳄鱼: crocodile
瓢虫: ladybird
虺: mythical venomous snake
猪: pig
僵尸: Chinese vampire
农民: farmer
婆婆: grandma
侠客: knight-errant
艄公: boatman
樵夫: woodcutter
婴儿: baby
妻子: wife
女婿: son-in-law
叔叔: paternal uncle
婶婶: aunt
侄子: nephew
娃娃: small child
侏儒: dwarf
哑巴: mute
丫鬟: maid
纤夫: barge hauler
裁缝: tailor
瓦匠: tiler
账房: an accountant
牙人: broker
俗人: laity
工匠: artisan
太上皇: Retired Emperor
府尹: prefect
使者: envoy
史官: historian
游客: tourist
强盗: robber
师父: master
教徒: follower of a religion
织女: Weaving girl of folk tales
陶工: potter
毛皮: pelt
楠木: Machilus nanmu
梧桐: Chinese parasol tree
奶: milk
煮: to boil
搓: to twist
弹: to fluff or tease
结: to tie
沤: to steep
漂: to bleach
涂: to smear
裁: to cut
编: to plait
画: to paint
炼: to smelt
搅: to stir
打: to hit
磨: to grind
泡: to soak
晒: to dry (clothes, grain etc) in the sun
蒸: to steam
烙: to bake
宰: to butcher
腌: to salt
澄: to settle
藏: to store
浸: to soak
碾: to grind
调: to blend
扎: to bind
剥: to skin
鞣: to tan
纳: to reinforce sole of shoes or stockings by close sewing
蒙: to cover
剪: to cut as with scissors
糊: to paste
铡: to chop using this type of guillotine
合: to join
蚀: to erode
捏: to mold
清水: clear water
宗: sect
观: Taoist monastery
教: a religion
镇: small town
庄: manor
庵: nunnery
采石场: quarry
擂台: arena
石窟: grotto
客栈: inn
陵: tomb
驿: relay station
窑洞: a kind of cave dwelling in the Loess Plateau in northwest China
磊: rock pile
野: open space
陆: land
橄榄: olive
萱草: daylily
黄芪: milk vetch root
苜蓿: alfalfa
莎草: nut sedge
蒺藜: puncture vine
菖蒲: sweet sedge or sweet flag
夹子: clamp
碉堡: blockhouse
玩具: toy
图: map
看: to look at
查阅: to look sth up in a reference source
林: forest
旧: worn
补: to mend
豆干: dried tofu
古筝: large zither with 13 to 25 strings
玩偶: doll
字帖: copybook
诉状: complaint
纸币: paper currency
鲇: oriental catfish
高岭土: china clay
刺: to stab
抓: to scratch
捞: to dredge up
春酒: wine made in spring and kept until winter
辘轳: potter's wheel
札: a kind of official document
栌: smoke tree
回回青: a cobalt blue pigment imported from Persia
义冢: pauper's grave
酱: paste
车: vehicle
笺: note-paper
符: talisman
枇杷树 = 枇杷 + 树: tree
柘蚕丝 = 柘 + 蚕丝
蟒衣 = 蟒 + 衣: clothes
盐票 = 盐 + 票: ticket
茶票 = 茶 + 票: ticket
槟榔皮 = 槟榔: betel nut + 皮: peel
委任书 = 委任 + 书: document
柘黄色 = 柘 + 黄色
塔林 = 塔: pagoda + 林
江口 = 江 + 口: mouth
茶园 = 茶 + 园: land used for growing plants
玉环 = 玉 + 环: ring
古冶 = 古 + 冶: to smelt
碎石坡 = 碎石 + 坡
湖上 = 湖 + 上: above
溪边 = 溪 + 边: side
泉边 = 泉 + 边: side
林间 = 林 + 间: among
泥滩 = 泥: clay + 滩
潮滩 = 潮 + 滩
彩池 = 彩: color + 池
野蚕 = 野: feral + 蚕
金线 = 金: gold + 线: thread
麻绳 = 麻: hemp + 绳
麻线 = 麻: hemp + 线: thread
夏布 = 夏: summer + 布
绉纱 = 绉: crepe + 纱: muslin
布头 = 布 + 头: remnant
布衫 = 布 + 衫: garment
白衣 = 白: white + 衣: clothes
短褐 = 短: short + 褐
绵衣 = 绵 + 衣: clothes
百衲衣 = 百: numerous + 衲: to line + 衣: clothes
罗裙 = 罗: gauze + 裙
纨裤 = 纨: fine white silk + 裤
罗衣 = 罗: gauze + 衣: clothes
襕衫 = 襕: full length gown + 衫: garment
披帛 = 披: to drape over one's shoulders + 帛
霞帔 = 霞 + 帔
幅巾 = 幅: width + 巾: general purpose cloth
罗袜 = 罗: gauze + 袜
罗帕 = 罗: gauze + 帕: handkerchief
门帘 = 门 + 帘: hanging screen or curtain
纱帐 = 纱: muslin + 帐: curtain
锦帐 = 锦 + 帐: curtain
绣帘 = 绣: embroidery + 帘: hanging screen or curtain
帛书 = 帛 + 书: document
花机 = 花: fancy pattern + 机: machine
缫车 = 缫 + 车: machine
绷弓 = 绷: to draw tight + 弓: a bow
熏笼 = 熏: to perfume + 笼: basket
染缸 = 染: to dye + 缸
铁牛 = 铁 + 牛: ox
铜镜 = 铜: copper + 镜: mirror
刀币 = 刀: knife + 币: money
铜印 = 铜: copper + 印: a seal
五铢钱 = 五: five + 铢 + 钱: coin
手炉 = 手: hand + 炉: stove
锡器 = 锡 + 器: utensil
铁钉 = 铁 + 钉: nail
铁钳 = 铁 + 钳: tongs
火箸 = 火 + 箸
火镰 = 火 + 镰
铁鞭 = 铁 + 鞭: segmented iron weapon
柴刀 = 柴: firewood + 刀: knife
腰刀 = 腰: the waist and lower back + 刀: knife
金冠 = 金: gold + 冠: crown
凤冠 = 凤 + 冠: crown
金钗 = 金: gold + 钗
金钏 = 金: gold + 钏: bracelet
带钩 = 带: belt + 钩: hook
粉皮 = 粉: noodles or pasta made from any kind of flour + 皮: skin
藕粉 = 藕: root of lotus + 粉: powder
冻豆腐 = 冻: to freeze + 豆腐
豆酱 = 豆: bean + 酱
甜面酱 = 甜 + 面: flour + 酱
汤饼 = 汤: soup + 饼
蒸饼 = 蒸 + 饼
胡饼 = 胡: non-Han people + 饼
烧肉 = 烧: to cook + 肉
烧鸡 = 烧: to cook + 鸡
鱼脍 = 鱼 + 脍
乳饼 = 乳: milk + 饼
奶皮 = 奶 + 皮: skin
蔗浆 = 蔗 + 浆: thick liquid
笋干 = 笋 + 干: dried food
腌菜 = 腌 + 菜
酱菜 = 酱: marinated in soy paste + 菜
乌梅 = 乌: black + 梅
石臼 = 石: stone + 臼
酱缸 = 酱 + 缸
药酒 = 药: medicine + 酒
酒母 = 酒 + 母: source
芽茶 = 芽: bud + 茶
龙团 = 龙: dragon + 团: ball
蜡茶 = 蜡: wax + 茶
茶饼 = 茶 + 饼
茶汤 = 茶 + 汤
茶焙 = 茶 + 焙
汤瓶 = 汤 + 瓶
金盏 = 金: gold + 盏
金杯 = 金: gold + 杯
瓷盘 = 瓷 + 盘: plate
澄泥砚 = 澄: to clarify + 泥: clay + 砚
净瓶 = 净: clean + 瓶
供桌 = 供: offerings + 桌
床榻 = 床: bed + 榻
围屏 = 围: all around + 屏: screen
木箱 = 木 + 箱: chest
木牌 = 木 + 牌: signboard
木梳 = 木 + 梳: a comb
木勺 = 木 + 勺
竹帘 = 竹 + 帘: hanging screen or curtain
竹夫人 = 竹 + 夫人: lady
竹扇 = 竹 + 扇: fan
算筹 = 算: to calculate + 筹: token
鹿皮 = 鹿 + 皮: hide
牛筋 = 牛 + 筋: tendon
皮靴 = 皮: leather + 靴
皮帽 = 皮: fur + 帽: hat
箭袋 = 箭 + 袋
羽扇 = 羽 + 扇: fan
竹纸 = 竹 + 纸
笺纸 = 笺 + 纸
冷金笺 = 冷: cold + 金: gold + 笺
兔毫 = 兔 + 毫: drawing brush
松烟 = 松 + 烟: smoke
石墩 = 石: stone + 墩: block
玉簪 = 玉 + 簪
珠帘 = 珠: pearl + 帘: hanging screen or curtain
石菖蒲 = 石: stone + 菖蒲
桑白皮 = 桑 + 白: white + 皮: peel
蔓荆子 = 蔓 + 荆 + 子: seed
枇杷叶 = 枇杷 + 叶
柏子仁 = 柏 + 子: seed + 仁: kernel
酸枣仁 = 酸枣 + 仁: kernel
苦楝子 = 苦楝 + 子: seed
蓖麻子 = 蓖麻 + 子: seed
侧柏叶 = 侧: side + 柏 + 叶
药末 = 药: medicine + 末: powder
蜡丸 = 蜡: wax + 丸: pill
金丹 = 金: gold + 丹: cinnabar
铅丹 = 铅 + 丹: red
银朱 = 银 + 朱: vermilion
铅粉 = 铅 + 粉: cosmetic face powder
口脂 = 口: mouth + 脂: rouge
田契 = 田 + 契: a deed
当票 = 当: to pawn + 票: ticket
榜文 = 榜 + 文: writing
拜帖 = 拜: to pay one's respects + 帖: invitation card
庚帖 = 庚: age + 帖: invitation card
花笺 = 花: fancy pattern + 笺
扇面 = 扇: fan + 面: surface
书帙 = 书 + 帙
蒲黄 = 蒲 + 黄: yellow
藕节 = 藕: root of lotus + 节: node
猪胆 = 猪 + 胆: gall bladder
胆瓶 = 胆: gall bladder + 瓶
官绿 = 官: official + 绿: green
月白 = 月: moon + 白: white
天青 = 天: sky + 青: blue
解玉砂 = 解: to divide + 玉 + 砂
母羊 = 母: female + 羊
黑牦牛 = 黑: black + 牦牛
小鲨 = 小: small + 鲨
长工 = 长: long + 工: worker
胡商 = 胡: non-Han people + 商: merchant
书僮 = 书 + 僮
说书人 = 说书 + 人
耍猴人 = 耍猴 + 人
采药人 = 采: to gather + 药: medicine + 人
钓鱼人 = 钓鱼 + 人
染匠 = 染: to dye + 匠
铁剑 = 铁 + 剑
桑叶 = 桑 + 叶
槐花 = 槐 + 花
古战场 = 古: ancient + 战场
马场 = 马 + 场: large place used for a specific purpose
水寨 = 水 + 寨
水村 = 水 + 村
猎屋 = 猎 + 屋: house
琴台 = 琴: musical instrument in general + 台: platform
废矿 = 废: abandoned + 矿: a mine
山钟 = 山 + 钟: bell
弃营 = 弃 + 营: camp
药圃 = 药: medicine + 圃
石人 = 石: stone + 人
古井 = 古: ancient + 井
枯井 = 枯: dried up + 井
破车 = 破 + 车: vehicle
土地庙 = 土地: local god + 庙: temple
蜂场 = 蜂 + 场: large place used for a specific purpose
柴堆 = 柴: firewood + 堆: pile
炭窑 = 炭 + 窑
倒树 = 倒: to fall + 树: tree
仙人圈 = 仙人 + 圈: circle
雪屋 = 雪 + 屋: house
狼窝 = 狼 + 窝: den
古像 = 古: ancient + 像: image
石阵 = 石: stone + 阵
晒鱼架 = 晒: to dry (clothes, grain etc) in the sun + 鱼 + 架: frame
鹿角堆 = 鹿角 + 堆: pile
酒坊 = 酒 + 坊: workshop
链甲 = 链: chain + 甲: armor plating
紫瓷 = 紫 + 瓷: porcelain
黑瓷 = 黑: black + 瓷: porcelain
裂纹瓷 = 裂纹 + 瓷: porcelain
天蓝瓷 = 天蓝 + 瓷: porcelain
陶盆 = 陶: pottery + 盆
草药片 = 草药 + 片: a slice
伤药 = 伤: wound + 药: medicine
锌矿 = 锌 + 矿: ore
渔堰 = 渔: to fish + 堰
金锭 = 金: gold + 锭: ingot
绣鞋 = 绣: embroidery + 鞋
皮纸 = 皮: outer layer + 纸
"""

# What the page says of itself: its keys, the hour, the weather, the state of a thing.
SAID = "藏书 读 上页 下页 目录 玩 图 新 记 看 打 问 查阅 无 等候 开天辟地 林 午时 酉时 子时 地下 晴 雨 雪 雾 旧 补 丢 古 破"

# ------------------------------------------------------------ the dictionary

entries = {}
for line in read("cedict.js").split("`")[1].splitlines():
    if line:
        word, pinyin, senses = line.split("\t")
        entries.setdefault(word, []).append((pinyin, senses.split("/")))

# Senses that say only where else to look (as in dictionary.js).
POOR = re.compile(r"^(old |unofficial |archaic |erhua |Japanese |used in )*(variant|surname|see |abbr\. for|euphemistic variant|used in)")


def parts(sense):
    """Every unbroken run of a sense between its marks; what is outside brackets first."""
    atoms = [m.span() for m in re.finditer(r"[^;,()]+", sense) if m[0].strip()]
    out = []
    for i, (start, _) in enumerate(atoms):
        for _, end in atoms[i:]:
            a, b, deep = start, end, sense[:start].count("(") - sense[:start].count(")")
            # (A bracket that is opened in it is closed in it.)
            if sense[a:b].count("(") > sense[a:b].count(")") and sense[b:b + 1] == ")":
                b += 1
            if sense[a:b].count(")") > sense[a:b].count("(") and sense[:a].endswith("("):
                a -= 1
            if sense[a:b].count("(") == sense[a:b].count(")"):
                out.append((deep, sense[a:b].strip()))
    return [text for _, text in sorted(out, key=lambda e: e[0])]


def usual(word):
    """The senses that tell something, or all if none does. (A name has a capital.)"""
    every = [(p, s) for p, senses in entries.get(word, []) for s in senses]
    told = [(p, s) for p, s in every if not POOR.match(s)]
    return [(p, s) for p, s in told if not p[0].isupper()] or told, every


def chosen(word, pick=None):
    """(reading, gloss) of a word that the dictionary has."""
    told, every = usual(word)
    if not pick:
        pinyin, sense = (told or every)[0]
        return pinyin, parts(sense)[0]
    has = re.compile(rf"(?<!\w){re.escape(pick)}(?!\w)")
    found = [(len(text), n, pinyin, text) for n, (pinyin, sense) in enumerate(every) for text in parts(sense) if has.search(text)]
    if not found:
        raise SystemExit(f"{word}: no sense has `{pick}`: {every}")
    return min(found)[2:]


# ------------------------------------------------------------ how it is read

MARKS = {"a": "āáǎà", "e": "ēéěè", "i": "īíǐì", "o": "ōóǒò", "u": "ūúǔù", "ü": "ǖǘǚǜ"}


def toned(syllable):
    """lao3 as lǎo: the mark goes on a or e, on the o of ou, else on the last vowel."""
    m = re.fullmatch(r"([A-Za-zü:]+)([1-5])", syllable)
    if not m:
        return syllable
    word, tone = m[1].replace("u:", "ü").replace("U:", "Ü"), int(m[2])
    low = word.lower()
    at = next((i for i, c in enumerate(low) if c in "ae"), low.find("ou"))
    if at < 0:
        at = max(low.rfind(v) for v in "iouü")
    if tone == 5 or at < 0:
        return word
    mark = MARKS[low[at]][tone - 1]
    return word[:at] + (mark if word[at] == low[at] else mark.upper()) + word[at + 1:]


def reading(pinyin):
    """lao3 hu3 as lǎohǔ, with a ’ before a vowel that begins a syllable."""
    out = ""
    for syllable in map(toned, pinyin.split()):
        out += ("'" if out and syllable[0] in "aāáǎàeēéěèoōóǒò" else "") + syllable
    return out


# ------------------------------------------------------------ the game's words


def table(name, file, *columns):
    """The words in some columns of a table of the game (`key:word*character` is word)."""
    text = re.search(rf"const {name} = `\n(.*?)\n`;", read(file), re.S)[1]
    for row in map(str.split, text.splitlines()):
        if row and row[0] not in ("//", "=="):
            for word in (row[c] for c in columns if c < len(row)):
                yield word.split(":")[-1].split("*")[0]


def words():
    yield "你"
    yield from table("GROUNDS_", "catalogue.js", 0, 5)
    yield from table("TERRAIN", "catalogue.js", 0)
    for word in table("THINGS_", "catalogue.js", 0):
        yield word
        # (A wood is called by its trees, and the dictionary has some of them whole.)
        # (柏林 is Berlin: that is a name.)
        if any(p[0].islower() for p, _ in usual(word + "林")[0]):
            yield word + "林"
    yield from table("BEASTS", "catalogue.js", 1)
    yield from table("PEOPLE", "catalogue.js", 1)
    for name in ("SOURCES_", "WORKS_", "WORDS_"):
        yield from table(name, "matter.js", 0)
    for path in sorted(here.glob("*.js")):
        if not path.name.startswith(("said-", "cedict", "glosses")):
            yield from re.findall(r"\bnoun\('([^']+)'\)", path.read_text())
    yield from re.findall(r"^    name: '([^']+)'", read("sites.js"), re.M)
    yield from re.search(r"const NAMES = `\n(.*?)\n`", read("places.js"), re.S)[1].split()
    yield from SAID.split()


def split(word):
    """The fewest words of the dictionary that a word is made of, the longest first."""
    best = {len(word): []}
    for i in range(len(word) - 1, -1, -1):
        ways = [[word[i:j]] + best[j] for j in range(len(word), i, -1) if j in best and word[i:j] in entries and word[i:j] != word]
        if ways:
            best[i] = min(ways, key=len)
    if 0 not in best:
        raise SystemExit(f"{word}: the dictionary has not all of its parts")
    return best[0]


picks, made = {}, {}
for line in CHOICES.strip().splitlines():
    if line.startswith("#"):
        continue
    word, mark, rest = re.fullmatch(r"(\S+?)(:| =) (.+)", line).groups()
    if word in picks or word in made:
        raise SystemExit(f"{word} is chosen twice")
    if mark == ":":
        picks[word] = rest
    else:
        made[word] = [(p.split(": ") + [None])[:2] for p in rest.split(" + ")]


def gloss(word):
    if word not in made and usual(word)[0]:
        pinyin, text = chosen(word, picks.get(word))
        return reading(pinyin), text
    all_ = made.get(word) or [(part, None) for part in split(word)]
    if "".join(part for part, _ in all_) != word:
        raise SystemExit(f"{word} is not made of {all_}")
    each = [chosen(part, pick or picks.get(part)) for part, pick in all_]
    return reading(" ".join(p for p, _ in each)), " + ".join(text for _, text in each)


if __name__ == "__main__":
    every = {word: gloss(word) for word in dict.fromkeys(words())}
    odd = [f"{word}: {text}" for word, (_, text) in every.items() if re.search(r"[\u3400-\u9fff]|[a-z][1-5]\b", text)]
    if odd:
        raise SystemExit("\n".join(["These speak of other characters:", *odd]))
    quoted = lambda text: "'" + text.replace("'", "\\'") + "'"
    table_ = lambda k: "".join(f"  {word}: {quoted(both[k])},\n" for word, both in every.items())
    (here / "glosses.js").write_text(
        "// Made by tools/glosses.py. What the words of the game mean, each in the words of\n"
        "// CC-CEDICT (cedict.js) and no others, and how they are read. ` + ` is between the\n"
        "// parts of what the dictionary has only in parts.\n"
        f"const GLOSS = {{\n{table_(1)}}};\nconst SOUND = {{\n{table_(0)}}};\n"
    )
    whole = [word for word in every if " + " not in every[word][1]]
    print(f"{len(every)} words, {len(whole)} of them whole in the dictionary, {len(every) - len(whole)} in parts")
