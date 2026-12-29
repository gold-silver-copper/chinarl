# ChinaRL

A roguelike in which every tile, creature and drop of rain is the Chinese character for it: 沙 is sand, 竹 is bamboo, and 虎 is a problem. Chinese-themed first, and very good for picking up Chinese second.

Plain HTML, CSS and JavaScript: no build, no server, no dependencies. Clone it and open `index.html`.

It begins by showing you the land. Press any arrow to walk in it.

- **Arrows, WASD or HJKL**: walk, and strike what is hostile; `.` waits
- **Point** at anything on the map, or any word at all, for its reading and meaning; **click** to keep it, then click its characters to go into them
- **-** and **=**: farther and nearer
- **M**: the map (while watching, click it to go there); **R**: another world; **Tab**: the next sight
- **Enter**: play, or watch; **Space**: stop the tour; **Esc**: let go

What happens is said in Chinese and English made from one meaning, with what matches in the same colour. You see far by day and little at night but by lamplight; places you leave are remembered, not seen. Whatever you can see can see you.

Every world is new: mountains in the west, the sea in the east and south, and rivers that carry the rain between them. Climate decides whether pine, maple, bamboo or banyan grows; on it stand a capital (square, eight-sided, round, or cut by canals), villages that wind, wheel or climb in terraces, mandala monasteries, yin-yang temples ringed by the trigrams, sects whose arrays glow, and the Long Wall; under it are caves of ore and crystal, labyrinths, and tombs with armies of clay. It is early, and there is no way to die yet.

| File | |
|---|---|
| `words.js` | what there is, and the sentences about it |
| `dictionary.js`, `cedict.js` | every other word: CC-CEDICT, in simplified characters |
| `land.js` | heights, rain, rivers and climate, and what grows |
| `shapes.js` | the geometry: forms, floors, star polygons, yin and yang, house plans |
| `styles.js` | the peoples and schools, each with its own geometry and colours |
| `build.js` | houses on any plan with roofs to fit, and land divided among them |
| `life.js` | every plant, beast and person, a line each: where it lives, how warm it likes it, how common it is |
| `trades.js` | what villages live by, from the field to the shop: silk, pottery, wine, tea, paper, salt... |
| `ruin.js` | what time, war and fire leave |
| `places.js` | cities, villages, temples, sects, caves, tombs, the roads and the Long Wall |
| `nooks.js` | the smaller places, one entry each: a nunnery, a vineyard, a temple fair |
| `world.js`, `sight.js` | who lives there and their turns; what can be seen from where |
| `tour.js` | the hour and the weather, and the sights it shows by itself |
| `look.js`, `glyphs.js`, `scene.js`, `render.js` | colours; characters as pixels; a moment as tiles and figures; WebGL 2 |
| `main.js`, `style.css` | the page: words, card, keys |
| `tools/build.py` | makes `cedict.js` and the typefaces from what others publish |

`node --test` checks the rules. `index.html#8` is world 8, and `index.html#8@3` its third sight, still. The tag [`bake-off`](https://github.com/gold-silver-copper/chinarl/tree/bake-off) has the ten art directions this one was chosen from.

## Licences

The code is under MIT or Apache-2.0, as you like. `cedict.js` is [CC-CEDICT](https://cc-cedict.org), CC BY-SA 4.0. The typefaces are cut from [GNU Unifont](https://unifoundry.com/unifont/) and [Fusion Pixel](https://github.com/TakWolf/fusion-pixel-font), SIL Open Font License 1.1 (`fonts/OFL.txt`).
