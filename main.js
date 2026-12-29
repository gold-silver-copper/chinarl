// The page: the game showing itself, or in your hands; the words beside the
// map; and a card for whatever is pointed at.

const $ = id => document.getElementById(id);
const SEED = 8;

const make = (tag, props = {}, ...children) => {
  const e = Object.assign(document.createElement(tag), props);
  e.append(...children);
  return e;
};

let render, glyphs, scene;
let story, playing = null, now = 0, paused = false;
let dot = 2;                      // canvas pixels to one of the face's
let pointed = null, kept = null;  // what the pointer is on, and what was clicked
let card = null, said = 0, told = '', looked = '';

const world = () => playing ?? story.world;

function begin(play) {
  playing = play ? new World(SEED) : null;
  if (!play) story = new Story(SEED);
  [now, said, card, told, looked, kept, pointed] = [0, 0, null, '', '', null, null];
  scene?.begin();
  $('log').replaceChildren();
  $('play').textContent = play ? '看 Watch' : '玩 Play';
}

// ------------------------------------------------------------ the words

// A Chinese text as words that can be pointed at and clicked. What the game
// means by one is known (`noun`); the rest is looked up.
function wordsOf(text, tone, noun) {
  const words = noun ? [text] : Dictionary.cut(text);
  return words.map(zh => {
    if (!chinese(zh)) return zh;
    const what = { zh, noun: noun ?? SMALL[zh], tone };
    const span = make('span', { className: `word ${tone}`, textContent: zh });
    span.onpointerenter = () => pointed = what;
    span.onpointerleave = () => pointed = null;
    span.onclick = e => (kept = what, e.stopPropagation());
    return span;
  });
}
const zh = runs => make('p', { lang: 'zh' }, ...runs.flatMap(run => wordsOf(...run)));
const en = runs => make('p', { lang: 'en' }, ...runs.map(([text, tone]) => make('span', { className: tone, textContent: text })));

function hearWhatIsSaid() {
  const { log } = world();
  for (; said < log.length; said++) {
    $('log').prepend(make('li', {}, zh(log[said].zh), en(log[said].en)));
    if ($('log').children.length > 14) $('log').lastChild.remove();
  }
}

function showCard() {
  const seen = pointed ?? kept ?? world().notable();
  const asked = !!(pointed ?? kept);
  // It is held a moment, or it would flicker as I walk.
  const due = !card || asked || card.asked || now - card.since > 0.8 || (seen.tone === 'foe' && card.tone !== 'foe');
  const word = seen.zh ?? seen.noun.zh;
  if (!due || (card && card.word === word && card.noun === seen.noun && card.asked === asked)) return;
  card = { word, noun: seen.noun, tone: seen.tone, asked, since: now };
  const e = entry(word, seen.noun), glyph = seen.glyph ?? word;
  $('card').className = seen.tone;
  $('glyph').textContent = glyph;
  $('glyph').style.setProperty('--long', [...glyph].length);
  $('zh').textContent = e.zh;
  $('pinyin').textContent = e.pinyin;
  $('en').textContent = e.en;
  $('parts').replaceChildren(...e.parts.map(p => {
    const part = make('button', {}, make('b', { textContent: p.zh, lang: 'zh' }), make('i', { textContent: p.pinyin }), ` ${p.en}`);
    part.onclick = c => (kept = { zh: p.zh, tone: 'plain' }, pointed = null, c.stopPropagation());
    return part;
  }));
  // (What the game itself points out is kept short.)
  $('more').replaceChildren(...(asked ? [
    ...e.more.slice(0, 5).map(m => make('li', { textContent: m })),
    ...e.others.slice(0, 3).map(([p, m]) => make('li', {}, make('i', { textContent: p }), ` ${m}`)),
  ] : []));
}

function showState(sky) {
  const w = world(), [place, where] = w.place(), [time, when] = hour(sky);
  const all = [place, time, w.me.life, Dictionary.longest].join();
  if (all === told) return;
  told = all;
  const both = (a, b) => [make('b', { lang: 'zh' }, ...wordsOf(a, 'plain')), b];
  $('place').replaceChildren(...both(place, where));
  $('hour').replaceChildren(...both(time, when));
  $('life').replaceChildren(...Array.from({ length: MY_LIFE }, (_, i) => make('i', { className: i < w.me.life ? '' : 'lost', textContent: '命' })));
}

// ------------------------------------------------------------ every frame

function fit() {
  const { canvas } = render, scale = devicePixelRatio;
  const w = Math.round(canvas.clientWidth * scale), h = Math.round(canvas.clientHeight * scale);
  // The face is enlarged a whole number of times, as many as leave two dozen
  // tiles across the map.
  dot = clamp(Math.floor(w / (24 * TILE)), 1, 8);
  if (canvas.width !== w || canvas.height !== h) Object.assign(canvas, { width: w, height: h });
}

// What I see changes as I move, as night falls, and as the dragon goes by.
function look(sky) {
  const head = sky.dragon === null ? null : dragonAt(sky.dragon).map(v => Math.floor(v / TILE));
  const all = [world().me.x, world().me.y, Math.round(sky.night * 24), head].join();
  if (all === looked) return;
  looked = all;
  world().look(sky.night, head);
}

function frame() {
  fit();
  const sky = playing ? turning(playing.turn) : filmed(now);
  if (!playing) story.play(now);
  look(sky);
  scene.build(world(), sky, now, render.canvas.width / dot, render.canvas.height / dot);
  render.draw(scene, glyphs, dot);
  hearWhatIsSaid();
  showState(sky);
  showCard();
}

let last = 0;
function loop(time) {
  const dt = Math.min((time - last) / 1000, 0.1);
  last = time;
  if (!paused) now += dt;
  if (!playing && now >= LONG) begin(false);
  walk();
  frame();
  requestAnimationFrame(loop);
}

// ------------------------------------------------------------ hands

const KEYS = {
  ArrowLeft: [-1, 0], KeyA: [-1, 0], KeyH: [-1, 0], ArrowRight: [1, 0], KeyD: [1, 0], KeyL: [1, 0],
  ArrowUp: [0, -1], KeyW: [0, -1], KeyK: [0, -1], ArrowDown: [0, 1], KeyS: [0, 1], KeyJ: [0, 1],
  Period: [0, 0],
};
const held = new Map();
let due = 0;

// A step a press, and more while it is held.
function walk() {
  if (!playing || !held.size || now < due) return;
  playing.go(...[...held.values()].at(-1), now);
  due = now + STEP;
}

function key(e) {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.code === 'Escape' && kept) kept = null;
  else if (e.code === 'Escape' && playing) begin(false);
  else if (e.code === 'Enter') begin(!playing);
  else if (e.code === 'Space' && !playing) paused = !paused;
  else if (KEYS[e.code]) {
    if (!playing) begin(true);
    // (What was under the pointer has moved on.)
    kept = pointed = null;
    paused = false;
    if (!e.repeat) (held.set(e.code, KEYS[e.code]), due = 0);
  } else return;
  e.preventDefault();
}

const under = e => world().seen(...[e.clientX, e.clientY].map((v, i) => Math.floor((v * devicePixelRatio / dot + scene.view[i]) / TILE)));

// ------------------------------------------------------------ the start

// What goes wrong is said on the page.
const wrong = e => $('wrong') ?? document.body.append(make('pre', { id: 'wrong', textContent: e.message ?? e }));

async function start() {
  await Promise.all([...document.fonts].map(f => f.load()));
  render = new Render($('map'));
  glyphs = new Glyphs(render.gl);
  scene = new Scene(glyphs);
  $('gear').append(...Object.values(GEAR).map(g => make('li', {}, zh([[g.zh, 'gear', g]]), en([[g.en, 'faint']]))));
  $('play').onclick = () => { $('play').blur(); begin(!playing); };
  begin(false);
  // `#8.6` is that second of the walk, still.
  const still = +location.hash.slice(1);
  if (still) {
    fit();
    for (; now < still; now += 1 / 30) (story.play(now), look(filmed(now)), scene.build(story.world, filmed(now), now, render.canvas.width / dot, render.canvas.height / dot));
    paused = true;
  }
  addEventListener('keydown', key);
  addEventListener('keyup', e => held.delete(e.code));
  addEventListener('blur', () => held.clear());
  $('map').addEventListener('pointermove', e => pointed = under(e));
  $('map').addEventListener('pointerleave', () => pointed = null);
  $('map').addEventListener('click', e => kept = under(e));
  document.querySelector('aside').addEventListener('click', () => kept = null);
  requestAnimationFrame(time => { last = time; loop(time); });
  // The dictionary is long: it comes once the game is up, and what was said
  // before is said again, now in its words.
  dictionaryCame = text => {
    Dictionary.read(text);
    card = pointed = null;
    said = Math.max(world().log.length - 14, 0);
    $('log').replaceChildren();
  };
  document.body.append(make('script', { src: 'cedict.js' }));
}

addEventListener('error', wrong);
start().catch(e => { console.error(e); wrong(e); });
