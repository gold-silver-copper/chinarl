// A spike: ten ways to play with no panel at all. The map is the whole screen;
// `ux.html?ux=3#8` plays the third, and `&demo=1` shows it being used.
// It takes the page's functions (main.js) and puts its own in their place.

const ASK = new URLSearchParams(location.search), SET = +(ASK.get('set') ?? 1), N = clamp(+(ASK.get('ux') ?? 1), 1, SET === 2 ? THUMBS.length : 10);
const root = make('div', { id: 'ux', className: SET === 2 ? `th th${N}` : `ux${N}` });
document.body.append(root);
const el = (cls, ...kids) => make('div', { className: cls }, ...kids.filter(k => k !== null && k !== undefined));
const textOf = line => line.zh.map(r => r[0]).join('');
const englishOf = line => line.en.map(r => r[0]).join('');
const kindOf = line => line.from ? (line.zh.length > 1 ? 'speech' : 'quote') : /^你看见/.test(textOf(line)) ? 'sight' : /^你来到/.test(textOf(line)) ? 'arrive' : 'deed';
const long = line => 2600 + 190 * textOf(line).length;
const later = (f, ms) => setTimeout(f, ms);
// (What is being read about waits.)
const gone = (e, ms) => later(() => { if (e.matches('.bubble, .sky') && root.querySelector('.card3')) return gone(e, 1500); e.classList.add('out'); later(() => e.remove(), 500); }, ms);

// ------------------------------------------------------------ fingers

// What a finger (or a mouse) does to something: a tap; a hold, and slides
// after it; or a drag.
function touch(e, h) {
  e.addEventListener('pointerdown', d => {
    if (d.button > 0) return;
    d.stopPropagation();
    let held = false, moved = false;
    const [x0, y0] = [d.clientX, d.clientY];
    const timer = h.hold && later(() => { if (!moved) (held = true, h.hold(x0, y0, e)); }, 380);
    const move = m => {
      const [dx, dy] = [m.clientX - x0, m.clientY - y0];
      if (!moved && !held && Math.hypot(dx, dy) > 9) (moved = true, clearTimeout(timer));
      if (moved || held) h.move?.(m.clientX, m.clientY, dx, dy, held);
    };
    const up = u => {
      clearTimeout(timer);
      removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', up);
      if (touch.two) return;
      if (u.type === 'pointercancel') return;
      if (held || moved) h.end?.(u.clientX, u.clientY, u.clientX - x0, u.clientY - y0, held);
      else h.tap?.(x0, y0, e);
    };
    addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', up);
  });
  return e;
}

// A text whose every character can be tapped.
function words(text, tone = 'plain', noun = null) {
  return [...text].map((c, at) => {
    const s = make('span', { className: `c ${tone}`, textContent: c, lang: 'zh' });
    if (chinese(c)) (s.what = { text, at, tone, noun }, touch(s, { tap: () => D.word?.(s.what, s), hold: (x, y) => D[D.holdWord ? 'holdWord' : 'word'](s.what, s, x, y), move: D.slide && ((x, y) => D.slide(x, y)), end: D.lift && (() => D.lift()) }));
    return s;
  });
}
const wordsIn = line => line.zh.flatMap(r => words(...r));

// All that the dictionary has for a character where it stands, the longest
// word first.
function entries({ text, at, noun }) {
  const found = Dictionary.around(text, at);
  if (noun && !found.some(f => f.zh === noun.zh)) found.unshift({ zh: noun.zh });
  return found.map(({ zh }) => {
    const own = noun?.zh === zh ? noun : SMALL[zh], all = Dictionary.find(zh);
    return { zh, own, pinyin: own?.pinyin ?? all[0]?.pinyin ?? '', en: own?.en ?? (all[0] ? gist(all[0].meanings) : ''), all };
  });
}
const dict = what => el('dict', ...entries(what).map(e => el('entry', el('head', ...words(e.zh, 'gear'), ...(e.own ? [make('i', { textContent: e.pinyin }), make('b', { textContent: e.en })] : [])),
  ...e.all.map(f => make('p', {}, make('i', { textContent: `${f.pinyin} ` }), f.meanings.slice(0, 7).join(' · '))))));

// ------------------------------------------------------------ places on the map

const scale = () => dot / devicePixelRatio;
const spotOf = (x, y) => [((x + 0.5) * TILE - scene.view[0]) * scale(), ((y + 0.5) * TILE - scene.view[1]) * scale()];
const pins = new Set();
// Keeps an element over a tile, or over someone, wherever they go.
function pin(e, at, { up = 20, side = 0, keep = 8 } = {}) { pins.add({ e, at, up, side, keep }); root.append(e); return e; }
function place() {
  for (const p of pins) {
    if (!p.e.isConnected) { pins.delete(p); continue; }
    const [x, y] = spotOf(...(Array.isArray(p.at) ? p.at : [p.at.x, p.at.y])), w = p.e.offsetWidth, h = p.e.offsetHeight;
    const top = p.up === null ? y - h / 2 : y - h - p.up < p.keep ? y + Math.abs(p.up) : y - h - p.up;
    p.e.style.translate = `${clamp(Math.round(x + p.side - w / 2), p.keep, Math.max(innerWidth - w - p.keep, p.keep))}px ${clamp(Math.round(top), p.keep, Math.max(innerHeight - h - p.keep, p.keep))}px`;
  }
}
// What is about me that can be named, foes first and then the nearest.
function about(far = 7) {
  const { me } = world, best = new Map();
  for (let y = me.y - far - 3; y <= me.y + far + 3; y++) for (let x = me.x - far; x <= me.x + far; x++) {
    if (!world.sees(x, y) || (x === me.x && y === me.y)) continue;
    const [px, py] = spotOf(x, y), one = world.standing(x, y);
    if (px < 14 || px > innerWidth - 14 || py < 40 || py > innerHeight - 60 || (!one && (!world.tile(x, y).thing || world.roof(x, y)))) continue;
    const what = world.seen(x, y), rank = Math.hypot(x - me.x, y - me.y) + (one ? (hostile(one.who) ? -99 : -4) : 0);
    if (what && !(best.get(what.noun.zh)?.rank <= rank)) best.set(what.noun.zh, { x, y, what, one, rank });
  }
  return [...best.values()].sort((a, b) => a.rank - b.rank);
}
const speaker = line => world.actors.filter(a => WHO[a.who] === line.zh[0][2]).sort((a, b) => Math.hypot(a.x - world.me.x, a.y - world.me.y) - Math.hypot(b.x - world.me.x, b.y - world.me.y))[0] ?? world.me;
const lives = () => el('lives', ...Array.from({ length: MY_LIFE }, (_, i) => make('span', { textContent: '命', lang: 'zh', className: i < world.me.life ? '' : 'lost' })));
const gear = () => el('gears', ...Object.values(GEAR).map(g => el('g', ...words(g.zh, 'gear', g), make('small', { textContent: g.en }))));
const history = n => el('past', ...world.log.slice(-n).map(l => el('line', el('zh', ...wordsIn(l)), make('small', { textContent: `${l.from ?? ''} ${englishOf(l)}` }))));
const button = (zh, en, f) => touch(el('btn', make('span', { textContent: zh, lang: 'zh' }), en && make('small', { textContent: en })), { tap: f });
const openMap = () => atlas.toggle();

// ------------------------------------------------------------ the ten

const DESIGNS = [
  { // 1. What is said is said where it is said.
    say(line, kind) {
      if (kind === 'arrive') return;
      if (kind === 'quote') { root.querySelector('.sky')?.remove(); const s = el('sky', el('zh', ...wordsIn(line)), make('small', { textContent: line.from }), make('p', { textContent: englishOf(line) })); root.append(s); gone(s, long(line) + 2500); }
      if (kind === 'speech') { root.querySelector('.bubble')?.remove(); const b = el('bubble', el('zh', ...words(line.zh.slice(2).map(r => r[0]).join(''))), make('small', { textContent: line.from }), make('p', { textContent: englishOf(line).replace(/^[^:]*: /, '') })); pin(b, speaker(line), { up: 26 }); gone(b, long(line) + 3000); }
      if (kind === 'sight') { const a = about().find(t => t.one && textOf(line).includes(t.what.noun.zh)); if (a) gone(pin(el('tag', ...words(a.what.noun.zh, a.what.tone, a.what.noun), make('small', { textContent: a.what.noun.en })), a.one, { up: 16 }), 2600); }
      if (kind === 'deed') gone(pin(el('hit', ...wordsIn(line)), [world.me.x, world.me.y - 1], { up: 22 }), 1100);
    },
    place(zh, en) { root.querySelector('.land')?.remove(); const p = el('land', el('zh', ...words(zh)), make('small', { textContent: en })); root.append(p); gone(p, 3200); },
    life() { root.querySelector('.over')?.remove(); gone(pin(el('over', lives()), world.me, { up: -30 }), 1800); },
    tap(x, y) { if (x === world.me.x && y === world.me.y) { this.shut(); pin(el('self pop', lives(), gear(), el('row', button('图', 'map', openMap), button('记', 'said', () => { this.shut(); root.append(el('pop full', history(12))); }), button('看', 'watch', () => begin(!!tour)))), world.me, { up: 26 }); return true; } },
    look(what, x, y) { this.shut(); root.querySelector('.bubble')?.remove(); pin(el('pop', dict({ text: what.noun.zh, at: 0, noun: what.noun, tone: what.tone })), [x, y], { up: 20 }); },
    word(what, s) { const p = el('pop', dict(what)), box = s.getBoundingClientRect(); this.shut(); root.append(p); p.style.translate = `8px ${box.bottom + 8 + p.offsetHeight > innerHeight ? Math.max(box.top - p.offsetHeight - 8, 8) : box.bottom + 8}px`; },
    async demo(t) {
      await t.cap('The name of a place is written across it when I arrive.'); await t.wait(2200);
      await t.walk(4, 0, 'Tap to walk. Creatures wear their names for a moment.');
      await t.meet('People speak above their own heads.');
      await t.tap('.bubble .c:nth-child(3)', 'Tap a word in the bubble: its dictionary opens beside it.'); await t.wait(1800); await t.close();
      await t.look('Hold any tile, and it answers where it stands.');
      await t.tapMe('Tap myself for health, gear, the map and what was said.'); await t.wait(1800);
      await t.tap('.self .btn:nth-child(2)', 'What was said, all of it.'); await t.wait(1600); await t.close();
      await t.fight('Blows are written over the fight, and health shows only when it changes.');
    },
  },
  { // 2. A poem on a painting: upright columns, and a red seal for who wrote it.
    past: [], at: 0,
    say(line, kind) { if (kind === 'sight' || kind === 'deed') { root.querySelector('.note')?.remove(); const n = el('note', ...wordsIn(line)); root.append(n); return gone(n, 1900); } if (kind === 'arrive') return; this.past.push(line); this.at = this.past.length - 1; this.write(); },
    write() {
      root.querySelector('.poem')?.remove();
      const line = this.past[this.at]; if (!line) return;
      const seal = touch(el('seal', make('span', { textContent: (line.from ?? '記').replace(/[《》]/g, '').slice(0, 2), lang: 'zh' })), { tap: () => poem.classList.toggle('english') });
      const poem = el('poem', el('col', ...line.zh.flatMap(([t, tone, noun]) => t.split(/(?<=[，。！？；])/).flatMap(part => [...words(part, tone, noun), ...(/[，。！？；]$/.test(part) ? [make('br')] : [])]))), seal, make('p', { textContent: `${englishOf(line)} ${line.from ?? ''}` }));
      touch(poem, { end: (x, y, dx) => { if (Math.abs(dx) > 40) (this.at = clamp(this.at + (dx > 0 ? -1 : 1), 0, this.past.length - 1), this.write()); } });
      root.append(poem);
    },
    init() { this.past = []; root.append(this.title = touch(el('title'), { tap: () => { const o = root.querySelector('.slip'); this.shut(); o || root.append(el('slip pop', lives(), gear(), el('row', button('图', 'map', openMap), button('看', 'watch', () => begin(!!tour))))); } })); },
    place(zh) { this.title.replaceChildren(make('span', { textContent: zh, lang: 'zh' })); },
    life(n) { this.title.style.setProperty('--hurt', 1 - n / MY_LIFE); },
    look(what) { this.shut(); root.append(el('slip pop', dict({ text: what.noun.zh, at: 0, noun: what.noun }))); },
    word(what) { this.shut(); root.append(el('slip pop', dict(what))); },
    async demo(t) {
      await t.cap('Text runs down the scene, as on an old painting. The seal is who wrote it.'); await t.wait(2600);
      await t.tap('.seal', 'Tap the seal for the English.'); await t.wait(2200);
      await t.meet('What people say is inscribed too.'); await t.wait(1200);
      await t.drag('.poem .seal', 90, 0, 'Brush the columns aside for what was said before.'); await t.wait(1600);
      await t.tap('.poem .c:nth-child(4)', 'Tap a character for a slip of the dictionary.'); await t.wait(2000); await t.close();
      await t.look('Hold a tile: the same slip.');
      await t.tap('.title', 'The plaque is the place; it holds health, gear and the map.'); await t.wait(2000); await t.close();
      await t.fight('In a fight the plaque reddens as I am hurt.');
    },
  },
  { // 3. One tool: a glass that reads whatever is under it.
    say(line, kind) { if (kind === 'arrive') return; const s = el(`tick ${kind}`, el('zh', ...wordsIn(line)), kind === 'speech' || kind === 'quote' ? make('small', { textContent: `${englishOf(line)} ${line.from}` }) : null); this.line?.remove(); this.line = s; root.append(s); gone(s, long(line) + 2000); },
    place(zh, en) { this.where = [zh, en]; },
    glass(x, y) {
      root.querySelector('.held')?.remove();
      const g = this.lens ??= el('lens'); root.append(g);
      const s = document.elementsFromPoint(x, y).find(e => e.what), [tx, ty] = tileAt({ clientX: x, clientY: y }), mine = !s && tx === world.me.x && ty === world.me.y, seen = !s && !mine && world.seen(tx, ty);
      const what = s ? s.what : seen ? { text: seen.noun.zh, at: 0, noun: seen.noun } : null, all = what ? entries(what) : [];
      const key = mine ? 'me' : what ? `${what.text}${what.at}` : '';
      g.style.translate = `${clamp(x - 92, 4, innerWidth - 188)}px ${y - 214 < 4 ? y + 44 : y - 214}px`;
      if (key === this.key) return;
      this.key = key; this.what = what;
      g.replaceChildren(...(mine ? [make('b', { textContent: '我', lang: 'zh' }), lives(), make('small', { textContent: this.where?.[1] ?? '' })] : what ? [make('b', { textContent: s ? all[0].zh : seen.glyph ?? seen.noun.zh, lang: 'zh', className: all[0].zh.length > 2 ? 'long' : '' }), make('i', { textContent: all[0].pinyin }), make('span', { textContent: all[0].en.slice(0, 40) }), make('small', { textContent: all.slice(1, 5).map(e => e.zh).join(' › ') })] : [make('b', { textContent: '？' })]));
    },
    look(what, x, y, px, py) { this.glass(px, py); }, slide(x, y) { this.glass(x, y); }, holdWord(what, s, x, y) { this.glass(x, y); },
    lift() { const { what, key } = this; this.lens?.remove(); this.key = null; if (key === 'me') root.append(el('held pop', lives(), gear(), el('row', button('图', 'map', openMap), button('记', 'said', () => { this.shut(); root.append(el('held pop', history(12))); }), button('看', 'watch', () => begin(!!tour))))); else if (what) root.append(el('held pop', dict(what))); },
    word(what) { this.what = what; this.key = 'w'; this.lift(); },
    async demo(t) {
      await t.cap('An empty screen. There is one tool.'); await t.wait(1300);
      await t.scrub([[-3, 0], [-1, 1], [1, 1], [3, 0], [3, -2]], 'Hold and slide: a glass over my finger reads each thing it passes.');
      await t.wait(1600); await t.close();
      await t.meet('One line of text, at the top.');
      await t.slideOver('.tick .c', 'The same glass reads text: longest word first, the shorter under it.'); await t.wait(1900); await t.close();
      await t.scrub([[2, 0], [1, 0], [0, 0]], 'Over myself it reads me. Let go, and it stays open.'); await t.wait(2000); await t.close();
      await t.fight('Tap still walks and strikes.');
    },
  },
  { // 4. Subtitles, and title cards.
    past: [], at: 0, mode: 0,
    init() { root.append(this.sub = el('sub'), this.bars = el('bars')); this.past = []; },
    say(line, kind) { if (kind === 'arrive') return; if (kind === 'sight' && now - (this.when ?? -9) < 5) return; if (line.from) this.when = now; this.past.push(line); this.at = this.past.length - 1; this.show(); clearTimeout(this.t); this.t = later(() => this.sub.replaceChildren(), long(line) + 3500); },
    show() {
      const line = this.past[this.at]; if (!line) return;
      const zh = this.mode === 1 ? el('zh ruby', ...line.zh.flatMap(([t, tone, noun]) => Dictionary.cut(t).map(w => { const r = el('r', make('i', { textContent: chinese(w) ? entry(w).pinyin : '' })); r.append(el('w', ...words(w, tone, noun?.zh === w ? noun : null))); return r; }))) : this.mode === 2 ? el('en', englishOf(line)) : el('zh', ...wordsIn(line));
      this.sub.replaceChildren(zh, make('small', { textContent: line.from ?? '' }));
      if (!this.sub.wired) { this.sub.wired = true; touch(this.sub, { tap: () => this.turn(), end: (x, y, dx) => { if (Math.abs(dx) > 40) (this.at = clamp(this.at + (dx > 0 ? -1 : 1), 0, this.past.length - 1), clearTimeout(this.t), this.show()); } }); }
    },
    turn() { this.mode = (this.mode + 1) % 3; clearTimeout(this.t); this.show(); },
    word() { this.turn(); },
    holdWord(what) { this.shut(); root.append(el('card4 pop', dict(what))); },
    place(zh, en) { this.bars.classList.add('on'); const c = el('name', el('zh', ...words(zh)), make('small', { textContent: en })); root.append(c); gone(c, 2300); later(() => this.bars.classList.remove('on'), 2400); },
    life(n) { root.style.setProperty('--hurt', 1 - n / MY_LIFE); },
    look(what) { this.holdWord({ text: what.noun.zh, at: 0, noun: what.noun }); },
    swipe(dy, y0) { if (dy > 60 && y0 < 140) { this.shut(); const [zh, en] = world.place(), [hz, he] = hour(turning(world)); root.append(el('pause pop', el('zh', ...words(zh)), make('small', { textContent: `${en} · ${he}` }), lives(), gear(), el('row', button('图', 'map', openMap), button('看', 'watch', () => begin(!!tour))), history(4))); return true; } },
    async demo(t) {
      await t.cap('Arriving is a title card between two black bars.'); await t.wait(2600);
      await t.meet('Then subtitles, and nothing else at all.'); await t.wait(700);
      await t.tap('.sub small', 'Tap them once: how it sounds.'); await t.wait(2000);
      await t.tap('.sub small', 'Again: the English.'); await t.wait(2000); await t.tap('.sub small', 'And back.'); await t.wait(500);
      await t.drag('.sub small', 100, 0, 'Swipe them to go back a line.'); await t.wait(1600);
      await t.hold('.sub .c', 'Hold a character: the dictionary, as a card.'); await t.wait(2000); await t.close();
      await t.dragAt(195, 60, 0, 190, 'Pull down from the top to pause: health, gear, map, log.'); await t.wait(2200); await t.close();
      await t.fight('Hurt, the picture closes in red.');
    },
  },
  { // 5. Circles: what is said goes round me, what can be done goes round a tile.
    say(line, kind) {
      if (kind === 'arrive' || (kind === 'sight' && root.querySelector('.orbit.told'))) return;
      root.querySelector('.orbit')?.remove();
      const cs = wordsIn(line), rings = cs.length > 24 ? [cs.slice(0, 20), cs.slice(20)] : [cs], o = el(`orbit ${line.from ? 'told' : ''}`);
      rings.forEach((ring, k) => ring.forEach((c, i) => { const r = 104 + k * 44, step = Math.min(TURN / ring.length, 34 / r), a = -Math.PI / 2 + (i - (ring.length - 1) / 2) * step; c.style.translate = `${Math.round(Math.cos(a) * r - 16)}px ${Math.round(Math.sin(a) * r - 16)}px`; c.style.animationDelay = `${i * 45}ms`; o.append(c); }));
      if (line.from) o.append(make('p', { textContent: `${englishOf(line)} ${line.from}` }));
      pin(o, world.me, { up: null, keep: -999 }); gone(o, line.from ? long(line) + 3000 : 1700);
    },
    place(zh, en) { const p = el('land', el('zh', ...words(zh)), make('small', { textContent: en })); root.append(p); gone(p, 2400); },
    ring(at, list, heart) { this.shut(); const r = el('ring pop', heart); this.picks = list.map(([zh, en, f], i) => { const a = -Math.PI / 2 + i * TURN / list.length, b = touch(el('pick', make('span', { textContent: zh, lang: 'zh' }), make('small', { textContent: en })), { tap: () => (this.shut(), f()) }); b.style.translate = `${Math.cos(a) * 82 - 28}px ${Math.sin(a) * 82 - 28}px`; b.run = f; r.append(b); return b; }); pin(r, at, { up: null, keep: 100 }); },
    tap(x, y) { if (x === world.me.x && y === world.me.y) { this.ring(world.me, [['命', `${world.me.life}/${MY_LIFE}`, () => root.append(el('mid pop', lives()))], ['物', 'gear', () => root.append(el('mid pop', gear()))], ['记', 'said', () => root.append(el('mid pop', history(10)))], ['图', 'map', openMap], ['看', 'watch', () => begin(!!tour)]]); return true; } },
    look(what, x, y) {
      const foe = what.tone === 'foe', read = () => root.append(el('mid pop', dict({ text: what.noun.zh, at: 0, noun: what.noun })));
      this.ring([x, y], [[foe ? '打' : '去', foe ? 'strike' : 'go', () => send([x, y])], ['读', 'read', read], ['停', 'leave', () => {}]], el('heart', make('b', { textContent: what.glyph ?? what.noun.zh, lang: 'zh' }), make('small', { textContent: `${what.noun.pinyin} ${what.noun.en}` })));
    },
    slide(x, y) { this.over = this.picks?.find(p => { const b = p.getBoundingClientRect(); return x > b.left && x < b.right && y > b.top && y < b.bottom; }); for (const p of this.picks ?? []) p.classList.toggle('on', p === this.over); },
    lift() { const f = this.over?.run; this.over = null; if (f) (this.shut(), f()); },
    word(what) { this.shut(); root.append(el('mid pop', dict(what))); },
    async demo(t) {
      await t.cap('Everything here is a circle.'); await t.wait(1200);
      await t.meet('What is said goes round me.');
      await t.tap('.orbit .c:nth-child(5)', 'Tap a character on its way round.'); await t.wait(1900); await t.close();
      await t.holdSlide(2, 0, 0, 82, 'Hold a tile: what can be done opens round it. Slide to a verb and let go.', 1); await t.wait(1900); await t.close();
      await t.holdSlide(3, 0, 0, -82, 'One stroke: hold, up, go.', 0); await t.wait(1500);
      await t.tapMe('Tap myself for my own ring.'); await t.wait(900);
      await t.tap('.pick:nth-child(3)', 'What was said.'); await t.wait(1700); await t.close();
      await t.fight('And a foe is struck with a tap.');
    },
  },
  { // 6. The world glosses itself, for as long as I ask it to.
    init() {
      root.append(this.eye = touch(el('eye', make('span', { textContent: '译', lang: 'zh' })), { tap: () => this.show(!this.on), hold: () => this.show(true), end: (x, y, dx, dy, held) => held && this.show(false) }),
        this.gl = el('gloss'), this.corner = touch(el('corner'), { tap: () => { this.shut(); root.append(el('mid pop', lives(), gear(), el('row', button('图', 'map', openMap), button('看', 'watch', () => begin(!!tour))), history(6))); } }));
    },
    show(on) { this.on = on; this.eye.classList.toggle('on', on); root.classList.toggle('lit6', on); this.label(); },
    label() { for (const l of root.querySelectorAll('.label')) l.remove(); if (this.on) for (const t of about(8).slice(0, 15)) pin(touch(el(`label ${t.what.tone}`, make('i', { textContent: t.what.noun.pinyin }), make('small', { textContent: t.what.noun.en })), { tap: () => this.look(t.what) }), t.one ?? [t.x, t.y], { up: -13, keep: 2 }); place();
      // (One that would lie on another, or on what is said, is left out.)
      const taken = [this.gl, this.corner, this.eye].map(e => e.getBoundingClientRect());
      for (const l of root.querySelectorAll('.label')) { const b = l.getBoundingClientRect(); if (taken.some(t => t.width && b.left < t.right && t.left < b.right && b.top < t.bottom && t.top < b.bottom)) l.remove(); else taken.push(b); }
      this.turned = world.turn; },
    each() { if (this.on && this.turned !== world.turn) this.label(); },
    say(line, kind) {
      if (kind === 'arrive' || (kind === 'sight' && this.gl.children.length)) return;
      const cut = line.zh.flatMap(([t, tone, noun]) => noun ? [[t, tone, noun]] : Dictionary.cut(t).map(w => [w, tone]));
      this.gl.replaceChildren(...cut.map(([w, tone, noun]) => { const e = chinese(w) ? entry(w, noun) : { pinyin: '', en: '' }; return el('g6', make('i', { textContent: e.pinyin }), el('w', ...words(w, tone, noun)), make('small', { textContent: e.en.replace(/\(.*?\)/g, '').slice(0, 22) })); }), ...(line.from ? [make('p', { textContent: `${englishOf(line)} ${line.from}` })] : []));
      clearTimeout(this.t); this.t = later(() => this.gl.replaceChildren(), long(line) + 5000);
    },
    place(zh, en) { this.corner.replaceChildren(make('span', { textContent: zh, lang: 'zh' }), make('small', { textContent: en })); },
    life(n) { this.corner.style.setProperty('--left', `${n / MY_LIFE * 100}%`); },
    look(what) { this.shut(); root.append(el('mid pop', dict({ text: what.noun.zh, at: 0, noun: what.noun }))); },
    word(what) { this.shut(); root.append(el('mid pop', dict(what))); },
    async demo(t) {
      await t.cap('The scene, untouched.'); await t.wait(1200);
      await t.hold('.eye', 'Hold 译: everything in sight says its sound and meaning. Let go, and it is Chinese again.', 2600); await t.wait(500);
      await t.tap('.eye', 'Or tap to leave it on, and walk with it.'); await t.walk(5, 0, 'It follows as I go.'); await t.tap('.eye', 'Off.');
      await t.meet('Speech is Chinese too…'); await t.wait(500);
      await t.hold('.eye', '…until I hold 译, and it is glossed word under word.', 3200);
      await t.tap('.g6:nth-child(3) .c', 'Tap a word for all of it.'); await t.wait(1900); await t.close();
      await t.tap('.corner', 'The corner is the place; its underline is my health.'); await t.wait(1900); await t.close();
      await t.fight('In a fight the underline shortens.');
    },
  },
  { // 7. What I notice is dealt to me.
    hand: [],
    init() { this.hand = []; root.append(this.fan = el('fan'), touch(el('mine', make('b', { textContent: '我', lang: 'zh' }), this.pips = el('pips')), { tap: () => { this.shut(); root.append(el('mid pop', lives(), gear(), el('row', button('图', 'map', openMap), button('记', 'said', () => { this.shut(); root.append(el('mid pop', history(12))); }), button('看', 'watch', () => begin(!!tour))))); } })); },
    deal(card) { this.hand = [...this.hand.filter(c => c.key !== card.key), card].slice(-5); this.lay(); },
    lay() { this.fan.replaceChildren(...this.hand.map((c, i, all) => { const e = touch(el(`mini ${c.tone}`, make('b', { textContent: c.face, lang: 'zh' })), { tap: () => this.open(c), end: (x, y, dx, dy) => { if (dy < -30) this.open(c); else if (dy > 20) (this.hand = this.hand.filter(k => k !== c), this.lay()); } }); e.style.rotate = `${(i - (all.length - 1) / 2) * 5}deg`; return e; })); },
    open(c) {
      this.shut();
      if (c.line) return void root.append(el('big saying pop', el('zh', ...wordsIn(c.line)), make('small', { textContent: c.line.from }), make('p', { textContent: englishOf(c.line) })));
      const [e] = entries({ text: c.noun.zh, at: 0, noun: c.noun }), big = touch(el('big pop', el('face', make('b', { textContent: c.noun.zh, lang: 'zh' })), el('back', make('i', { textContent: e.pinyin }), make('b', { textContent: e.en }), dict({ text: c.noun.zh, at: 0, noun: c.noun }))), { tap: () => big.classList.toggle('flipped'), end: (x, y, dx) => { if (Math.abs(dx) > 50 && c.noun.zh.length > 1) this.split(c); } });
      root.append(big);
    },
    split(c) { this.shut(); root.append(el('table pop', ...[...c.noun.zh].map(z => { const e = entries({ text: z, at: 0 })[0]; return el('part', make('b', { textContent: z, lang: 'zh' }), make('i', { textContent: e.pinyin }), make('small', { textContent: e.en })); }))); },
    say(line, kind) {
      if (kind === 'sight') { const run = line.zh.find(r => r[2]); if (run) this.deal({ key: run[0], face: run[2].glyph ?? run[0][0], noun: run[2], tone: run[1] }); }
      else if (line.from) { this.deal({ key: line.from + textOf(line), face: '言', line, tone: 'say' }); root.querySelector('.fly')?.remove(); const f = el('fly', ...wordsIn(line)); root.append(f); gone(f, long(line)); }
      else if (kind === 'deed') { const f = el('fly small', ...wordsIn(line)); root.querySelector('.fly.small')?.remove(); root.append(f); gone(f, 1200); }
    },
    place(zh, en) { const p = el('land', el('zh', ...words(zh)), make('small', { textContent: en })); root.append(p); gone(p, 2400); },
    life(n) { this.pips.replaceChildren(...Array.from({ length: MY_LIFE }, (_, i) => make('s', { className: i < n ? '' : 'lost' }))); },
    look(what) { const c = { key: what.noun.zh, face: what.glyph ?? what.noun.zh[0], noun: what.noun, tone: what.tone }; this.deal(c); this.open(c); },
    word(what) { this.shut(); root.append(el('mid pop', dict(what))); },
    async demo(t) {
      await t.walk(5, 0, 'What I notice on the way is dealt into my hand.');
      await t.tap('.mini:last-child', 'Tap a card to raise it.'); await t.wait(1000);
      await t.tap('.big', 'Turn it over: sound, meaning, dictionary.'); await t.wait(1900); await t.close();
      await t.tap('.mini.friend', 'Another…'); await t.wait(600); await t.drag('.big', 110, 0, '…and pull a word apart into its characters.'); await t.wait(1900); await t.close();
      await t.meet('A saying is a card too, to keep.'); await t.tap('.mini.say', 'Read it again whenever I like.'); await t.wait(2000); await t.close();
      await t.drag('.mini', 0, 60, 'Flick one down to throw it away.'); await t.wait(700);
      await t.tap('.mine', 'My own card: health in pips, gear, map.'); await t.wait(1700); await t.close();
      await t.fight('Pips go as I am hurt.');
    },
  },
  { // 8. Nothing on the screen; four things just off it.
    init() {
      const pull = (side, make_) => { const e = touch(el(`edge ${side}`, el('tab')), { tap: () => this.open(side, make_), move: () => {}, end: () => this.open(side, make_) }); root.append(e); return e; };
      this.edges = { right: pull('right', () => [history(14)]), left: pull('left', () => [this.last ? dict(this.last) : el('zh', ...words('还没查过'))]), top: pull('top', () => { const [zh, en] = world.place(), [hz, he] = hour(turning(world)); return [el('zh', ...words(zh), ...words(`　${hz}`)), make('small', { textContent: `${en} · ${he}` }), lives(), gear()]; }), bottom: pull('bottom', () => [el('row', button('图', 'map', () => (this.shut(), openMap())), button('看', 'watch', () => begin(!!tour)), button('新', 'new world', () => anew()))]) };
    },
    open(side, fill) { this.shut(); root.append(el(`drawer ${side} pop`, ...fill())); this.edges[side].classList.remove('news'); },
    say(line, kind) { if (kind === 'arrive') return; const e = this.edges.right; e.classList.remove('news'); void e.offsetWidth; e.classList.add('news'); if (line.from) { root.querySelector('.peek')?.remove(); const p = touch(el('peek', ...wordsIn(line)), { end: () => this.open('right', () => [history(14)]) }); root.append(p); gone(p, long(line)); } },
    place() { const e = this.edges.top; e.classList.remove('news'); void e.offsetWidth; e.classList.add('news'); },
    life(n) { root.style.setProperty('--hurt', 1 - n / MY_LIFE); },
    look(what) { this.last = { text: what.noun.zh, at: 0, noun: what.noun }; this.open('left', () => [dict(this.last)]); },
    word(what) { this.last = what; this.open('left', () => [dict(what)]); },
    async demo(t) {
      await t.cap('Nothing but the land. An edge glows when it has something.'); await t.wait(1600);
      await t.drag('.edge.top', 0, 120, 'Top: where and when I am, and how I am.'); await t.wait(1900); await t.close();
      await t.meet('Speech slips in down the right side.'); await t.wait(900);
      await t.drag('.edge.right', -140, 0, 'Pull that edge for the whole story, with English.'); await t.wait(2200); await t.close();
      await t.look('Hold a tile: the dictionary comes in from the left…');
      await t.drag('.edge.left', 140, 0, '…and pulling the left edge brings the last word back.'); await t.wait(1600); await t.close();
      await t.drag('.edge.bottom', 0, -90, 'Bottom: the map, and other worlds.'); await t.wait(1300);
      await t.tap('.drawer .btn', 'The map.'); await t.wait(1500); await t.close();
      await t.fight('Hurt, all four edges redden.');
    },
  },
  { // 9. The next thing to do, under one thumb.
    init() { this.k = null; root.append(this.top = el('toasts'), this.row = el('chips')); },
    say(line, kind) {
      if (kind === 'arrive') return;
      const t = touch(el(`toast ${kind}`, el('zh', ...wordsIn(line)), make('small', { textContent: line.from ?? '' }), make('p', { textContent: englishOf(line) })), { tap: () => t.classList.toggle('open'), move: (x, y, dx) => t.style.translate = `${dx}px 0`, end: (x, y, dx) => Math.abs(dx) > 70 ? t.remove() : t.style.translate = '' });
      if (kind !== 'speech' && kind !== 'quote') for (const o of this.top.querySelectorAll('.sight, .deed')) o.remove();
      this.top.prepend(t); while (this.top.children.length > 2) this.top.lastChild.remove(); gone(t, long(line) + (line.from ? 6000 : 0));
    },
    place(zh, en) { this.say({ zh: [[zh, 'place']], en: [[en, 'place']] }, 'where'); },
    chips() {
      const near = about(7), chip = (verb, noun, en, f, tone = '') => { const c = touch(el(`chip ${tone}`, el('zh', make('b', { textContent: verb }), make('span', { textContent: noun })), make('small', { textContent: en })), { tap: f }); c.lang = 'zh'; return c; };
      const foes = near.filter(t => t.what.tone === 'foe').slice(0, 2), folk = near.filter(t => t.one && t.what.tone !== 'foe' && QUOTES.people[t.one.who] && !t.one.greeted).slice(0, 2), things = near.filter(t => !t.one).slice(0, 3), beasts = near.filter(t => t.one && t.what.tone !== 'foe' && !QUOTES.people[t.one.who]).slice(0, 1);
      this.row.replaceChildren(...foes.map(t => chip('打', t.what.noun.zh, `strike the ${t.what.noun.en}`, () => send([t.x, t.y]), 'foe')), ...folk.map(t => chip('问', t.what.noun.zh, `talk to the ${t.what.noun.en}`, () => send([t.one.x, t.one.y]), 'friend')), ...[...beasts, ...things].map(t => chip('看', t.what.noun.zh, `look at the ${t.what.noun.en}`, () => this.look(t.what))), chip('我', `${world.me.life}`, 'me', () => { this.shut(); root.append(el('mid pop', lives(), gear(), el('row', button('图', 'map', openMap), button('记', 'said', () => { this.shut(); root.append(el('mid pop', history(12))); }), button('看', 'watch', () => begin(!!tour))))); }, 'me9'));
    },
    each() { const k = `${world.turn} ${world.me.life}`; if (k !== this.k) (this.k = k, this.chips()); },
    look(what) { this.shut(); root.append(el('mid pop', dict({ text: what.noun.zh, at: 0, noun: what.noun }))); },
    word(what) { this.look({ noun: { zh: what.text } }); root.lastChild.replaceChildren(dict(what)); },
    async demo(t) {
      await t.cap('A row of things I could do now, each a verb and a noun.'); await t.wait(1900);
      await t.tap('.chip.friend', '问 someone: I walk over by myself and hear them out.'); await t.wait(2600);
      await t.tap('.chip.friend', 'Next.'); await t.wait(2800);
      await t.tap('.toast .c:nth-child(5)', 'Tap a word in a message.'); await t.wait(1800); await t.close();
      await t.drag('.toast', 130, 0, 'Brush a message away.'); await t.wait(500);
      await t.tap('.chip:not(.friend):not(.foe)', '看 something: read about it.'); await t.wait(1800); await t.close();
      await t.walk(4, 0, 'Tapping the land still walks, and the row changes with it.');
      await t.fight('A foe: 打 comes first.', '.chip.foe');
      await t.tap('.chip.me9', '我 is always at the end: health, gear, map, and…'); await t.wait(1500);
      await t.tap('.mid .btn:nth-child(2)', '记: all that was said.'); await t.wait(1600); await t.close();
    },
  },
  { // 10. The interface is a sentence, and its words are the controls.
    verb: 0, n: 0,
    VERBS: [['看见', 'see'], ['走向', 'walk to'], ['打', 'strike']],
    init() { [this.k, this.verb, this.n] = [null, 0, 0]; root.append(el('foot10', this.past = el('before'), this.bar = el('sentence'))); touch(this.bar, { end: (x, y, dx, dy) => { if (dy < -30) (this.shut(), root.append(el('mid pop', history(12)))); } }); },
    things() { return about(7); },
    write() {
      const all = this.things(), t = this.t = all[this.n % Math.max(all.length, 1)], [where, en] = world.place(), foe = t?.what.tone === 'foe';
      if (foe && this.auto !== world.turn) (this.verb = 2, this.auto = world.turn); else if (!foe && this.verb === 2) this.verb = 0;
      const [verb, does] = this.VERBS[this.verb], w = (cls, text, tap, hold) => { const e = touch(el(`w10 ${cls}`, make('span', { textContent: text, lang: 'zh' })), { tap, hold: hold ?? tap }); return e; };
      const one = t?.what.noun.one ?? '', who = w('me10', '我', () => { this.shut(); root.append(el('mid pop', lives(), gear())); });
      who.style.setProperty('--left', `${world.me.life / MY_LIFE * 100}%`);
      this.bar.replaceChildren(who, make('span', { textContent: '在', lang: 'zh' }), w('place', where, openMap, () => this.word({ text: where, at: 0 })), make('span', { textContent: '，', lang: 'zh' }), ...(t ? [w('deed', verb, () => { this.verb = (this.verb + 1) % (foe ? 3 : 2); this.auto = world.turn; this.write(); }), make('span', { textContent: one ? `一${one}` : '', lang: 'zh' }), w(`noun ${t.what.tone}`, t.what.noun.zh, () => this.act(), () => this.look(t.what)), touch(el('w10 next', make('span', { textContent: '…。' })), { tap: () => { this.n++; this.verb = 0; this.write(); } })] : [make('span', { textContent: '。', lang: 'zh' })]), make('small', { textContent: `I am at ${en}${t ? `, and ${does} ${/^[aeiou]/.test(t.what.noun.en) ? 'an' : 'a'} ${t.what.noun.en}` : ''}.` }));
      this.mark?.remove(); if (t) this.mark = pin(el(`mark ${t.what.tone}`), t.one ?? [t.x, t.y], { up: null, keep: -99 });
    },
    act() { const { t } = this; this.verb === 0 ? this.look(t.what) : send(t.one ? [t.one.x, t.one.y] : [t.x, t.y]); },
    each() { const k = `${world.turn} ${world.me.life}`; if (k !== this.k) { if (this.t && this.k?.split(' ')[0] !== `${world.turn}`) this.n = 0; this.k = k; this.write(); } },
    say(line, kind) { if (kind === 'arrive' || kind === 'sight') return; this.past.replaceChildren(el('zh', ...wordsIn(line)), make('small', { textContent: `${englishOf(line)} ${line.from ?? ''}` })); clearTimeout(this.o); this.o = later(() => this.past.replaceChildren(), long(line) + (line.from ? 3500 : -900)); },
    look(what) { this.shut(); root.append(el('mid pop', dict({ text: what.noun.zh, at: 0, noun: what.noun }))); },
    word(what) { this.shut(); root.append(el('mid pop', dict(what))); },
    async demo(t) {
      await t.cap('One sentence, always true: I am here, and I see this.'); await t.wait(2400);
      await t.tap('.w10.next', '… asks for the next thing I could see.'); await t.wait(1000); await t.tap('.w10.next', 'And the next: a ring marks it.'); await t.wait(1000);
      await t.tap('.w10.noun', '看见 + noun: I look at it, and it is explained.'); await t.wait(1800); await t.close();
      await t.tap('.w10.deed', 'Tap the verb, and the sentence changes: 走向, walk to.'); await t.wait(1100);
      await t.tap('.w10.noun', 'Say it, and it is done.'); await t.wait(2300);
      await t.meet('People answer in the line above.'); await t.wait(700);
      await t.tap('.before .c:nth-child(5)', 'Their words open too.'); await t.wait(1700); await t.close();
      await t.tap('.me10', '我 is my health and gear (it drains as I am hurt).'); await t.wait(1600); await t.close();
      await t.tap('.w10.place', 'The place is the map.'); await t.wait(1500); await t.close();
      await t.drag('.sentence small', 0, -70, 'Swipe the sentence up for all the ones before.'); await t.wait(1700); await t.close();
      await t.fight('A foe changes the verb by itself: 打.', '.w10.noun');
    },
  },
];
const D = (SET === 2 ? THUMBS : DESIGNS)[N - 1];
D.shut = () => { D.closed?.(); for (const p of root.querySelectorAll('.pop')) p.remove(); };

// ------------------------------------------------------------ in the page's place

let toldPlace = null, toldLife = null;
hearWhatIsSaid = () => { const { log } = world; for (; said < log.length; said++) D.say(log[said], kindOf(log[said])); };
showState = () => {
  if (tour) return;
  const site = world.site(), [zh, en] = world.place();
  if (toldPlace !== zh && (site || toldPlace === null || !world.site() )) { if (toldPlace === null || site || now - (showState.when ?? -9) > 6) (toldPlace = zh, showState.when = now, D.place?.(zh, en)); }
  if (toldLife !== world.me.life) (toldLife !== null || SET === 2 || N !== 1) && D.life?.(world.me.life), toldLife = world.me.life;
};
showCard = () => { D.each?.(); place(); };
handle = map => {
  const fingers = new Map(); let wide = 0;
  const apart = () => { const [a, b] = [...fingers.values()]; return Math.hypot(a[0] - b[0], a[1] - b[1]); };
  map.addEventListener('pointerdown', e => { fingers.set(e.pointerId, [e.clientX, e.clientY]); touch.two = fingers.size > 1; if (touch.two) wide = apart(); });
  addEventListener('pointermove', e => { if (!fingers.has(e.pointerId)) return; fingers.set(e.pointerId, [e.clientX, e.clientY]); if (fingers.size === 2) { const by = apart() / wide; if (by > 1.3 || by < 0.77) (zoom = clamp(zoom + (by > 1 ? 1 : -1), -4, 4), wide = apart()); } });
  for (const k of ['pointerup', 'pointercancel']) addEventListener(k, e => later(() => (fingers.delete(e.pointerId), touch.two = fingers.size > 1), 0));
  map.addEventListener('wheel', e => (e.preventDefault(), zoom = clamp(zoom + (e.deltaY < 0 ? 1 : -1), -4, 4)), { passive: false });
  map.addEventListener('contextmenu', e => e.preventDefault());
  const shutFirst = () => { const open = root.querySelector('.pop') || !$('atlas').hidden; if (!$('atlas').hidden) atlas.toggle(); D.shut(); return open; };
  touch(map, {
    tap: (x, y) => { const at = tileAt({ clientX: x, clientY: y }); if (!tour && $('atlas').hidden && D.raw?.(x, y)) return; if (shutFirst()) return; if (tour) return begin(true); if (!D.tap?.(...at)) (send(at), due = 0); },
    hold: (x, y) => { const at = tileAt({ clientX: x, clientY: y }), what = world.seen(...at); if (what && !tour) (shutFirst(), D.look(what, ...at, x, y)); },
    move: (x, y, dx, dy, held) => held && D.slide?.(x, y),
    end: (x, y, dx, dy, held) => held ? D.lift?.() : D.swipe?.(dy, y - dy, dx),
  });
};
$('atlas').addEventListener('click', () => $('atlas').hidden || atlas.toggle());
const began = begin;
begin = play => { for (const p of pins) p.e.remove(); root.replaceChildren(); [toldPlace, toldLife] = [null, null]; began(play); D.init?.(); };

// ------------------------------------------------------------ being used

const tell = (kind, text = '') => { parent !== window && parent.postMessage({ ux: N, kind, text }, '*'); if (parent === window && kind === 'cap') $('caption').textContent = text; };
class Hand {
  constructor() { this.e = make('div', { id: 'finger' }); document.body.append(this.e); this.at = [innerWidth / 2, innerHeight * 0.8]; this.go(...this.at, 0); addEventListener('pointerdown', e => { if (e.isTrusted) this.stop(); }, true); }
  stop() { if (this.off) return; this.off = true; this.e.remove(); tell('taken'); }
  wait(ms) { return new Promise((yes, no) => later(() => this.off ? no('taken') : yes(), ms)); }
  async cap(text) { if (text) (tell('cap', text), await this.wait(450)); }
  // What it cost: how far it went, and how hard that was for its size (Fitts).
  size(w) { this.least = Math.min(this.least, w); this.wide = w; }
  item(k) { return root.querySelector(`[data-k="${k}"]`); }
  async tapOn(e) { if (!e) return false; const b = e.getBoundingClientRect(); this.size(Math.min(b.width, b.height)); await this.go(...this.centre(e), 340); await this.press(70); await this.lift(); return true; }
  tapItem(k) { return this.tapOn(this.item(k)); }
  // (A swipe that lets go of nothing.)
  async liftOff() { this.fire('pointercancel'); this.e.classList.remove('down'); await this.wait(80); }
  async go(x, y, ms = 420) {
    if (this.timing) { const far = Math.hypot(x - this.at[0], y - this.at[1]); this.travel += far; if (ms) this.bits += Math.log2(far / (this.wide || 48) + 1); } this.e.style.transitionDuration = `${ms}ms`; this.e.style.translate = `${x}px ${y}px`; this.at = [x, y]; if (ms) await this.wait(ms + 40);
  }
  fire(type, on) { const [clientX, clientY] = this.at; (on ?? document.elementFromPoint(clientX, clientY) ?? document.body).dispatchEvent(new PointerEvent(type, { bubbles: true, cancelable: true, composed: true, clientX, clientY, pointerId: 7, pointerType: 'touch', isPrimary: true, button: 0 })); }
  async press(ms = 90) { if (this.timing) this.taps++; this.pressed = [...this.at]; this.e.classList.add('down'); this.fire('pointerdown'); await this.wait(ms); }
  async lift() { this.fire('pointerup'); this.e.classList.remove('down'); await this.wait(160); }
  find(what) { const all = [...document.querySelectorAll(what)].filter(e => { const b = e.getBoundingClientRect(); return b.width && b.right > 0 && b.bottom > 0 && b.left < innerWidth && b.top < innerHeight; }); return all[0]; }
  centre(e) { const b = e.getBoundingClientRect(); return [clamp(b.left + b.width / 2, 3, innerWidth - 3), clamp(b.top + b.height / 2, 3, innerHeight - 3)]; }
  async tap(what, cap) { await this.cap(cap); const e = this.find(what); if (!e) return tell('miss', what); await this.go(...this.centre(e)); const again = this.find(what); if (again) this.at = this.centre(again); await this.press(); await this.lift(); }
  async hold(what, cap, ms = 700) { await this.cap(cap); const e = this.find(what); if (!e) return tell('miss', what); await this.go(...this.centre(e)); await this.press(ms); await this.lift(); }
  async slideTo(x, y, ms = 420) { const [a, b] = this.at, n = Math.max(Math.round(ms / 30), 2); for (let i = 1; i <= n; i++) { await this.go(a + (x - a) * i / n, b + (y - b) * i / n, 0); this.fire('pointermove', window); await this.wait(ms / n); } }
  async drag(what, dx, dy, cap) { await this.cap(cap); const e = this.find(what); if (!e) return tell('miss', what); await this.go(...this.centre(e)); await this.press(60); await this.slideTo(this.at[0] + dx, this.at[1] + dy, 380); await this.lift(); }
  async dragAt(x, y, dx, dy, cap) { await this.cap(cap); await this.go(x, y); await this.press(60); await this.slideTo(x + dx, y + dy, 420); await this.lift(); }
  tile(dx, dy) { return spotOf(world.me.x + dx, world.me.y + dy); }
  async close() { if (root.querySelector('.pop') || !$('atlas').hidden) { const box = [...root.querySelectorAll('.pop')].map(p => p.getBoundingClientRect()); for (const [x, y] of [[innerWidth / 2, innerHeight * .8], [innerWidth / 2, 60], [30, innerHeight * .6], [innerWidth - 30, innerHeight * .6], [innerWidth / 2, innerHeight * .35], [20, 200]]) if (document.elementFromPoint(x, y) === $('map')) { await this.go(x, y, 300); await this.press(60); await this.lift(); return; } if (!$('atlas').hidden) atlas.toggle(); D.shut(); } }
  async still() { for (let i = 0; route && i < 40; i++) await this.wait(120); await this.wait(200); }
  async walk(dx, dy, cap) { await this.cap(cap); await this.close(); const { me } = world; let to = [dx, dy]; for (const t of [[dx, dy], [-dx, dy], [dx, 1], [-dx, 1], [dx - 1, -1], [0, 4]]) if (world.wayTo(me.x + t[0], me.y + t[1]).length > 2) { to = t; break; } await this.go(...this.tile(...to)); await this.press(); await this.lift(); await this.still(); }
  async meet(cap) {
    await this.cap(cap); await this.close();
    for (let i = 0; i < 9; i++) {
      const { me } = world, one = world.actors.filter(a => a !== me && QUOTES.people[a.who] && !a.greeted && world.sees(a.x, a.y)).sort((a, b) => Math.hypot(a.x - me.x, a.y - me.y) - Math.hypot(b.x - me.x, b.y - me.y))[0];
      if (!one) { await this.walk(i % 2 ? -5 : 5, 0); continue; }
      const [x, y] = spotOf(one.x, one.y);
      await this.go(clamp(x, 10, innerWidth - 10), clamp(y, 10, innerHeight - 10), 300);
      if (document.elementFromPoint(...this.at) !== $('map')) send([one.x, one.y]); else { await this.press(70); await this.lift(); }
      await this.still();
      if (one.greeted) return void await this.wait(1500);
    }
    tell('miss', 'nobody spoke');
  }
  async look(cap) { await this.close(); await this.cap(cap); const t = about(5).find(t => !t.one && document.elementFromPoint(...spotOf(t.x, t.y)) === $('map')); if (!t) return tell('miss', 'nothing to look at'); await this.go(...spotOf(t.x, t.y)); await this.press(620); await this.lift(); await this.wait(1900); await this.close(); }
  async tapMe(cap) { await this.close(); await this.cap(cap); await this.go(...this.tile(0, 0)); await this.press(); await this.lift(); }
  async scrub(steps, cap) { await this.close(); await this.cap(cap); await this.go(...this.tile(...steps[0])); await this.press(700); for (const s of steps.slice(1)) (await this.slideTo(...this.tile(...s), 500), await this.wait(620)); await this.lift(); }
  async slideOver(what, cap) { await this.cap(cap); const all = [...document.querySelectorAll(what)].filter(e => e.what); if (all.length < 4) return tell('miss', what); await this.go(...this.centre(all[2])); await this.press(700); for (const e of all.slice(3, 9)) (await this.slideTo(...this.centre(e), 240), await this.wait(420)); await this.lift(); }
  async holdSlide(tx, ty, dx, dy, cap, pick) { await this.close(); await this.cap(cap); let at = [tx, ty]; for (const t of [[tx, ty], [-tx, ty], [2, 1], [-2, 1]]) if (world.wayTo(world.me.x + t[0], world.me.y + t[1]).length) { at = t; break; } await this.go(...this.tile(...at)); await this.press(800); const p = root.querySelectorAll('.pick')[pick]; if (p) await this.slideTo(...this.centre(p), 420); await this.wait(350); await this.lift(); await this.still(); }
  async fight(cap, by) {
    await this.close();
    const { me } = world, room = () => WAYS.find(([dx, dy]) => world.open('wolf', me.x + dx, me.y + dy) && !world.standing(me.x + dx, me.y + dy));
    for (const [dx, dy] of [[3, 0], [3, -1], [-3, 0], [0, 3], [2, 1]]) if (!room()) await this.walk(dx, dy);
    const to = room();
    if (!to) return tell('miss', 'no room to fight');
    const foe = world.arrive('wolf', me.x + to[0], me.y + to[1]); if (!foe) return tell('miss', 'no wolf'); foe.life = Math.min(foe.life, 5); world.look(0); world.turn++;
    await this.cap(cap); await this.wait(500);
    for (let i = 0; i < 14 && foe.life > 0; i++) {
      const e = by && this.find(by);
      if (e) await this.go(...this.centre(e), 200); else await this.go(...spotOf(foe.x, foe.y), 200);
      if (e || document.elementFromPoint(...this.at) === $('map')) (await this.press(60), await this.lift()); else send([foe.x, foe.y]);
      await this.wait(260);
    }
    if (foe.life > 0) tell('miss', 'the wolf lived'); await this.wait(1500);
  }
}
(async () => {
  while (!$('making').hidden || !world || !Dictionary.words.size) await new Promise(d => later(d, 100));
  begin(true); tell('ready');
  if (ASK.get('wolves')) {
    const { me } = world;
    for (const [dx, dy] of KEYS8.filter(([a, b]) => world.open('wolf', me.x + a, me.y + b)).slice(0, 4)) world.arrive('wolf', me.x + dx, me.y + dy);
    world.look(0); world.turn++;
  }
  if (!ASK.get('demo')) return;
  await new Promise(d => later(d, 900));
  const t = new Hand();
  try { await D.demo(t); tell('cap', 'That is all of it. Touch it, and it is yours.'); t.e.remove(); tell('done'); } catch (e) { if (e !== 'taken') (tell('miss', String(e?.stack ?? e)), console.error(e)); }
})();
