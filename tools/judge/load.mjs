// How a build is loaded and read. All that is scored is read from the map
// here, not from what the build says of itself.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import vm from 'node:vm';

const BROWSER = ['glyphs.js', 'scene.js', 'render.js', 'ui.js', 'main.js'];
export const page = root => [...readFileSync(join(root, 'index.html'), 'utf8').matchAll(/script src="([^"]+)"/g)].map(m => m[1]);
export const headless = (root, extra = []) => [...page(root).filter(f => !BROWSER.includes(f)).map(f => join(root, f)), ...extra];

// Its own realm, with no `process`: a build cannot tell the judge from a page.
// Every look at a global of a vm context is a slow call out of the engine, so
// the builtins are handed in as names of a function about the build, which
// may still declare the same names for itself.
export function load(root, extra) {
  const source = headless(root, extra).map(f => readFileSync(f, 'utf8')).join('\n;\n');
  const realm = vm.createContext({ performance, console: { log() {}, warn() {}, error() {} } });
  const names = vm.runInContext('Object.getOwnPropertyNames(globalThis)', realm).filter(n => /^[A-Za-z]\w*$/.test(n) && !['eval', 'globalThis'].includes(n));
  return vm.runInContext(`(function (${names}) { return (() => {\n${source}\n;return { World, WIDE, DEEP, HIGH, LEDGER, quotes: typeof QUOTES === 'undefined' ? {} : QUOTES, library: typeof LIBRARY === 'undefined' ? new Map() : LIBRARY };\n})(); })(${names})`, realm);
}

// The same numbers for the same words, everywhere.
export function dice(...words) {
  let h = 2166136261;
  for (const c of words.join(':')) h = Math.imul(h ^ c.codePointAt(0), 16777619);
  const roll = () => {
    h = h + 0x6d2b79f5 | 0;
    let t = Math.imul(h ^ h >>> 15, 1 | h);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 2 ** 32;
  };
  const shuffled = list => {
    const out = [...list];
    for (let i = out.length - 1; i > 0; i--) { const j = Math.floor(roll() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; }
    return out;
  };
  return { roll, shuffled };
}

// What the map shows, tile by tile, and where feet can go from where I start.
export function survey({ WIDE, HIGH, DEEP }, world) {
  const size = WIDE * HIGH, map = {
    wide: WIDE, high: HIGH, deep: DEEP, ground: Array(size), thing: Array(size), house: new Uint16Array(size),
    open: new Uint8Array(size), wet: new Uint8Array(size), road: new Uint8Array(size), reached: new Uint8Array(size), count: new Map(), links: world.places.links,
  };
  for (let i = 0; i < size; i++) {
    const x = i % WIDE, y = (i - x) / WIDE, t = world.tile(x, y);
    map.ground[i] = t.is.zh;
    map.thing[i] = t.on?.zh ?? null;
    map.house[i] = t.house;
    map.open[i] = !t.is.blocks && !t.on?.blocks;
    map.wet[i] = !!(t.is.wet || t.is.span);
    map.road[i] = !!(t.is.road || t.is.span);
    if (y < DEEP) for (const word of new Set([t.is.zh, map.thing[i]])) if (word) map.count.set(word, (map.count.get(word) ?? 0) + 1);
  }
  const { x, y } = world.me, next = [y * WIDE + x];
  map.reached[next[0]] = 1;
  for (const i of next) {
    const u = i % WIDE, to = [u && i - 1, u < WIDE - 1 && i + 1, i - WIDE, i + WIDE], way = map.links.get(i);
    if (way) to.push(way[1] * WIDE + way[0]);
    for (const j of to) if (j !== false && j >= 0 && j < size && map.open[j] && !map.reached[j]) (map.reached[j] = 1, next.push(j));
  }
  map.at = ([a, b]) => Number.isInteger(a) && Number.isInteger(b) && a >= 0 && b >= 0 && a < WIDE && b < HIGH ? b * WIDE + a : -1;
  return map;
}

export function digest(map, ...rest) {
  let h = 7;
  const add = text => { for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619); };
  for (const list of [map.ground, map.thing]) for (const word of list) add(word ?? '.');
  for (const each of rest) add(JSON.stringify(each) ?? '');
  return h >>> 0;
}

export const mean = list => list.reduce((a, b) => a + b, 0) / list.length;
export const quantile = (list, q) => [...list].sort((a, b) => a - b)[Math.min(list.length - 1, Math.ceil(q * list.length) - 1)];

// A 95% interval by the jackknife over whole worlds: `stat` is given which
// worlds to use. Tiles, things and pairs are never counted as samples.
const STUDENT = [0, 12.71, 4.3, 3.18, 2.78, 2.57, 2.45, 2.36, 2.31, 2.26, 2.23, 2.2, 2.18, 2.16, 2.14, 2.13, 2.12, 2.11, 2.1, 2.09, 2.09];
export function interval(n, stat) {
  const all = Array.from({ length: n }, (_, i) => i), mid = stat(all);
  if (n < 2 || !Number.isFinite(mid)) return { mid: Number.isFinite(mid) ? mid : 0, lo: -Infinity, hi: Infinity };
  const without = all.map(k => stat(all.filter(i => i !== k))), middle = mean(without);
  const far = (STUDENT[n - 1] ?? 2.05) * Math.sqrt((n - 1) / n * without.reduce((sum, v) => sum + (v - middle) ** 2, 0));
  return { mid, lo: mid - far, hi: mid + far };
}
export const averaged = values => interval(values.length, some => mean(some.map(i => values[i])));
