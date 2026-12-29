# ChinaRL

A roguelike in which every tile, creature and drop of rain is the Chinese character for it. Plain HTML, CSS and JavaScript: no build, no server, no dependencies.

Open `index.html`. It shows one walk, over and over. The game's look is the pixel one (GNU Unifont at sixteen pixels, Fusion Pixel at eight for petals and fireflies); nine other art directions are still there to compare, and `all.html` shows all ten at once.

- **1 to 9, 0, Tab**: another art direction, at the same moment of the walk
- **Space**: stop and go on
- **Enter**, or any arrow: play it yourself (arrows, WASD or HJKL; `.` waits; Esc goes back to the walk)
- Point at anything on the map, or a word in the log, for its reading and meaning.

`index.html#ink` opens in one look; `index.html#ink@8.6` is that second of the walk, still.

| File | |
|---|---|
| `words.js` | every word, and sentences made in Chinese and English from one meaning |
| `world.js`, `story.js` | the land and its turns; the walk |
| `glyphs.js`, `scene.js`, `render.js` | characters as coverage and edge distance; a moment as tiles and figures; WebGL 2 |
| `looks/` | the art directions: a typeface, colours and a shader each |
| `main.js`, `style.css` | the page: words, card, keys |

The typefaces are cut down to the game's characters by `fonts/subset.sh` and are under the SIL Open Font License (`fonts/OFL.txt`).
