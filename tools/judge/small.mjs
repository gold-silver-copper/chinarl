// Small: what is written, and what it costs on a slowed browser the size of a
// phone. It is not a phone.
//   node tools/judge/small.mjs --seeds 1,2,3 --minutes 4 --out small.json main=DIR name=DIR+extra.js ...
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { averaged, headless, page as scripts, quantile } from './load.mjs';

// A line is data when it is the inside of a long text, or has a literal in it
// and nothing else but names of fields and punctuation; all else is code.
// Blank lines and lines of comment are neither.
export function weigh(text) {
  const out = { codeLines: 0, codeBytes: 0, dataLines: 0, dataBytes: 0 };
  let inside = false;
  for (const line of text.split('\n')) {
    const bare = line.trim(), was = inside;
    if (!bare || (!inside && bare.startsWith('//'))) continue;
    if ((bare.match(/(?<!\\)`/g) ?? []).length % 2) inside = !inside;
    const left = bare.replace(/'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"/g, '\0').replace(/[\p{L}\w$]+\s*:/gu, '').replace(/\b(0x[\da-f]+|[\d.]+(e\d+)?|true|false|null)\b/gi, '\0').replace(/[\s,[\](){};-]/g, '');
    const kind = (was && inside && !bare.includes('${')) || /^\0+$/.test(left) ? 'data' : 'code';
    out[`${kind}Lines`]++;
    out[`${kind}Bytes`] += Buffer.byteLength(line) + 1;
  }
  return out;
}
export const size = (root, extra = []) => [...scripts(root).map(f => join(root, f)), ...extra].map(f => weigh(readFileSync(f, 'utf8'))).reduce((a, b) => Object.fromEntries(Object.keys(a).map(k => [k, a[k] + b[k]])));

const within = (seconds, what, promise) => { let timer; return Promise.race([promise, new Promise((_, no) => { timer = setTimeout(() => no(Error(`${what}: over ${seconds} s`)), seconds * 1000); })]).finally(() => clearTimeout(timer)); };

// Each seed is made by every build before the next seed is begun, and none is
// begun that would likely not end in time. `done` is told after each seed.
async function measure(builds, seeds, minutes, done) {
  const { chromium } = await import('playwright-core'), begun = performance.now(), say = (...words) => console.log(((performance.now() - begun) / 1000).toFixed(1), ...words);
  const browser = await chromium.launch({ channel: 'chrome' }), pages = {}, runs = {}, faults = {};
  for (const [name, { root, extra }] of Object.entries(builds)) {
    const page = await (await browser.newContext({ viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true })).newPage(), cdp = await page.context().newCDPSession(page);
    page.on('pageerror', e => { faults[name] = e.message; });
    for (const f of headless(root, extra)) await within(30, `${name} ${f}`, page.addScriptTag({ content: readFileSync(f, 'utf8') }));
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
    pages[name] = { page, cdp };
    runs[name] = [];
    say(name, 'is loaded', faults[name] ?? '');
  }
  let longest = 0;
  for (const [k, seed] of seeds.entries()) {
    const start = performance.now();
    if ((start - begun + longest) / 60000 > minutes) { say(`no time for ${seeds.length - k} more seeds`); break; }
    for (const name of k % 2 ? Object.keys(builds).reverse() : Object.keys(builds)) {
      if (faults[name]) continue;
      const { page, cdp } = pages[name], ask = text => within(90, `${name} ${seed}`, page.evaluate(text));
      const heap = () => within(30, `${name} heap`, cdp.send('HeapProfiler.collectGarbage').then(() => cdp.send('Runtime.getHeapUsage'))).then(h => (h.usedSize + (h.backingStorageSize ?? 0)) / 2 ** 20);
      try {
        await ask('globalThis.kept = null');
        const before = await heap(), ms = await ask(`(() => { const t = performance.now(); globalThis.kept = new World(${seed}); return performance.now() - t; })()`);
        runs[name].push({ seed, ms, mb: await heap() - before });
        say(name, seed, `${ms.toFixed(0)} ms`, `${runs[name].at(-1).mb.toFixed(1)} MB`);
      } catch (e) { say(faults[name] = e.message); }
    }
    longest = Math.max(longest, performance.now() - start);
    done(runs, faults);
  }
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const flag = name => process.argv[process.argv.indexOf(`--${name}`) + 1], seeds = flag('seeds').split(',').map(Number);
  const builds = Object.fromEntries(process.argv.slice(2).filter(a => /^[\w-]+=/.test(a)).map(a => { const [name, where] = a.split('='), [root, ...extra] = where.split('+'); return [name, { root, extra }]; }));
  await measure(builds, seeds, Number(flag('minutes')), (runs, faults) => {
    const out = {};
    for (const name in runs) {
      const pairs = runs[name].map(r => [r, runs.main.find(m => m.seed === r.seed)]).filter(p => p[1]), of = k => runs[name].map(r => r[k]), ratio = k => averaged(pairs.map(([r, m]) => r[k] / m[k]));
      out[name] = faults[name] || !pairs.length ? { fault: faults[name] ?? 'no pairs' } : { timed: pairs.length, ms: { median: quantile(of('ms'), 0.5), p95: quantile(of('ms'), 0.95) }, mb: { median: quantile(of('mb'), 0.5), p95: quantile(of('mb'), 0.95) }, slower: ratio('ms'), heavier: ratio('mb'), runs: runs[name] };
    }
    writeFileSync(flag('out'), JSON.stringify(out, null, 1));
  });
  // (A page that never answers would keep the browser from closing.)
  process.exit(0);
}
