// Different: what two worlds have, where, and why, against the same things
// dealt out between the two by chance.
import { averaged, interval, mean } from './load.mjs';
import { placeAt } from './explained.mjs';

const WILD = 50;

// One token for each word in each place, however many of it there are, but for
// a rough measure of how many: a field is not sixty facts.
export function facts(good, checks, places) {
  const by = new Map(), what = [], where = [], why = new Set();
  for (const t of good) {
    const p = placeAt(places, ...t.at), key = `${p?.id ?? t.at.map(v => Math.floor(v / WILD))}|${t.word}`, had = by.get(key);
    if (had) had.n++;
    else by.set(key, { n: 1, word: t.word, kind: p?.kind ?? 'wild' });
  }
  for (const { n, word, kind } of by.values()) (what.push(`${word}|${n < 4 ? 'few' : n < 16 ? 'some' : 'many'}`), where.push(`${word}|${kind}`));
  // (A cause that the map denies is no cause.)
  for (const [t, c] of checks) if (['verified', 'partly'].includes(c.status)) {
    const from = c.last?.at ?? t.at, far = Math.abs(from[0] - t.at[0]) + Math.abs(from[1] - t.at[1]);
    why.add(`${t.word}|${c.does}|${far < 4 ? 'here' : far < 40 ? 'near' : far < 120 ? 'far' : 'very far'}#${placeAt(places, ...t.at)?.id ?? 'wild'}`);
  }
  return { what, where, why: [...why].map(w => w.split('#')[0]) };
}

// Bray and Curtis's distance: 0 the same, 1 nothing in common.
function apart(a, b) {
  const n = new Map();
  for (const t of a) n.set(t, (n.get(t) ?? 0) + 1);
  let both = 0;
  for (const t of b) if (n.get(t) > 0) (both++, n.set(t, n.get(t) - 1));
  return 1 - 2 * both / (a.length + b.length);
}

function beyond(a, b, { shuffled }) {
  if (!a.length || !b.length) return 0;
  const all = [...a, ...b], chance = mean(Array.from({ length: 20 }, () => { const dealt = shuffled(all); return apart(dealt.slice(0, a.length), dealt.slice(a.length)); }));
  return chance > 0.99 ? 0 : (apart(a, b) - chance) / (1 - chance);
}

export function different(worlds, random) {
  const out = {};
  for (const part of ['what', 'where', 'why']) {
    // (Less than 0 is more alike than chance, as when every world has one of each.)
    const pairs = worlds.map((a, i) => worlds.map((b, j) => i < j ? beyond(a.facts[part], b.facts[part], random) : 0));
    out[part] = interval(worlds.length, some => some.length < 2 ? NaN : mean(some.flatMap((i, k) => some.slice(k + 1).map(j => pairs[i][j]))));
  }
  out.apart = averaged(worlds.map((a, i) => mean(worlds.filter((_, j) => j !== i).map(b => a.facts.what.length + b.facts.what.length ? apart(a.facts.what, b.facts.what) : 0))));
  out.behaviours = interval(worlds.length, some => mean(some.map(i => worlds[i].shares.behaviours)));
  return out;
}
