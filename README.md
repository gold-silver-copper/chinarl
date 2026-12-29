# ChinaRL

A roguelike in which every tile, creature and drop of rain is the Chinese character for it: 沙 is sand, 竹 is bamboo, and 虎 is a problem. Chinese-themed first, and very good for picking up Chinese second.

Plain HTML, CSS and JavaScript: no build, no server, no dependencies. Clone it and open `index.html`.

It begins by playing itself. Press any arrow to take over.

- **Arrows, WASD or HJKL**: walk, and strike what is hostile; `.` waits
- **Point** at anything on the map, or any word at all, for its reading and meaning; **click** to keep it, then click its characters to go into them
- **Enter**: play, or watch; **Space**: stop the walk; **Esc**: let go

What happens is said in Chinese and English made from one meaning, with what matches in the same colour. You see far by day and little at night but by lamplight; places you leave are remembered, not seen. Whatever you can see can see you.

It is early: there is a village, a river, a forest, a temple and a tiger, and no way to die yet.

| File | |
|---|---|
| `words.js` | what there is, and the sentences about it |
| `dictionary.js`, `cedict.js` | every other word: CC-CEDICT, in simplified characters |
| `world.js`, `sight.js` | the land and its turns; what can be seen from where |
| `story.js` | the walk it plays by itself |
| `look.js`, `glyphs.js`, `scene.js`, `render.js` | colours; characters as pixels; a moment as tiles and figures; WebGL 2 |
| `main.js`, `style.css` | the page: words, card, keys |
| `tools/build.py` | makes `cedict.js` and the typefaces from what others publish |

`node --test` checks the rules. `index.html#9.7` is that second of the walk, still. The tag [`bake-off`](https://github.com/gold-silver-copper/chinarl/tree/bake-off) has the ten art directions this one was chosen from.

## Licences

The code is under MIT or Apache-2.0, as you like. `cedict.js` is [CC-CEDICT](https://cc-cedict.org), CC BY-SA 4.0. The typefaces are cut from [GNU Unifont](https://unifoundry.com/unifont/) and [Fusion Pixel](https://github.com/TakWolf/fusion-pixel-font), SIL Open Font License 1.1 (`fonts/OFL.txt`).
