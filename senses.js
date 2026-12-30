// Selected fields of the shared ChinaRL evidence, words.tsv. Glosses from
// CC-CEDICT and Wiktionary contributors under CC BY-SA 4.0 (tools/lexicon/SOURCES.md).
const SENSES = `
桑叶	sāngyè	mulberry leaf	cloth	form=leaf
桑树	sāngshù	mulberry tree	cloth	form=plant
柘	zhè	(bound form) Chinese mulberry (Maclura tricuspidata)	cloth	form=plant
蚕	cán	silkworm	cloth	form=animal;fibre=silk
野蚕	yěcán	wild silkworm (Bombyx mori)	cloth	form=animal;fibre=wild-silk
蚕种	cánzhǒng	silkworm eggs	cloth	form=egg
蚕蛾	cán'é	Chinese silkworm moth (Bombyx mori)	cloth	form=animal
蚕蛹	cányǒng	silkworm chrysalis; silkworm pupa	cloth	form=waste
蚕沙	cánshā	silkworm guano (excrement)	cloth	form=waste
蚕茧	cánjiǎn	silkworm cocoon	cloth	form=cocoon;fibre=silk
丝	sī	silk	cloth	form=fibre;fibre=silk
生丝	shēngsī	raw silk	cloth	form=yarn;fibre=silk;finish=raw
熟丝	shúsī	silk raw material (prepared by boiling in soap)	cloth	form=yarn;fibre=silk;finish=degummed
柞蚕丝	zuòcánsī	tussah silk	cloth	form=fibre;fibre=wild-silk
柘丝	zhèsī	silk from worms fed on 柘[zhe4] leaves	cloth	form=fibre;fibre=silk
丝绵	sīmián	silk floss	cloth	form=floss;fibre=silk
绵	mián	silk floss	cloth	form=floss;fibre=silk
絮	xù	cotton wadding	cloth	form=floss
木棉	mùmián	cotton tree (Bombax ceiba)	cloth	form=plant
草棉	cǎomián	Levant cotton	cloth	form=plant;fibre=cotton
棉花	miánhua	cotton	cloth	form=fibre;fibre=cotton
棉铃	miánlíng	cotton boll (fruit)	cloth	form=boll;fibre=cotton
籽棉	zǐmián	unginned cotton	cloth	form=fibre;fibre=cotton;finish=raw
皮棉	pímián	ginned cotton fibre, not yet worked further	cloth	form=fibre;fibre=cotton;finish=ginned
棉籽	miánzǐ	cottonseed	cloth	form=waste
棉条	miántiáo	(textiles) sliver	cloth	form=sliver;fibre=cotton
棉絮	miánxù	cotton wadding	cloth	form=floss;fibre=cotton
大麻	dàmá	hemp (Cannabis sativa)	cloth	form=plant;fibre=hemp
苴麻	jūmá	female hemp plant (Cannabis sativa)	cloth	form=plant;fibre=hemp
枲	xǐ	male nettle-hemp	cloth	form=plant;fibre=hemp
麻	má	hemp or flax fiber for textile materials	cloth	form=fibre
苎麻	zhùmá	(botany) ramie (Boehmeria nivea)	cloth	form=plant;fibre=ramie
苘麻	qǐngmá	Indian mallow (Abutilon theophrasti)	cloth	form=plant
葛	gé	kudzu (Pueraria lobata)	cloth	form=plant;fibre=kudzu
黄麻	huángmá	plant fiber used for rope or sacks	cloth	form=fibre
羊毛	yángmáo	wool; fleece	cloth	form=fibre;fibre=wool
毳毛	cuìmáo	down; fine feathers or fur of birds or mammals	cloth	form=fibre
麻絮	máxù	hemp wadding	cloth	form=floss;fibre=hemp
线	xiàn	thread	cloth	form=thread
丝线	sīxiàn	silk thread (for sewing); silk yarn (for weaving)	cloth	form=thread;fibre=silk
麻线	máxiàn	thread twisted from hemp	cloth	form=thread;fibre=hemp
棉线	miánxiàn	cotton thread	cloth	form=thread;fibre=cotton
棉纱	miánshā	cotton yarn	cloth	form=yarn;fibre=cotton
绒线	róngxiàn	woolen thread	cloth	form=thread;fibre=wool
金线	jīnxiàn	gold thread	cloth	form=thread;fibre=gold
缕	lǚ	thread	cloth	form=thread
经	jīng	warp (textile)	cloth	form=yarn
纬	wěi	weft	cloth	form=yarn
络丝	luòsī	a skein of silk or yarn	cloth	form=yarn;fibre=silk
布	bù	cloth	cloth	form=cloth
帛	bó	silk	cloth	form=cloth;fibre=silk
布帛	bùbó	cloth and silk	cloth	form=cloth
布匹	bùpǐ	cloth (by the yard)	cloth	form=cloth
麻布	mábù	linen cloth; hemp cloth	cloth	form=cloth;fibre=hemp
葛布	gébù	hemp cloth	cloth	form=cloth;fibre=kudzu
夏布	xiàbù	ramie cloth for summer clothes	cloth	form=cloth;fibre=ramie
蕉布	jiāobù	cloth woven from banana fibre	cloth	form=cloth;fibre=banana
棉布	miánbù	cotton cloth	cloth	form=cloth;fibre=cotton
土布	tǔbù	homespun cloth	cloth	form=cloth
白布	báibù	plain white cloth	cloth	form=cloth;dye=white
粗布	cūbù	coarse cloth	cloth	form=cloth
细布	xìbù	fine cloth of high thread count	cloth	form=cloth
白叠	báidié	cotton cloth	cloth	form=cloth;fibre=cotton
火浣布	huǒhuànbù	asbestos cloth	cloth	form=cloth;fibre=asbestos
竹布	zhúbù	light cotton fabric	cloth	form=cloth;fibre=bamboo
帆布	fānbù	sailcloth	cloth	form=cloth
油布	yóubù	tarpaulin	cloth	form=cloth;finish=oiled
漆布	qībù	varnished cloth	cloth	form=cloth;finish=lacquered
花布	huābù	printed cloth	cloth	form=cloth;dye=patterned
印花布	yìnhuābù	cloth printed with patterns	cloth	form=cloth;dye=printed
夹缬	jiáxié	cloth dyed between two carved boards	cloth	form=cloth;dye=clamp-resist
蜡染	làrǎn	batik (color printing on cloth using wax)	cloth	form=cloth;dye=wax-resist
缬	xié	patterned silk	cloth	form=cloth;dye=resist
绢	juàn	fine silk tabby; thin, tough silk fabric.	cloth	form=cloth;fibre=silk;weave=plain
纨	wán	(literary) fine white silk; delicate silk fabric	cloth	form=cloth;fibre=silk
素	sù	raw silk	cloth	form=cloth;fibre=silk;dye=undyed
缟	gǎo	plain white silk	cloth	form=cloth;fibre=silk;dye=white
缣	jiān	thick waterproof silk	cloth	form=cloth;fibre=silk
练	liàn	(literary) white silk	cloth	form=cloth;fibre=silk;dye=white;finish=degummed
绫	líng	a thin type of silk fabric resembling satin; damask	cloth	form=cloth;fibre=silk;weave=figured
罗	luó	gauze	cloth	form=cloth;fibre=silk;weave=gauze
纱	shā	muslin	cloth	form=cloth;weave=gauze
縠	hú	fine silk gauze	cloth	form=cloth;fibre=silk;weave=crepe
绉纱	zhòushā	crepe (fabric)	cloth	form=cloth;weave=crepe
绮	qǐ	open-work silk	cloth	form=cloth;fibre=silk;weave=figured
锦	jǐn	brocade	cloth	form=cloth;fibre=silk;weave=brocade;dye=patterned
织金锦	zhījīnjǐn	gold brocade	cloth	form=cloth;fibre=silk;weave=brocade;finish=gold
蜀锦	Shǔjǐn	brocade from Sichuan	cloth	form=cloth;fibre=silk;weave=brocade
云锦	yúnjǐn	a fine silk woven in bright patterns	cloth	form=cloth;fibre=silk;weave=brocade
缂丝	kèsī	kesi or k’o-ssu, Chinese silk tapestry woven in a pictorial design	cloth	form=cloth;fibre=silk;weave=tapestry;dye=patterned
缎	duàn	satin	cloth	form=cloth;fibre=silk;weave=satin
彩缎	cǎiduàn	five-colored silk	cloth	form=cloth;fibre=silk;weave=satin;dye=patterned
绸	chóu	(light) silk	cloth	form=cloth;fibre=silk
绵绸	miánchóu	rough-textured fabric of waste silk	cloth	form=cloth;fibre=waste-silk
絁	shī	rough, indelicate silk	cloth	form=cloth;fibre=silk
绨	tí	coarse greenish black pongee	cloth	form=cloth;fibre=silk
绡	xiāo	raw silk	cloth	form=cloth;fibre=silk;finish=raw
罗纹	luówén	rib (in fabric)	cloth	form=cloth
斜纹	xiéwén	(textiles) twill	cloth	form=cloth;weave=twill
𫄨	chī	linen	cloth	form=cloth;fibre=kudzu
绤	xì	coarse hempen fabric	cloth	form=cloth;fibre=kudzu
褐	hè	coarse hemp cloth	cloth	form=cloth;fibre=wool
毛布	máobù	coarse cotton cloth; coarse calico	cloth	form=cloth
毡	zhān	felt (fabric)	cloth	form=felt;fibre=wool
绒	róng	woolen	cloth	form=cloth;fibre=wool
天鹅绒	tiān'éróng	swan's down	cloth	form=garment;fibre=down
漳绒	zhāngróng	silk fabric made at Zhangzhou, Fujian	cloth	form=cloth;fibre=silk
罽	jì	rug, mat, carpet, or other woolen textile	cloth	form=cloth;fibre=wool
氆氇	pǔlu	woolen fabric made in Tibet	cloth	form=cloth;fibre=wool
氍毹	qúshū	wool carpet	cloth	form=carpet;fibre=wool
毯子	tǎnzi	blanket	cloth	form=blanket
地毯	dìtǎn	carpet	cloth	form=carpet
绒毯	róngtǎn	blanket	cloth	form=blanket
刺绣	cìxiù	embroidery	cloth	form=embroidery;finish=embroidered
衣料	yīliào	material for clothing	cloth	form=cloth
破布	pòbù	rag	cloth	form=waste
布头	bùtóu	scraps of cloth	cloth	form=waste
袼褙	gēbei	odd bits of cloth pasted together for making cloth shoes or other items	cloth	form=sheet;finish=pasted
衬里	chènlǐ	lining	cloth	form=lining
补丁	bǔding	patch (for mending clothes, tires etc)	cloth	form=patch
染料	rǎnliào	dye	cloth	form=dyestuff
蓝	lán	indigo plant	cloth	form=dyestuff;dye=blue
蓼蓝	liǎolán	Polygonum tinctorium	cloth	form=dyestuff;dye=blue
菘蓝	sōnglán	Isatis tinctoria (woad, a brassica producing blue dye)	cloth	form=dyestuff;dye=blue
蓝靛	lándiàn	indigo	cloth	form=dyestuff;dye=blue
靛花	diànhuā	indigo	cloth	form=dyestuff;dye=blue
红花	hónghuā	safflower (Carthamus tinctorius)	cloth	form=dyestuff;dye=red
苏木	sūmù	sappan wood (Caesalpinia sappan), used in Chinese medicine	cloth	form=dyestuff;dye=red
茜草	qiàncǎo	Indian madder; munjeet (Rubia cordifolia)	cloth	form=dyestuff;dye=red
紫草	zǐcǎo	flowering plant whose roots provide purple dye	cloth	form=dyestuff;dye=purple
栀子	zhīzi	cape jasmine (Gardenia jasminoides)	cloth	form=dyestuff;dye=yellow
黄栌	huánglú	Cotinus coggygria; smoketree	cloth	form=dyestuff;dye=yellow
槐花	huáihuā	flower of Styphnolobium japonicum (syn. Sophora japonica, pagoda tree or Chinese scholar tree) (An herb used in traditional Chinese medicine to arrest bleeding.)	cloth	form=dyestuff;dye=yellow
黄檗	huángbò	cork-tree bark (Chinese medicine)	cloth	form=dyestuff;dye=yellow
荩草	jìncǎo	small carpetgrass (Arthraxon hispidus)	cloth	form=dyestuff;dye=yellow
五倍子	wǔbèizǐ	gallnut, Chinese gall (an herb used in traditional Chinese medicine)	cloth	form=dyestuff
皂矾	zàofán	green vitriol (ferrous sulfate FeSO4:7H2O)	cloth	form=mordant;dye=black
明矾	míngfán	alum	cloth	form=mordant
石灰	shíhuī	lime (calcium oxide)	cloth	form=mordant
草木灰	cǎomùhuī	plant ash	cloth	form=mordant
皂荚	zàojiá	Chinese honey locust (Gleditsia sinensis)	cloth	form=detergent
胭脂	yānzhī	rouge	cloth	form=dyestuff;dye=red
缫车	sāochē	wheel for reeling silk	cloth	form=machine;fibre=silk
纺车	fǎngchē	spinning wheel	cloth	form=machine
纺轮	fǎnglún	spinning wheel	cloth	form=tool
纺锤	fǎngchuí	spindle	cloth	form=tool
锭子	dìngzi	spindle	cloth	form=tool
织机	zhījī	loom	cloth	form=machine
花机	huājī	large drawloom for patterned silk	cloth	form=machine;weave=figured
腰机	yāojī	loom braced by the weaver's waist	cloth	form=machine
机杼	jīzhù	a loom	cloth	form=machine
梭	suō	(textiles) shuttle	cloth	form=tool
筘	kòu	(a measure of width of cloth)	cloth	form=tool
综	zèng	heddle	cloth	form=tool
绷弓	bēnggōng	bow-shaped tool used to fluff cotton	cloth	form=tool;fibre=cotton
熨斗	yùndǒu	clothes iron	cloth	form=tool
金斗	jīndǒu	clothes iron	cloth	form=tool
针	zhēn	needle	cloth	form=tool
绣针	xiùzhēn	embroidery needle	cloth	form=tool
剪刀	jiǎndāo	scissors	cloth	form=tool
顶针	dǐngzhēn	thimble	cloth	form=tool
绷子	bēngzi	embroidery frame	cloth	form=tool
绣架	xiùjià	embroidery frame	cloth	form=tool
捣衣杵	dǎoyīchǔ	mallet for beating cloth	cloth	form=tool
染缸	rǎngāng	dye vat	cloth	form=vessel
熏笼	xūnlóng	basket over a brazier, for scenting and drying clothes	cloth	form=tool
衣架	yījià	clothes rack	cloth	form=furniture
蚕室	cánshì	silkworm-rearing room	cloth	form=workplace
蚕箔	cánbó	bamboo tray for raising silkworms	cloth	form=tool
蚕蔟	cáncù	small bundle of straw etc provided for silkworms to spin cocoons on	cloth	form=tool
桑田	sāngtián	mulberry plantation	cloth	form=workplace
染坊	rǎnfáng	dyehouse; dyeing workshop	cloth	form=workplace
布店	bùdiàn	fabric shop; cloth store; draper's	cloth	form=workplace
成衣铺	chéngyīpù	shop that makes and sells clothes	cloth	form=workplace
浆糊	jiànghu	paste	cloth	form=paste
衣裳	yīshang	(coll.) clothes	cloth	form=garment
袍	páo	gown (lined)	cloth	form=garment
锦袍	jǐnpáo	a brocade robe; a brocade gown	cloth	form=garment;fibre=silk;weave=brocade
绨袍	típáo	robe of coarse thick silk	cloth	form=garment;fibre=silk
缊袍	yùnpáo	padded gown	cloth	form=garment;finish=padded
龙袍	lóngpáo	dragon robe	cloth	form=garment;fibre=silk
蟒袍	mǎngpáo	official robe worn by ministers during the Ming 明 (1368-1644) and Qing 清 (1644-1911) dynasties	cloth	form=garment;finish=embroidered
襕衫	lánshān	scholar's gown of fine white cloth	cloth	form=garment;dye=white
道袍	dàopáo	Taoist robe	cloth	form=garment
直裰	zhíduō	everyday robe worn at home in ancient times	cloth	form=garment
深衣	shēnyī	shenyi (a type of Han Chinese clothing commonly worn from the pre-Shang dynasty periods to the Han dynasty)	cloth	form=garment
袈裟	jiāshā	kasaya (robe of a Buddhist monk or nun) (loanword from Sanskrit)	cloth	form=garment;finish=patched
百衲衣	bǎinàyī	heavily patched garment; patchy garment	cloth	form=garment;finish=patched
公服	gōngfú	court robes; imperial uniform	cloth	form=garment
朝服	cháofú	court dress in former times	cloth	form=garment
战袍	zhànpáo	(old) combat robe	cloth	form=garment
鹤氅	hèchǎng	cloak made of crane feathers	cloth	form=garment;fibre=feather
氅衣	chǎngyī	loose outer cloak	cloth	form=garment
披风	pīfēng	cape	cloth	form=garment
霞帔	xiápèi	woman's stole embroidered with bright clouds	cloth	form=garment;finish=embroidered
披帛	pībó	long silk scarf worn over the shoulders	cloth	form=garment;fibre=silk
比甲	bǐjiǎ	long sleeveless jacket	cloth	form=garment
衫	shān	garment	cloth	form=garment;finish=unlined
罗衣	luóyī	garment of silk gauze	cloth	form=garment;fibre=silk;weave=gauze
布衫	bùshān	single-layer cloth shirt	cloth	form=garment;finish=unlined
汗衫	hànshān	undershirt	cloth	form=garment
单衣	dānyī	unlined garment	cloth	form=garment;finish=unlined
夹衣	jiāyī	layered clothing	cloth	form=garment;finish=lined
绵衣	miányī	garment padded with floss	cloth	form=garment;finish=padded
棉衣	miányī	cotton-padded clothes	cloth	form=garment;fibre=cotton;finish=padded
袄	ǎo	short and lined coat or robe	cloth	form=garment;finish=lined
棉袄	mián'ǎo	cotton-padded jacket	cloth	form=garment;fibre=cotton;finish=padded
短褐	duǎnhé	short coat of coarse cloth worn by the poor	cloth	form=garment
布衣	bùyī	plain cotton clothing	cloth	form=garment
麻衣	máyī	hemp garment	cloth	form=garment;fibre=hemp
缁衣	zīyī	black robe of an ancient minister	cloth	form=garment;dye=black
白衣	báiyī	white clothes; white robe, dress or coat	cloth	form=garment;dye=white
丧服	sāngfú	mourning garment	cloth	form=garment
缞	cuī	mourning garments of coarse hemp	cloth	form=garment;fibre=hemp
裘	qiú	fur coat	cloth	form=garment;fibre=fur
裙	qún	(bound form) skirt	cloth	form=garment
罗裙	luóqún	dress made of silk gauze	cloth	form=garment;fibre=silk;weave=gauze
石榴裙	shíliúqún	pomegranate-red skirt which was especially popular during the Tang dynasty	cloth	form=garment;dye=red
百褶裙	bǎizhěqún	pleated skirt	cloth	form=garment;finish=pleated
围裙	wéiqún	apron	cloth	form=garment
裤	kù	trousers	cloth	form=garment
裈	kūn	pants (old)	cloth	form=garment
纨绔	wánkù	silk trousers	cloth	form=garment;fibre=silk
抹胸	mòxiōng	old feminine garment, covering chest and abdomen	cloth	form=garment
里衣	lǐyī	garment worn next to the skin	cloth	form=garment
袜	wà	socks	cloth	form=footwear
罗袜	luówà	socks made from silk	cloth	form=footwear;fibre=silk
布袜	bùwà	cloth socks	cloth	form=footwear
毡靴	zhānxuē	felt boots	cloth	form=footwear;fibre=wool
布鞋	bùxié	cloth shoes	cloth	form=footwear
绣鞋	xiùxié	embroidered shoe traditionally worn by women	cloth	form=footwear;finish=embroidered
弓鞋	gōngxié	shoes for women with bound feet	cloth	form=footwear
麻鞋	máxié	hempen shoes	cloth	form=footwear;fibre=hemp
裹脚布	guǒjiǎobù	cloth for footbinding	cloth	form=footwear
腰带	yāodài	belt	cloth	form=belt
丝绦	sītāo	silk waistband	cloth	form=cord;fibre=silk
绦子	tāozi	silk ribbon or braid	cloth	form=cord
绶带	shòudài	silk ribbon attached to an official seal or a medal	cloth	form=cord;fibre=silk
流苏	liúsū	tassels	cloth	form=cord
手巾	shǒujīn	hand towel	cloth	form=kerchief
手帕	shǒupà	handkerchief	cloth	form=kerchief
罗帕	luópà	silk kerchief	cloth	form=kerchief;fibre=silk;weave=gauze
汗巾	hànjīn	kerchief for the hand	cloth	form=kerchief
抹布	mābù	cleaning rag	cloth	form=kerchief
头巾	tóujīn	cloth head covering worn by men in ancient times	cloth	form=headwear
幞头	fútóu	a kind of headscarf worn by men in ancient China	cloth	form=headwear
纱帽	shāmào	gauze hat	cloth	form=headwear;weave=gauze
乌纱帽	wūshāmào	black gauze hat (worn by an imperial official as a sign of his position)	cloth	form=headwear;weave=gauze;dye=black
幅巾	fújīn	a traditional hat made of black cloth	cloth	form=headwear
纶巾	guānjīn	black silk ribbon scarf	cloth	form=headwear;fibre=silk
网巾	wǎngjīn	hairnet	cloth	form=headwear;weave=net
毡笠	zhānlì	felt hat	cloth	form=headwear;fibre=wool
毡帽	zhānmào	felt hat	cloth	form=headwear;fibre=wool
风帽	fēngmào	hood; winter hat (cowl-like headwear)	cloth	form=headwear
盖头	gàitou	kerchief (used to cover the head of a bride)	cloth	form=headwear
抹额	mò'é	band worn round the forehead	cloth	form=headwear
荷包	hébāo	embroidered pouch for carrying loose change etc	cloth	form=bag;finish=embroidered
香囊	xiāngnáng	spice bag	cloth	form=bag
锦囊	jǐnnáng	silk brocade bag, used in ancient times to hold poetry manuscripts and other precious items	cloth	form=bag;fibre=silk;weave=brocade
布袋	bùdài	sack	cloth	form=bag
包袱	bāofu	wrapping cloth	cloth	form=wrapper
褡裢	dālian	cloth pouch open in the middle, forming two bags	cloth	form=bag
搭膊	dābó	shoulder bag	cloth	form=bag
襁褓	qiǎngbǎo	swaddling clothes	cloth	form=garment
被子	bèizi	blanket; quilt	cloth	form=bedding
布被	bùbèi	quilt of plain cloth, a mark of thrift	cloth	form=bedding
棉被	miánbèi	comforter; quilt	cloth	form=bedding;fibre=cotton;finish=padded
纸被	zhǐbèi	quilt of many layers of mulberry paper	cloth	form=bedding;fibre=paper
褥子	rùzi	cotton-padded mattress	cloth	form=bedding;finish=padded
坐褥	zuòrù	padded seat cushion	cloth	form=bedding;finish=padded
枕头	zhěntou	pillow	cloth	form=bedding
帐子	zhàngzi	mosquito net	cloth	form=hanging
纱帐	shāzhàng	gauze bed curtain against mosquitoes	cloth	form=hanging;weave=gauze
锦帐	jǐnzhàng	brocade curtain	cloth	form=hanging;fibre=silk;weave=brocade
帷幕	wéimù	heavy curtain	cloth	form=hanging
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
灯心	dēngxīn	lampwick	cloth	form=wick
绳	shéng	rope	cloth	form=rope
麻绳	máshéng	rope made of hemp, flax, jute, etc.	cloth	form=rope;fibre=hemp
棕绳	zōngshéng	rope of palm fiber	cloth	form=rope;fibre=coir
渔网	yúwǎng	fishing net	cloth	form=net;weave=net
蓑衣	suōyī	woven rush raincoat	cloth	form=garment
里子	lǐzi	lining	cloth	form=lining
麻刀	mádāo	chopped hemp, used for mortar	cloth	form=waste;fibre=hemp
籰	yuè	frame for winding silk or thread	cloth	form=tool
矿石	kuàngshí	ore	metal	form=ore
铁矿	tiěkuàng	iron ore	metal	form=ore;metal=iron
磁石	císhí	magnet	metal	form=ore;metal=iron
铜矿	tóngkuàng	copper ore	metal	form=ore;metal=copper
铅矿	qiānkuàng	lead ore	metal	form=ore;metal=lead
锡矿	xīkuàng	tin ore	metal	form=ore;metal=tin
银矿	yínkuàng	silver ore	metal	form=ore;metal=silver
金矿	jīnkuàng	gold ore	metal	form=ore;metal=gold
自然铜	zìrántóng	natural copper	metal	form=ore;metal=copper;smelting=native
砂金	shājīn	placer gold; gold dust	metal	form=ore;metal=gold;smelting=native
麸金	fūjīn	panned gold (as opposed to gold nuggets); gold dust	metal	form=ore;metal=gold;smelting=native
瓜子金	guāzǐjīn	placer gold in melon-seed grains	metal	form=ore;metal=gold;smelting=native
朱砂	zhūshā	cinnabar	metal	form=mineral;metal=mercury
辰砂	chénshā	cinnabar	metal	form=mineral;metal=mercury
炉甘石	lúgānshí	calamine	metal	form=mineral;metal=zinc
石绿	shílǜ	malachite	metal	form=mineral;metal=copper
石青	shíqīng	azurite	metal	form=mineral;metal=copper
空青	kōngqīng	hollow blue copper mineral used as a drug	metal	form=mineral;metal=copper
胆矾	dǎnfán	chalcanthite	metal	form=mineral;metal=copper
砒霜	pīshuāng	white arsenic	metal	form=mineral
硼砂	péngshā	borax	metal	form=flux
木炭	mùtàn	charcoal	metal	form=fuel
煤炭	méitàn	coal	metal	form=fuel
焦炭	jiāotàn	coke (processed coal used in blast furnace)	metal	form=fuel
黄蜡	huánglà	beeswax	metal	form=wax
牛油	niúyóu	beef tallow	metal	form=wax
松香	sōngxiāng	rosin	metal	form=resin
金	jīn	gold	metal	form=metal;metal=gold
赤金	chìjīn	pure gold	metal	form=metal;metal=gold;smelting=refined
纯金	chúnjīn	pure gold	metal	form=metal;metal=gold;smelting=refined
银	yín	silver	metal	form=metal;metal=silver
纹银	wényín	fine silver	metal	form=metal;metal=silver;smelting=refined
雪花银	xuěhuāyín	white silver of full purity	metal	form=metal;metal=silver;smelting=refined
铜	tóng	copper (chemistry)	metal	form=metal;metal=copper
红铜	hóngtóng	copper (chemistry)	metal	form=metal;metal=copper;smelting=refined
铜水	tóngshuǐ	molten copper; molten bronze	metal	form=molten;metal=copper
黄铜	huángtóng	brass (alloy of copper 铜[tong2] and zinc 锌[xin1])	metal	form=metal;alloy=brass
鍮石	tōushí	brass	metal	form=metal;alloy=brass
白铜	báitóng	copper-nickel alloy	metal	form=metal;alloy=white-copper
青铜	qīngtóng	bronze (alloy of copper 铜 and tin 锡[xi1])	metal	form=metal;alloy=bronze
铁	tiě	iron (metal)	metal	form=metal;metal=iron
生铁	shēngtiě	pig iron	metal	form=metal;metal=iron;smelting=pig
熟铁	shútiě	wrought iron	metal	form=metal;metal=iron;smelting=wrought
铸铁	zhùtiě	pig iron	metal	form=metal;metal=iron;smelting=pig;working=cast
锻铁	duàntiě	wrought iron	metal	form=metal;metal=iron;smelting=wrought;working=forged
钢	gāng	steel	metal	form=metal;alloy=steel
百炼钢	bǎiliàngāng	high-grade well-tempered steel	metal	form=metal;alloy=steel;working=forged
镔铁	bīntiě	a type of refined iron known for its hardness (often used in the making of sword blades)	metal	form=metal;metal=iron
铁水	tiěshuǐ	molten iron	metal	form=molten;metal=iron
金汁	jīnzhī	molten metal	metal	form=molten
铅	qiān	lead (chemistry)	metal	form=metal;metal=lead
倭铅	wōqiān	zinc	metal	form=metal;metal=zinc
锡	xī	tin (chemistry)	metal	form=metal;metal=tin
锡镴	xīlà	pewter (alloy of tin 锡, lead 铅 and other metals)	metal	form=metal;alloy=pewter
水银	shuǐyín	mercury; quicksilver	metal	form=metal;metal=mercury
汞齐	gǒngqí	amalgam; mercury alloy	metal	form=metal;alloy=amalgam
陨铁	yǔntiě	meteoric iron	metal	form=metal;metal=iron;smelting=native
炉渣	lúzhā	furnace slag	metal	form=slag
渣	zhā	slag (in mining or smelting)	metal	form=slag
铁落	tiěluò	scale that falls when iron is hammered	metal	form=scale;metal=iron;working=forged
铁锈	tiěxiù	rust	metal	form=rust;metal=iron
铜绿	tónglǜ	verdigris	metal	form=rust;metal=copper
黄丹	huángdān	lead monoxide	metal	form=pigment;metal=lead
密陀僧	mìtuósēng	litharge; lithargyrum; lead monoxide	metal	form=pigment;metal=lead
胡粉	húfěn	white lead powder (used in makeup or wall paint)	metal	form=pigment;metal=lead
废铁	fèitiě	scrap iron	metal	form=scrap;metal=iron
锭	dìng	ingot	metal	form=ingot
银锭	yíndìng	silver ingot	metal	form=ingot;metal=silver
金锭	jīndìng	gold bar; gold ingot	metal	form=ingot;metal=gold
元宝	yuánbǎo	a silver or gold ingot	metal	form=ingot
铤	dìng	ingot	metal	form=ingot
金条	jīntiáo	gold bar	metal	form=ingot;metal=gold
金砖	jīnzhuān	gold brick	metal	form=ingot;metal=gold
马蹄金	mǎtíjīn	gold cast in the shape of horse's hoofs	metal	form=ingot;metal=gold
碎银	suìyín	loose bits of silver used as money	metal	form=scrap;metal=silver
铁板	tiěbǎn	iron panel	metal	form=sheet;metal=iron
铁片	tiěpiàn	thin flat piece of iron	metal	form=sheet;metal=iron
金箔	jīnbó	gold leaf	metal	form=leaf;metal=gold;working=beaten
银箔	yínbó	silver foil	metal	form=leaf;metal=silver;working=beaten
锡箔	xībó	tinfoil	metal	form=leaf;metal=tin;working=beaten
泥金	níjīn	gilt	metal	form=powder;metal=gold
金粉	jīnfěn	powdered gold	metal	form=powder;metal=gold
金屑	jīnxiè	gold or metal shavings	metal	form=powder;metal=gold
铜丝	tóngsī	copper wire	metal	form=wire;metal=copper
铁丝	tiěsī	iron wire	metal	form=wire;metal=iron
铁线	tiěxiàn	iron wire	metal	form=wire;metal=iron;working=drawn
焊锡	hànxī	solder	metal	form=solder;metal=tin
焊料	hànliào	solder	metal	form=solder
镀金	dùjīn	to gold-plate; to gild	metal	form=technique;working=gilt
鎏金	liújīn	alternative form of 鎦金 /镏金 (liújīn, “to gild”)	metal	form=technique;working=gilt
贴金	tiējīn	to cover (a statue) with gold leaf; to gild	metal	form=technique;working=gilt
错金	cuòjīn	to inlay with gold	metal	form=technique;working=inlaid
错银	cuòyín	to inlay with silver	metal	form=technique;working=inlaid
镶嵌	xiāngqiàn	to inlay	metal	form=technique;working=inlaid
累丝	léisī	filigree	metal	form=technique;working=filigree
点翠	diǎncuì	inlaying with kingfisher feathers	metal	form=technique
描金	miáojīn	to outline in gold	metal	form=technique;working=gilt
炉	lú	furnace	metal	form=furnace
洪炉	hónglú	great furnace (metaphor for a place where character is forged)	metal	form=furnace
高炉	gāolú	blast furnace	metal	form=furnace
熔炉	rónglú	smelting furnace	metal	form=furnace
坩埚	gānguō	crucible	metal	form=vessel
风箱	fēngxiāng	bellows	metal	form=tool
橐龠	tuóyuè	bellows for blowing up the fire in a furnace etc	metal	form=tool
韛	bài	bellows (for blowing air into a fire)	metal	form=tool
铁砧	tiězhēn	anvil	metal	form=tool;metal=iron
铁锤	tiěchuí	hammer (with an iron head)	metal	form=tool;metal=iron
铁钳	tiěqián	iron pliers	metal	form=tool;metal=iron
锉	cuò	file (tool used for smoothing)	metal	form=tool
凿	záo	(bound form) chisel	metal	form=tool
錾子	zànzi	chisel	metal	form=tool
錾刀	zàndāo	graver for metal and stone	metal	form=tool
磨刀石	módāoshí	whetstone (for honing knives)	metal	form=tool
模子	múzi	mold	metal	form=mould
模	mú	mold	metal	form=mould
铁匠铺	tiějiàngpù	blacksmith shop	metal	form=workplace
冶坊	yěfāng	foundry	metal	form=workplace
作坊	zuōfang	workshop (of artisan)	metal	form=workplace
矿山	kuàngshān	mine	metal	form=workplace
矿井	kuàngjǐng	a mine shaft	metal	form=workplace
炭窑	tànyáo	charcoal kiln	metal	form=workplace
铜钱	tóngqián	copper coin (round with a square hole in the middle, used in former times in China)	metal	form=coin;metal=copper;working=cast
开元通宝	kāiyuántōngbǎo	Tang coin first cast in 621	metal	form=coin;metal=copper;working=cast
五铢钱	wǔzhūqián	five-zhu coin of the Han to Sui	metal	form=coin;metal=copper;working=cast
刀币	dāobì	knife money (bronze, knife-shaped commodity money used during the Zhou dynasty)	metal	form=coin;alloy=bronze
布币	bùbì	spade money (spade-shaped commodity money used during the Zhou dynasty)	metal	form=coin
铜镜	tóngjìng	bronze mirror	metal	form=mirror;alloy=bronze;working=cast
菱花镜	línghuājìng	antique bronze mirror with flower petal edging, most commonly from the Tang dynasty	metal	form=mirror;alloy=bronze
铜器	tóngqì	copper ware	metal	form=vessel;metal=copper
铁器	tiěqì	ironware	metal	form=vessel;metal=iron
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
宣德炉	xuāndélú	copper-alloy censer of the Xuande reign	metal	form=vessel;metal=copper;working=cast
灯台	dēngtái	lampstand	metal	form=lamp
烛台	zhútái	candlestick	metal	form=lamp
汤婆子	tāngpózi	hot-water bed warmer (traditionally made of metal or porcelain)	metal	form=vessel
唾壶	tuòhú	spittoon	metal	form=vessel
匙	chí	spoon	metal	form=tool
火箸	huǒzhù	fire tongs	metal	form=tool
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
銮铃	luánlíng	bells on the imperial carriage horses	metal	form=bell
云板	yúnbǎn	cloud-shaped sounding plate	metal	form=gong;working=cast
铁马	tiěmǎ	metal chimes hanging from eaves	metal	form=bell
喇叭	lǎba	brass wind instrument	metal	form=horn
剑	jiàn	double-edged sword	metal	form=weapon;working=forged
宝剑	bǎojiàn	(double-edged) sword (esp. a valuable or famous one)	metal	form=weapon
刀	dāo	knife; blade; single-edged sword; cutlass	metal	form=weapon;working=forged
钢刀	gāngdāo	steel knife	metal	form=weapon;alloy=steel
腰刀	yāodāo	sabre worn at the waist	metal	form=weapon
朴刀	pōdāo	sword with a curved blade and a long hilt, wielded with both hands	metal	form=weapon
陌刀	mòdāo	long blade	metal	form=weapon
匕首	bǐshǒu	dagger	metal	form=weapon
枪	qiāng	spear	metal	form=weapon
矛	máo	spear; lance; pike	metal	form=weapon
戈	gē	dagger-axe	metal	form=weapon
戟	jǐ	halberd	metal	form=weapon
钺	yuè	battle-ax	metal	form=weapon
锏	jiǎn	ancient weapon like a long solid metal truncheon	metal	form=weapon
铁鞭	tiěbiān	iron whip; chain whip	metal	form=weapon;metal=iron
骨朵	gǔduǒ	club (ancient stick-like weapon with a melon-shaped enlargement at the tip)	metal	form=weapon
箭镞	jiànzú	arrowhead	metal	form=weapon
弩机	nǔjī	trigger mechanism of a crossbow	metal	form=weapon
铁蒺藜	tiějíli	(military) caltrop	metal	form=weapon;metal=iron
铠甲	kǎijiǎ	armor	metal	form=armour
铁甲	tiějiǎ	mail plating	metal	form=armour;metal=iron
锁子甲	suǒzǐjiǎ	coat of linked rings	metal	form=armour
兜鍪	dōumóu	(archaic) battle helmet	metal	form=armour
火铳	huǒchòng	old-style firearm (with the cylinder on one person, and another lights the fuse to shoot)	metal	form=weapon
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
铡刀	zhádāo	lever-style guillotine (for chopping fodder etc)	metal	form=tool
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
铜环	tónghuán	brass ring	metal	form=ornament;metal=copper
铁环	tiěhuán	an iron ring	metal	form=fitting;metal=iron
铁箍	tiěgū	iron hoop	metal	form=fitting;metal=iron
铰链	jiǎoliàn	hinge	metal	form=fitting
铁锚	tiěmáo	iron anchor	metal	form=anchor;metal=iron;working=forged
马镫	mǎdèng	stirrup	metal	form=tack
马衔	mǎxián	bit	metal	form=tack
秤锤	chèngchuí	steelyard weights	metal	form=weight
天平	tiānpíng	scales (to weigh things)	metal	form=instrument
戥子	děngzi	small steelyard for weighing money and similar items	metal	form=instrument
浑仪	húnyí	armillary sphere	metal	form=instrument
漏壶	lòuhú	water clock	metal	form=instrument
铁塔	tiětǎ	iron tower	metal	form=building;metal=iron
铜柱	tóngzhù	copper pillar set up to mark a border	metal	form=building;metal=copper
铜像	tóngxiàng	bronze statue	metal	form=statue;metal=copper;working=cast
铁牛	tiěniú	iron ox (thrown into rivers in ancient times as a ritual for warding off floods)	metal	form=statue;metal=iron;working=cast
铜人	tóngrén	figure cast in bronze	metal	form=statue;metal=copper;working=cast
铜印	tóngyìn	copper seal of office	metal	form=seal;metal=copper;working=cast
金印	jīnyìn	golden seal	metal	form=seal;metal=gold
鱼符	yúfú	fish-shaped tally of copper or wood	metal	form=tally
铁券	tiěquàn	iron plate pledging a noble's immunity	metal	form=tally;metal=iron
铁尺	tiěchǐ	iron ruler	metal	form=tool;metal=iron
铁笼	tiělóng	iron cage	metal	form=cage;metal=iron
锡杖	xīzhàng	(Buddhism) khakkhara; staff topped with metal rings, traditionally carried by Buddhist monks	metal	form=staff
活字	huózì	movable type	metal	form=type
簪子	zānzi	hairpin; hair clasp	metal	form=ornament
金钗	jīnchāi	golden hairpin	metal	form=ornament;metal=gold
钗	chāi	hairpin	metal	form=ornament
步摇	bùyáo	dangling ornament worn by women	metal	form=ornament
金步摇	jīnbùyáo	a type of head ornament that was inserted just beneath a hair bun, it had gold and pearls which dangled from it as one walked	metal	form=ornament;metal=gold
钏	chuàn	bracelet	metal	form=ornament
金钏	jīnchuàn	gold bracelet	metal	form=ornament;metal=gold
金镯	jīnzhuó	gold bracelet	metal	form=ornament;metal=gold
手镯	shǒuzhuó	bracelet	metal	form=ornament
耳环	ěrhuán	earring	metal	form=ornament
戒指	jièzhi	(finger) ring	metal	form=ornament
指环	zhǐhuán	(finger) ring	metal	form=ornament
金冠	jīnguān	cap which is ornamented with gold	metal	form=ornament;metal=gold
凤冠	fèngguān	phoenix coronet worn by imperial wives and concubines	metal	form=ornament
金钿	jīndiàn	flower-shaped gold hair ornament	metal	form=ornament;metal=gold;working=inlaid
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
占城稻	zhānchéngdào	Champa rice	food	form=plant;ingredient=rice
黍米	shǔmǐ	husked proso millet grain	food	form=grain;ingredient=millet
小米	xiǎomǐ	millet	food	form=grain;ingredient=millet
秫米	shúmǐ	grain of glutinous sorghum	food	form=grain;ingredient=millet
高粱	gāoliáng	sorghum	food	form=grain;ingredient=sorghum
黄粱	huángliáng	yellow and large-grained variety of Setaria italica	food	form=grain;ingredient=millet
大麦	dàmài	barley	food	form=grain;ingredient=barley
小麦	xiǎomài	wheat	food	form=grain;ingredient=wheat
荞麦	qiáomài	buckwheat	food	form=grain;ingredient=buckwheat
燕麦	yànmài	oats	food	form=grain;ingredient=oat
青稞	qīngkē	highland barley (grown in Tibet and Qinghai)	food	form=grain;ingredient=barley
薏苡仁	yìyǐrén	seed of Job's tears (Coix lacryma-jobi) (believed to be able to treat afflictions such as urinary tract infections)	food	form=grain;ingredient=coix
菰米	gūmǐ	grain of the water plant gu	food	form=grain;ingredient=wild-rice
稗子	bàizi	barnyard grass	food	form=grain;ingredient=barnyard-millet
芡实	qiànshí	Gorgon fruit	food	form=grain;ingredient=euryale
大豆	dàdòu	soybean	food	form=pulse;ingredient=soybean
黄豆	huángdòu	soybean	food	form=pulse;ingredient=soybean
黑豆	hēidòu	black soybean	food	form=pulse;ingredient=soybean
绿豆	lǜdòu	mung bean	food	form=pulse;ingredient=mung-bean
赤小豆	chìxiǎodòu	rice bean (Vigna umbellata)	food	form=pulse;ingredient=red-bean
豌豆	wāndòu	pea (Pisum sativum)	food	form=pulse;ingredient=pea
蚕豆	cándòu	broad bean (Vicia faba); fava bean	food	form=pulse;ingredient=broad-bean
扁豆	biǎndòu	hyacinth bean	food	form=pulse;ingredient=hyacinth-bean
豇豆	jiāngdòu	cowpea (Vigna unguiculata)	food	form=pulse;ingredient=cowpea
刀豆	dāodòu	sword bean (Canavalia gladiata)	food	form=pulse;ingredient=sword-bean
芝麻	zhīma	sesame (seed)	food	form=oilseed;ingredient=sesame
菜籽	càizǐ	rapeseed	food	form=oilseed;ingredient=rapeseed
面粉	miànfěn	flour	food	form=flour;ingredient=wheat
面	miàn	flour	food	form=flour;ingredient=wheat
麸皮	fūpí	bran (esp. of wheat)	food	form=byproduct;ingredient=wheat
米粉	mǐfěn	rice flour	food	form=flour;ingredient=rice
糯米粉	nuòmǐfěn	glutinous rice flour	food	form=flour;ingredient=glutinous-rice
藕粉	ǒufěn	lotus root starch	food	form=starch;ingredient=lotus-root
葛粉	géfěn	starch of pueraria root	food	form=starch;ingredient=kudzu
淀粉	diànfěn	starch; amylum (C6H10O5)n	food	form=starch
米糠	mǐkāng	rice bran	food	form=byproduct;ingredient=rice
糠秕	kāngbǐ	husks and empty grains	food	form=byproduct
稻草	dàocǎo	rice straw	food	form=byproduct;ingredient=rice
麦秆	màigǎn	wheat straw	food	form=byproduct;ingredient=wheat
豆萁	dòuqí	(literary) stalk of a bean plant (when dried, used as a cooking fuel)	food	form=byproduct;ingredient=soybean
麦芽	màiyá	malt	food	form=malt
面团	miàntuán	dough	food	form=dough;ingredient=wheat
面糊	miànhù	panada; cooked flour paste	food	form=batter;ingredient=wheat
面筋	miànjīn	gluten	food	form=gluten;ingredient=wheat
面条	miàntiáo	noodles	food	form=noodle;ingredient=wheat
汤饼	tāngbǐng	boiled dough in soup, like noodle soup	food	form=noodle;ingredient=wheat;method=boiled
索面	suǒmiàn	thin string noodles	food	form=noodle
挂面	guàmiàn	wheat noodles dried by hanging, typically sold in bundles	food	form=noodle;ingredient=wheat;keeping=dried
冷淘	lěngtáo	boiled dough food eaten cold	food	form=noodle;ingredient=wheat;method=boiled
馎饦	bótuō	a type of short and wide noodle	food	form=noodle;ingredient=wheat;method=boiled
馄饨	húntun	wonton; Chinese ravioli (served in soup)	food	form=dumpling;ingredient=wheat;method=boiled
饺子	jiǎozi	dumpling	food	form=dumpling;ingredient=wheat;method=boiled
扁食	biǎnshi	(dialect) Chinese-style dumpling (such as wonton, jiaozi etc)	food	form=dumpling;ingredient=wheat
粉皮	fěnpí	thin sheets made from mung bean starch	food	form=noodle;ingredient=mung-bean
粉丝	fěnsī	bean vermicelli; mung bean starch noodles; cellophane noodles	food	form=noodle;ingredient=mung-bean
凉粉	liángfěn	liangfen (Chinese dish)	food	form=jelly
馒头	mántou	steamed bun (with or without filling)	food	form=bread;ingredient=wheat;method=steamed
包子	bāozi	baozi; bao (steamed stuffed bun)	food	form=bread;ingredient=wheat;method=steamed
蒸饼	zhēngbǐng	mantou	food	form=bread;ingredient=wheat;method=steamed
烧饼	shāobing	baked sesame seed-coated cake	food	form=bread;ingredient=wheat;method=baked
胡饼	húbǐng	a baked cake of wheat flour usually topped with sesame	food	form=bread;ingredient=wheat;method=baked
煎饼	jiānbǐng	pancake	food	form=bread;method=fried
薄饼	báobǐng	thin flat cake	food	form=bread
春饼	chūnbǐng	spring pancake, a Chinese flatbread wrap	food	form=bread;ingredient=wheat
春盘	chūnpán	plate of pancakes and raw greens for the first day of spring	food	form=dish
油饼	yóubǐng	deep-fried doughcake	food	form=bread;method=fried
馓子	sǎnzi	deep-fried noodle cake	food	form=snack;method=fried
寒具	hánjù	thin twisted dough fried in oil	food	form=snack;method=fried
麻花	máhuā	fried dough twist (crisp snack food made by deep-frying plaited dough)	food	form=snack;ingredient=wheat;method=fried
糖饼	tángbǐng	hotteok (type of filled pancake, popular as street food in South Korea)	food	form=bread;seasoning=sweet
麻饼	mábǐng	flour cake sprinkled with sesame	food	form=bread;ingredient=wheat
酥饼	sūbǐng	crispy cookie	food	form=bread
月饼	yuèbǐng	mooncake (esp. for the Mid-Autumn Festival)	food	form=cake
粽子	zòngzi	glutinous rice and choice of filling wrapped in leaves and steamed or boiled	food	form=dumpling;ingredient=glutinous-rice;method=boiled
角黍	jiǎoshǔ	zongzi (sticky rice dumpling, originally made with glutinous millet instead of glutinous rice)	food	form=dumpling;ingredient=millet
团子	tuánzi	dango (Japanese dumpling)	food	form=dumpling
汤圆	tāngyuán	boiled or deep-fried balls of glutinous rice flour, usually eaten during Lantern Festival	food	form=dumpling;ingredient=glutinous-rice;method=boiled
元宵	yuánxiāo	sticky rice dumplings (tangyuan), traditionally consumed during the Lantern Festival	food	form=dumpling;ingredient=glutinous-rice;method=boiled
年糕	niángāo	nian gao, New Year cake, typically a sweet, steamed cake made with glutinous rice flour	food	form=cake;ingredient=glutinous-rice;method=steamed
糕	gāo	cake	food	form=cake
花糕	huāgāo	flower cake (traditional Chinese pastry)	food	form=cake
米糕	mǐgāo	rice cake; rice pudding	food	form=cake;ingredient=rice
蒸糕	zhēnggāo	steamed cake	food	form=cake;method=steamed
枣糕	zǎogāo	steamed wheat cake with jujubes	food	form=cake;ingredient=jujube;method=steamed
糍粑	cíbā	ciba, glutinous rice cake	food	form=cake;ingredient=glutinous-rice;method=pounded
粔籹	jùnǜ	ring-shaped cake	food	form=snack;ingredient=glutinous-rice;method=fried
蜜饵	mì'ěr	a pastry made from honey, rice, and flour	food	form=cake;seasoning=sweet
点心	diǎnxin	light refreshments	food	form=snack
糕饼	gāobǐng	cakes	food	form=cake
绿豆糕	lǜdòugāo	mung bean cake	food	form=cake;ingredient=mung-bean
干粮	gānliáng	rations (to take on expedition)	food	form=ration;keeping=dried
糒	bèi	food for a journey	food	form=ration;keeping=dried
糗	qiǔ	dry rations (for a journey)	food	form=ration;keeping=dried
炒米	chǎomǐ	fried rice	food	form=ration;ingredient=rice;method=parched
炒面	chǎomiàn	parched wheat flour	food	form=ration;ingredient=wheat;method=parched
糌粑	zānba	tsampa; tsamba (Tibetan staple food)	food	form=ration;ingredient=barley;method=parched
豆腐	dòufu	tofu	food	form=curd;ingredient=soybean;method=curdled
豆腐皮	dòufupí	tofu skin (made by drying the skin that forms on the surface of soymilk during cooking, and therefore not actually made from tofu)	food	form=curd;ingredient=soybean;keeping=dried
豆腐干	dòufugān	see 豆干[dou4 gan1]	food	form=curd;ingredient=soybean;method=pressed
冻豆腐	dòngdòufu	tofu that has been frozen	food	form=curd;ingredient=soybean;keeping=frozen
豆腐脑	dòufunǎo	soft bean curd	food	form=curd;ingredient=soybean;method=curdled
腐乳	fǔrǔ	fermented tofu	food	form=curd;ingredient=soybean;method=fermented
豆渣	dòuzhā	okara (i.e. soy pulp, a by-product of making soymilk or tofu)	food	form=byproduct;ingredient=soybean
豆豉	dòuchǐ	black bean	food	form=condiment;ingredient=soybean;method=fermented;seasoning=salty
豉汁	chǐzhī	soy sauce	food	form=sauce;ingredient=soybean;method=fermented
豆芽	dòuyá	bean sprout	food	form=vegetable;method=sprouted
绿豆芽	lǜdòuyá	mung bean sprouts	food	form=vegetable;ingredient=mung-bean;method=sprouted
酱	jiàng	thick paste of fermented soybean	food	form=sauce;method=fermented;seasoning=salty
豆酱	dòujiàng	fermented bean paste; miso	food	form=sauce;ingredient=soybean;method=fermented;seasoning=salty
面酱	miànjiàng	sweet bean sauce (Chinese condiment)	food	form=sauce;ingredient=wheat;method=fermented
甜面酱	tiánmiànjiàng	sweet bean sauce (Chinese condiment)	food	form=sauce;ingredient=wheat;method=fermented;seasoning=sweet
酱油	jiàngyóu	soy sauce	food	form=sauce;ingredient=soybean;method=fermented;seasoning=salty
肉酱	ròujiàng	minced meat sauce	food	form=sauce;ingredient=meat;method=fermented
虾酱	xiājiàng	shrimp paste	food	form=sauce;ingredient=shrimp;method=fermented
蟹酱	xièjiàng	crab paste	food	form=sauce;ingredient=crab;method=fermented
醢	hǎi	minced meat	food	form=sauce;ingredient=meat;method=fermented
醋	cù	vinegar	food	form=condiment;method=fermented;seasoning=sour
米醋	mǐcù	rice vinegar	food	form=condiment;ingredient=rice;method=fermented;seasoning=sour
陈醋	chéncù	mature vinegar	food	form=condiment;method=fermented;seasoning=sour;keeping=aged
盐	yán	salt	food	form=salt;seasoning=salty
海盐	hǎiyán	sea salt	food	form=salt;seasoning=salty
井盐	jǐngyán	salt produced by evaporating brine drawn from wells	food	form=salt;seasoning=salty
池盐	chíyán	salt from a salt lake	food	form=salt;seasoning=salty
青盐	qīngyán	lake or well salt of the west	food	form=salt;seasoning=salty
岩盐	yányán	rock salt	food	form=salt;seasoning=salty
卤水	lǔshuǐ	brine	food	form=brine;seasoning=salty
盐卤	yánlǔ	brine	food	form=brine
石膏	shígāo	gypsum CaSO4·2(H2O)	food	form=coagulant
甘蔗	gānzhe	sugar cane	food	form=plant;ingredient=sugar-cane
蔗浆	zhèjiāng	juice pressed from sugar cane	food	form=juice;ingredient=sugar-cane;method=pressed
蔗渣	zhèzhā	bagasse (sugar cane waste)	food	form=byproduct;ingredient=sugar-cane;method=pressed
糖	táng	sugar	food	form=sugar;seasoning=sweet
蔗糖	zhètáng	cane sugar	food	form=sugar;ingredient=sugar-cane;seasoning=sweet
沙糖	shātáng	variant of 砂糖[sha1 tang2]	food	form=sugar;ingredient=sugar-cane;seasoning=sweet
红糖	hóngtáng	brown sugar	food	form=sugar;ingredient=sugar-cane;seasoning=sweet
白糖	báitáng	(refined) white sugar	food	form=sugar;ingredient=sugar-cane;seasoning=sweet
糖霜	tángshuāng	white sugar	food	form=sugar;ingredient=sugar-cane;seasoning=sweet
冰糖	bīngtáng	crystal sugar	food	form=sugar;ingredient=sugar-cane;seasoning=sweet
石蜜	shímì	cane juice dried hard in the sun	food	form=sugar;ingredient=sugar-cane;seasoning=sweet
饴糖	yítáng	malt sugar	food	form=sugar;ingredient=malt;seasoning=sweet
饧	xíng	maltose syrup	food	form=sugar;ingredient=malt;seasoning=sweet
糖浆	tángjiāng	syrup	food	form=syrup;seasoning=sweet
蜂蜜	fēngmì	honey	food	form=honey;seasoning=sweet
糖果	tángguǒ	candy	food	form=sweet;seasoning=sweet
糖瓜	tángguā	malt sugar candy, a traditional offering to the kitchen god Zaoshen 灶神	food	form=sweet;ingredient=malt;seasoning=sweet
酥糖	sūtáng	crumbly sweet of flour, sesame and sugar	food	form=sweet;ingredient=sesame;seasoning=sweet
麻油	máyóu	sesame oil	food	form=oil;ingredient=sesame;method=pressed
菜油	càiyóu	rapeseed oil; canola oil	food	form=oil;ingredient=rapeseed;method=pressed
豆油	dòuyóu	soy bean oil	food	form=oil;ingredient=soybean;method=pressed
茶油	cháyóu	tea oil	food	form=oil;ingredient=tea-seed;method=pressed
猪油	zhūyóu	lard	food	form=fat;ingredient=pork
羊脂	yángzhī	sheep fat; mutton tallow	food	form=fat;ingredient=mutton
素油	sùyóu	vegetable oil	food	form=oil
油渣	yóuzhā	crisp residue left after rendering animal fat; (esp.) pork cracklings	food	form=byproduct
酥油	sūyóu	butter	food	form=fat;ingredient=milk
牛乳	niúrǔ	cow's milk	food	form=milk;ingredient=milk
羊奶	yángnǎi	sheep's milk	food	form=milk;ingredient=milk
马奶	mǎnǎi	mare's milk	food	form=milk;ingredient=milk
酪	lào	(bound form) semi-solid food made from milk (junket, cheese etc)	food	form=dairy;ingredient=milk;method=fermented
乳酪	rǔlào	cheese	food	form=dairy;ingredient=milk
酥	sū	butter	food	form=fat;ingredient=milk
醍醐	tíhú	refined cream cheese	food	form=dairy;ingredient=milk
乳饼	rǔbǐng	rubing (a goat milk cheese made by the Bai people of Yunnan)	food	form=dairy;ingredient=milk;method=curdled
奶皮	nǎipí	skin formed on boiled milk	food	form=dairy;ingredient=milk;method=boiled
糟	zāo	dregs	food	form=byproduct;method=fermented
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
稀粥	xīzhōu	water gruel	food	form=porridge;method=boiled
糜	mí	rice gruel	food	form=porridge;method=boiled
豆粥	dòuzhōu	porridge boiled with beans	food	form=porridge;method=boiled
腊八粥	làbāzhōu	Laba congee, ceremonial rice porridge dish eaten on the 8th day of the 12th month in the Chinese calendar	food	form=porridge;method=boiled
米饭	mǐfàn	(cooked) rice	food	form=cooked-grain;ingredient=rice
饭	fàn	cooked rice	food	form=cooked-grain
干饭	gānfàn	plain cooked rice (as opposed to rice porridge)	food	form=cooked-grain
炒饭	chǎofàn	fried rice	food	form=cooked-grain;method=stir-fried
麦饭	màifàn	coarse meal of boiled cracked wheat	food	form=cooked-grain;ingredient=wheat
粟饭	sùfàn	millet; foxtail millet (Setaria italica)	food	form=cooked-grain;ingredient=millet
锅巴	guōbā	guoba (scorched rice at the bottom of the pan)	food	form=byproduct;ingredient=rice
猪肉	zhūròu	pork	food	form=meat;ingredient=pork
羊肉	yángròu	mutton	food	form=meat;ingredient=mutton
牛肉	niúròu	beef	food	form=meat;ingredient=beef
鸡肉	jīròu	chicken (as food)	food	form=meat;ingredient=chicken
鹅肉	éròu	goose meat	food	form=meat;ingredient=goose
鹿肉	lùròu	venison	food	form=meat;ingredient=venison
兔肉	tùròu	rabbit meat	food	form=meat;ingredient=hare
狗肉	gǒuròu	dog meat	food	form=meat;ingredient=dog
马肉	mǎròu	horsemeat	food	form=meat;ingredient=horse
驴肉	lǘròu	donkey meat	food	form=meat;ingredient=donkey
鱼肉	yúròu	flesh of fish	food	form=meat;ingredient=fish
腊肉	làròu	meat that has been cured and air-dried in the cold (esp. during the 12th lunar month)	food	form=meat;keeping=cured
咸肉	xiánròu	salt-cured meat	food	form=meat;keeping=salted;seasoning=salty
火腿	huǒtuǐ	ham	food	form=meat;ingredient=pork;keeping=cured
肉脯	ròufǔ	dried meat	food	form=meat;keeping=dried
鹿脯	lùfǔ	dried venison	food	form=meat;ingredient=venison;keeping=dried
脯	fǔ	dried meat	food	form=meat;keeping=dried
胙肉	zuòròu	meat from a sacrifice	food	form=meat
灌肠	guànchang	sausage with a starchy filling	food	form=sausage
香肠	xiāngcháng	sausage	food	form=sausage;ingredient=pork
血肠	xiěcháng	blood sausage	food	form=sausage;ingredient=blood
白肉	báiròu	plain boiled pork	food	form=meat;ingredient=pork;method=boiled
东坡肉	Dōngpōròu	stir-fried pork, favorite of Northern Song writer Su Shi 苏轼, a.k.a. Su Dongpo 苏东坡	food	form=dish;ingredient=pork
炙	zhì	roast meat	food	form=meat;method=roasted
烧肉	shāoròu	barbecue meat; yakiniku	food	form=meat;method=roasted
烧鹅	shāo'é	roast goose, a Cantonese dish	food	form=meat;ingredient=goose;method=roasted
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
骨髓	gǔsuǐ	bone marrow	food	form=offal
猪蹄	zhūtí	pig trotters	food	form=offal;ingredient=pork
熊掌	xióngzhǎng	bear paw (as food)	food	form=offal
羊头	yángtóu	sheep's head	food	form=offal;ingredient=mutton
杂碎	zásui	offal	food	form=offal
肚子	dǔzi	tripe, an animal's stomach	food	form=offal
腰子	yāozi	kidney	food	form=offal
肥肉	féiròu	fatty meat	food	form=meat
瘦肉	shòuròu	lean meat	food	form=meat
鲊	zhǎ	salted fish	food	form=meat;ingredient=fish;method=fermented;keeping=salted
鱼鲊	yúzhǎ	pickled fish	food	form=meat;ingredient=fish;method=fermented;keeping=salted
咸鱼	xiányú	salted fish	food	form=meat;ingredient=fish;keeping=salted;seasoning=salty
鱼干	yúgān	dried fish	food	form=meat;ingredient=fish;keeping=dried
鲞	xiǎng	dried fish	food	form=meat;ingredient=fish;keeping=dried
醉蟹	zuìxiè	crab steeped in wine	food	form=meat;ingredient=crab;keeping=wine
虾米	xiāmǐ	small shrimp; dried, shelled shrimps	food	form=meat;ingredient=shrimp;keeping=dried
虾干	xiāgān	dried shrimps	food	form=meat;ingredient=shrimp;keeping=dried
鱼子	yúzǐ	fish eggs; roe	food	form=roe;ingredient=fish
海参	hǎishēn	sea cucumber	food	form=seafood
鱼翅	yúchì	shark fin	food	form=seafood
燕窝	yànwō	edible bird's nest	food	form=seafood
干贝	gānbèi	conpoy; dried scallop (dried adductor muscle of a scallop)	food	form=seafood;keeping=dried
紫菜	zǐcài	edible seaweed of genus Porphyra or genus Pyropia, esp. one used to make dried sheets of nori	food	form=seaweed
海带	hǎidài	kelp	food	form=seaweed
鸡蛋	jīdàn	hen's egg	food	form=egg;ingredient=chicken
鸭蛋	yādàn	duck egg	food	form=egg;ingredient=duck
咸鸭蛋	xiányādàn	salted duck egg	food	form=egg;ingredient=duck;keeping=salted
皮蛋	pídàn	century egg; preserved egg	food	form=egg;ingredient=duck;keeping=limed
白菜	báicài	Chinese cabbage, esp. napa cabbage (Brassica rapa subsp. pekinensis)	food	form=vegetable
芥菜	jiècài	leaf mustard (Brassica juncea)	food	form=vegetable
萝卜	luóbo	radish (Raphanus sativus), esp. daikon	food	form=vegetable
芜菁	wújīng	turnip	food	form=vegetable
胡萝卜	húluóbo	carrot	food	form=vegetable
菠菜	bōcài	spinach	food	form=vegetable
韭菜	jiǔcài	garlic chives (Allium tuberosum), aka Chinese chives	food	form=vegetable
韭黄	jiǔhuáng	yellow chives (Chinese chives grown without sunlight, resulting in white stems and yellow leaves)	food	form=vegetable
葱	cōng	scallion	food	form=vegetable
蒜	suàn	garlic	food	form=vegetable
生姜	shēngjiāng	fresh ginger	food	form=spice
干姜	gānjiāng	dried ginger	food	form=spice;keeping=dried
茄子	qiézi	eggplant (Solanum melongena L.)	food	form=vegetable
黄瓜	huángguā	cucumber	food	form=vegetable
冬瓜	dōngguā	wax gourd (Cucurbitaceae, Benincasa hispida)	food	form=vegetable
丝瓜	sīguā	luffa; loofah; sponge gourd	food	form=vegetable
苦瓜	kǔguā	bitter melon (bitter gourd, balsam pear, balsam apple, leprosy gourd, bitter cucumber)	food	form=vegetable
瓠子	hùzi	a certain variety of Lagenaria siceraria whose fruit is long and slender and cylindrical in shape, and whose flowers are white and bloom at night	food	form=vegetable
芹菜	qíncài	celery (Apium graveolens)	food	form=vegetable
莴苣	wōjù	lettuce (Lactuca sativa)	food	form=vegetable
茼蒿	tónghāo	crown daisy; garland chrysanthemum (Glebionis coronaria)	food	form=vegetable
苋菜	xiàncài	amaranth greens (genus Amaranthus)	food	form=vegetable
葵	kuí	name of several plants: short for 冬葵 (“Malva verticillata (syn. Malva crispa)”)	food	form=vegetable
芋头	yùtou	taro	food	form=root
山药	shānyao	Chinese yam (Dioscorea polystachya)	food	form=root
莲藕	lián'ǒu	lotus root	food	form=root;ingredient=lotus-root
莲子	liánzǐ	lotus seed	food	form=nut;ingredient=lotus-seed
菱角	língjiao	water caltrop (Trapa species), aquatic plant with edible seeds	food	form=nut;ingredient=water-caltrop
荸荠	bíqí	Chinese water chestnut (Eleocharis dulcis)	food	form=root
慈姑	cígu	arrowhead (Sagittaria subulata, a water plant)	food	form=root
茭白	jiāobái	Manchurian wild rice 菰[gu1], aka water bamboo, or its edible stem, which resembles a bamboo shoot	food	form=vegetable
竹笋	zhúsǔn	bamboo shoot	food	form=vegetable;ingredient=bamboo-shoot
笋干	sǔngān	dried bamboo shoots	food	form=vegetable;ingredient=bamboo-shoot;keeping=dried
蕨菜	juécài	edible fern fronds (fiddleheads), esp. bracken fern (Pteridium aquilinum)	food	form=vegetable
荠菜	jìcài	shepherd's purse (Capsella bursa-pastoris)	food	form=vegetable
马齿苋	mǎchǐxiàn	Portulaca oleracea (common purslane)	food	form=vegetable
木耳	mù'ěr	wood ear; jelly ear (edible fungus)	food	form=fungus
香蕈	xiāngxùn	shiitake (Lentinus edodes), an edible mushroom	food	form=fungus
蘑菇	mógu	mushroom	food	form=fungus
茯苓	fúlíng	Wolfiporia extensa (a wood-decay fungus); fu ling; tuckahoe	food	form=fungus
百合	bǎihé	(botany) lily	food	form=root
菹	zū	salted or pickled vegetables	food	form=pickle;method=fermented;seasoning=sour
齑	jī	finely chopped meat or vegetables	food	form=condiment;cut=minced
咸菜	xiáncài	salted vegetables	food	form=pickle;keeping=salted;seasoning=salty
酸菜	suāncài	pickled vegetables, especially Chinese cabbage	food	form=pickle;method=fermented;seasoning=sour
泡菜	pàocài	pickled cabbage	food	form=pickle;method=fermented;seasoning=sour
腌菜	yāncài	pickled vegetables	food	form=pickle;keeping=salted
酱菜	jiàngcài	vegetables pickled in sauces (especially soy sauce)	food	form=pickle;keeping=sauce;seasoning=salty
酱瓜	jiàngguā	pickled cucumber	food	form=pickle;keeping=sauce;seasoning=salty
干菜	gāncài	dried vegetable	food	form=vegetable;keeping=dried
花椒	huājiāo	Sichuan pepper	food	form=spice
胡椒	hújiāo	pepper	food	form=spice
桂皮	guìpí	Chinese cinnamon (Cinnamonum cassia)	food	form=spice
茴香	huíxiāng	fennel (Foeniculum vulgare)	food	form=spice
八角	bājiǎo	star anise	food	form=spice
丁香	dīngxiāng	clove (Syzygium aromaticum)	food	form=spice
豆蔻	dòukòu	cardamom (Elettaria cardamomum)	food	form=spice
草果	cǎoguǒ	black cardamom	food	form=spice
砂仁	shārén	Amomom (fructus Amomi), plant used in Chinese medicine	food	form=spice
陈皮	chénpí	dried tangerine peel (used in cuisine and traditional Chinese medicine)	food	form=spice;ingredient=citrus;keeping=dried
茱萸	zhūyú	cornel (Cornus spp.)	food	form=spice
芥末	jièmo	mustard	food	form=spice;cut=powder
芥子	jièzǐ	mustard seeds	food	form=spice
胡荽	húsuī	coriander; cilantro	food	form=vegetable
薄荷	bòhe	mint (plant)	food	form=vegetable
紫苏	zǐsū	perilla; shiso	food	form=vegetable
葱花	cōnghuā	chopped green onions	food	form=condiment;cut=minced
蒜泥	suànní	thoroughly mashed or minced garlic; garlic paste	food	form=condiment;cut=ground
姜丝	jiāngsī	shredded ginger	food	form=condiment;cut=shredded
桃子	táozi	peach	food	form=fruit
李子	lǐzi	plum	food	form=fruit
杏子	xìngzi	apricot	food	form=fruit
梅子	méizi	plum	food	form=fruit;seasoning=sour
青梅	qīngméi	greengage	food	form=fruit
杨梅	yángméi	red bayberry (Myrica rubra), aka Chinese bayberry	food	form=fruit
枇杷	pípa	loquat fruit	food	form=fruit
荔枝	lìzhī	litchi or lychee fruit (Litchi chinensis Sonn.)	food	form=fruit
龙眼	lóngyǎn	longan fruit	food	form=fruit
橘子	júzi	mandarin orange; tangerine; (loosely) orange	food	form=fruit;ingredient=citrus
柑子	gānzi	mandarin orange	food	form=fruit;ingredient=citrus
橙子	chéngzi	orange	food	form=fruit;ingredient=citrus
柚子	yòuzi	pomelo (Citrus maxima or C. grandis)	food	form=fruit;ingredient=citrus
金橘	jīnjú	kumquat	food	form=fruit;ingredient=citrus
佛手	fóshǒu	Buddha's hand; fingered citron (Citrus medica var. sarcodactylis)	food	form=fruit;ingredient=citrus
柿子	shìzi	persimmon	food	form=fruit;ingredient=persimmon
柿饼	shìbǐng	dried persimmon	food	form=fruit;ingredient=persimmon;keeping=dried
柿霜	shìshuāng	white powdery sugar coating formed on dried persimmon	food	form=sugar;ingredient=persimmon;seasoning=sweet
枣子	zǎozi	jujube	food	form=fruit;ingredient=jujube
红枣	hóngzǎo	jujube	food	form=fruit;ingredient=jujube;keeping=dried
桑椹	sāngshèn	variant of 桑葚[sang1 shen4]	food	form=fruit
栗子	lìzi	chestnut	food	form=nut
榛子	zhēnzi	hazelnut	food	form=nut
胡桃	hútáo	walnut	food	form=nut
松子	sōngzǐ	pine nut	food	form=nut
银杏	yínxìng	ginkgo	food	form=nut
杏仁	xìngrén	apricot kernel	food	form=nut
葡萄	pútao	grape	food	form=fruit;ingredient=grape
葡萄干	pútaogān	raisin	food	form=fruit;ingredient=grape;keeping=dried
石榴	shíliu	pomegranate	food	form=fruit
樱桃	yīngtáo	cherry	food	form=fruit
梨子	lízi	pear	food	form=fruit
林檎	línqín	Chinese pearleaf crabapple (Malus asiatica)	food	form=fruit
山楂	shānzhā	Chinese hawthorn (Crataegus pinnatifida)	food	form=fruit
橄榄	gǎnlǎn	Chinese olive	food	form=fruit
甜瓜	tiánguā	muskmelon	food	form=fruit
西瓜	xīguā	watermelon	food	form=fruit
木瓜	mùguā	Chinese flowering quince (Chaenomeles speciosa)	food	form=fruit
椰子	yēzi	a coconut	food	form=fruit
甘蕉	gānjiāo	a type of banana (Musa × paradisiaca)	food	form=fruit
槟榔	bīnglang	betel palm (Areca catechu); betel nut	food	form=nut
瓜子	guāzǐ	melon seed	food	form=nut
果子	guǒzi	fruit	food	form=fruit
果仁	guǒrén	fruit kernel	food	form=nut
蜜煎	mìjiān	fruit steeped in honey	food	form=fruit;keeping=sugared;seasoning=sweet
蜜枣	mìzǎo	candied jujube	food	form=fruit;ingredient=jujube;keeping=sugared;seasoning=sweet
果脯	guǒfǔ	candied fruit	food	form=fruit;keeping=sugared;seasoning=sweet
果干	guǒgān	dried fruit	food	form=fruit;keeping=dried
冰	bīng	ice	food	form=ice
石磨	shímò	grindstone	food	form=tool
碾子	niǎnzi	roller (used for milling or crushing)	food	form=tool
水碾	shuǐniǎn	water mill	food	form=machine
水碓	shuǐduì	tool that uses water power for husking rice with a mortar and pestle, a trip hammer	food	form=machine
碓	duì	pestle	food	form=tool
石臼	shíjiù	stone mortar	food	form=tool
杵臼	chǔjiù	mortar and pestle	food	form=tool
筛子	shāizi	sieve	food	form=tool
簸箕	bòjī	wicker or bamboo winnowing basket	food	form=tool
扇车	shànchē	winnowing machine; winnower	food	form=machine
连枷	liánjiā	flail	food	form=tool
磨坊	mòfáng	mill	food	form=workplace
油坊	yóufáng	edible oil factory	food	form=workplace
榨	zhà	device for extracting juice, oils etc	food	form=machine;method=pressed
肉铺	ròupù	butcher's shop	food	form=workplace
盐场	yánchǎng	saltpan	food	form=workplace
盐井	yánjǐng	salt well; brine well dug for salt production	food	form=workplace
盐池	Yánchí	a saltpan	food	form=workplace
厨房	chúfáng	kitchen	food	form=workplace
仓	cāng	granary	food	form=workplace
廪	lǐn	government granary	food	form=workplace
冰窖	bīngjiào	icehouse	food	form=workplace
酱缸	jiànggāng	large pottery container for making and storing soy sauce, thick sauces made from fermented soybeans, and vegetables pickled in sauces	food	form=vessel
瓮	wèng	earthen jar	food	form=vessel
罐子	guànzi	jar	food	form=vessel
甑	zèng	rice pot	food	form=vessel;method=steamed
蒸笼	zhēnglóng	steamer basket (e.g. for dim sum)	food	form=vessel;method=steamed
灶	zào	kitchen stove	food	form=hearth
砂锅	shāguō	earthenware pot	food	form=vessel
案板	ànbǎn	kneading or chopping board	food	form=tool
砧板	zhēnbǎn	cutting board; chopping block	food	form=tool
擀面杖	gǎnmiànzhàng	rolling pin	food	form=tool
勺	sháo	ladle	food	form=tool
笊篱	zhàoli	strainer (made of bamboo, wicker, or wire)	food	form=tool
箸	zhù	(literary) chopsticks	food	form=tool
碗	wǎn	bowl	food	form=vessel
食盒	shíhé	wooden box for carrying food	food	form=vessel
乌梅	wūméi	smoked ume; dark plum	food	form=fruit;keeping=smoked
饼	bǐng	round flat cake	food	form=bread;ingredient=wheat
缸	gāng	vat	food	form=vessel
鬲	lì	ancient ceramic three-legged vessel used for cooking with cord markings on the outside and hollow legs	food	form=vessel
`;
