// Readable: the things of a place with all else taken away, for a reader who
// has not seen the world. The key is kept apart.
import { averaged, mean } from './load.mjs';
import { placeAt } from './explained.mjs';

const OPTIONS = 4, LEAST = 5;

export function contents(good, places) {
  const by = new Map();
  for (const t of good) {
    const p = placeAt(places, ...t.at);
    if (!p) continue;
    const things = by.get(p) ?? by.set(p, new Map()).get(p), had = things.get(t.word);
    if (had) had.n++;
    else things.set(t.word, { word: t.word, en: t.en, n: 1 });
  }
  return [...by].map(([p, things]) => ({ name: p.name, kind: p.kind, things: [...things.values()] })).filter(p => p.things.reduce((n, t) => n + t.n, 0) >= LEAST);
}

// Each question is what kind of place it is, of four kinds that its world has.
export function questions(worlds, each, { shuffled }) {
  const all = worlds.flatMap(({ seed, speaking }) => {
    const kinds = [...new Set(speaking.map(p => p.kind))].sort();
    if (kinds.length < OPTIONS) return [];
    // (Kinds take turns, so that sixty villages are not most of the paper.)
    const turns = kinds.map(k => shuffled(speaking.filter(p => p.kind === k))), chosen = [];
    for (let n = 0; chosen.length < Math.min(each, speaking.length); n++) for (const list of shuffled(turns)) if (list[n] && chosen.length < each) chosen.push(list[n]);
    return chosen.map(p => ({ seed, ...p, options: shuffled([p.kind, ...shuffled(kinds.filter(k => k !== p.kind)).slice(0, OPTIONS - 1)]) }));
  });
  return shuffled(all).map((q, i) => ({ id: `p${i + 1}`, ...q, things: shuffled(q.things) }));
}

const right = (worlds, questions, answer) => {
  const by = worlds.map(({ seed }) => questions.filter(q => q.seed === seed));
  return averaged(by.map(list => list.length ? mean(list.map(q => +(answer(q) === q.kind))) : 1 / OPTIONS));
};

// A PROXY for a reader: a counter of words that has seen the other worlds'
// places, but not this world's. It learns codes that no person would know.
export function proxy(worlds, questions) {
  return right(worlds, questions, q => {
    const seen = new Map(), vocabulary = new Set();
    for (const w of worlds) if (w.seed !== q.seed) for (const { kind, things } of w.speaking) {
      const k = seen.get(kind) ?? seen.set(kind, { all: 0, n: new Map() }).get(kind);
      for (const { word } of things) (k.all++, vocabulary.add(word), k.n.set(word, (k.n.get(word) ?? 0) + 1));
    }
    const like = kind => { const k = seen.get(kind) ?? { all: 0, n: new Map() }; return q.things.reduce((sum, { word }) => sum + Math.log(((k.n.get(word) ?? 0) + 0.5) / (k.all + 0.5 * vocabulary.size + 1)), 0); };
    return q.options.map(kind => [like(kind), kind]).sort((a, b) => b[0] - a[0])[0][1];
  });
}

export const paper = questions => `# What kind of place is this?\n\nWrite \`id<TAB>answer\` for each, one of its four choices, from the things alone.\n\n${questions.map(q => `## ${q.id}\n\n${q.things.map(t => `${t.word} (${t.en}) x${t.n}`).join(', ')}\n\nChoices: ${q.options.join(' / ')}\n`).join('\n')}`;
export const key = questions => questions.map(({ id, seed, name, kind }) => ({ id, seed, name, kind }));

// `answers` is a map from id to kind. What is not answered is wrong.
export const mark = (key, answers) => right([...new Set(key.map(k => k.seed))].map(seed => ({ seed })), key, q => answers.get(q.id));
