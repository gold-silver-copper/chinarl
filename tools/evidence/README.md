# Words of made things

One list for every builder. It says what a thing must be for a word to be true of it. It is evidence, not a design. Food covers what is eaten, with the ingredients, tools and places it needs. Cloth, metal and food are the lists of `bakeoff-evidence-v2`, unchanged. Ceramics, wood, paper, medicine, stone, hides and dyes are new in `bakeoff-evidence-v3`. Three shades once held under cloth (缁, 绯, 缥) now stand under dyes. Medicine is a list of goods, with how they are got and made up. It is not advice.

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
| ceramics | 110 | 30 | 140 |
| wood | 203 | 9 | 212 |
| paper | 156 | 11 | 167 |
| medicine | 269 | 1 | 270 |
| stone | 130 | 2 | 132 |
| hides | 94 | 2 | 96 |
| dyes | 79 | 0 | 79 |
| all | 1877 | 195 | 2072 |

Senses come from 1279 cedict, 446 kaikki, 288 moe, 59 zhwiki. There are 457 processes: 232 cite a text and 225 are general knowledge. 361 words are held.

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

- Medicine: `source` is the kingdom a drug comes from. `use=poison` means the cited herbal or the definition calls it poisonous. `use=scent` means it was burnt, worn or blended for its smell. No other cure is claimed.
- Stone: `stone` is the mineral or gem. Shell, pearl, coral and amber stand here because they were worked and sold as gems.
- Hides: `material` is the part of the beast. Feather, horn, bone, ivory, sinew and glue stand here.
- Dyes: `form=shade` is a colour a thing shows, `form=dyestuff` or `form=pigment` is the stuff that gives it. `method=dyed` marks a shade whose bath 天工开物 gives.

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
- ceramics `form`: basin bed blank bottle bowl box brick building building-material clay colour cup dish effect figure glaze inkstone instrument jar lamp pattern pellet pot roof-ornament seal tile tool vase vat ware waste water-pot workplace
- ceramics `body`: earthenware porcelain
- ceramics `glaze`: none
- ceramics `colour`: black blue green red white yellow
- ceramics `decoration`: coloured-glaze crackled moulded painted
- ceramics `kiln`: cizhou ding ge guan jian jizhou jun longquan ru xing yaozhou yue
- wood `form`: axle bark basket beam bed blind boat bolster box bracket branch bridge bucket cabinet cage cart chair chest chip coffin comb door door-bolt fan fence figure footwear fruit fuel gate grove hat instrument joint lacquer ladder lantern litter machine mallet mast mat music oar oil painting peg pillar plank plant pole post purlin rack raft rafter railing resin root rudder screen shell shrine spoon staff stairs stick stool strip stump table tablet technique thatch threshold timber tool torch tray tree tube umbrella ware waste wax weapon wheel window workplace
- wood `material`: bamboo cattail coconut gourd grass lacquer palm rattan reed straw wood
- wood `wood`: birch box camphor catalpa cypress ebony elm fir huali ironwood juniper lacquer nanmu oak pagoda-tree paulownia pine poplar red-sandalwood willow wutong zelkova
- wood `joint`: 
- wood `finish`: carved gold-filled inlaid marbled red
- paper `form`: bag book brush brush-part card chest desk-tool document fan fan-leaf figure furniture game herb ink inkstone lantern leaf letter letter-paper licence money news notice offering ornament pest picture plant printing-block ruled-sheet scroll seal seal-paste sheet slip soot tablet talisman toy waste water-pot workplace wrapper
- paper `material`: bamboo bark goat-hair hare-hair hemp jade mulberry-bark oil-soot palm-leaf peach-wood pine-soot stone straw vine-bark waste-paper wood
- paper `method`: cut handwritten printed rubbed woodblock
- paper `finish`: dyed gold oiled patterned plain ruled waxed
- paper `content`: accounts birth calendar calligraphy charm contract couplet examination games genealogy imperial lawsuit map medicine name official private register scripture war
- medicine `form`: antler bark bone book box cake decoction drug egg-case elixir excretion flower fruit fungus gall glue herb horn husk leaf mineral moxa needle ointment pill plaster powder resin root scale seed shed-skin shell stem stone tool whole-animal wood workplace
- medicine `source`: animal fungus mineral plant
- medicine `method`: boiled fermented ground sliced steamed
- medicine `use`: acupuncture anaesthetic antidote moxibustion poison purge scent worms
- stone `form`: abrasive bead belt block bridge carving cave cliff coffin curtain dripstone earth fossil fuel game garment gem glass gravel hairpin inscription instrument lime mineral necklace ornament pebble pendant pillar pillow plaster powder railing ring rockery sand sceptre scholar-rock seat shell shellfish slab statue stele step tablet tool tube vessel wall
- stone `stone`: agate alum amber arsenic asbestos chalk coal coral crystal diamond emerald flint glass graphite jade jasper limestone mica pearl pumice quartz saltpetre sulphur talc
- stone `colour`: black blue blue-grey green mottled purple red white yellow
- stone `working`: carved cut raw
- hides `form`: arm-guard armour bag ball banner belt boat bodkin bone bow bow-case bowstring box bridle cup drum drumhead fan feather footwear fur game garment glue hair headwear horn leather quiver saddle saddle-flap salt sheath shell sinew skin tablet thong tool tooth whip whisk
- hides `animal`: bird deer elephant ermine fish fox goose horse kingfisher ox pheasant pig rhinoceros sable sheep snake tiger
- hides `material`: bone feather fur hair hide horn ivory shell sinew
- hides `working`: raw tanned
- dyes `form`: brush cosmetic drawing dyestuff fruit lye mordant paint pigment plant shade technique varnish wall
- dyes `colour`: black blue brown green purple red white yellow
- dyes `source`: metal mineral plant shell
- dyes `method`: dyed painted

## processes.tsv

`input`, `output` and `needs` hold words from `words.tsv`, split by semicolons, or one of the materials below. All inputs are used together. `needs` lists the usual tools and helpers, and some do the same job, such as two fuels. `source` is where `ref` was read, or `general knowledge`. A cited line supports the step. It does not always name the output by the same word, and `note` says so where it matters.

- `material:ash-channel`
- `material:bag`
- `material:bamboo`
- `material:bamboo-fibre`
- `material:bamboo-hills`
- `material:bayberry-bark`
- `material:bean-slurry`
- `material:beehive`
- `material:beeswax`
- `material:birch-bark`
- `material:bird`
- `material:block-wood`
- `material:board`
- `material:brush`
- `material:cave`
- `material:cesspit`
- `material:cicada`
- `material:clay`
- `material:coal-seam`
- `material:cobalt-stone`
- `material:cocklebur`
- `material:condenser-bowl`
- `material:copper-filings`
- `material:copper-tank`
- `material:deer`
- `material:donkey-hide`
- `material:elephant`
- `material:fern`
- `material:fire`
- `material:fish-bladder`
- `material:forest`
- `material:furnace`
- `material:gem-well`
- `material:gilt-leather`
- `material:glaze-mud`
- `material:glue`
- `material:gold`
- `material:graver`
- `material:green-persimmons`
- `material:gum-tree`
- `material:hare-skin`
- `material:hemp-rags`
- `material:horse`
- `material:incense-tree`
- `material:ink`
- `material:inkstone-rock`
- `material:inscribed-stone`
- `material:kingfisher`
- `material:lake-brine`
- `material:lakeshore`
- `material:leaf`
- `material:limestone`
- `material:liquor`
- `material:lotus-husks`
- `material:mountain`
- `material:mugwort`
- `material:muntjac`
- `material:musk-deer`
- `material:ochre-hills`
- `material:oil`
- `material:oil-seep`
- `material:old-bones`
- `material:old-vines`
- `material:ox`
- `material:oyster-bed`
- `material:painted-ground`
- `material:paper`
- `material:paper-pulp`
- `material:pig`
- `material:porcelain-paste`
- `material:river-sand`
- `material:river-stone`
- `material:river-valley`
- `material:sable-forest`
- `material:safflower-cake`
- `material:saltpetre`
- `material:seashore`
- `material:seawater`
- `material:sheep`
- `material:shell`
- `material:shrimp`
- `material:silk-ground`
- `material:sized-paper`
- `material:smartweed`
- `material:snake`
- `material:straw`
- `material:sulphur`
- `material:sulphur-stone`
- `material:tiger`
- `material:toad`
- `material:tree-peony`
- `material:tung-nuts`
- `material:warm-sea`
- `material:water`
- `material:wax-insects`
- `material:white-clay-hills`
- `material:white-quartz`
- `material:wolfberry`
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
- stone: 石灰 石膏 石青 石绿 朱砂 磨刀石 磁石 明矾 盐 硼砂 石臼 石磨 錾子 胆矾 皂矾
- hides: 裘 羊毛 点翠 石灰 五倍子 毡
- dyes: 染料 朱砂 黄丹 栀子 黄栌 黄檗 槐花 石青 石绿 空青 铜绿 蓝靛 蓼蓝 菘蓝 茜草 红花 苏木 紫草 胭脂 胡粉 米粉 金粉 泥金 金箔 皂矾 明矾 五倍子 荩草 乌梅 石灰 草木灰 染坊 染缸 蓝 靛花 黑豆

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
| 8, stone, hides and dyes | 7 (11.7%) | 2 shades given the wrong sense, 2 axes with no source, 2 unmarked memories, 1 note that its text denies |
| 9, medicine, stone, hides and dyes, after the corrections | 2 (3.3%) | 2 citations to another thing |
| 10, ceramics, wood and paper, 42 | 2 (4.8%) | 2 citations that read across word boundaries |
| 11, processes, 40 of the 247 new ones | 12 (30.0%) | 7 that left out the one thing that makes the output what it is, 3 with a tool or input of the wrong trade, 2 steps that the cited text does not bear out |
| 12, processes, 146 audited by two reviewers of other models | none condemned by both | of 70 rows untouched since v3 and 68 repaired for v4, neither reviewer called one plainly wrong; 8 were marked a fault by one reviewer alone and 21 doubted |

The faults found were corrected, and each kind was looked for across its domains. After sample 8 every gloss of our own in medicine, stone, hides and dyes was reread against its source, and every note there that leans on the cited text was reread in its place. That found and corrected six more. Sample 9 was drawn after that, 15 from each: 2 errors in 60, a true rate of up to about 11%. The rates of samples 6 to 8 are those of drafts. Sample 11 was of processes, not words, and an outside reviewer of another model drew it. Processes were written with a looser hand than words, and the sample shows it: nearly a third were wrong, most often because a step named no mordant, flux, glaze or adhesive, so a builder following it would get nothing. All 12 were corrected, and the same kinds were then looked for in every new process, which changed 24 more. Sample 12 then audited 146 processes twice over, each reviewer working alone and not knowing which rows had been repaired, which were untouched and which were planted falsehoods. Both caught all eight planted ones. Of the 70 untouched rows neither called one plainly wrong, and nor of the 68 repaired, and nothing was condemned by both; so the repairs hold and the older rows are sound. All 29 remaining remarks were judged here and the rows mended, four of them not in the way asked: 附子 stays one row for harvest and cure, 五石散 keeps the disputed five stones with its citation dropped rather than restating a thirteen-drug prescription, 玛瑙 keeps the wet-sand cutting as an assumption from the jade work, and 熟皮 drops the brains from the step rather than listing them. Each says so in its note. Sample 10 was drawn after the word corrections.

## What is missing

- Metal: co-fused steel (灌钢, 团钢), gong bronze (响铜), vitriol copper (胆铜) and many tools are in the texts but in no dictionary here. The words for heat treatment and for solder are thin.
- Cloth: Song garments and weaves suffer most. 背子, 半臂, 纻丝, 倭缎, 生绢 and plain dyed cloths such as 青布 have no usable entry. Named dye shades now stand under dyes.
- Food: Song dishes are the largest gap. 角子, 水晶脍, 灌肺, 糍糕 and 青精饭 are attested and undefined. Cooked vegetable dishes and river fish are thin.
- Ceramics: many wares are plausible only, because the books read name few kilns. Pillows, saggars, warming bowls and half-round tile are attested and undefined. Shapes of vases, and decoration by carving, stamping and slip, are thin. Words whose thing is older than their name were dropped: 炻器, 梅瓶, 唐三彩, 高岭土, 灰釉, 陶轮, 瓦当, 陶俑 and 瓮棺 are all in held.tsv.
- Wood: joinery terms, furniture shapes and the parts of boats and carts are thin, because the dictionaries define few of them, and the copy of 营造法式 read here lacks the chapters on carving, turning, sawing and bamboo. Dyed, burnt and turned bamboo wares are missing.
- Paper: what is written is better covered than how a book is bound, for the names of bindings are modern. Song paper bed curtains, rat-whisker brushes and several bookshop words are attested and undefined. Painting subjects were left out. 泥活字 and 木活字 went to held.tsv as later compounds; the type itself stands as 活字.
- Medicine: famous pills and brews, such as 苏合香丸, 牛黄清心丸 and 四君子汤, are attested and undefined, and so are the drug mill (药碾), the doctor's bag (药囊) and the drug market (药市). Doctors and other people were left out. Which plant an old name means is often argued, and the glosses give the modern identity. This list is of goods, not of cures.
- Stone: vessels and figures are the largest gap. Pillar bases, stone pagodas, outer coffins, chairs, lamps and most jade cups, bowls and seals are attested and undefined. Most garden and seal stones have no old entry. Sorts of building stone are few, because the names used now are modern.
- Hides: named skins are the largest gap. Horse, leopard, fox, bear, otter and shark skins, leather belts and leather armour are attested and undefined. How a skin was tanned is hardly told in these books, so those steps are general knowledge.
- Dyes: the words a painter or dyer used for raw stuff are often undefined: lac (紫矿), red ochre (土朱), acorn cups (皂斗), bayberry bark and lotus husks. A shade is a colour a thing shows, not a stuff. Its recipe follows 天工开物, which is late Ming, and other ages dyed the same shade in other ways.
- The commonest fault in the processes, found by both the samples here and the outside audits, is a citation that is near the step but not of it. Where a quote now carries less than the step, the note says what the text gives and what is ours. Steps that rest on no text at all are marked `general knowledge`, which is a weaker claim than a citation, not a stronger one.
- Disputable, where a reviewer of another model read 350 words and all 247 new processes and we did not follow it: 人中黄 is liquorice steeped in a cesspit, so the reviewer would file it under plants; 本草纲目 files it under human drugs, for what it is steeped in, and the note now says so. The seed suffix 子 is read in the neutral tone in three rows (茺蔚子, 地肤子, 木鳖子) because the one source that gives a reading gives it so; the third tone is usual, and the notes say that.
- Disputable: 芦木 in the dyer's list is read as 黄栌, smoke-tree. 青矾 is read as 皂矾. 月白 and 天青 follow the MOE definitions, pale blue and red-black, and not the modern ones. 石墨 in early texts may be coal. 碧玉 is glossed jasper but often means green jade. Old plant names carry modern species: where a dictionary gloss named a European, Indian or African plant for a Chinese drug, the gloss was taken from the Chinese Wiktionary instead, and where no source gave the right one, the gloss is marked as ours. 五石散 follows the powder of 金匮要略; which five stones it held is argued. 硬黄 is waxed by 辍耕录 and dyed by 洞天清录, and the row keeps both.
- 居家必用事类全集, 云林堂饮食制度集 and 吴氏中馈录 were not found in a readable copy. 天工开物 carries much of the metal, so late Ming practice may colour a Song setting.
- No hit in these texts does not prove a word modern.

## Licences

CC-CEDICT and Wiktionary glosses are CC BY-SA 4.0. See `tools/lexicon/SOURCES.md`. The quoted texts are out of copyright.
