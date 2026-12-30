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
- **M**: the map (while watching, click it to go there); **R**: another world; **Tab**: the next sight
- **Enter**: play, or watch; **Space**: stop the tour; **Esc**: let go

What happens is said in Chinese and English made from one meaning, with what matches in the same colour. You see far by day and little at night but by lamplight; places you leave are remembered, not seen. Whatever you can see can see you.

A single character can hide a long history. Look at a robe to see its whole name, the fibre, who worked it and where to find the loom. The little words in its history can be looked up too. Try comparing the clothes in a temple with the ones under a palace roof.

## Words that are not ours

Whatever the game says that is worth saying, somebody said first. When you come to a lotus pond it is 杨万里 who speaks, at the salt works it is 天工开物, and a farmer you pass quotes a Tang poem about farmers. None of that Chinese is written in the code:

- `library.js` is the books themselves: 唐诗三百首, 诗经, 论语, 老子, 孙子兵法, 增广贤文, 茶经, 园冶 and others whole, and chapters of greater ones.
- `quotes.js` only points into them: a piece, the characters where the quote begins, the characters where it ends, and our English for it. A test fails if a pointer leads nowhere, so nothing can be misquoted.
- To add one, point to it, then run `tools/library.py` if it is from a book that is not here yet. Read the piece first: that a word is in it does not mean that it is about that.

What only tells what happened (你来到…, 死了) stays plain, for plain Chinese is what is said every day. The English is ours; the mistakes in it are too.

Where this goes next, in the order that seems best:

1. **Idioms.** `cedict.js` already has some 5,000 of four characters, with English: 打草惊蛇 when a beast is startled, 声东击西 and the thirty-six stratagems as the names of moves and tactics.
2. **Living things.** A line on the card of a plant or a beast: 诗经 for most of them, 本草纲目 for herbs, 山海经 for what is strange.
3. **Hours, weather and seasons**: the first snow, the midnight bell, the first cicada.
4. **Names of places** cut from poems, in place of a word for how and a word for what.
5. **Writing in the world**: steles, couplets, plaques and books, that can be read whole, since the whole piece is here.

## The world

Every world is new: mountains in the west, the sea in the east and south, and rivers that carry the rain between them. Climate decides whether pine, maple, bamboo or banyan grows; on it stand a capital (square, eight-sided, round, or cut by canals), villages that wind, wheel or climb in terraces, mandala monasteries, yin-yang temples ringed by the trigrams, sects whose arrays glow, and the Long Wall; under it are caves of ore and crystal, labyrinths, and tombs with armies of clay. It is early, and there is no way to die yet.

| File | |
|---|---|
| `catalogue.js` | the terrain, creatures, plants and buildings, a line each: what it is called, how it looks, what it is like, where it is found |
| `senses.js`, `relations.js` | attested words, materials, processes, needs and customs |
| `work.js` | solves the constraints of each workshop and household, keeping the evidence of how its things were made |
| `words.js` | the sentences, in both languages from one meaning |
| `dictionary.js`, `cedict.js` | every other word: CC-CEDICT, in simplified characters |
| `land.js` | heights, rain, rivers and climate, and what grows |
| `shapes.js` | the geometry: forms, floors, star polygons, yin and yang, house plans |
| `styles.js` | the peoples and schools, each with its own geometry and colours |
| `build.js` | houses on any plan with roofs to fit, and land divided among them |
| `trades.js` | what villages live by, from the field to the shop, and what is in every kind of house |
| `sites.js` | every kind of place, an entry each: its name, its hour, who suits it, how it is built |
| `places.js` | who gets which site; caves and tombs; canals, roads and the Long Wall between them |
| `library.js`, `quotes.js` | old books, and what the game quotes from them |
| `world.js`, `sight.js` | who lives there and their turns; what can be seen from where |
| `tour.js` | the hour and the weather, and the sights it shows by itself |
| `look.js`, `glyphs.js`, `scene.js`, `render.js` | colours; characters as pixels; a moment as tiles and figures; WebGL 2 |
| `ui.js`, `style.css` | what lies over the map: speech, the three verbs, the dictionary |
| `main.js` | the page: every frame, the map of the whole, walking, keys |
| `tools/build.py`, `tools/library.py` | make `cedict.js` and the typefaces, and `library.js`, from what others publish |

`node --test` checks the rules. `index.html#8` is world 8, and `index.html#8@3` its third sight, still. The tag [`bake-off`](https://github.com/gold-silver-copper/chinarl/tree/bake-off) has the ten art directions this one was chosen from.

## Licences

The selected senses in `senses.js` are drawn from the shared ChinaRL words evidence, including CC-CEDICT and Wiktionary contributors ([CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)). See [source notes](tools/lexicon/SOURCES.md). `relations.js` adapts the processes evidence and general craft knowledge into game constraints, not historical recipes.

The code is under MIT or Apache-2.0, as you like. `cedict.js` is [CC-CEDICT](https://cc-cedict.org), CC BY-SA 4.0. `library.js` is made from [chinese-poetry](https://github.com/chinese-poetry/chinese-poetry) and [Classical-Modern](https://github.com/NiuTrans/Classical-Modern), both MIT; the works in it belong to everyone. The typefaces are cut from [GNU Unifont](https://unifoundry.com/unifont/) and [Fusion Pixel](https://github.com/TakWolf/fusion-pixel-font), SIL Open Font License 1.1 (`fonts/OFL.txt`).
