// What a trace claims, looked for on the map as somebody would who knows
// nothing of how it was made.
export function verify(G, w, thing, trace) {
  const { yields, steps } = G.LEDGER.rules, wrong = [], shows = ([x, y]) => { const t = w.tile(x, y); return [t.on?.zh, G.drawnAs(w.seed, t.ground, x, y), t.is.glyph]; };
  const near = ([x, y], [u, v], n) => Math.abs(x - u) <= n && Math.abs(y - v) <= n, house = ([x, y]) => w.tile(x, y).house;
  const together = (a, b) => near(a, b, 3) || (house(a) && house(a) === house(b));
  const have = [];
  for (const m of trace.materials) (shows(m.at).some(c => yields[m.word]?.includes(c)) || wrong.push(`no ${m.word} at ${m.at}`), have.push({ word: m.word, at: m.at }));
  const used = new Set(), joined = (a, b) => {
    if (together(a, b)) return true;
    return trace.routes.some(r => together(r.path[0], a) && together(r.path.at(-1), b));
  };
  for (const s of trace.steps) {
    const rule = steps[s.do];
    if (!rule?.makes.some(m => m.out === s.out && String(m.in) === String(s.in))) wrong.push(`no rule ${s.do} ${s.in} > ${s.out}`);
    if (![[0, 0], ...G.WAYS].some(([a, b]) => shows([s.at[0] + a, s.at[1] + b]).some(c => rule?.at.includes(c)))) wrong.push(`nothing to ${s.do} with at ${s.at}`);
    for (const word of s.in) {
      const from = have.filter(h => h.word === word);
      if (!from.length) wrong.push(`${word} from nowhere`);
      else if (!from.some(h => joined(h.at, s.at))) wrong.push(`no way for ${word} to ${s.at}`);
      from.forEach(h => used.add(h));
    }
    have.push({ word: s.out, at: s.at });
  }
  const last = have.at(-1);
  if (last?.word !== thing.word) wrong.push(`${last?.word} is not ${thing.word}`);
  else if (!joined(last.at, thing.at)) wrong.push(`no way for ${thing.word} to where it is`);
  if (have.some(h => h !== last && !used.has(h))) wrong.push('something is left over');
  for (const { path } of trace.routes) path.forEach(([x, y], k) => {
    const [u, v] = path[k - 1] ?? [x, y], stair = (a, b) => w.places.links.get(a[1] * G.WIDE + a[0])?.join() === b.join();
    if (stair([u, v], [x, y]) || stair([x, y], [u, v])) return;
    if (u !== x && v !== y) return void wrong.push(`a road jumps at ${x},${y}`);
    for (let [a, b] = [u, v]; ; a += Math.sign(x - a), b += Math.sign(y - b)) {
      if (!w.open('me', a, b)) { wrong.push(`a road through ${a},${b}`); break; }
      if (a === x && b === y) break;
    }
  });
  return wrong;
}
