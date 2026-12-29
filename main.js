// The page: the walk going round in any look, or the game in your hands; the
// words beside the map; and a card for whatever is pointed at.

const $ = id => document.getElementById(id);
const PANEL = 480;  // as wide as the panel in style.css
const SEED = 8;     // the world the looks are shown in

const make = (tag, props = {}, ...children) => {
  const e = Object.assign(document.createElement(tag), props);
  e.append(...children);
  return e;
};
const css = hex => '#' + hex.toString(16).padStart(6, '0');

let render, glyphs, scene;
let look, story, playing = null, now = 0, paused = false, pointed = null;
let card = null, said = 0, told = '';

const world = () => playing ?? story.world;

function wear(key) {
  // (The pixel look is the game's own.)
  look = LOOKS.find(l => l.key === key) ?? LOOKS.find(l => l.key === 'pixel');
  const root = document.documentElement;
  for (const [name, hex] of Object.entries(look.words)) root.style.setProperty('--' + name, css(hex));
  root.style.setProperty('--map', look.map);
  root.style.setProperty('--text', look.text);
  root.dataset.look = look.key;
  for (const b of $('looks').children) b.ariaPressed = b.value === look.key;
  document.title = `ChinaRL · ${look.zh}`;
  $('name').replaceChildren(make('b', { textContent: look.zh }), look.en);
  // (Its fading in and out begins again.)
  $('name').replaceWith($('name').cloneNode(true));
  glyphs?.clear();
}

function choose(key) {
  wear(key);
  history.replaceState(null, '', '#' + key);
}

function begin(play) {
  playing = play ? new World(SEED) : null;
  if (!play) story = new Story(SEED);
  now = 0;
  said = 0;
  card = null;
  told = '';
  $('log').replaceChildren();
  $('play').textContent = play ? '看 Watch' : '玩 Play';
}

// ------------------------------------------------------------ the words

const phrase = (runs, lang) => make('p', { lang }, ...runs.map(([text, tone, noun]) => {
  const span = make('span', { className: tone, textContent: text });
  if (noun) {
    span.classList.add('word');
    span.onpointerenter = () => pointed = { glyph: noun.zh, noun, tone, word: true };
    span.onpointerleave = () => pointed = null;
  }
  return span;
}));

function hearWhatIsSaid() {
  const { log } = world();
  for (; said < log.length; said++) {
    $('log').prepend(make('li', {}, phrase(log[said].zh, 'zh'), phrase(log[said].en, 'en')));
    if ($('log').children.length > 12) $('log').lastChild.remove();
  }
}

function showCard() {
  const seen = pointed ?? world().notable();
  // It is held a moment, or it would flicker as I walk.
  const fresh = !card || pointed || card.pointed || now - card.since > 0.8 || (seen.tone === 'foe' && card.tone !== 'foe');
  if (!fresh || (card && card.noun === seen.noun && card.pointed === !!pointed)) return;
  card = { ...seen, since: now, pointed: !!pointed };
  $('card').className = seen.tone;
  $('glyph').textContent = seen.glyph;
  $('glyph').style.setProperty('--long', [...seen.glyph].length);
  $('zh').textContent = seen.noun.zh;
  $('pinyin').textContent = seen.noun.pinyin;
  $('en').textContent = seen.noun.en;
}

function showState(sky) {
  const w = world(), [place, where] = w.place(), [time, when] = hour(sky);
  const all = [place, where, time, when, w.me.life].join();
  if (all === told) return;
  told = all;
  $('place').replaceChildren(make('b', { textContent: place }), where);
  $('hour').replaceChildren(make('b', { textContent: time }), when);
  $('life').replaceChildren(...Array.from({ length: MY_LIFE }, (_, i) => make('i', { className: i < w.me.life ? '' : 'lost', textContent: '命' })));
}

// ------------------------------------------------------------ every frame

function fit() {
  const { innerWidth: w, innerHeight: h } = window, scale = clamp(devicePixelRatio, 1, 2);
  // A bitmap face is enlarged a whole number of times, as many as leave two
  // dozen tiles across the map.
  const zoom = clamp(Math.floor((w - PANEL) / (24 * look.bitmap)), 2, 4) * look.bitmap;
  const [tile, em] = look.bitmap ? [zoom, zoom] : [40, 36];
  if (tile !== TILE) {
    [TILE, EM] = [tile, em];
    if (scene) scene.eye = null;
  }
  if (render.w === w && render.h === h && render.scale === scale) return;
  render.resize(w, h, scale);
  if (glyphs?.scale !== scale) {
    glyphs = new Glyphs(render.gl, scale);
    scene = new Scene(glyphs);
  }
}

function frame() {
  fit();
  const sky = playing ? turning(playing.turn) : filmed(now);
  if (!playing) story.play(now);
  scene.build(world(), sky, look, now, Math.max(render.w - PANEL, TILE), render.h);
  render.draw(scene, glyphs);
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
  const digit = /^Digit(\d)$/.exec(e.code)?.[1];
  const i = LOOKS.indexOf(look);
  if (digit) choose(LOOKS[(+digit + 9) % 10].key);
  else if (e.code === 'Tab') choose(LOOKS[(i + (e.shiftKey ? LOOKS.length - 1 : 1)) % LOOKS.length].key);
  else if (e.code === 'Enter') begin(!playing);
  else if (e.code === 'Escape' && playing) begin(false);
  else if (e.code === 'Space' && !playing) paused = !paused;
  else if (KEYS[e.code]) {
    if (!playing) begin(true);
    if (!e.repeat) (held.set(e.code, KEYS[e.code]), due = 0);
  } else return;
  e.preventDefault();
}

function point(e) {
  const x = e.clientX, y = e.clientY;
  pointed = x < scene.wide ? world().seen(Math.floor((x + scene.view[0]) / TILE), Math.floor((y + scene.view[1]) / TILE)) : null;
}

// ------------------------------------------------------------ the start

async function start() {
  LOOKS.forEach((l, i) => $('looks').append(make('button', {
    value: l.key, title: l.en, onclick: () => choose(l.key),
  }, make('kbd', { textContent: (i + 1) % 10 }), l.zh)));
  $('gear').append(...Object.values(GEAR).map(g => make('li', {}, phrase([[g.zh, 'gear', g]], 'zh'), phrase([[g.en, 'faint']], 'en'))));
  $('play').onclick = () => { $('play').blur(); begin(!playing); };
  // `#neon` is a look; `#neon@8.6` that second of the walk, still.
  const [key_, still] = location.hash.slice(1).split('@');
  await Promise.all([...document.fonts].map(f => f.load()));
  render = new Render($('map'));
  wear(key_);
  begin(false);
  if (still) {
    fit();
    for (; now < +still; now += 1 / 30) (story.play(now), scene.build(story.world, filmed(now), look, now, Math.max(render.w - PANEL, TILE), render.h));
    paused = true;
  }
  addEventListener('keydown', key);
  addEventListener('keyup', e => held.delete(e.code));
  addEventListener('blur', () => held.clear());
  $('map').addEventListener('pointermove', point);
  $('map').addEventListener('pointerleave', () => pointed = null);
  addEventListener('hashchange', () => wear(location.hash.slice(1).split('@')[0]));
  requestAnimationFrame(time => { last = time; loop(time); });
}

// What goes wrong is said on the page.
const wrong = e => $('wrong') ?? document.body.append(make('pre', { id: 'wrong', textContent: e.message ?? e }));
addEventListener('error', e => wrong(e));
start().catch(e => { console.error(e); wrong(e); });
