//   node tools/judge/judge.mjs score --root DIR --extra a.js,b.js --seeds 1,2,3 --seed 1 --domains cloth,metal,food --evidence e.tsv --name NAME --out DIR
//   node tools/judge/judge.mjs mark --out DIR --answers answers.tsv --sheet sheet.tsv --small small.json --main DIR
//   node tools/judge/judge.mjs proof --out DIR --small small.json
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { averaged, dice, digest, load, survey } from './load.mjs';
import * as explained from './explained.mjs';
import * as readable from './readable.mjs';
import * as truth from './true.mjs';
import { different, facts } from './different.mjs';
import { size } from './small.mjs';

const [command, ...rest] = process.argv.slice(2), flags = {};
for (let i = 0; i < rest.length; i += 2) flags[rest[i].replace('--', '')] = rest[i + 1];
const list = text => (text ?? '').split(',').filter(Boolean), here = f => new URL(f, import.meta.url);
const read = f => readFileSync(f, 'utf8'), json = f => JSON.parse(read(f)), table = f => { const [head, ...rows] = read(f).replace(/\r/g, '').trim().split('\n').map(l => l.split('\t')); return rows.map(r => Object.fromEntries(head.map((h, i) => [h, r[i]]))); };

// What each score must reach. README.md says why.
const BARS = { verified: 0.5, wrought: 0.5, contradicted: 0.05, pull: 0.05, pulled: 0.8, things: 100, readable: 0.5, places: 8, apart: 0.05, behaviours: 0.25, right: 0.9, slower: 3, heavier: 3 };

// The rule of main's own tests, but that one gate in fifty may be shut, as
// main has some seeds where a ruin is: a way on foot to every gate; more than twenty
// tiles of nearly every place, and of the chief one, can be stood on.
function unreachable(map, places) {
  const faults = [], stood = ({ box: [x, y, w, h] }) => { let n = 0; for (let v = y; v < y + h; v++) for (let u = x; u < x + w; u++) n += map.reached[map.at([u, v])] ?? 0; return n > 20; };
  if (places.length < 20) faults.push(`only ${places.length} places`);
  if (!places.some(p => p.chief)) faults.push('no chief place');
  const shut = places.filter(p => ![-1, 0, 1].some(a => [-1, 0, 1].some(b => map.reached[map.at([p.gate[0] + a, p.gate[1] + b])])));
  if (shut.some(p => p.chief) || shut.length > places.length / 50) faults.push(`no way to ${shut.map(p => p.name)}`);
  const lost = places.filter(p => !stood(p));
  if (lost.some(p => p.chief) || lost.length > places.length * 0.2) faults.push(`cannot enter ${lost.map(p => p.name)}`);
  return { faults, bad: shut.length + lost.length };
}

function score() {
  const seeds = list(flags.seeds).map(Number), extra = list(flags.extra), domains = list(flags.domains ?? 'cloth,metal,food'), roll = flags.seed ?? '1', { root, out } = flags;
  if (seeds.length < 3 || !seeds.every(Number.isSafeInteger)) throw Error('--seeds needs three worlds or more');
  const words = truth.dictionary(read(here('../../cedict.js'))), proof = flags.evidence ? truth.evidence(read(flags.evidence)) : new Map();
  const scope = new Map(read(here('scope.tsv')).trim().split('\n').flatMap(l => { const [domain, all] = l.split('\t'); return all.split(' ').map(c => [c, domain]); }));
  mkdirSync(join(out, 'sealed'), { recursive: true });
  const worlds = [], disqualified = [], unreached = [], unattested = new Map(), again = new Map();
  const build = (game, seed) => {
    const spent = {}, from = { at: performance.now() }, lap = k => { const now = performance.now(); spent[k] = ((now - from.at) / 1000).toFixed(1); from.at = now; };
    const world = new game.World(seed);
    lap('make');
    const map = survey(game, world);
    lap('survey');
    const things = [...game.LEDGER.things(world)], places = [...game.LEDGER.places(world)];
    const told = explained.listing(map, things, domains, scope, proof), picks = explained.draw(told.good, 300, dice(roll, seed, 'draw'));
    lap('list');
    const traces = picks.map(t => { try { return JSON.parse(JSON.stringify(game.LEDGER.trace(world, t.id))); } catch { return { materials: 'threw' }; } });
    lap('trace');
    const mark = digest(map, things, places, traces);
    lap('digest');
    return { world, map, things, places, told, picks, traces, mark, spent };
  };
  let rules = {}, game;
  try { game = load(root, extra); rules = JSON.parse(JSON.stringify(game.LEDGER.rules)); } catch (e) { disqualified.push(`does not load: ${e.message}`); }
  // Again from nothing, and in the other order: a world is its seed's alone.
  if (game) {
    const other = load(root, extra);
    for (const seed of [...seeds].reverse()) try { again.set(seed, build(other, seed).mark); } catch (e) { again.set(seed, e.message); }
    for (const [name, quote] of Object.entries(game.quotes).flatMap(([kind, all]) => Object.entries(all).flatMap(([k, q]) => kind === 'talk' ? q.map((each, i) => [`${kind} ${k} ${i}`, each]) : [[`${kind} ${k}`, q]]))) {
      const text = game.library.get(quote[0]), from = text?.indexOf(quote[1]) ?? -1;
      if (from < 0 || text.indexOf(quote[2], from) < 0) disqualified.push(`quotation not in the library: ${name}`);
    }
  }
  if (game) for (const seed of seeds) try {
    const begun = performance.now(), { map, things, places, told, picks, traces, mark, spent, world } = build(game, seed), random = dice(roll, seed, 'pull');
    if (mark !== again.get(seed)) disqualified.push(`${seed}: not the same world twice`);
    const cut = unreachable(map, places);
    if (cut.faults.length) unreached.push({ seed, ...cut });
    const checks = picks.map((t, i) => [t, explained.check(t, traces[i], { map, rules, places })]), faults = {};
    for (const [, c] of checks) for (const f of [...c.faults, ...c.gaps]) { const k = f.split(/:| is /)[0]; faults[k] = (faults[k] ?? 0) + 1; }
    const even = random.shuffled(told.good).slice(0, 4000).map(t => { let trace; try { trace = game.LEDGER.trace(world, t.id); } catch { trace = { materials: 'threw' }; } return [t, explained.check(t, trace, { map, rules, places })]; });
    const all = new Map(things.map(t => [[t.word, t.pinyin, t.en, t.domain].join('\t'), t]));
    for (const t of all.values()) { const fault = truth.attest(t.word, t.pinyin ?? '', words, proof); if (fault) unattested.set(`${t.word} ${t.pinyin}`, fault); }
    worlds.push({
      seed, scored: told.good.length, coverage: told.coverage, told: told.told, misfiled: told.misfiled, doubtful: told.doubtful, phantom: told.phantom, faults, shares: explained.shares(checks, told.coverage), pull: explained.pull(map, told.good, checks, random),
      facts: facts(even, places), speaking: readable.contents(told.good, places), words: [...all.values()].filter(t => domains.includes(t.domain)),
      examples: checks.filter(([, c]) => c.status !== 'unknown').slice(0, 6).map(([t, c]) => ({ thing: t, trace: traces[checks.findIndex(([u]) => u === t)], status: c.status, faults: c.faults, gaps: c.gaps })),
    });
    console.error(flags.name, seed, `${((performance.now() - begun) / 1000).toFixed(1)} s in all`, JSON.stringify(spent));
  } catch (e) { disqualified.push(`${seed}: threw ${e.message}`); }
  for (const word of new Set([...Object.keys(rules.yields ?? {}), ...Object.entries(rules.steps ?? {}).flatMap(([how, { makes = [] }]) => [how, ...makes.map(m => m.out)])])) { const fault = truth.attest(word, undefined, words, proof); if (fault) unattested.set(word, fault); }
  for (const [word, fault] of unattested) disqualified.push(`unattested: ${word} (${fault})`);

  const report = { name: flags.name ?? root, seeds, roll, domains, bars: BARS, disqualified, unreached };
  const few = worlds.length < 3, over = f => averaged(worlds.map(f));
  if (!few) {
    const share = Object.fromEntries(Object.keys(worlds[0].shares).map(k => [k, over(w => w.shares[k])]));
    // (A poor world has too few goods to tell by, but most must have enough.)
    const pulled = worlds.map(w => w.pull).filter(p => p !== null);
    report.explained = { ...share, coverage: over(w => w.coverage), told: over(w => w.told), pull: pulled.length < worlds.length * BARS.pulled ? { mid: 0, lo: -Infinity, hi: Infinity } : averaged(pulled), pulled: pulled.length, scored: worlds.map(w => w.scored), misfiled: over(w => w.misfiled), doubtful: over(w => w.doubtful), phantom: over(w => w.phantom) };
    const asked = readable.questions(worlds, 12, dice(roll, 'questions'));
    report.readable = { proxy: readable.proxy(worlds, asked), chance: 0.25, speaking: worlds.map(w => w.speaking.length), asked: asked.length };
    report.different = different(worlds, dice(roll, 'different'));
    const rows = truth.sheet(worlds, rules, 40, words, proof, dice(roll, 'sheet'));
    report.true = { words: new Set(worlds.flatMap(w => w.words.map(t => t.word))).size, unattested: [...unattested.keys()], notInEvidence: [...new Set(worlds.flatMap(w => w.words.map(t => t.word)))].filter(w => !proof.has(w)).sort(), sampled: rows.length };
    writeFileSync(join(out, 'places.md'), readable.paper(asked));
    writeFileSync(join(out, 'sheet.tsv'), truth.sheetText(rows));
    writeFileSync(join(out, 'sealed', 'places.json'), JSON.stringify(readable.key(asked), null, 1));
    writeFileSync(join(out, 'sealed', 'sheet.json'), JSON.stringify(rows));
  }
  writeFileSync(join(out, 'facts.json'), JSON.stringify(worlds.map(w => w.facts)));
  report.small = size(root, extra);
  report.worlds = worlds.map(({ facts, speaking, words, ...w }) => w);
  report.passes = passes(report);
  write(out, report);
}

function passes({ disqualified, unreached, inherited = [], explained: e, readable: r, different: d, true: t, small: s, reviewed }) {
  const reader = reviewed?.readable ?? r?.proxy, varied = d && [[d.what, BARS.apart], [d.why, BARS.apart], [d.behaviours, BARS.behaviours]];
  return {
    qualified: !disqualified.length && unreached.every(u => inherited.includes(u.seed)),
    explained: !!e && e.verified.lo >= BARS.verified && e.wrought.lo >= BARS.wrought && e.contradicted.hi <= BARS.contradicted && e.pull.lo >= BARS.pull && Math.min(...e.scored) >= BARS.things,
    readable: !!r && reader.lo >= BARS.readable && Math.min(...r.speaking) >= BARS.places,
    // (Worlds vary so much in this that few of them may leave it open.)
    different: !d || varied.some(([i, bar]) => i.hi < bar) ? false : varied.every(([i, bar]) => i.lo >= bar) ? true : 'undecided',
    // (Only a person can say that a word is right for the period.)
    true: !t || t.unattested.length ? false : reviewed?.true ? reviewed.true.read === reviewed.true.rows && reviewed.true.right.lo >= BARS.right && !reviewed.true.notRules.length && !reviewed.true.notPeriod.length : 'to be reviewed',
    small: s.fault ? false : s.slower ? s.slower.hi <= BARS.slower && s.heavier.hi <= BARS.heavier : 'not measured',
  };
}

const n = v => Number.isFinite(v) ? v.toFixed(2) : '?', span = i => i ? `${n(i.mid)} [${n(i.lo)}, ${n(i.hi)}]` : '-', said = v => v === true ? 'pass' : v === false ? 'FAIL' : v;
function write(out, report) {
  const { explained: e, readable: r, different: d, true: t, small: s, passes: p, reviewed } = report, rows = [
    ['Disqualified', said(p.qualified), `${report.disqualified.length}: ${report.disqualified.slice(0, 8).join('; ')}${report.unreached.map(u => `; ${u.seed}: ${u.faults.join(', ')}${report.inherited?.includes(u.seed) ? ' (as on main)' : ''}`).join('')}`],
    ['Explained', said(p.explained), e && `verified ${span(e.verified)}, partly ${span(e.partly)}, contradicted ${span(e.contradicted)}, unknown ${span(e.unknown)}; coverage ${span(e.coverage)} (all things ${n(e.told.mid)}); verified of what did not grow where it stands ${span(e.wrought)}, carried ${n(e.carried.mid)}; pull ${span(e.pull)} in ${e.pulled} worlds; things ${Math.min(...e.scored)} or more; misfiled ${n(e.misfiled.mid)}, perhaps ${n(e.doubtful.mid)} more, phantom ${n(e.phantom.mid)}`],
    ['Readable', said(p.readable), r && `${reviewed?.readable ? `reader ${span(reviewed.readable)}; ` : ''}PROXY ${span(r.proxy)}, chance 0.25; ${Math.min(...r.speaking)} places or more with things`],
    ['Different', said(p.different), d && `beyond chance: what ${span(d.what)}, why ${span(d.why)}, where ${span(d.where)}; plain distance ${span(d.apart)}; origins a word ${span(d.behaviours)}`],
    ['True', said(p.true), t && `${t.words} words scored, unattested ${t.unattested.length}; ${t.notInEvidence.length} in the dictionary but not in the evidence: ${t.notInEvidence.slice(0, 60).join(' ')}${reviewed?.true ? `; right ${span(reviewed.true.right)}, wrong rules ${reviewed.true.notRules.length}: ${reviewed.true.notRules.slice(0, 5).join('; ')}, of the period ${span(reviewed.true.period)}, read ${reviewed.true.read} of ${reviewed.true.rows}, not of the period: ${reviewed.true.notPeriod.join(' ')}` : ''}`],
    ['Small', said(p.small), `code ${s.codeLines} lines ${s.codeBytes} bytes, data ${s.dataLines} lines ${s.dataBytes} bytes${s.fault ? `; ${s.fault}` : ''}${s.ms ? `; ${s.timed} worlds timed, each ${s.ms.median.toFixed(0)} ms (p95 ${s.ms.p95.toFixed(0)}), ${span(s.slower)} of main; heap ${s.mb.median.toFixed(1)} MB (p95 ${s.mb.p95.toFixed(1)}), ${span(s.heavier)} of main` : ''}`],
  ];
  writeFileSync(join(out, 'report.json'), JSON.stringify(report, (k, v) => v === Infinity || v === -Infinity ? null : v, 1));
  const text = `## ${report.name}\n\nSeeds ${report.seeds.join(', ')}; dice ${report.roll}; ${report.domains.join(', ')}. Intervals are 95% over worlds.\n\n| Score | | |\n|---|---|---|\n${rows.map(r => `| ${r.map(c => String(c ?? 'no worlds').replaceAll('|', '/')).join(' | ')} |`).join('\n')}\n`;
  writeFileSync(join(out, 'report.md'), text);
  console.log(text);
}
// (JSON has no infinity.)
const revive = report => { for (const part of [report.explained, report.readable, report.different, report.small]) for (const i of Object.values(part ?? {})) if (i && 'lo' in Object(i)) (i.lo ??= -Infinity, i.hi ??= Infinity); return report; };

function mark(out, answers, verdicts, small, main) {
  const report = json(join(out, 'report.json'));
  Object.assign(report.small, small);
  // What cannot be reached on main's world of the same seed puts nobody out,
  // unless there is more of it here.
  if (main) report.inherited = report.unreached.filter(u => main.unreached.some(m => m.seed === u.seed && m.bad >= u.bad)).map(u => u.seed);
  revive(report);
  report.reviewed = { ...report.reviewed };
  if (answers) report.reviewed.readable = readable.mark(json(join(out, 'sealed', 'places.json')), answers);
  if (verdicts) {
    report.reviewed.true = truth.mark(json(join(out, 'sealed', 'sheet.json')), verdicts);
    for (const word of report.reviewed.true.notWords) report.disqualified.push(`reviewer: ${word} is no such word`);
  }
  report.passes = passes(report);
  write(out, report);
  return report;
}

// Every fake must fail what fakes/expected.json said beforehand that it would,
// and the control nothing, though Different may be left undecided. The reader of the sheet is played by the list of
// words that were planted as wrong for the period: it proves the sheet and its
// marking, not that a person would know them.
function proof() {
  const { fakes, planted, plantedRules } = json(here('fakes/expected.json')), bad = [], names = ['qualified', 'explained', 'readable', 'different', 'true', 'small'];
  const small = flags.small && existsSync(flags.small) ? json(flags.small) : {};
  const main = json(join(flags.out, 'main', 'report.json'));
  const rows = Object.entries(fakes).map(([name, { fails, holds }]) => {
    const out = join(flags.out, name), alone = existsSync(join(out, 'report.json')) && json(join(out, 'report.json')).passes;
    if (!alone) { bad.push(`${name}: no report`); return `| ${name} | no report |`; }
    const rows = existsSync(join(out, 'sealed', 'sheet.json')) ? json(join(out, 'sealed', 'sheet.json')) : [];
    const { passes } = mark(out, null, name === 'main' || !rows.length ? null : new Map(rows.map(r => [r.id, { word_ok: 'y', meaning_ok: plantedRules.includes(`${r.word} ${r.meaning}`) ? 'n' : 'y', period_ok: planted.includes(r.word) ? 'n' : 'y', properties_ok: 'y' }])), small[name], main);
    for (const k of fails ?? []) if (passes[k] !== false) bad.push(`${name} should fail ${k}: ${passes[k]}`);
    for (const k of holds ?? []) if (passes[k] !== true) bad.push(`${name} should pass ${k}: ${passes[k]}`);
    if (name === 'control') for (const k of names) if (passes[k] !== true && !(k === 'different' && passes[k] === 'undecided')) bad.push(`the control should pass ${k}: ${passes[k]}`);
    return `| ${name} | ${fails ? fails.join(', ') || 'nothing' : 'not said'} | ${names.map(k => said(passes[k]) + (k === 'true' && alone[k] !== passes[k] ? ' (by the sheet)' : '')).join(' | ')} |`;
  });
  const text = `# Proof\n\n| Build | Must fail | Qualified | Explained | Readable | Different | True | Small |\n|---|---|---|---|---|---|---|---|\n${rows.join('\n')}\n\n${bad.length ? `NOT PROVED\n\n${bad.map(b => `- ${b}`).join('\n')}` : 'Every fake was caught where it was said it would be, and the control failed nothing.'}\n`;
  writeFileSync(join(flags.out, 'proof.md'), text);
  console.log(text);
  process.exitCode = bad.length ? 1 : 0;
}

if (command === 'score') score();
else if (command === 'mark') mark(flags.out, flags.answers && new Map(read(flags.answers).trim().split('\n').map(l => l.split('\t').map(c => c.trim()))), flags.sheet && new Map(table(flags.sheet).map(r => [r.id, r])), flags.small && json(flags.small)[json(join(flags.out, 'report.json')).name], flags.main && json(join(flags.main, 'report.json')));
else if (command === 'proof') proof();
else throw Error('score, mark or proof');
