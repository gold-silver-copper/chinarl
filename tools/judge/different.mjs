// Different: what two worlds have, where, and why, against the same things
// dealt out between the two by chance.
import { averaged, interval, mean } from './load.mjs';
import { isWrought, placeAt } from './explained.mjs';

const WILD = 50;

// `checks` are of things drawn evenly from all, and those that only grew where
// they stand are left out: that is the land's doing. One token for each word in
// each place, however many of it there are, but for a rough measure of how
// many: a heap is not sixty facts.
export function facts(checks, places) {
  const by = new Map(), why = new Map();
  for (const [t, c] of checks) if (isWrought(c)) {
    const p = placeAt(places, ...t.at), key = `${p?.id ?? t.at.map(v => Math.floor(v / WILD))}|${t.word}`, had = by.get(key);
    if (had) had.n++;
    else by.set(key, { n: 1, word: t.word, kind: p?.kind ?? 'wild' });
    // (A cause that the map denies is no cause.)
    if (!['verified', 'partly'].includes(c.status)) continue;
    const from = c.last?.at ?? t.at, far = Math.abs(from[0] - t.at[0]) + Math.abs(from[1] - t.at[1]);
    const cause = `${c.does}|${far < 4 ? 'here' : far < 40 ? 'near' : far < 120 ? 'far' : 'very far'}`;
    why.set(`${key}|${cause}`, cause);
  }
  const all = [...by.values()];
  return { what: all.map(({ n, word }) => `${word}|${n < 4 ? 'few' : n < 16 ? 'some' : 'many'}`), where: all.map(({ word, kind }) => `${word}|${kind}`), why: [...why.values()] };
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
