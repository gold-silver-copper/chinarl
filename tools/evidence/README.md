# Words of made things

One list for every builder. It says what a thing must be for a word to be true of it. It is evidence, not a design. Food covers what is eaten, with the ingredients, tools and places it needs. Cloth, metal and food are the lists of `bakeoff-evidence-v2`, unchanged. Later domains are added one at a time.

- `words.tsv`: the words
- `processes.tsv`: how one thing becomes another
- `held.tsv`: words kept out, with the reason
- `check.py`: checks the files. `.github/workflows/evidence.yml` runs it on each push to `bakeoff-evidence`.

## Counts

| domain | attested | plausible | all |
|---|---|---|---|
| cloth | 256 | 41 | 297 |
| metal | 226 | 36 | 262 |
| food | 354 | 63 | 417 |
| ceramics | 112 | 42 | 154 |
| wood | 204 | 10 | 214 |
| paper | 154 | 17 | 171 |
| medicine | 270 | 1 | 271 |
| all | 1576 | 210 | 1786 |

Senses come from 1155 cedict, 401 kaikki, 210 moe, 20 zhwiki. There are 360 processes: 183 cite a text and 177 are general knowledge. 247 words are held.

## words.tsv

- `word` is in simplified characters. `gloss` is the cited sense, word for word, without its classifier note. For `moe` and `zhwiki` it is our own English.
- `pinyin` is the reading of that sense, written as one word. Where the source gives several readings, the first is kept.
- `source` and `ref` point at the sense:
  - `cedict`: line and sense in `cedict.js`, checked here.
  - `kaikki`: English Wiktionary by Kaikki, extracted 2026-10-30.
  - `zhwiki`: Chinese Wiktionary by Kaikki, extracted 2026-12-18.
  - `moe`: Taiwan's 重編國語辭典修訂本, version 2015_20260625, by JSON pointer. Its text is private and none of it is here.
- `period`:
  - `attested`: `note` opens with `cite:`, a text from before 1644 and the words quoted from it. Each quote was found in the text by program and read in its place.
  - `plausible`: no clean quote was found. `note` gives the reason. A reason that names no text is general knowledge.
- `(written X)` means the text uses another spelling, X, of the same word.
- `where:` ends the note of a word that belongs somewhere in particular: a climate, a kind of place, a rank, a faith or a season. It rests on the definition or the cited line, or on the text it names. Otherwise it says `from memory`. No `where:` means nothing is claimed.
- `Second sense.` opens the note of a word that already stands with another physical sense.
- Any other remark in `note` is the curator's. It is not evidence, and `from memory` means unchecked.

Quoted texts:

- `library.js`: the game's own excerpts, checked here.
- `Classical-Modern@4e746ea`: github.com/NiuTrans/Classical-Modern at that commit, under `古文原文/`.
- `wikisource:TITLE@REVISION`: zh.wikisource.org. Characters were simplified by table for the search.

Two books in Classical-Modern were not used as witnesses. Its 本草纲目 is a modern paraphrase, and its 齐民要术 has modern notes mixed in. The Wikisource copies were read instead. 徐霞客游记 and 洗冤集录 were dropped for the same doubt.

## Axes

An axis is given only if the definition, the cited text or the word itself says so. A missing axis means unknown, not no. `form` is what kind of thing it is. `alloy` names a mixed metal and `metal` a single one.

- cloth `form`: animal bag banner bedding belt blanket boll carpet cloth cocoon cord detergent dyestuff egg embroidery fan felt fibre floss footwear furniture garment hanging headwear kerchief leaf lining machine mordant net painting paste patch plant rope sail sheet sliver tent thread tool toy vessel waste wick workplace wrapper writing yarn
- cloth `fibre`: asbestos bamboo banana coir cotton down feather fur gold hemp kudzu paper ramie silk waste-silk wild-silk wool
- cloth `weave`: brocade crepe figured gauze net plain satin tapestry twill
- cloth `dye`: black blue clamp-resist patterned printed purple red resist undyed wax-resist white yellow
- cloth `finish`: degummed embroidered ginned gold lacquered lined oiled padded pasted patched pleated raw unlined
- metal `form`: anchor armour bell belt building cage chain coin cymbal drum fitting flux fuel furnace gong horn ingot instrument lamp leaf lock metal mineral mirror molten mould ore ornament pigment powder resin rust scale scrap seal sheet slag solder staff statue tack tally technique tool type vessel wax weapon weight wire workplace
- metal `metal`: copper gold iron lead mercury silver tin zinc
- metal `alloy`: amalgam brass bronze pewter steel white-copper
- metal `smelting`: native pig refined wrought
- metal `working`: beaten cast drawn filigree forged gilt hammered inlaid
- food `form`: batter bread brine byproduct cake coagulant condiment cooked-grain curd dairy dish dough dumpling egg fat filling flour fruit fungus gluten grain hearth honey ice jelly juice machine malt meat milk noodle nut offal oil oilseed pickle plant porridge pulse ration roe root salt sauce sausage seafood seaweed snack soup spice starch starter sugar sweet syrup tool vegetable vessel workplace
- food `ingredient`: bamboo-shoot barley barnyard-millet beef blood broad-bean buckwheat chicken citrus coix cowpea crab dog donkey duck euryale fish glutinous-rice goose grape hare horse hyacinth-bean jujube kudzu lotus-root lotus-seed malt meat milk millet mung-bean mutton oat pea persimmon pork rapeseed red-bean rice sesame shrimp sorghum soybean sugar-cane sword-bean tea-seed venison water-caltrop wheat wild-rice
- food `cut`: ground minced powder shredded sliced
- food `method`: baked boiled curdled fermented fried parched pounded pressed raw roasted sprouted steamed stir-fried
- food `seasoning`: salty sour sweet
- food `keeping`: aged cured dried frozen limed salted sauce smoked sugared wine
- ceramics `form`: basin bed blank bottle bowl box brick building building-material clay coffin colour cup dish effect figure glaze inkstone instrument jar lamp pattern pellet pipe pot roof-ornament seal tile tool vase vat ware waste water-pot workplace
- ceramics `body`: earthenware porcelain stoneware
- ceramics `glaze`: none
- ceramics `colour`: black blue green red white yellow
- ceramics `decoration`: carved coloured-glaze crackled moulded painted
- ceramics `kiln`: cizhou ding ge guan jian jizhou jun longquan ru xing yaozhou yue
- wood `form`: axle bark basket beam bed blind boat bolster box bracket branch bridge bucket cabinet cage cart chair chest chip coffin comb door door-bolt fan fence figure footwear fruit fuel gate grove hat instrument joint lacquer ladder lantern litter machine mallet mast mat music oar oil painting peg pillar plank plant pole post purlin rack raft rafter railing resin root rudder screen shell shrine spoon staff stairs stick stool strip stump table tablet technique thatch threshold timber tool torch tray tree tube umbrella ware waste wax weapon wheel window workplace
- wood `material`: bamboo cattail coconut gourd grass lacquer palm rattan reed straw wood
- wood `wood`: birch box camphor catalpa cypress ebony elm fir huali ironwood juniper lacquer nanmu oak pagoda-tree paulownia pine poplar red-sandalwood willow wutong zelkova
- wood `joint`: 
- wood `finish`: carved cloth-core gold-filled inlaid marbled red
- paper `form`: bag book brush brush-part card chest desk-tool document fan fan-leaf figure furniture game herb ink inkstone lantern leaf letter letter-paper licence money news notice offering ornament pest picture plant printing-block pulp ruled-sheet scroll seal seal-paste sheet slip soot tablet talisman toy type waste water-pot workplace wrapper
- paper `material`: bamboo bark clay goat-hair hare-hair hemp jade mulberry-bark oil-soot palm-leaf peach-wood pine-soot rattan stone straw waste-paper weasel-hair wood
- paper `method`: cut handwritten printed rubbed woodblock
- paper `finish`: dyed gold oiled patterned plain ruled waxed
- paper `content`: accounts birth calendar calligraphy charm contract couplet examination games genealogy imperial lawsuit map medicine name official private register scripture war
- medicine `form`: antler bark bone book box cake decoction drug egg-case elixir excretion flower fruit fungus gall glue herb horn husk leaf mineral moxa needle ointment pill plaster powder resin root scale seed shed-skin shell stem stone technique tool whole-animal wood workplace
- medicine `source`: animal fungus human mineral plant
- medicine `method`: boiled fermented ground sliced steamed
- medicine `use`: acupuncture anaesthetic antidote moxibustion poison purge scent worms

## processes.tsv

`input`, `output` and `needs` hold words from `words.tsv`, split by semicolons, or one of the materials below. All inputs are used together. `needs` lists the usual tools and helpers, and some do the same job, such as two fuels. `source` is where `ref` was read, or `general knowledge`. A cited line supports the step. It does not always name the output by the same word, and `note` says so where it matters.

- `material:bag`
- `material:bamboo`
- `material:bamboo-fibre`
- `material:bamboo-hills`
- `material:bean-slurry`
- `material:beehive`
- `material:block-wood`
- `material:board`
- `material:brush`
- `material:camphor-wood`
- `material:cave`
- `material:cicada`
- `material:clay`
- `material:cobalt-stone`
- `material:deer`
- `material:donkey-hide`
- `material:fern`
- `material:fire`
- `material:forest`
- `material:glue`
- `material:hare-skin`
- `material:hemp-rags`
- `material:incense-tree`
- `material:ink`
- `material:inkstone-rock`
- `material:inscribed-stone`
- `material:lake-brine`
- `material:leaf`
- `material:limestone`
- `material:liquor`
- `material:mountain`
- `material:mugwort`
- `material:musk-deer`
- `material:oil`
- `material:old-bones`
- `material:old-vines`
- `material:ox`
- `material:paper`
- `material:porcelain-paste`
- `material:river-mud`
- `material:river-sand`
- `material:river-valley`
- `material:saltpetre`
- `material:seashore`
- `material:seawater`
- `material:shell`
- `material:shrimp`
- `material:silk-ground`
- `material:sized-paper`
- `material:snake`
- `material:straw`
- `material:sulphur`
- `material:tiger`
- `material:toad`
- `material:tung-nuts`
- `material:water`
- `material:wax-insects`
- `material:white-clay-hills`
- `material:wood`

## held.tsv

- `no dictionary sense`: often well attested, but no dictionary here defines it, so no reading or sense can be cited.
- `wrong sense`: the dictionaries have the letters but not this meaning, or the texts do not bear the meaning out.
- `late`, `late or doubtful`, `American`, `foreign`: as they say.

## Words not repeated

These were met again in the later domains and already stand in cloth, metal or food, or in the drinks rows of `tools/judge/requests/words-drinks.tsv` at tag `bakeoff-judge-v1-drinks`. Use them where they are.

- ceramics: 模子 金砖 碗 罐子 瓮 缸 香炉 坩埚
- wood: 竹笋 描金 食盒 衣架 簸箕 蒸笼 锯 凿 锉 松香 木炭 棕绳 木耳 碓 纺车 椰子 门环 纺锤 连枷
- paper: 破布 稻草 纸被 帛画 活字 浆糊 黄檗 泥金
- medicine: 茯苓 桂皮 陈皮 杏仁 黄檗 薄荷 紫苏 桑叶 山药 栀子 蚕沙 朱砂 辰砂 水银 密陀僧 炉甘石 石膏 硼砂 磁石 自然铜 胆矾 砒霜 丁香 豆蔻 草果 砂仁 胡椒 槟榔 红花 苏木 百合 芡实 莲子 乌梅 茜草 槐花 木瓜 蜂蜜 药酒 香囊 黄蜡 赤小豆 灯心 芥子 金箔 空青 绿豆 马齿苋 麦芽 桑椹 薏苡仁 针

## How good it is

For cloth, metal and food, samples of 60, 20 from each domain, were drawn from successive drafts and judged against the full definitions and the passages. No word was drawn twice.

| sample | errors | kind |
|---|---|---|
| 1, first draft | 8 (13.3%) | 7 citations or axes that did not bear out the sense, 1 unmarked memory |
| 2, after rereading every citation | 6 (10.0%) | 3 axes or domains with no source, 2 bad citations, 1 unmarked memory |
| 3, after an audit of the axes | 6 (10.0%) | all `plausible` rows with no real reason |
| 4, after rewriting those reasons | 1 (1.7%) | a citation that named a clay, not a grain |
| 5, final draft | 3 (5.0%) | a citation to another fruit, a gloss that said too much, 1 unmarked memory |

The faults found were corrected. After sample 5 every gloss of our own was reread against its source, which found five more to correct. Samples 4 and 5 together give 4 errors in 120, a true rate of up to about 8%. The same curator judged them all, so shared blind spots remain.

For the later domains, samples of 60 are drawn from two or three domains together, in the same way. No word was drawn twice.

| sample | errors | kind |
|---|---|---|
| 6, ceramics and wood | 5 (8.3%) | 2 citations to another thing, 2 unmarked memories, 1 `where` that said less than its text |
| 7, paper and medicine | 6 (10.0%) | 5 axes with no source or not quite true, 1 citation to another thing |

## What is missing

- Metal: co-fused steel (灌钢, 团钢), gong bronze (响铜), vitriol copper (胆铜) and many tools are in the texts but in no dictionary here. The words for heat treatment and for solder are thin.
- Cloth: Song garments and weaves suffer most. 背子, 半臂, 纻丝, 倭缎, 生绢 and plain dyed cloths such as 青布 have no usable entry. Named dye shades were not collected.
- Food: Song dishes are the largest gap. 角子, 水晶脍, 灌肺, 糍糕 and 青精饭 are attested and undefined. Cooked vegetable dishes and river fish are thin.
- Ceramics: many wares are plausible only, because the books read name few kilns. Pillows, saggars, warming bowls and half-round tile are attested and undefined. Shapes of vases, and decoration by carving, stamping and slip, are thin.
- Wood: joinery terms, furniture shapes and the parts of boats and carts are thin, because the dictionaries define few of them and only the contents of 营造法式 could be read. Dyed, burnt and turned bamboo wares are missing.
- Paper: what is written is better covered than how a book is bound, for the names of bindings are modern. Song paper bed curtains, rat-whisker brushes and several bookshop words are attested and undefined. Painting subjects were left out.
- Medicine: famous pills and brews, such as 苏合香丸, 牛黄清心丸 and 四君子汤, are attested and undefined, and so are the drug mill (药碾), the doctor's bag (药囊) and the drug market (药市). Doctors and other people were left out. Which plant an old name means is often argued, and the glosses give the modern identity. This list is of goods, not of cures.
- 居家必用事类全集, 云林堂饮食制度集 and 吴氏中馈录 were not found in a readable copy. 天工开物 carries much of the metal, so late Ming practice may colour a Song setting.
- No hit in these texts does not prove a word modern.

## Licences

CC-CEDICT and Wiktionary glosses are CC BY-SA 4.0. See `tools/lexicon/SOURCES.md`. The quoted texts are out of copyright.
