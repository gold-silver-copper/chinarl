// CI only: where the time goes when worlds are made.
// `node tools/profile.mjs 8 77 4021`
import { Session } from 'node:inspector/promises';
import { readFileSync } from 'node:fs';

const read = f => readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');
const scripts = [...read('index.html').matchAll(/script src="([^"]+)"/g)].map(m => m[1]).filter(f => !['glyphs.js', 'scene.js', 'render.js', 'ui.js', 'main.js'].includes(f));
const { World } = new Function(`${scripts.map(read).join('\n')};return { World }`)();
new World(1);
const session = new Session();
session.connect();
await session.post('Profiler.enable');
await session.post('Profiler.setSamplingInterval', { interval: 500 });
await session.post('Profiler.start');
const seeds = process.argv.slice(2).map(Number), began = performance.now();
for (const seed of seeds) new World(seed);
const took = (performance.now() - began) / seeds.length, { profile } = await session.post('Profiler.stop');
const by = new Map(profile.nodes.map(n => [n.id, n])), up = new Map(), own = new Map(), whole = new Map(), all = profile.samples.length;
for (const n of profile.nodes) for (const c of n.children ?? []) up.set(c, n.id);
const name = n => n.callFrame.functionName || `(${n.callFrame.lineNumber})`;
for (const id of profile.samples) {
  own.set(name(by.get(id)), (own.get(name(by.get(id))) ?? 0) + 1);
  const seen = new Set();
  for (let i = id; i !== undefined; i = up.get(i)) seen.add(name(by.get(i)));
  for (const f of seen) whole.set(f, (whole.get(f) ?? 0) + 1);
}
const list = m => [...m].sort((a, b) => b[1] - a[1]).slice(0, 44).map(([f, n]) => `${f} ${Math.round(n / all * took)}`).join(', ');
console.log(`ms a world: ${Math.round(took)}\nin the function itself: ${list(own)}\nin it and all it calls: ${list(whole)}`);
