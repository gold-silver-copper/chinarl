// Prints what a few worlds hold, so that they can be looked at: counts, the
// words of each domain, what the audit finds, and some places as they stand.
import { load, audit } from './verify.mjs';

const G = load(), { World, LEDGER, WIDE } = G;
const seeds = (process.argv[2] ?? '8,1,2').split(',').map(Number);
// Beside another build of the game (main, say): how long each takes to make the same worlds.
if (process.argv[3]) {
  const other = load(new URL(`file://${process.argv[3]}/`), 'World');
  for (const [name, make] of [['this', G.World], ['that', other.World], ['this', G.World], ['that', other.World]]) {
    const began = performance.now();
    for (const seed of seeds) new make(seed);
    console.log(`${name}: ${((performance.now() - began) / seeds.length).toFixed(0)} ms a world`);
  }
}
for (const seed of seeds) {
  const began = performance.now(), world = new World(seed), took = performance.now() - began;
  const report = audit(G, world, 3), places = LEDGER.places(world);
  console.log(`\n=== world ${seed}: made in ${took.toFixed(0)} ms, of which its matter ${world.made.took.toFixed(0)} ms, ${report.things} things, ${report.glyphs} glyphs, ${places.length} places`);
  console.log('places cut off:', places.filter(p => !world.made.joined[p.gate[1] * WIDE + p.gate[0]]).map(p => p.kind).join(), 'chief', places.filter(p => p.chief).length, 'rules', Object.keys(LEDGER.rules.yields).length, Object.values(LEDGER.rules.steps).reduce((n, s) => n + s.makes.length, 0));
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
  console.log('where:', world.places.sites.filter(s => !s.under).map(s => `${s.zh} ${s.en} (${s.kind}${s.trade ? ` ${s.trade}` : ''}) ${s.mx},${s.my}`).join('; '), '; I begin at', world.me.x, world.me.y);
  // How much each kind of place holds, and a village's houses with what was made in each.
  console.log('held:', [...held].map(([kind, words]) => `${kind} ${[...words.values()].reduce((a, b) => a + b, 0)}/${words.size}`).join(', '));
  for (const s of world.places.sites.filter(s => s.trade)) {
    const kinds = new Map();
    world.places.houses.forEach((h, id) => {
      if (!h || h.x < s.x - 9 || h.y < s.y - 9 || h.x > s.x + s.w + 9 || h.y > s.y + s.h + 9) return;
      const has = [];
      for (let y = h.y; y < h.y + h.h; y++) for (let x = h.x; x < h.x + h.w; x++) { const i = y * WIDE + x, had = world.made.is.get(i); if (world.house[i] === id && had) has.push(had.word + (had.plan ? had.plan.shop !== undefined && world.house[had.plan.shop] === id ? '*' : '' : '?')); }
      kinds.set(`${h.kind}${id}`, has.join(' '));
    });
    console.log(` ${s.zh} ${s.trade} ${world.made.joined[s.gate[1] * WIDE + s.gate[0]] ? '' : '(cut off)'}: ${[...kinds].map(([k, v]) => `${k}[${v}]`).join(' ').slice(0, 1500)}`);
  }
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
