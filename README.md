# ChinaRL

A roguelike in which every tile, creature and drop of rain is the Chinese character for it: 沙 is sand, 竹 is bamboo, and 虎 is a problem. Chinese-themed first, and very good for picking up Chinese second.

Plain HTML, CSS and JavaScript: no build, no server, no dependencies. Clone it and open `index.html`.

It begins by showing you the land. Tap 玩, or press any arrow, to walk in it. A phone and a computer have the same page: the map is all of it, and what is said lies on the land.

- **Tap** (or click) a tile to walk there, someone to go and talk to them, a foe beside you to strike it. You stop when a new foe comes into sight. **Arrows, WASD or HJKL** walk too, and `.` waits
- **打** strikes and **问** talks to whoever is beside you. When there are several it asks which; in a fight the list stays open, a tap a blow (keys: **F**, **T**, and the number of a row)
- **看** is the dictionary, of anything: press it and tap a person, a thing, the ground or a word; or slide from it onto one (**E**). Holding a tile, or the right button, does the same
- **Tap a character** that is written for every word it is in there, the longest first, with all that they mean. A mouse need only point
- **Tap yourself** for where and how you are, the map, and all that was said
- **-** and **=**, the wheel, or two fingers: farther and nearer
- **M**: the map (while watching, click it to go there); while watching, **R**: another world, and **Tab**: the next sight
- **Enter**: play, or watch, and back to where you were; **Space**: stop the tour; **Esc**: let go

What happens is told in a row of words, 老虎 · 咬 · 你, with the dictionary's English for each beneath, and what matches in the same colour. You see far by day and little at night but by lamplight; places you leave are remembered, not seen. Whatever you can see can see you.

## Words that are not ours

No text in the game was written for it. What people say, and what is said of places, is old Chinese with the English of a published translator, word for word, and his name is under it (`said-*.js`). Every other word is one of CC-CEDICT, with that dictionary's own English; what it has only in parts is given in parts (铜 + 镜).

- `said-*.js` has a line of Chinese and its translation, under the piece and the translator's book that they are from. `tools/sayings.py` compares the Chinese with the books and `tools/human.py` the English, here and in CI.
- `book-*.js` are whole books, both languages step by step: 论语, 孟子, 老子, 庄子, 孙子兵法, 唐诗三百首, 无门关, 聊斋志异 and others. Every village and town has a library, the house with the golden roof, and gold on the map: go in, look at a bookcase, and press 读. Each is fetched when it is first opened. `tools/books.py` proves that nothing of the English is changed or missing, and marks what the translator passed over. What is left out on purpose is listed in `tools/omitted.tsv`, and the same tool proves that it is that and no more.
- `glosses.js` is made by `python3 tools/glosses.py`, which holds only which sense of a word is meant. Run it after adding a word to a table; a word that is not in it stops the game, and a test fails if any English is not the dictionary's.

Where this goes next, in the order that seems best:

1. **Idioms.** `cedict.js` already has some 5,000 of four characters, with English: 打草惊蛇 when a beast is startled, 声东击西 and the thirty-six stratagems as the names of moves and tactics.
2. **Living things.** A line on the card of a plant or a beast: 诗经 for most of them, 本草纲目 for herbs, 山海经 for what is strange.
3. **Hours, weather and seasons**: the first snow, the midnight bell, the first cicada.
4. **Writing in the world**: steles, couplets, plaques and books, that can be read whole.

## The world

Every world is new: mountains in the west, the sea in the east and south, and rivers that carry the rain between them. Climate decides whether pine, maple, bamboo or banyan grows; on it stand a capital (square, eight-sided, round, or cut by canals), villages that wind, wheel or climb in terraces, mandala monasteries, yin-yang temples ringed by the trigrams, sects whose arrays glow, and the Long Wall; under it are caves of ore and crystal, labyrinths, and tombs with armies of clay. It is early, and there is no way to die yet.

| File | |
|---|---|
| `matter.js` | cloth, metal, food and drinks, a line each: where stuff is had, what work makes of it, what it is called, and how people live |
| `catalogue.js` | everything else there is, a line each: its word, how it looks, what it is like, where it is found |
| `glosses.js` | what the game's words mean and how they are read, out of the dictionary |
| `words.js` | what happens, as a row of words |
| `dictionary.js`, `cedict.js` | every other word: CC-CEDICT, in simplified characters |
| `land.js` | heights, rain, rivers and climate, and what grows |
| `grammar.js` | the rules let loose: every type of thing that can be made, and the most telling word that is true of it |
| `rests.js` | where each kind of thing rests, in a room and out of doors, and how a room is laid out along its walls |
| `shapes.js` | the geometry: forms, floors, star polygons, yin and yang, house plans |
| `styles.js` | the peoples and schools, each with its own geometry and colours |
| `build.js` | houses on any plan with roofs to fit, and land divided among them |
| `trades.js` | what villages live by, and what is in every kind of house: its furniture, its work, and what its people ask for |
| `sites.js` | every kind of place, an entry each: its name, its hour, who suits it, how it is built |
| `places.js` | who gets which site; caves and tombs; canals, roads and the Long Wall between them |
| `said-*.js`, `quotes.js` | what people say, what is said of places, and the books it is from |
| `world.js`, `sight.js` | who lives there and their turns; what can be seen from where |
| `lives.js` | who has what and how they came by it: each asking answered from the grammar, down to a plant, a beast or a rock on the map |
| `ledger.js` | the world's account of itself: its things, their histories with the roads between, and the rules |
| `tour.js` | the hour and the weather, and the sights it shows by itself |
| `look.js`, `glyphs.js`, `scene.js`, `render.js` | colours; characters as pixels; a moment as tiles and figures; WebGL 2 |
| `ui.js`, `style.css` | what lies over the map: speech, the three verbs, the dictionary |
| `main.js` | the page: every frame, the map of the whole, walking, keys |
| `tools/build.py`, `tools/glosses.py` | make `cedict.js` and the typefaces from what others publish, and `glosses.js` from `cedict.js` |

`node --test` checks the rules. `index.html#8` is world 8, and `index.html#8@3` its third sight, still. The tag [`bake-off`](https://github.com/gold-silver-copper/chinarl/tree/bake-off) has the ten art directions this one was chosen from.

## Things are made, not placed

A robe on the map is `garment.robe.hemp.yellow`: hemp from a field that you can walk to, joined to yarn at a wheel, woven at a loom, dyed in a vat with gardenia pods, and sewn for a monk. No list says that monasteries have robes. A cell asks for `?garment`, its people are `~monk`, and the rules of `matter.js` are followed back from what they ask for until they end in something that stands on the land. 看 tells where a thing is from.

Nor does it lie just anywhere. `rests.js` says what rests by what: robes by the chest, bread by the steamer, nets by the water, offerings before the censer. What finds no such place is not there.

To add a subject, write its lines in `matter.js`: its stuff in `SOURCES_`, its work in `WORKS_`, its words in `WORDS_`. Then let houses do the work (`=织`) or want what comes of it (`?cloth`) in `trades.js`. Fired clay, sawn wood, plaited bamboo and hewn stone are there already, since looms and jars are made of them.

Drinks were added so: tea from the bush to the whisked bowl, wine from the mash to the still, and what each kind of place drinks, in the lines of `matter.js` and `trades.js`. A house that has a name of its own (酒肆, 茶坊) is given it in `CALLED`.

`node tools/walk.mjs 8` tells in text what is in world 8 and how it came there.

## Licences

The code is under MIT or Apache-2.0, as you like. `cedict.js` is [CC-CEDICT](https://cc-cedict.org), CC BY-SA 4.0. The old books are in [chinese-poetry](https://github.com/chinese-poetry/chinese-poetry), [Wikisource](https://zh.wikisource.org) and [Classical-Modern](https://github.com/NiuTrans/Classical-Modern); they belong to everyone. The Dream of the Red Chamber (`book-chamber.js`, `tools/chinese/`) is the first printed edition as [Wikisource](https://zh.wikisource.org/wiki/紅樓夢（程甲本）) transcribes it, CC BY-SA 4.0, put into simplified characters. The typefaces are cut from [GNU Unifont](https://unifoundry.com/unifont/) and [Fusion Pixel](https://github.com/TakWolf/fusion-pixel-font), SIL Open Font License 1.1 (`fonts/OFL.txt`).
