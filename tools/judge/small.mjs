// Small: what is written, and what it costs on a slowed browser the size of a
// phone. It is not a phone.
//   node tools/judge/small.mjs --seeds 1,2,3 --out small.json main=DIR name=DIR+extra.js ...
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

async function measure(builds, seeds) {
  const { chromium } = await import('playwright-core');
  const browser = await chromium.launch({ channel: 'chrome' }), pages = {}, runs = {};
  for (const [name, { root, extra }] of Object.entries(builds)) {
    const page = await (await browser.newContext({ viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true })).newPage(), cdp = await page.context().newCDPSession(page);
    page.on('pageerror', error => { throw error; });
    for (const f of headless(root, extra)) await page.addScriptTag({ content: readFileSync(f, 'utf8') });
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
    await page.evaluate('globalThis.kept = new World(17), 0');
    pages[name] = { page, cdp };
    runs[name] = [];
  }
  for (const [k, seed] of seeds.entries()) for (const name of k % 2 ? Object.keys(builds).reverse() : Object.keys(builds)) {
    const { page, cdp } = pages[name], heap = async () => { await cdp.send('HeapProfiler.collectGarbage'); const h = await cdp.send('Runtime.getHeapUsage'); return (h.usedSize + (h.backingStorageSize ?? 0)) / 2 ** 20; };
    await page.evaluate('globalThis.kept = null');
    const before = await heap(), ms = await page.evaluate(`(() => { const t = performance.now(); globalThis.kept = new World(${seed}); return performance.now() - t; })()`);
    runs[name].push({ seed, ms, mb: await heap() - before });
  }
  await browser.close();
  return runs;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const flag = name => process.argv[process.argv.indexOf(`--${name}`) + 1], seeds = flag('seeds').split(',').map(Number);
  const builds = Object.fromEntries(process.argv.slice(2).filter(a => /^[\w-]+=/.test(a)).map(a => { const [name, where] = a.split('='), [root, ...extra] = where.split('+'); return [name, { root, extra }]; }));
  const runs = await measure(builds, seeds), out = {};
  for (const name in runs) {
    const of = k => runs[name].map(r => r[k]), ratio = k => averaged(runs[name].map((r, i) => r[k] / runs.main[i][k]));
    out[name] = { ms: { median: quantile(of('ms'), 0.5), p95: quantile(of('ms'), 0.95) }, mb: { median: quantile(of('mb'), 0.5), p95: quantile(of('mb'), 0.95) }, slower: ratio('ms'), heavier: ratio('mb'), runs: runs[name] };
    console.log(name, JSON.stringify({ ...out[name], runs: undefined }));
  }
  writeFileSync(flag('out'), JSON.stringify(out, null, 1));
}
