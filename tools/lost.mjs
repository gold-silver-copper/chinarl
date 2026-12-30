// CI only: every made thing whose history cannot be followed, and where the way
// to it breaks. `node tools/lost.mjs 4021`
import { readFileSync } from 'node:fs';

const read = f => readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');
const scripts = [...read('index.html').matchAll(/script src="([^"]+)"/g)].map(m => m[1]).filter(f => !['glyphs.js', 'scene.js', 'render.js', 'ui.js', 'main.js'].includes(f));
const G = new Function(`${scripts.map(read).join('\n')};return { World, LEDGER, WIDE, DEEP }`)(), xy = i => [i % G.WIDE, Math.floor(i / G.WIDE)];
for (const seed of process.argv.slice(2).map(Number)) {
  const w = new G.World(seed), been = w.joined(...w.near(...w.places.sites[0].gate), false), mine = w.joined(w.me.x, w.me.y);
  let made = 0, lost = 0;
  const about = i => {
    const [x, y] = xy(i), t = w.tile(x, y), h = w.places.houses[w.house[i]], foot = w.lives.foot(i), s = w.site(x, y);
    return `${x},${y} ${t.is.key}/${t.thing ?? '-'} in ${s ? `${s.kind} ${s.zh}` : 'the open'}${h ? ` house ${w.house[i]} ${h.kind}` : ''}, foot ${foot < 0 ? 'NONE' : `${xy(foot)} ${been[foot] ? 'city' : 'CUT OFF from city'}, ${mine[foot] ? 'me' : 'CUT OFF from me'}`}`;
  };
  for (const [i, good] of w.lives.goods) {
    made++;
    const trace = G.LEDGER.trace(w, i);
    if (!trace.unknown) continue;
    lost++;
    console.log(`\n${seed} LOST ${w.thingAt(i).zh} (${good.condition}): ${trace.why}\n  thing ${about(i)}`);
    const tell = (lot, deep) => { console.log(`  ${'  '.repeat(deep)}${lot.word} ${lot.rule?.do ?? 'had'} at ${about(lot.at)}`); (lot.parts ?? []).forEach(p => tell(p, deep + 1)); };
    tell(good.lot, 0);
  }
  console.log(`${seed}: ${lost} of ${made} made things cannot be followed`);
}
