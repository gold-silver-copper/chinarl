// Research only. Read the game's own tables in page order, as test.mjs does.
import { readFileSync } from 'node:fs';

import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const legacy = '9469e68ad83eb6c73fba223268391e0e19ff5155';
const root = fileURLToPath(new URL('../../', import.meta.url));
const then = process.argv.includes('--legacy');
const read = file => then
  ? execFileSync('git', ['show', `${legacy}:${file}`], { cwd: root, encoding: 'utf8', maxBuffer: 16 << 20 })
  : readFileSync(new URL('../../' + file, import.meta.url), 'utf8');
const page = read('index.html');
const browser = new Set(['glyphs.js', 'scene.js', 'render.js', 'ui.js', 'main.js']);
const scripts = [...page.matchAll(/script src="([^"]+)"/g)].map(m => m[1]);
const source = scripts.filter(file => !browser.has(file)).map(read).join('\n');
const game = new Function(`${source}
;return { GROUND, KIND_OF, THING, WHO, GEAR, DEED, VERBS, SITES, NAMES, LANDMARKS${then ? ', PARTS, SMALL, HOW, WHAT' : ', CALLED, GLOSS, noun'} };`)();

const catalogue = new Map();
function add(kind, key, { zh: word, pinyin = '', en: gloss = '', glyph = '', one: classifier = '' }) {
  const id = `${kind}:${key}`;
  const row = { id, kind, word, pinyin, gloss, glyph, classifier };
  if (!word || !Object.values(row).every(value => typeof value === 'string')) throw new Error(`Invalid label: ${id}`);
  // A wreck has the same name for every cargo.
  if (catalogue.has(id) && JSON.stringify(catalogue.get(id)) !== JSON.stringify(row)) throw new Error(`Conflicting labels: ${id}`);
  catalogue.set(id, row);
}
function pair(kind, [zh, en], key = zh) {
  add(kind, key, { zh, en });
}

for (const [kind, table] of [['ground', game.GROUND], ['terrain', game.KIND_OF], ['thing', game.THING]]) {
  for (const [key, noun] of Object.entries(table)) {
    add(kind, key, { ...noun, glyph: noun.glyph ?? noun.zh });
    if (noun.called) pair('called', then ? noun.called : [noun.called.zh, noun.called.en], key);
  }
}
for (const [kind, table] of [['actor', game.WHO], ['gear', game.GEAR], ['deed', game.DEED]]) {
  for (const [key, noun] of Object.entries(table)) add(kind, key, noun);
}
if (then) old(); else now();

// What the game has now: every word that it says is in glosses.js.
function now() {
  for (const [zh, verb] of Object.entries(game.VERBS)) add('verb', zh, { ...verb, glyph: zh });
  for (const [key, site] of Object.entries(game.SITES)) add('site', key, game.noun(site.name));
  for (const [key, house] of Object.entries(game.CALLED)) add('house', key, house);
  for (const zh of game.NAMES) add('name', zh, game.noun(zh));
  for (const [, , name] of game.LANDMARKS) add('landmark', name.zh, name);
  const told = new Set([...catalogue.values()].map(r => r.word));
  for (const zh in game.GLOSS) if (!told.has(zh)) add('word', zh, game.noun(zh));
}

// And what it had when it was reviewed.
function old() {
  for (const part of game.PARTS) add('part', part.zh, part);
  const classifiers = new Set(Object.values(game.WHO).map(actor => actor.one).filter(Boolean));
  for (const noun of Object.values(game.SMALL)) {
    if (noun.en.startsWith('(counts ')) classifiers.add(noun.zh);
    else add('small', noun.zh, noun);
  }
  for (const zh of classifiers) add('classifier', zh, game.SMALL[zh] ?? { zh });
  for (const [zh, { en }] of Object.entries(game.VERBS)) add('verb', zh, { zh, en, glyph: zh });

  // HOUSES has no names of its own. Its signs refer to THING entries.
  for (const [key, site] of Object.entries(game.SITES)) pair('site', site.name, key);
  for (const [kind, names] of [['name', game.NAMES], ['how', game.HOW], ['what', game.WHAT]]) {
    for (const name of names) pair(kind, name);
  }
  for (const [, , zh, en] of game.LANDMARKS) pair('landmark', [zh, en]);

  // Inline labels live inside functions. Read the literals without making a world or a page.
  for (const [file, kind] of [['land.js', 'place'], ['world.js', 'place'], ['tour.js', 'sky']]) {
    for (const [, zh, en] of read(file).matchAll(/\['(\p{Script=Han}+)', '([^']+)'\]/gu)) pair(kind, [zh, en]);
  }
  for (const [, zh, en] of read('ui.js').matchAll(/this\.button\('(\p{Script=Han}+)', '([^']+)'/gu)) {
    add('button', en.replaceAll(' ', '_'), { zh, en, glyph: zh });
  }
  for (const [, zh, en] of page.matchAll(/<b lang="zh">([^<]+)<\/b>([^<]+)/g)) pair('ui', [zh, en]);
}

process.stdout.write(JSON.stringify([...catalogue.values()]) + '\n');
