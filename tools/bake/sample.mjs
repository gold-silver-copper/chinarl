// Prints what a few worlds hold, so that they can be looked at: counts, the
// words of each domain, what the audit finds, and some places as they stand.
import { load, audit } from './verify.mjs';

const G = load(), { World, LEDGER, WIDE } = G;
const seeds = (process.argv[2] ?? '8,1,2').split(',').map(Number);
for (const seed of seeds) {
  const began = performance.now(), world = new World(seed), took = performance.now() - began;
  const report = audit(G, world, 3), places = LEDGER.places(world);
  console.log(`\n=== world ${seed}: made in ${took.toFixed(0)} ms, of which its matter ${world.made.took.toFixed(0)} ms, ${report.things} things, ${report.glyphs} glyphs, ${places.length} places`);
  console.log('counts', JSON.stringify(report.count), 'sampled', report.sampled, 'verified', report.verified, 'of which only grew', report.grown, 'unknown', report.unknown, 'wrong', report.wrong.length);
  for (const [domain, words] of Object.entries(report.words)) console.log(`${domain} (${words.length}): ${words.join(' ')}`);
  console.log(report.wrong.slice(0, 40).join('\n'));
  const unknown = new Map();
  for (const t of LEDGER.things(world)) if (t.domain !== 'other' && world.made.is.has(t.id) && !world.made.is.get(t.id).plan) unknown.set(t.word, (unknown.get(t.word) ?? 0) + 1);
  console.log('unknown:', [...unknown].map(([w, n]) => `${w}${n}`).join(' '));
  console.log('trades:', world.places.sites.filter(s => s.trade).map(s => `${s.zh} ${s.trade}`).join(', '));
  // What each kind of place holds of the three domains.
  const held = new Map();
  for (const t of LEDGER.things(world)) {
    if (t.domain === 'other') continue;
    const site = world.site(...t.at), kind = site ? site.kind + (site.trade ? `:${site.trade}` : '') + (site.under ? ' under' : '') : 'wild';
    const words = held.get(kind) ?? held.set(kind, new Map()).get(kind);
    words.set(t.word, (words.get(t.word) ?? 0) + 1);
  }
  for (const [kind, words] of held) console.log(`  ${kind}: ${[...words].sort((a, b) => b[1] - a[1]).slice(0, 28).map(([w, n]) => `${w}${n}`).join(' ')}`);
  // A few things, as the card tells them.
  const all = LEDGER.things(world).filter(t => t.domain !== 'other');
  for (let k = 0; k < 14; k++) {
    const t = all[Math.floor((k + 0.5) * all.length / 14)], told = world.made.noun(t.id)?.told;
    console.log(`  ${t.word} ${t.at}: ${told}`);
  }
  if (seed === seeds[0]) {
    const t = all.findLast(t => world.made.is.get(t.id)?.plan?.ins?.[0]?.ins?.[0]?.verb);
    if (t) console.log(JSON.stringify(t), '\n', JSON.stringify(LEDGER.trace(world, t.id)));
    // A village and a corner of the city, as characters.
    for (const s of [world.places.sites.find(s => s.trade && TRADES_MADE(s)), world.places.sites[0]].filter(Boolean)) {
      console.log(`\n${s.zh} (${s.kind} ${s.trade ?? ''})`);
      for (let y = s.y - 6; y < s.y + Math.min(s.h, 44) + 6; y++) {
        let line = '';
        for (let x = s.x - 6; x < s.x + Math.min(s.w, 64) + 6; x++) { const t = world.tile(x, y); line += t ? (t.on?.zh ?? t.is.zh) : '　'; }
        console.log(line);
      }
    }
  }
}
function TRADES_MADE(s) { return G.TRADES[s.trade]?.made; }
