// Pack the two isolated script scopes and bitmap fonts into one offline page.
import { readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const base = 'b3acb743c30451e0d000e7cc28f18954d46cc6ae';
const read = name => readFileSync(name, 'utf8');
const adapter = read('tools/atlas/view.js');
function edition(ref) {
  const source = name => ref ? execFileSync('git', ['show', `${ref}:${name}`], { encoding: 'utf8', maxBuffer: 32 << 20 }) : read(name);
  const scripts = [...source('index.html').matchAll(/script src="([^"]+)"/g)].map(m => m[1]);
  const game = scripts.filter(f => !['ui.js', 'main.js'].includes(f)).map(source).join('\n');
  return `function(canvas) {\n${game}\n${adapter}\n}`;
}
const html = read('tools/atlas/index.html')
  .replace(/fonts\/(unifont.woff2|fusion8.ttf)/g, path => `data:font/${path.split('.').pop()};base64,${readFileSync(path).toString('base64')}`)
  .replace('/* editions */', () => [edition(base), edition()].join(',\n').replace(/<\/script/gi, '<\\/script'));
writeFileSync('compare.html', html);
