// Selected fields of the shared ChinaRL evidence, words.tsv. Glosses from
// CC-CEDICT and Wiktionary contributors under CC BY-SA 4.0 (tools/lexicon/SOURCES.md).
// Drinks are the drinks pack, same columns, filed under domain drinks.
const SENSES = `
桑叶	sāngyè	mulberry leaf	cloth	form=leaf
桑树	sāngshù	mulberry tree	cloth	form=plant
柘	zhè	(bound form) Chinese mulberry (Maclura tricuspidata)	cloth	form=plant
蚕	cán	silkworm	cloth	form=animal;fibre=silk
蚕蛹	cányǒng	silkworm chrysalis; silkworm pupa	cloth	form=waste
蚕沙	cánshā	silkworm guano (excrement)	cloth	form=waste
蚕茧	cánjiǎn	silkworm cocoon	cloth	form=cocoon;fibre=silk
丝	sī	silk	cloth	form=fibre;fibre=silk
生丝	shēngsī	raw silk	cloth	form=yarn;fibre=silk;finish=raw
熟丝	shúsī	silk raw material (prepared by boiling in soap)	cloth	form=yarn;fibre=silk;finish=degummed
丝绵	sīmián	silk floss	cloth	form=floss;fibre=silk
绵	mián	silk floss	cloth	form=floss;fibre=silk
絮	xù	cotton wadding	cloth	form=floss
草棉	cǎomián	Levant cotton	cloth	form=plant;fibre=cotton
棉铃	miánlíng	cotton boll (fruit)	cloth	form=boll;fibre=cotton
籽棉	zǐmián	unginned cotton	cloth	form=fibre;fibre=cotton;finish=raw
皮棉	pímián	ginned cotton fibre, not yet worked further	cloth	form=fibre;fibre=cotton;finish=ginned
棉籽	miánzǐ	cottonseed	cloth	form=waste
棉条	miántiáo	(textiles) sliver	cloth	form=sliver;fibre=cotton
棉絮	miánxù	cotton wadding	cloth	form=floss;fibre=cotton
大麻	dàmá	hemp (Cannabis sativa)	cloth	form=plant;fibre=hemp
苴麻	jūmá	female hemp plant (Cannabis sativa)	cloth	form=plant;fibre=hemp
麻	má	hemp or flax fiber for textile materials	cloth	form=fibre
苎麻	zhùmá	(botany) ramie (Boehmeria nivea)	cloth	form=plant;fibre=ramie
葛	gé	kudzu (Pueraria lobata)	cloth	form=plant;fibre=kudzu
羊毛	yángmáo	wool; fleece	cloth	form=fibre;fibre=wool
线	xiàn	thread	cloth	form=thread
丝线	sīxiàn	silk thread (for sewing); silk yarn (for weaving)	cloth	form=thread;fibre=silk
麻线	máxiàn	thread twisted from hemp	cloth	form=thread;fibre=hemp
棉线	miánxiàn	cotton thread	cloth	form=thread;fibre=cotton
棉纱	miánshā	cotton yarn	cloth	form=yarn;fibre=cotton
绒线	róngxiàn	woolen thread	cloth	form=thread;fibre=wool
金线	jīnxiàn	gold thread	cloth	form=thread;fibre=gold
络丝	luòsī	a skein of silk or yarn	cloth	form=yarn;fibre=silk
布	bù	cloth	cloth	form=cloth
帛	bó	silk	cloth	form=cloth;fibre=silk
麻布	mábù	linen cloth; hemp cloth	cloth	form=cloth;fibre=hemp
葛布	gébù	hemp cloth	cloth	form=cloth;fibre=kudzu
夏布	xiàbù	ramie cloth for summer clothes	cloth	form=cloth;fibre=ramie
棉布	miánbù	cotton cloth	cloth	form=cloth;fibre=cotton
花布	huābù	printed cloth	cloth	form=cloth;dye=patterned
印花布	yìnhuābù	cloth printed with patterns	cloth	form=cloth;dye=printed
夹缬	jiáxié	cloth dyed between two carved boards	cloth	form=cloth;dye=clamp-resist
缬	xié	patterned silk	cloth	form=cloth;dye=resist
绢	juàn	fine silk tabby; thin, tough silk fabric.	cloth	form=cloth;fibre=silk;weave=plain
纨	wán	(literary) fine white silk; delicate silk fabric	cloth	form=cloth;fibre=silk
练	liàn	(literary) white silk	cloth	form=cloth;fibre=silk;dye=white;finish=degummed
绫	líng	a thin type of silk fabric resembling satin; damask	cloth	form=cloth;fibre=silk;weave=figured
罗	luó	gauze	cloth	form=cloth;fibre=silk;weave=gauze
纱	shā	muslin	cloth	form=cloth;weave=gauze
縠	hú	fine silk gauze	cloth	form=cloth;fibre=silk;weave=crepe
锦	jǐn	brocade	cloth	form=cloth;fibre=silk;weave=brocade;dye=patterned
织金锦	zhījīnjǐn	gold brocade	cloth	form=cloth;fibre=silk;weave=brocade;finish=gold
缂丝	kèsī	kesi or k’o-ssu, Chinese silk tapestry woven in a pictorial design	cloth	form=cloth;fibre=silk;weave=tapestry;dye=patterned
缎	duàn	satin	cloth	form=cloth;fibre=silk;weave=satin
绸	chóu	(light) silk	cloth	form=cloth;fibre=silk
绵绸	miánchóu	rough-textured fabric of waste silk	cloth	form=cloth;fibre=waste-silk
毡	zhān	felt (fabric)	cloth	form=felt;fibre=wool
绒	róng	woolen	cloth	form=cloth;fibre=wool
氍毹	qúshū	wool carpet	cloth	form=carpet;fibre=wool
地毯	dìtǎn	carpet	cloth	form=carpet
绒毯	róngtǎn	blanket	cloth	form=blanket
刺绣	cìxiù	embroidery	cloth	form=embroidery;finish=embroidered
破布	pòbù	rag	cloth	form=waste
补丁	bǔding	patch (for mending clothes, tires etc)	cloth	form=patch
蓝	lán	indigo plant	cloth	form=dyestuff;dye=blue
菘蓝	sōnglán	Isatis tinctoria (woad, a brassica producing blue dye)	cloth	form=dyestuff;dye=blue
蓝靛	lándiàn	indigo	cloth	form=dyestuff;dye=blue
靛花	diànhuā	indigo	cloth	form=dyestuff;dye=blue
红花	hónghuā	safflower (Carthamus tinctorius)	cloth	form=dyestuff;dye=red
栀子	zhīzi	cape jasmine (Gardenia jasminoides)	cloth	form=dyestuff;dye=yellow
草木灰	cǎomùhuī	plant ash	cloth	form=mordant
缫车	sāochē	wheel for reeling silk	cloth	form=machine;fibre=silk
纺车	fǎngchē	spinning wheel	cloth	form=machine
织机	zhījī	loom	cloth	form=machine
花机	huājī	large drawloom for patterned silk	cloth	form=machine;weave=figured
腰机	yāojī	loom braced by the weaver's waist	cloth	form=machine
梭	suō	(textiles) shuttle	cloth	form=tool
针	zhēn	needle	cloth	form=tool
绣针	xiùzhēn	embroidery needle	cloth	form=tool
剪刀	jiǎndāo	scissors	cloth	form=tool
染缸	rǎngāng	dye vat	cloth	form=vessel
蚕箔	cánbó	bamboo tray for raising silkworms	cloth	form=tool
衣裳	yīshang	(coll.) clothes	cloth	form=garment
袍	páo	gown (lined)	cloth	form=garment
锦袍	jǐnpáo	a brocade robe; a brocade gown	cloth	form=garment;fibre=silk;weave=brocade
襕衫	lánshān	scholar's gown of fine white cloth	cloth	form=garment;dye=white
道袍	dàopáo	Taoist robe	cloth	form=garment
袈裟	jiāshā	kasaya (robe of a Buddhist monk or nun) (loanword from Sanskrit)	cloth	form=garment;finish=patched
百衲衣	bǎinàyī	heavily patched garment; patchy garment	cloth	form=garment;finish=patched
公服	gōngfú	court robes; imperial uniform	cloth	form=garment
朝服	cháofú	court dress in former times	cloth	form=garment
战袍	zhànpáo	(old) combat robe	cloth	form=garment
披风	pīfēng	cape	cloth	form=garment
披帛	pībó	long silk scarf worn over the shoulders	cloth	form=garment;fibre=silk
衫	shān	garment	cloth	form=garment;finish=unlined
罗衣	luóyī	garment of silk gauze	cloth	form=garment;fibre=silk;weave=gauze
布衫	bùshān	single-layer cloth shirt	cloth	form=garment;finish=unlined
夹衣	jiāyī	layered clothing	cloth	form=garment;finish=lined
袄	ǎo	short and lined coat or robe	cloth	form=garment;finish=lined
棉袄	mián'ǎo	cotton-padded jacket	cloth	form=garment;fibre=cotton;finish=padded
麻衣	máyī	hemp garment	cloth	form=garment;fibre=hemp
白衣	báiyī	white clothes; white robe, dress or coat	cloth	form=garment;dye=white
丧服	sāngfú	mourning garment	cloth	form=garment
裙	qún	(bound form) skirt	cloth	form=garment
罗裙	luóqún	dress made of silk gauze	cloth	form=garment;fibre=silk;weave=gauze
石榴裙	shíliúqún	pomegranate-red skirt which was especially popular during the Tang dynasty	cloth	form=garment;dye=red
围裙	wéiqún	apron	cloth	form=garment
裤	kù	trousers	cloth	form=garment
纨绔	wánkù	silk trousers	cloth	form=garment;fibre=silk
袜	wà	socks	cloth	form=footwear
罗袜	luówà	socks made from silk	cloth	form=footwear;fibre=silk
布袜	bùwà	cloth socks	cloth	form=footwear
毡靴	zhānxuē	felt boots	cloth	form=footwear;fibre=wool
布鞋	bùxié	cloth shoes	cloth	form=footwear
绣鞋	xiùxié	embroidered shoe traditionally worn by women	cloth	form=footwear;finish=embroidered
麻鞋	máxié	hempen shoes	cloth	form=footwear;fibre=hemp
腰带	yāodài	belt	cloth	form=belt
丝绦	sītāo	silk waistband	cloth	form=cord;fibre=silk
绶带	shòudài	silk ribbon attached to an official seal or a medal	cloth	form=cord;fibre=silk
流苏	liúsū	tassels	cloth	form=cord
手巾	shǒujīn	hand towel	cloth	form=kerchief
手帕	shǒupà	handkerchief	cloth	form=kerchief
罗帕	luópà	silk kerchief	cloth	form=kerchief;fibre=silk;weave=gauze
头巾	tóujīn	cloth head covering worn by men in ancient times	cloth	form=headwear
纱帽	shāmào	gauze hat	cloth	form=headwear;weave=gauze
毡笠	zhānlì	felt hat	cloth	form=headwear;fibre=wool
风帽	fēngmào	hood; winter hat (cowl-like headwear)	cloth	form=headwear
荷包	hébāo	embroidered pouch for carrying loose change etc	cloth	form=bag;finish=embroidered
锦囊	jǐnnáng	silk brocade bag, used in ancient times to hold poetry manuscripts and other precious items	cloth	form=bag;fibre=silk;weave=brocade
布袋	bùdài	sack	cloth	form=bag
包袱	bāofu	wrapping cloth	cloth	form=wrapper
布被	bùbèi	quilt of plain cloth, a mark of thrift	cloth	form=bedding
棉被	miánbèi	comforter; quilt	cloth	form=bedding;fibre=cotton;finish=padded
褥子	rùzi	cotton-padded mattress	cloth	form=bedding;finish=padded
坐褥	zuòrù	padded seat cushion	cloth	form=bedding;finish=padded
枕头	zhěntou	pillow	cloth	form=bedding
纱帐	shāzhàng	gauze bed curtain against mosquitoes	cloth	form=hanging;weave=gauze
锦帐	jǐnzhàng	brocade curtain	cloth	form=hanging;fibre=silk;weave=brocade
门帘	ménlián	door curtain; portière	cloth	form=hanging
绣帘	xiùlián	ornate embroidered curtain	cloth	form=hanging;finish=embroidered
幡	fān	banner	cloth	form=banner
旗	qí	flag	cloth	form=banner
酒旗	jiǔqí	shop sign for a liquor-selling establishment	cloth	form=banner
布帆	bùfān	cloth sail	cloth	form=sail
帐篷	zhàngpeng	tent	cloth	form=tent
穹庐	qiónglú	yurt (round tent)	cloth	form=tent
绣球	xiùqiú	embroidered ball (traditional ornament)	cloth	form=toy;finish=embroidered
纨扇	wánshàn	round silk fan	cloth	form=fan;fibre=silk
帛书	bóshū	silk manuscript	cloth	form=writing;fibre=silk
帛画	bóhuà	painting on silk	cloth	form=painting;fibre=silk
琴弦	qínxián	string (of a stringed instrument)	cloth	form=cord;fibre=silk
绳	shéng	rope	cloth	form=rope
麻绳	máshéng	rope made of hemp, flax, jute, etc.	cloth	form=rope;fibre=hemp
渔网	yúwǎng	fishing net	cloth	form=net;weave=net
矿石	kuàngshí	ore	metal	form=ore
铁矿	tiěkuàng	iron ore	metal	form=ore;metal=iron
铜矿	tóngkuàng	copper ore	metal	form=ore;metal=copper
锡矿	xīkuàng	tin ore	metal	form=ore;metal=tin
银矿	yínkuàng	silver ore	metal	form=ore;metal=silver
金矿	jīnkuàng	gold ore	metal	form=ore;metal=gold
木炭	mùtàn	charcoal	metal	form=fuel
煤炭	méitàn	coal	metal	form=fuel
金	jīn	gold	metal	form=metal;metal=gold
银	yín	silver	metal	form=metal;metal=silver
纹银	wényín	fine silver	metal	form=metal;metal=silver;smelting=refined
铜	tóng	copper (chemistry)	metal	form=metal;metal=copper
红铜	hóngtóng	copper (chemistry)	metal	form=metal;metal=copper;smelting=refined
青铜	qīngtóng	bronze (alloy of copper 铜 and tin 锡[xi1])	metal	form=metal;alloy=bronze
铁	tiě	iron (metal)	metal	form=metal;metal=iron
生铁	shēngtiě	pig iron	metal	form=metal;metal=iron;smelting=pig
熟铁	shútiě	wrought iron	metal	form=metal;metal=iron;smelting=wrought
钢	gāng	steel	metal	form=metal;alloy=steel
百炼钢	bǎiliàngāng	high-grade well-tempered steel	metal	form=metal;alloy=steel;working=forged
铅	qiān	lead (chemistry)	metal	form=metal;metal=lead
锡	xī	tin (chemistry)	metal	form=metal;metal=tin
锡镴	xīlà	pewter (alloy of tin 锡, lead 铅 and other metals)	metal	form=metal;alloy=pewter
炉渣	lúzhā	furnace slag	metal	form=slag
渣	zhā	slag (in mining or smelting)	metal	form=slag
铁落	tiěluò	scale that falls when iron is hammered	metal	form=scale;metal=iron;working=forged
铁锈	tiěxiù	rust	metal	form=rust;metal=iron
废铁	fèitiě	scrap iron	metal	form=scrap;metal=iron
锭	dìng	ingot	metal	form=ingot
银锭	yíndìng	silver ingot	metal	form=ingot;metal=silver
金锭	jīndìng	gold bar; gold ingot	metal	form=ingot;metal=gold
碎银	suìyín	loose bits of silver used as money	metal	form=scrap;metal=silver
铁板	tiěbǎn	iron panel	metal	form=sheet;metal=iron
铁片	tiěpiàn	thin flat piece of iron	metal	form=sheet;metal=iron
金箔	jīnbó	gold leaf	metal	form=leaf;metal=gold;working=beaten
银箔	yínbó	silver foil	metal	form=leaf;metal=silver;working=beaten
锡箔	xībó	tinfoil	metal	form=leaf;metal=tin;working=beaten
泥金	níjīn	gilt	metal	form=powder;metal=gold
铜丝	tóngsī	copper wire	metal	form=wire;metal=copper
铁线	tiěxiàn	iron wire	metal	form=wire;metal=iron;working=drawn
炉	lú	furnace	metal	form=furnace
坩埚	gānguō	crucible	metal	form=vessel
风箱	fēngxiāng	bellows	metal	form=tool
铁砧	tiězhēn	anvil	metal	form=tool;metal=iron
铁锤	tiěchuí	hammer (with an iron head)	metal	form=tool;metal=iron
铁钳	tiěqián	iron pliers	metal	form=tool;metal=iron
锉	cuò	file (tool used for smoothing)	metal	form=tool
凿	záo	(bound form) chisel	metal	form=tool
錾子	zànzi	chisel	metal	form=tool
磨刀石	módāoshí	whetstone (for honing knives)	metal	form=tool
模子	múzi	mold	metal	form=mould
模	mú	mold	metal	form=mould
铜钱	tóngqián	copper coin (round with a square hole in the middle, used in former times in China)	metal	form=coin;metal=copper;working=cast
铜镜	tóngjìng	bronze mirror	metal	form=mirror;alloy=bronze;working=cast
菱花镜	línghuājìng	antique bronze mirror with flower petal edging, most commonly from the Tang dynasty	metal	form=mirror;alloy=bronze
铜器	tóngqì	copper ware	metal	form=vessel;metal=copper
银器	yínqì	article made of silver	metal	form=vessel;metal=silver
金器	jīnqì	article made of gold	metal	form=vessel;metal=gold
锡器	xīqì	tin object; tinware	metal	form=vessel;metal=tin
鼎	dǐng	ancient cooking cauldron with two looped handles and three or four legs	metal	form=vessel;alloy=bronze;working=cast
簋	guǐ	ancient bronze food vessel with a round mouth and two or four handles	metal	form=vessel;alloy=bronze
彝器	yíqì	sacrificial vessel	metal	form=vessel;alloy=bronze
匜	yí	yi (a kind of bronze gourd-shaped vessel for holding water)	metal	form=vessel;alloy=bronze
釜	fǔ	cauldron	metal	form=vessel
镬	huò	cauldron (old)	metal	form=vessel
铁锅	tiěguō	iron cooking pot	metal	form=vessel;metal=iron;working=cast
锅	guō	pot; pan; wok; cauldron	metal	form=vessel
鏊子	àozi	griddle	metal	form=vessel
铛	chēng	griddle	metal	form=vessel
铫子	diàozi	small cooking pot with a handle and spout, used for boiling water or decocting medicinal herbs	metal	form=vessel
铜壶	tónghú	copper pot (for containing water)	metal	form=vessel;metal=copper
火盆	huǒpén	brazier	metal	form=vessel
手炉	shǒulú	handwarmer	metal	form=vessel
香炉	xiānglú	incense burner	metal	form=vessel
博山炉	bóshānlú	hill censer	metal	form=vessel
灯台	dēngtái	lampstand	metal	form=lamp
烛台	zhútái	candlestick	metal	form=lamp
汤婆子	tāngpózi	hot-water bed warmer (traditionally made of metal or porcelain)	metal	form=vessel
匙	chí	spoon	metal	form=tool
银盘	yínpán	silver plate	metal	form=vessel;metal=silver
钟	zhōng	a (large) bell	metal	form=bell;working=cast
铜钟	tóngzhōng	copper bell	metal	form=bell;metal=copper;working=cast
编钟	biānzhōng	set of bells (old Chinese music instrument)	metal	form=bell;alloy=bronze;working=cast
铜锣	tóngluó	gong	metal	form=gong;alloy=bronze;working=hammered
铙钹	náobó	large cymbals; bo	metal	form=cymbal
铜鼓	tónggǔ	bronze drum	metal	form=drum;alloy=bronze
铎	duó	large ancient bell	metal	form=bell
铃	líng	(small) bell	metal	form=bell
铜铃	tónglíng	bell made of copper or bronze	metal	form=bell;metal=copper
云板	yúnbǎn	cloud-shaped sounding plate	metal	form=gong;working=cast
剑	jiàn	double-edged sword	metal	form=weapon;working=forged
刀	dāo	knife; blade; single-edged sword; cutlass	metal	form=weapon;working=forged
钢刀	gāngdāo	steel knife	metal	form=weapon;alloy=steel
腰刀	yāodāo	sabre worn at the waist	metal	form=weapon
朴刀	pōdāo	sword with a curved blade and a long hilt, wielded with both hands	metal	form=weapon
匕首	bǐshǒu	dagger	metal	form=weapon
枪	qiāng	spear	metal	form=weapon
矛	máo	spear; lance; pike	metal	form=weapon
戟	jǐ	halberd	metal	form=weapon
钺	yuè	battle-ax	metal	form=weapon
锏	jiǎn	ancient weapon like a long solid metal truncheon	metal	form=weapon
铁鞭	tiěbiān	iron whip; chain whip	metal	form=weapon;metal=iron
箭镞	jiànzú	arrowhead	metal	form=weapon
铁蒺藜	tiějíli	(military) caltrop	metal	form=weapon;metal=iron
铁甲	tiějiǎ	mail plating	metal	form=armour;metal=iron
锁子甲	suǒzǐjiǎ	coat of linked rings	metal	form=armour
兜鍪	dōumóu	(archaic) battle helmet	metal	form=armour
锄头	chútou	hoe	metal	form=tool
犁铧	líhuá	plowshare	metal	form=tool;metal=iron
犁镜	líjìng	moldboard	metal	form=tool
镰刀	liándāo	sickle	metal	form=tool
斧头	fǔtóu	hatchet	metal	form=tool
锯	jù	a saw	metal	form=tool
刨子	bàozi	plane	metal	form=tool
钻子	zuànzi	drill (tool)	metal	form=tool
锥子	zhuīzi	awl	metal	form=tool
铁钉	tiědīng	iron nail; wire nail	metal	form=fitting;metal=iron
铁针	tiězhēn	iron needle	metal	form=tool;metal=iron
菜刀	càidāo	kitchen knife	metal	form=tool
柴刀	cháidāo	firewood axe or machete	metal	form=tool
剃刀	tìdāo	razor	metal	form=tool
镊子	nièzi	tweezers; forceps	metal	form=tool
鱼钩	yúgōu	fishhook	metal	form=tool
铁钩	tiěgōu	iron hook	metal	form=tool;metal=iron
铁锹	tiěqiāo	spade	metal	form=tool;metal=iron
火镰	huǒlián	fire striker	metal	form=tool
铁链	tiěliàn	iron chain	metal	form=chain;metal=iron
锁	suǒ	a lock	metal	form=lock
钥匙	yàoshi	key	metal	form=lock
门环	ménhuán	door knocker (in the shape of a ring)	metal	form=fitting
铺首	pūshǒu	holder for door knocker	metal	form=fitting
铁环	tiěhuán	an iron ring	metal	form=fitting;metal=iron
铁箍	tiěgū	iron hoop	metal	form=fitting;metal=iron
铰链	jiǎoliàn	hinge	metal	form=fitting
铁锚	tiěmáo	iron anchor	metal	form=anchor;metal=iron;working=forged
马镫	mǎdèng	stirrup	metal	form=tack
马衔	mǎxián	bit	metal	form=tack
浑仪	húnyí	armillary sphere	metal	form=instrument
漏壶	lòuhú	water clock	metal	form=instrument
铜像	tóngxiàng	bronze statue	metal	form=statue;metal=copper;working=cast
铁牛	tiěniú	iron ox (thrown into rivers in ancient times as a ritual for warding off floods)	metal	form=statue;metal=iron;working=cast
铜人	tóngrén	figure cast in bronze	metal	form=statue;metal=copper;working=cast
铜印	tóngyìn	copper seal of office	metal	form=seal;metal=copper;working=cast
金印	jīnyìn	golden seal	metal	form=seal;metal=gold
鱼符	yúfú	fish-shaped tally of copper or wood	metal	form=tally
铁尺	tiěchǐ	iron ruler	metal	form=tool;metal=iron
铁笼	tiělóng	iron cage	metal	form=cage;metal=iron
簪子	zānzi	hairpin; hair clasp	metal	form=ornament
金钗	jīnchāi	golden hairpin	metal	form=ornament;metal=gold
钗	chāi	hairpin	metal	form=ornament
步摇	bùyáo	dangling ornament worn by women	metal	form=ornament
金步摇	jīnbùyáo	a type of head ornament that was inserted just beneath a hair bun, it had gold and pearls which dangled from it as one walked	metal	form=ornament;metal=gold
钏	chuàn	bracelet	metal	form=ornament
金钏	jīnchuàn	gold bracelet	metal	form=ornament;metal=gold
手镯	shǒuzhuó	bracelet	metal	form=ornament
耳环	ěrhuán	earring	metal	form=ornament
戒指	jièzhi	(finger) ring	metal	form=ornament
金冠	jīnguān	cap which is ornamented with gold	metal	form=ornament;metal=gold
带钩	dàigōu	belt hook	metal	form=fitting
金带	jīndài	belt trimmed with gold	metal	form=belt;metal=gold
耙	pá	a rake	metal	form=tool
稻谷	dàogǔ	unhusked rice	food	form=grain;ingredient=rice
糙米	cāomǐ	brown rice	food	form=grain;ingredient=rice
白米	báimǐ	(polished) rice	food	form=grain;ingredient=rice
粳米	jīngmǐ	polished round-grained nonglutinous rice (Japonica rice)	food	form=grain;ingredient=rice
籼米	xiānmǐ	long-grained rice (Indian rice, as opposed to round-grained rice 粳米[jing1 mi3])	food	form=grain;ingredient=rice
糯米	nuòmǐ	glutinous rice (Oryza sativa var. glutinosa)	food	form=grain;ingredient=glutinous-rice
米	mǐ	uncooked rice	food	form=grain;ingredient=rice
黍米	shǔmǐ	husked proso millet grain	food	form=grain;ingredient=millet
小米	xiǎomǐ	millet	food	form=grain;ingredient=millet
高粱	gāoliáng	sorghum	food	form=grain;ingredient=sorghum
大麦	dàmài	barley	food	form=grain;ingredient=barley
小麦	xiǎomài	wheat	food	form=grain;ingredient=wheat
荞麦	qiáomài	buckwheat	food	form=grain;ingredient=buckwheat
青稞	qīngkē	highland barley (grown in Tibet and Qinghai)	food	form=grain;ingredient=barley
稗子	bàizi	barnyard grass	food	form=grain;ingredient=barnyard-millet
黄豆	huángdòu	soybean	food	form=pulse;ingredient=soybean
黑豆	hēidòu	black soybean	food	form=pulse;ingredient=soybean
绿豆	lǜdòu	mung bean	food	form=pulse;ingredient=mung-bean
赤小豆	chìxiǎodòu	rice bean (Vigna umbellata)	food	form=pulse;ingredient=red-bean
芝麻	zhīma	sesame (seed)	food	form=oilseed;ingredient=sesame
菜籽	càizǐ	rapeseed	food	form=oilseed;ingredient=rapeseed
面	miàn	flour	food	form=flour;ingredient=wheat
麸皮	fūpí	bran (esp. of wheat)	food	form=byproduct;ingredient=wheat
米粉	mǐfěn	rice flour	food	form=flour;ingredient=rice
糯米粉	nuòmǐfěn	glutinous rice flour	food	form=flour;ingredient=glutinous-rice
藕粉	ǒufěn	lotus root starch	food	form=starch;ingredient=lotus-root
葛粉	géfěn	starch of pueraria root	food	form=starch;ingredient=kudzu
米糠	mǐkāng	rice bran	food	form=byproduct;ingredient=rice
稻草	dàocǎo	rice straw	food	form=byproduct;ingredient=rice
麦芽	màiyá	malt	food	form=malt
面团	miàntuán	dough	food	form=dough;ingredient=wheat
面筋	miànjīn	gluten	food	form=gluten;ingredient=wheat
面条	miàntiáo	noodles	food	form=noodle;ingredient=wheat
汤饼	tāngbǐng	boiled dough in soup, like noodle soup	food	form=noodle;ingredient=wheat;method=boiled
挂面	guàmiàn	wheat noodles dried by hanging, typically sold in bundles	food	form=noodle;ingredient=wheat;keeping=dried
冷淘	lěngtáo	boiled dough food eaten cold	food	form=noodle;ingredient=wheat;method=boiled
馎饦	bótuō	a type of short and wide noodle	food	form=noodle;ingredient=wheat;method=boiled
馄饨	húntun	wonton; Chinese ravioli (served in soup)	food	form=dumpling;ingredient=wheat;method=boiled
饺子	jiǎozi	dumpling	food	form=dumpling;ingredient=wheat;method=boiled
粉皮	fěnpí	thin sheets made from mung bean starch	food	form=noodle;ingredient=mung-bean
粉丝	fěnsī	bean vermicelli; mung bean starch noodles; cellophane noodles	food	form=noodle;ingredient=mung-bean
馒头	mántou	steamed bun (with or without filling)	food	form=bread;ingredient=wheat;method=steamed
包子	bāozi	baozi; bao (steamed stuffed bun)	food	form=bread;ingredient=wheat;method=steamed
蒸饼	zhēngbǐng	mantou	food	form=bread;ingredient=wheat;method=steamed
烧饼	shāobing	baked sesame seed-coated cake	food	form=bread;ingredient=wheat;method=baked
胡饼	húbǐng	a baked cake of wheat flour usually topped with sesame	food	form=bread;ingredient=wheat;method=baked
煎饼	jiānbǐng	pancake	food	form=bread;method=fried
薄饼	báobǐng	thin flat cake	food	form=bread
春饼	chūnbǐng	spring pancake, a Chinese flatbread wrap	food	form=bread;ingredient=wheat
油饼	yóubǐng	deep-fried doughcake	food	form=bread;method=fried
馓子	sǎnzi	deep-fried noodle cake	food	form=snack;method=fried
麻花	máhuā	fried dough twist (crisp snack food made by deep-frying plaited dough)	food	form=snack;ingredient=wheat;method=fried
糖饼	tángbǐng	sweet cake	food	form=bread;seasoning=sweet
麻饼	mábǐng	flour cake sprinkled with sesame	food	form=bread;ingredient=wheat
月饼	yuèbǐng	mooncake (esp. for the Mid-Autumn Festival)	food	form=cake
粽子	zòngzi	glutinous rice and choice of filling wrapped in leaves and steamed or boiled	food	form=dumpling;ingredient=glutinous-rice;method=boiled
汤圆	tāngyuán	boiled or deep-fried balls of glutinous rice flour, usually eaten during Lantern Festival	food	form=dumpling;ingredient=glutinous-rice;method=boiled
年糕	niángāo	nian gao, New Year cake, typically a sweet, steamed cake made with glutinous rice flour	food	form=cake;ingredient=glutinous-rice;method=steamed
糕	gāo	cake	food	form=cake
米糕	mǐgāo	rice cake; rice pudding	food	form=cake;ingredient=rice
枣糕	zǎogāo	steamed wheat cake with jujubes	food	form=cake;ingredient=jujube;method=steamed
糍粑	cíbā	ciba, glutinous rice cake	food	form=cake;ingredient=glutinous-rice;method=pounded
干粮	gānliáng	rations (to take on expedition)	food	form=ration;keeping=dried
糒	bèi	food for a journey	food	form=ration;keeping=dried
炒米	chǎomǐ	fried rice	food	form=ration;ingredient=rice;method=parched
炒面	chǎomiàn	parched wheat flour	food	form=ration;ingredient=wheat;method=parched
糌粑	zānba	tsampa; tsamba (Tibetan staple food)	food	form=ration;ingredient=barley;method=parched
豆腐	dòufu	tofu	food	form=curd;ingredient=soybean;method=curdled
豆腐皮	dòufupí	tofu skin (made by drying the skin that forms on the surface of soymilk during cooking, and therefore not actually made from tofu)	food	form=curd;ingredient=soybean;keeping=dried
豆腐干	dòufugān	pressed, dried tofu	food	form=curd;ingredient=soybean;method=pressed
冻豆腐	dòngdòufu	tofu that has been frozen	food	form=curd;ingredient=soybean;keeping=frozen
豆腐脑	dòufunǎo	soft bean curd	food	form=curd;ingredient=soybean;method=curdled
腐乳	fǔrǔ	fermented tofu	food	form=curd;ingredient=soybean;method=fermented
豆渣	dòuzhā	okara (i.e. soy pulp, a by-product of making soymilk or tofu)	food	form=byproduct;ingredient=soybean
豆豉	dòuchǐ	black bean	food	form=condiment;ingredient=soybean;method=fermented;seasoning=salty
豆芽	dòuyá	bean sprout	food	form=vegetable;method=sprouted
绿豆芽	lǜdòuyá	mung bean sprouts	food	form=vegetable;ingredient=mung-bean;method=sprouted
酱	jiàng	thick paste of fermented soybean	food	form=sauce;method=fermented;seasoning=salty
豆酱	dòujiàng	fermented bean paste; miso	food	form=sauce;ingredient=soybean;method=fermented;seasoning=salty
面酱	miànjiàng	sweet bean sauce (Chinese condiment)	food	form=sauce;ingredient=wheat;method=fermented
甜面酱	tiánmiànjiàng	sweet bean sauce (Chinese condiment)	food	form=sauce;ingredient=wheat;method=fermented;seasoning=sweet
酱油	jiàngyóu	soy sauce	food	form=sauce;ingredient=soybean;method=fermented;seasoning=salty
肉酱	ròujiàng	minced meat sauce	food	form=sauce;ingredient=meat;method=fermented
醋	cù	vinegar	food	form=condiment;method=fermented;seasoning=sour
米醋	mǐcù	rice vinegar	food	form=condiment;ingredient=rice;method=fermented;seasoning=sour
陈醋	chéncù	mature vinegar	food	form=condiment;method=fermented;seasoning=sour;keeping=aged
盐	yán	salt	food	form=salt;seasoning=salty
海盐	hǎiyán	sea salt	food	form=salt;seasoning=salty
井盐	jǐngyán	salt produced by evaporating brine drawn from wells	food	form=salt;seasoning=salty
岩盐	yányán	rock salt	food	form=salt;seasoning=salty
卤水	lǔshuǐ	brine	food	form=brine;seasoning=salty
盐卤	yánlǔ	brine	food	form=brine
甘蔗	gānzhe	sugar cane	food	form=plant;ingredient=sugar-cane
蔗浆	zhèjiāng	juice pressed from sugar cane	food	form=juice;ingredient=sugar-cane;method=pressed
蔗渣	zhèzhā	bagasse (sugar cane waste)	food	form=byproduct;ingredient=sugar-cane;method=pressed
糖	táng	sugar	food	form=sugar;seasoning=sweet
红糖	hóngtáng	brown sugar	food	form=sugar;ingredient=sugar-cane;seasoning=sweet
白糖	báitáng	(refined) white sugar	food	form=sugar;ingredient=sugar-cane;seasoning=sweet
冰糖	bīngtáng	crystal sugar	food	form=sugar;ingredient=sugar-cane;seasoning=sweet
饴糖	yítáng	malt sugar	food	form=sugar;ingredient=malt;seasoning=sweet
糖浆	tángjiāng	syrup	food	form=syrup;seasoning=sweet
蜂蜜	fēngmì	honey	food	form=honey;seasoning=sweet
糖瓜	tángguā	malt sugar candy, a traditional offering to the kitchen god Zaoshen 灶神	food	form=sweet;ingredient=malt;seasoning=sweet
麻油	máyóu	sesame oil	food	form=oil;ingredient=sesame;method=pressed
菜油	càiyóu	rapeseed oil; canola oil	food	form=oil;ingredient=rapeseed;method=pressed
豆油	dòuyóu	soy bean oil	food	form=oil;ingredient=soybean;method=pressed
猪油	zhūyóu	lard	food	form=fat;ingredient=pork
羊脂	yángzhī	sheep fat; mutton tallow	food	form=fat;ingredient=mutton
油渣	yóuzhā	crisp residue left after rendering animal fat; (esp.) pork cracklings	food	form=byproduct
牛乳	niúrǔ	cow's milk	food	form=milk;ingredient=milk
羊奶	yángnǎi	sheep's milk	food	form=milk;ingredient=milk
酪	lào	(bound form) semi-solid food made from milk (junket, cheese etc)	food	form=dairy;ingredient=milk;method=fermented
酥	sū	butter	food	form=fat;ingredient=milk
乳饼	rǔbǐng	rubing (a goat milk cheese made by the Bai people of Yunnan)	food	form=dairy;ingredient=milk;method=curdled
奶皮	nǎipí	skin formed on boiled milk	food	form=dairy;ingredient=milk;method=boiled
曲	qū	fermentation starter; leaven (molds, yeasts or bacteria used in fermenting soy products or brewing etc)	food	form=starter
红曲	hóngqū	red yeast (so called, although it's actually a mold, not a yeast), a fermentation product created by culturing rice with the mold Monascus purpureus, producing red pigments and bioactive compounds, used in food for its color, as a flavor enhancer, and for its health benefits	food	form=starter;ingredient=rice
酵	jiào	yeast; leaven	food	form=starter
羹	gēng	thick soup	food	form=soup
肉羹	ròugēng	stew	food	form=soup;ingredient=meat
汤	tāng	soup	food	form=soup
肉汤	ròutāng	broth	food	form=soup;ingredient=meat
鸡汤	jītāng	chicken soup	food	form=soup;ingredient=chicken
面汤	miàntāng	noodle broth	food	form=soup;ingredient=wheat
粥	zhōu	congee	food	form=porridge;method=boiled
米粥	mǐzhōu	congee	food	form=porridge;ingredient=rice;method=boiled
豆粥	dòuzhōu	porridge boiled with beans	food	form=porridge;method=boiled
腊八粥	làbāzhōu	Laba congee, ceremonial rice porridge dish eaten on the 8th day of the 12th month in the Chinese calendar	food	form=porridge;method=boiled
米饭	mǐfàn	(cooked) rice	food	form=cooked-grain;ingredient=rice
饭	fàn	cooked rice	food	form=cooked-grain
炒饭	chǎofàn	fried rice	food	form=cooked-grain;method=stir-fried
麦饭	màifàn	coarse meal of boiled cracked wheat	food	form=cooked-grain;ingredient=wheat
粟饭	sùfàn	millet; foxtail millet (Setaria italica)	food	form=cooked-grain;ingredient=millet
锅巴	guōbā	guoba (scorched rice at the bottom of the pan)	food	form=byproduct;ingredient=rice
猪肉	zhūròu	pork	food	form=meat;ingredient=pork
羊肉	yángròu	mutton	food	form=meat;ingredient=mutton
鸡肉	jīròu	chicken (as food)	food	form=meat;ingredient=chicken
鹿肉	lùròu	venison	food	form=meat;ingredient=venison
鱼肉	yúròu	flesh of fish	food	form=meat;ingredient=fish
腊肉	làròu	meat that has been cured and air-dried in the cold (esp. during the 12th lunar month)	food	form=meat;keeping=cured
火腿	huǒtuǐ	ham	food	form=meat;ingredient=pork;keeping=cured
鹿脯	lùfǔ	dried venison	food	form=meat;ingredient=venison;keeping=dried
脯	fǔ	dried meat	food	form=meat;keeping=dried
香肠	xiāngcháng	sausage	food	form=sausage;ingredient=pork
白肉	báiròu	plain boiled pork	food	form=meat;ingredient=pork;method=boiled
炙	zhì	roast meat	food	form=meat;method=roasted
烧鸡	shāojī	roast chicken; grilled chicken	food	form=meat;ingredient=chicken;method=roasted
脍	kuài	chopped meat or fish	food	form=meat;cut=sliced;method=raw
鱼脍	yúkuài	kuai (a Chinese dish consisting of finely cut strips of raw fish or meat)	food	form=meat;ingredient=fish;cut=sliced;method=raw
肉丸	ròuwán	meatball	food	form=meat;cut=minced
肉饼	ròubǐng	meat patty	food	form=meat;cut=minced
肉馅	ròuxiàn	ground meat	food	form=filling;ingredient=meat
馅	xiàn	filling; stuffing (for dumplings, pies etc)	food	form=filling
臊子	sàozi	(dialect) minced or diced meat (as part of a dish)	food	form=meat;cut=minced
肉丝	ròusī	shredded meat	food	form=meat;cut=shredded
肉片	ròupiàn	meat slice	food	form=meat;cut=sliced
猪蹄	zhūtí	pig trotters	food	form=offal;ingredient=pork
羊头	yángtóu	sheep's head	food	form=offal;ingredient=mutton
鲊	zhǎ	salted fish	food	form=meat;ingredient=fish;method=fermented;keeping=salted
鱼鲊	yúzhǎ	pickled fish	food	form=meat;ingredient=fish;method=fermented;keeping=salted
咸鱼	xiányú	salted fish	food	form=meat;ingredient=fish;keeping=salted;seasoning=salty
鱼干	yúgān	dried fish	food	form=meat;ingredient=fish;keeping=dried
鱼子	yúzǐ	fish eggs; roe	food	form=roe;ingredient=fish
鸡蛋	jīdàn	hen's egg	food	form=egg;ingredient=chicken
白菜	báicài	Chinese cabbage, esp. napa cabbage (Brassica rapa subsp. pekinensis)	food	form=vegetable
芥菜	jiècài	leaf mustard (Brassica juncea)	food	form=vegetable
萝卜	luóbo	radish (Raphanus sativus), esp. daikon	food	form=vegetable
菠菜	bōcài	spinach	food	form=vegetable
韭菜	jiǔcài	garlic chives (Allium tuberosum), aka Chinese chives	food	form=vegetable
葱	cōng	scallion	food	form=vegetable
蒜	suàn	garlic	food	form=vegetable
生姜	shēngjiāng	fresh ginger	food	form=spice
干姜	gānjiāng	dried ginger	food	form=spice;keeping=dried
茄子	qiézi	eggplant (Solanum melongena L.)	food	form=vegetable
黄瓜	huángguā	cucumber	food	form=vegetable
瓠子	hùzi	a certain variety of Lagenaria siceraria whose fruit is long and slender and cylindrical in shape, and whose flowers are white and bloom at night	food	form=vegetable
芹菜	qíncài	celery (Apium graveolens)	food	form=vegetable
莴苣	wōjù	lettuce (Lactuca sativa)	food	form=vegetable
苋菜	xiàncài	amaranth greens (genus Amaranthus)	food	form=vegetable
芋头	yùtou	taro	food	form=root
莲藕	lián'ǒu	lotus root	food	form=root;ingredient=lotus-root
竹笋	zhúsǔn	bamboo shoot	food	form=vegetable;ingredient=bamboo-shoot
笋干	sǔngān	dried bamboo shoots	food	form=vegetable;ingredient=bamboo-shoot;keeping=dried
蘑菇	mógu	mushroom	food	form=fungus
茯苓	fúlíng	Wolfiporia extensa (a wood-decay fungus); fu ling; tuckahoe	food	form=fungus
咸菜	xiáncài	salted vegetables	food	form=pickle;keeping=salted;seasoning=salty
酸菜	suāncài	pickled vegetables, especially Chinese cabbage	food	form=pickle;method=fermented;seasoning=sour
酱瓜	jiàngguā	pickled cucumber	food	form=pickle;keeping=sauce;seasoning=salty
干菜	gāncài	dried vegetable	food	form=vegetable;keeping=dried
花椒	huājiāo	Sichuan pepper	food	form=spice
茴香	huíxiāng	fennel (Foeniculum vulgare)	food	form=spice
陈皮	chénpí	dried tangerine peel (used in cuisine and traditional Chinese medicine)	food	form=spice;ingredient=citrus;keeping=dried
葱花	cōnghuā	chopped green onions	food	form=condiment;cut=minced
蒜泥	suànní	thoroughly mashed or minced garlic; garlic paste	food	form=condiment;cut=ground
姜丝	jiāngsī	shredded ginger	food	form=condiment;cut=shredded
桃子	táozi	peach	food	form=fruit
李子	lǐzi	plum	food	form=fruit
杏子	xìngzi	apricot	food	form=fruit
梅子	méizi	plum	food	form=fruit;seasoning=sour
枇杷	pípa	loquat fruit	food	form=fruit
荔枝	lìzhī	litchi or lychee fruit (Litchi chinensis Sonn.)	food	form=fruit
橘子	júzi	mandarin orange; tangerine; (loosely) orange	food	form=fruit;ingredient=citrus
柑子	gānzi	mandarin orange	food	form=fruit;ingredient=citrus
橙子	chéngzi	orange	food	form=fruit;ingredient=citrus
柚子	yòuzi	pomelo (Citrus maxima or C. grandis)	food	form=fruit;ingredient=citrus
柿子	shìzi	persimmon	food	form=fruit;ingredient=persimmon
柿饼	shìbǐng	dried persimmon	food	form=fruit;ingredient=persimmon;keeping=dried
柿霜	shìshuāng	white powdery sugar coating formed on dried persimmon	food	form=sugar;ingredient=persimmon;seasoning=sweet
枣子	zǎozi	jujube	food	form=fruit;ingredient=jujube
红枣	hóngzǎo	jujube	food	form=fruit;ingredient=jujube;keeping=dried
桑椹	sāngshèn	mulberry fruit	food	form=fruit
栗子	lìzi	chestnut	food	form=nut
榛子	zhēnzi	hazelnut	food	form=nut
松子	sōngzǐ	pine nut	food	form=nut
葡萄	pútao	grape	food	form=fruit;ingredient=grape
葡萄干	pútaogān	raisin	food	form=fruit;ingredient=grape;keeping=dried
石榴	shíliu	pomegranate	food	form=fruit
樱桃	yīngtáo	cherry	food	form=fruit
梨子	lízi	pear	food	form=fruit
山楂	shānzhā	Chinese hawthorn (Crataegus pinnatifida)	food	form=fruit
橄榄	gǎnlǎn	Chinese olive	food	form=fruit
甜瓜	tiánguā	muskmelon	food	form=fruit
椰子	yēzi	a coconut	food	form=fruit
甘蕉	gānjiāo	a type of banana (Musa × paradisiaca)	food	form=fruit
槟榔	bīnglang	betel palm (Areca catechu); betel nut	food	form=nut
蜜煎	mìjiān	fruit steeped in honey	food	form=fruit;keeping=sugared;seasoning=sweet
蜜枣	mìzǎo	candied jujube	food	form=fruit;ingredient=jujube;keeping=sugared;seasoning=sweet
果干	guǒgān	dried fruit	food	form=fruit;keeping=dried
冰	bīng	ice	food	form=ice
石磨	shímò	grindstone	food	form=tool
碾子	niǎnzi	roller (used for milling or crushing)	food	form=tool
碓	duì	pestle	food	form=tool
石臼	shíjiù	stone mortar	food	form=tool
筛子	shāizi	sieve	food	form=tool
簸箕	bòjī	wicker or bamboo winnowing basket	food	form=tool
扇车	shànchē	winnowing machine; winnower	food	form=machine
连枷	liánjiā	flail	food	form=tool
榨	zhà	device for extracting juice, oils etc	food	form=machine;method=pressed
盐井	yánjǐng	salt well; brine well dug for salt production	food	form=workplace
酱缸	jiànggāng	large pottery container for making and storing soy sauce, thick sauces made from fermented soybeans, and vegetables pickled in sauces	food	form=vessel
瓮	wèng	earthen jar	food	form=vessel
甑	zèng	rice pot	food	form=vessel;method=steamed
蒸笼	zhēnglóng	steamer basket (e.g. for dim sum)	food	form=vessel;method=steamed
灶	zào	kitchen stove	food	form=hearth
砂锅	shāguō	earthenware pot	food	form=vessel
案板	ànbǎn	kneading or chopping board	food	form=tool
擀面杖	gǎnmiànzhàng	rolling pin	food	form=tool
碗	wǎn	bowl	food	form=vessel
乌梅	wūméi	smoked ume; dark plum	food	form=fruit;keeping=smoked
饼	bǐng	round flat cake	food	form=bread;ingredient=wheat
缸	gāng	vat	food	form=vessel
马奶	mǎnǎi	mare's milk	food	form=milk;ingredient=milk
爵	jué	ancient bronze wine holder with 3 legs and loop handle	drinks	form=vessel;alloy=bronze
觚	gū	tall bronze wine vessel with a slender body, wide trumpeted mouth, and round base, frequently with ridges	drinks	form=vessel;alloy=bronze
卣	yǒu	an ancient lidded bronze vessel used to store wine offerings during rituals	drinks	form=vessel;alloy=bronze
斝	jiǎ	jia (a kind of ritual wine vessel, usually bronze with a round mouth, three legs, and two protruding pillars)	drinks	form=vessel;alloy=bronze
盉	hé	bronze vessel with a lid, spout, handle, and three or four legs, used to hold and warm wine or water	drinks	form=vessel;alloy=bronze
金杯	jīnbēi	gold cup; gold trophy	drinks	form=vessel;metal=gold
银杯	yínbēi	silver cup (trophy)	drinks	form=vessel;metal=silver
金盏	jīnzhǎn	gold wine cup	drinks	form=vessel;metal=gold
银瓶	yínpíng	silver bottle	drinks	form=vessel;metal=silver
酒壶	jiǔhú	wine pot	drinks	form=vessel
豆浆	dòujiāng	soy milk	drinks	form=drink;ingredient=soybean;method=ground
蜜水	mìshuǐ	honey-sugar water	drinks	form=drink;ingredient=honey;seasoning=sweet
酪浆	làojiāng	buttermilk	drinks	form=drink;ingredient=milk
马奶酒	mǎnǎijiǔ	kumis	drinks	form=liquor;ingredient=milk;method=fermented
酒	jiǔ	wine (esp. rice wine)	drinks	form=liquor;method=fermented
黄酒	huángjiǔ	yellow wine (mulled rice wine, usually served warm)	drinks	form=liquor;method=fermented
米酒	mǐjiǔ	rice wine	drinks	form=liquor;ingredient=rice;method=fermented
浊酒	zhuójiǔ	unfiltered rice wine	drinks	form=liquor;method=fermented
清酒	qīngjiǔ	pure wine	drinks	form=liquor;method=fermented
白酒	báijiǔ	quickly brewed cloudy white wine	drinks	form=liquor;method=fermented
醪	láo	wine or liquor with sediment	drinks	form=liquor;method=fermented
醪糟	láozāo	sweet fermented rice	drinks	form=liquor;ingredient=glutinous-rice;method=fermented;seasoning=sweet
醴	lǐ	sweet wine	drinks	form=liquor;seasoning=sweet;method=fermented
酎	zhòu	strong wine	drinks	form=liquor;method=fermented
老酒	lǎojiǔ	wine, esp. Shaoxing wine	drinks	form=liquor;method=fermented;keeping=aged
烧酒	shāojiǔ	same as 白酒[bai2 jiu3]	drinks	form=liquor;method=distilled
葡萄酒	pútaojiǔ	(grape) wine	drinks	form=liquor;ingredient=grape;method=fermented
药酒	yàojiǔ	medicinal liquor; tincture	drinks	form=liquor;method=infused
屠苏酒	túsūjiǔ	new year wine steeped with herbs	drinks	form=liquor;method=infused
雄黄酒	xiónghuángjiǔ	realgar wine (traditionally drunk during the Dragon Boat Festival 端午节[Duan1 wu3 jie2])	drinks	form=liquor;method=infused
菊花酒	júhuājiǔ	wine brewed with chrysanthemums	drinks	form=liquor;ingredient=chrysanthemum;method=fermented
椒酒	jiāojiǔ	wine steeped with pepper	drinks	form=liquor;method=infused
蜜酒	mìjiǔ	sweet wine brewed from honey	drinks	form=liquor;ingredient=honey;method=fermented
果酒	guǒjiǔ	fruit wine	drinks	form=liquor;ingredient=fruit;method=fermented
酒糟	jiǔzāo	wine lees	drinks	form=byproduct;method=fermented
酒曲	jiǔqū	brewer's yeast	drinks	form=starter
酒药	jiǔyào	yeast for fermenting rice wine	drinks	form=starter
酒母	jiǔmǔ	distiller's yeast; brewer's yeast; yeast for making alcoholic beverages	drinks	form=starter
茶叶	cháyè	tea leaves	drinks	form=tea;ingredient=tea
芽茶	yáchá	young tea leaves	drinks	form=tea;ingredient=tea
末茶	mòchá	tea powder (matcha)	drinks	form=tea;ingredient=tea;cut=powder
团茶	tuánchá	tea pressed into round cakes	drinks	form=tea;ingredient=tea;method=pressed
茶饼	chábǐng	dried tea leaves pressed into the shape of a disc	drinks	form=tea;ingredient=tea;method=pressed
蜡茶	làchá	Fujian cake tea with a waxy froth	drinks	form=tea;ingredient=tea;method=pressed
龙团	lóngtuán	round cakes of tribute tea stamped with a dragon	drinks	form=tea;ingredient=tea;method=pressed
茶砖	cházhuān	tea brick	drinks	form=tea;ingredient=tea;method=pressed
花茶	huāchá	scented tea	drinks	form=tea;ingredient=tea
擂茶	léichá	leicha; ground tea	drinks	form=drink;ingredient=tea;method=ground
酥油茶	sūyóuchá	butter tea (Tibetan, Mongolian etc drink derived from milk)	drinks	form=drink;ingredient=tea
茶汤	chátāng	hot tea (of an average quality)	drinks	form=drink;ingredient=tea
米汤	mǐtāng	water in which rice has been boiled and then strained out	drinks	form=drink;ingredient=rice;method=boiled
熟水	shúshuǐ	cool boiled water	drinks	form=drink;method=boiled
酒坊	jiǔfāng	place that sells wine or serves it	drinks	form=workplace
酒肆	jiǔsì	wine shop	drinks	form=workplace
酒楼	jiǔlóu	restaurant	drinks	form=workplace
酒窖	jiǔjiào	wine cellar	drinks	form=workplace
茶坊	cháfáng	teahouse	drinks	form=workplace
茶园	cháyuán	tea plantation	drinks	form=workplace
酒瓮	jiǔwèng	wine jar	drinks	form=vessel
茶壶	cháhú	teapot	drinks	form=vessel;ingredient=tea
茶盏	cházhǎn	tea bowl	drinks	form=vessel;ingredient=tea
茶筅	cháxiǎn	a kind of tea utensil	drinks	form=tool;ingredient=tea
汤瓶	tāngpíng	ewer for hot water	drinks	form=vessel;ingredient=tea
茶焙	chábèi	bamboo frame for drying tea over a fire	drinks	form=tool;ingredient=tea
`;
