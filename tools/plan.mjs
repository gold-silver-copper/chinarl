// CI only: what is where about a tile. `node tools/plan.mjs 1 459,28`
import { readFileSync } from 'node:fs';

const read = f => readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');
const scripts = [...read('index.html').matchAll(/script src="([^"]+)"/g)].map(m => m[1]).filter(f => !['glyphs.js', 'scene.js', 'render.js', 'ui.js', 'main.js'].includes(f));
const G = new Function(`${scripts.map(read).join('\n')};return { World, WIDE }`)();
const [seed, at] = process.argv.slice(2), [x, y] = at.split(',').map(Number), w = new G.World(+seed), id = w.house[y * G.WIDE + x];
console.log(seed, at, w.place(x, y).zh, JSON.stringify(w.places.houses[id]));
for (let v = y - 12; v <= y + 12; v++) console.log(Array.from({ length: 25 }, (_, k) => {
  const t = w.tile(x - 12 + k, v);
  return (t?.on?.zh ?? (t?.is.blocks ? '■' : t?.house ? '·' : ' ')).at(-1).padEnd(1) + (t?.house === id && id ? '\'' : ' ');
}).join(''));
