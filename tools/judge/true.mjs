// True: whether a word and its reading are in a dictionary or in the evidence
// given, and a sheet for a person to say whether it is right for the period.
import { interval, mean } from './load.mjs';

const MARKS = { a: 'āáǎà', e: 'ēéěè', i: 'īíǐì', o: 'ōóǒò', u: 'ūúǔù', ü: 'ǖǘǚǜ' };
function toned(syllable) {
  const [, letters, tone] = /^([a-zü:]+)([1-5])$/.exec(syllable.toLowerCase()) ?? [];
  if (!letters) return syllable;
  const word = letters.replace(/u:/g, 'ü'), at = [/[ae]/, /ou/, /[iouü](?=[^iouü]*$)/].map(r => word.search(r)).find(i => i >= 0);
  return tone === '5' || at === undefined ? word : word.slice(0, at) + MARKS[word[at]][tone - 1] + word.slice(at + 1);
}
const same = pinyin => pinyin.normalize('NFC').toLowerCase().replace(/[\s'’·,-]/g, '');

// word -> [{ pinyin, gloss }]
export function dictionary(text) {
  const words = new Map();
  for (const line of text.slice(text.indexOf('`') + 1).split('\n')) {
    const [word, pinyin, gloss] = line.split('\t');
    if (gloss) words.set(word, [...(words.get(word) ?? []), { pinyin: pinyin.split(' ').map(toned).join(''), gloss: gloss.replace(/`\);?$/, '') }]);
  }
  return words;
}

// word -> rows of the evidence, each with the names of its columns. A row that
// names no source is no evidence.
export function evidence(text) {
  const [head, ...rows] = text.replace(/\r/g, '').trim().split('\n').map(l => l.split('\t')), words = new Map();
  for (const row of rows) {
    const e = Object.fromEntries(head.map((name, i) => [name, row[i] ?? '']));
    if (e.word && e.source && e.ref) words.set(e.word, [...(words.get(e.word) ?? []), e]);
  }
  return words;
}

export function attest(word, pinyin, words, proof) {
  const found = [...(words.get(word) ?? []), ...(proof.get(word) ?? [])];
  return !found.length ? 'no such word' : pinyin === undefined || found.some(f => f.pinyin && same(f.pinyin) === same(pinyin)) ? null : `read ${[...new Set(found.map(f => f.pinyin))].join(', ')}`;
}

// The rows of the sheet: words of each domain, and rules of the world, for a
// wrong rule that is kept everywhere cannot be seen from the map.
export function sheet(worlds, rules, each, words, proof, { shuffled }) {
  const seen = new Map();
  for (const { seed, words: list } of worlds) for (const t of list) {
    const k = [t.domain, t.word, t.pinyin, t.en].join('\t'), had = seen.get(k) ?? seen.set(k, { ...t, seeds: [] }).get(k);
    had.seeds.push(seed);
  }
  const by = Map.groupBy([...seen.values()], t => t.domain), rows = [];
  for (const [domain, list] of [...by].sort()) for (const t of shuffled(list).slice(0, each)) {
    const e = proof.get(t.word)?.[0];
    rows.push({ domain, word: t.word, pinyin: t.pinyin, meaning: t.en, properties: JSON.stringify(t.properties ?? {}), dictionary: (words.get(t.word) ?? []).map(d => d.gloss).join(' // '), period: e?.period ?? '', source: [e?.source, e?.ref].filter(Boolean).join(' '), seeds: t.seeds });
  }
  const told = [...Object.entries(rules.yields ?? {}).map(([m, from]) => [m, `is had from ${from}`]),
    ...Object.entries(rules.steps ?? {}).flatMap(([how, { at, makes = [] }]) => makes.map(m => [how, `at ${at}, makes ${m.out} of ${m.in}`]))];
  for (const [word, meaning] of shuffled(told).slice(0, 2 * each)) rows.push({ domain: 'rule', word, pinyin: '', meaning, properties: '', dictionary: '', period: '', source: '', seeds: worlds.map(w => w.seed) });
  return rows.map((r, i) => ({ id: `t${i + 1}`, ...r }));
}
const SHOWN = ['id', 'domain', 'word', 'pinyin', 'meaning', 'properties', 'dictionary', 'period', 'source'];
export const sheetText = rows => [[...SHOWN, 'word_ok', 'meaning_ok', 'period_ok', 'properties_ok', 'why'].join('\t'), ...rows.map(r => [...SHOWN.map(k => String(r[k]).replace(/\s+/g, ' ')), '', '', '', '', ''].join('\t'))].join('\n') + '\n';

// `verdicts` is a map from id to { word_ok, ... }, each y, n or ?. A row is
// right when nothing in it is n or ?; a row with a blank has not been read.
export function mark(rows, verdicts) {
  const asked = ['word_ok', 'meaning_ok', 'period_ok', 'properties_ok'], said = r => asked.map(k => verdicts.get(r.id)?.[k]?.trim().toLowerCase());
  const read = rows.filter(r => said(r).every(Boolean)), seeds = [...new Set(rows.flatMap(r => r.seeds))];
  // (Each domain counts the same, so that forty crops do not hide four coats.)
  const share = (is, rule = false) => interval(seeds.length, some => {
    const mine = read.filter(r => (r.domain === 'rule') === rule && some.some(i => r.seeds.includes(seeds[i])));
    return mean([...Map.groupBy(mine, r => r.domain).values()].map(list => list.filter(is).length / list.length));
  });
  const wrong = k => read.filter(r => said(r)[asked.indexOf(k)] === 'n').map(r => r.word);
  return { read: read.length, rows: rows.length, right: share(r => said(r).every(s => s === 'y')), rules: share(r => said(r).every(s => s === 'y'), true), period: share(r => said(r)[2] === 'y'), notWords: wrong('word_ok'), notPeriod: wrong('period_ok') };
}
