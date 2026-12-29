// The page: the land showing itself, or in your hands; the words beside the
// map; a card for whatever is pointed at; and a map of the whole.

const $ = id => document.getElementById(id);

const make = (tag, props = {}, ...children) => {
  const e = Object.assign(document.createElement(tag), props);
  e.append(...children);
  return e;
};

let render, glyphs, scene, atlas;
let seed, world, tour = null, now = 0, paused = false;
let zoom = 0;                     // as much nearer as was asked for
let dot = 2;                      // canvas pixels to one of the face's
let pointed = null, kept = null;  // what the pointer is on, and what was clicked
let card = null, said = 0, told = '', looked = '';

// Begins to show the world, or to play it. (Each has it fresh: what lived
// while it was shown did not happen.)
function begin(play) {
  world = new World(seed);
  tour = play ? null : new Tour(world);
  [now, said, card, told, looked, kept, pointed, route] = [0, 0, null, '', '', null, null, null];
  scene?.begin();
  atlas?.begin(world);
  sheet.close();
  $('log').replaceChildren();
  $('play').textContent = play ? '看 Watch' : '玩 Play';
  location.hash = seed;
}

// Another world. (It takes a moment to make one, and the page says so first.)
function anew() {
  seed = 1 + Math.floor(Math.random() * 99999);
  $('making').hidden = false;
  setTimeout(() => { begin(!tour); $('making').hidden = true; }, 40);
}

// ------------------------------------------------------------ the words

// A Chinese text as words that can be pointed at and clicked. What the game
// means by one is known (`noun`); the rest is looked up.
function wordsOf(text, tone, noun) {
  const spans = [...text].map((c, at) => {
    if (!chinese(c)) return c;
    const span = make('span', { className: `word ${tone}`, textContent: c }), show = held => sheet.show({ text, at, tone, noun, spans }, held);
    // (A finger has no hover: it only clicks.)
    span.onpointerenter = e => e.pointerType === 'touch' || show(false);
    span.onpointerleave = e => e.pointerType === 'touch' || sheet.leave();
    span.onclick = e => (show(true), e.stopPropagation());
    return span;
  });
  return spans;
}

// The dictionary, open beside the text: every word that the character pointed
// at is in, the longest first, with all that they mean. A click holds it open,
// and what is written in it can be pointed at in turn.
const sheet = {
  held: false,
  show(what, held) {
    if (this.held && !held) return;
    this.close();
    const { text, at, tone, noun, spans } = what, found = Dictionary.around(text, at);
    if (noun && !found.some(f => f.zh === noun.zh)) found.unshift({ zh: noun.zh, from: 0 });
    this.lit = spans?.slice(found[0].from, found[0].from + [...found[0].zh].length).filter(s => s.classList) ?? [];
    for (const s of this.lit) s.classList.add('lit');
    $('sheet').replaceChildren(...found.map(({ zh }) => {
      const own = noun?.zh === zh ? noun : SMALL[zh], all = Dictionary.find(zh);
      // The game's own meaning of a word is first, in its own reading.
      if (own) all.sort((a, b) => (b.pinyin === own.pinyin) - (a.pinyin === own.pinyin));
      return make('section', {}, make('h2', { lang: 'zh', className: own ? tone : '' }, ...([...zh].length > 1 && held ? wordsOf(zh, 'plain') : [zh])),
        ...(own ? [make('p', { className: 'own' }, make('i', { textContent: own.pinyin }), ` ${own.en}`)] : []),
        ...all.map(f => make('div', {}, make('i', { textContent: f.pinyin }), make('ol', {}, ...[...f.meanings, ...f.rest].map(m => make('li', { textContent: m }))))),
        ...(own || all.length ? [] : [make('p', { textContent: Dictionary.words.size ? 'not in the dictionary' : 'the dictionary is still coming' })]));
    }));
    $('sheet').hidden = false;
    $('sheet').scrollTop = 0;
    this.held = held;
    $('sheet').classList.toggle('held', held);
  },
  leave() { if (!this.held) this.close(); },
  close() {
    for (const s of this.lit ?? []) s.classList.remove('lit');
    [this.lit, this.held] = [[], false];
    $('sheet').hidden = true;
  },
};
const zh = runs => make('p', { lang: 'zh' }, ...runs.flatMap(run => wordsOf(...run)));
const en = runs => make('p', { lang: 'en' }, ...runs.map(([text, tone]) => make('span', { className: tone, textContent: text })));

function hearWhatIsSaid() {
  const { log } = world;
  for (; said < log.length; said++) {
    $('log').prepend(make('li', {}, zh(log[said].zh), ...(log[said].from ? [make('p', { className: 'source', lang: 'zh' }, ...wordsOf(log[said].from, 'source'))] : []), en(log[said].en)));
    if ($('log').children.length > 14) $('log').lastChild.remove();
  }
}

function showCard() {
  const seen = pointed ?? kept ?? world.notable(...(tour ? tour.eye(now).map(Math.round) : []));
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
    part.onclick = c => (sheet.show({ text: e.zh, at: [...e.zh].indexOf(p.zh), tone: 'plain' }, true), c.stopPropagation());
    return part;
  }));
  // (What the game itself points out is kept short.)
  $('more').replaceChildren(...(asked ? [
    ...e.more.slice(0, 5).map(m => make('li', { textContent: m })),
    ...e.others.slice(0, 3).map(([p, m]) => make('li', {}, make('i', { textContent: p }), ` ${m}`)),
  ] : []));
}

function showState(sky) {
  const w = world, [place, where] = w.place(...(tour ? tour.spot.at : [])), [time, when] = hour(sky);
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
  // tiles across the map, but none smaller than a finger can find.
  dot = clamp(Math.max(Math.floor(w / (24 * TILE)), Math.round(28 * scale / TILE)) + zoom, Math.ceil(Math.max(w, h) / ((SHOWN - 4) * TILE)), 8);
  if (tour?.spot.far) dot = Math.max(Math.floor(dot / 2), Math.ceil(Math.max(w, h) / ((SHOWN - 4) * TILE)));
  if (canvas.width !== w || canvas.height !== h) Object.assign(canvas, { width: w, height: h });
}

// What I see changes as I move and as night falls.
function look(sky) {
  const all = [world.me.x, world.me.y, Math.round(sky.night * 24)].join();
  if (tour || all === looked) return;
  looked = all;
  world.look(sky.night);
}

function frame() {
  fit();
  tour?.play(now);
  const sky = tour ? tour.sky() : turning(world);
  look(sky);
  scene.build(world, sky, now, render.canvas.width / dot, render.canvas.height / dot, tour?.eye(now));
  render.draw(scene, glyphs, dot);
  atlas.draw(now);
  hearWhatIsSaid();
  showState(sky);
  showCard();
}

// ------------------------------------------------------------ the map

// The whole land, a pixel a tile: what is known of it, and where I am.
class Atlas {
  constructor(canvas) {
    this.canvas = Object.assign(canvas, { width: WIDE, height: DEEP });
    this.pen = canvas.getContext('2d');
    canvas.onclick = e => {
      const [x, y] = [e.offsetX / canvas.clientWidth * WIDE, e.offsetY / canvas.clientHeight * DEEP].map(Math.floor);
      if (tour) (tour.next(now, { at: [x, y], when: 'noon', stay: true }), this.toggle());
    };
  }
  begin(of) { this.world = of; this.turn = null; }
  toggle() { this.canvas.hidden = !this.canvas.hidden; this.turn = null; }
  draw(now) {
    if (this.canvas.hidden || this.turn === (this.turn = `${this.world.turn} ${Math.floor(now * 3)}`)) return;
    const { world: w, pen } = this, image = pen.createImageData(WIDE, DEEP), out = new Uint32Array(image.data.buffer);
    for (let i = 0; i < out.length; i++) {
      if (!w.open_ && !w.known[i]) { out[i] = 0xff2c1c1a; continue; }
      const thing = THINGS[w.thing[i] - 1], house = w.places.houses[w.house[i]];
      const own = w.styles[w.style[i]]?.colors;
      const hex = house ? (own?.[house.roof] ?? LOOK.ground[house.roof])[0] : THING[thing]?.tree || THING[thing]?.ore ? LOOK.thing[thing] : (own?.[GROUNDS[w.ground[i]]] ?? LOOK.ground[GROUNDS[w.ground[i]]])[0];
      // (A tree is a dot of its colour on the green.)
      const by = THING[thing]?.tree ? 0.72 : 1;
      out[i] = 0xff000000 | ((hex & 255) * by) << 16 | ((hex >> 8 & 255) * by) << 8 | (hex >> 16 & 255) * by;
    }
    pen.putImageData(image, 0, 0);
    const [x, y] = tour ? tour.eye(now) : [w.me.x, w.me.y];
    if (Math.floor(now * 3) % 2 || paused) (pen.fillStyle = '#fff', pen.fillRect(x - 3, y, 7, 1), pen.fillRect(x, y - 3, 1, 7));
  }
}

let last = 0;
function loop(time) {
  const dt = Math.min((time - last) / 1000, 0.1);
  last = time;
  if (!paused) now += dt;
  // (A browser hides what went wrong in a page opened from a folder.)
  try { walk(); frame(); } catch (e) { return wrong(e); }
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
let route = null;                 // where I was sent, and what I knew of when I was

// A step a press, and more while it is held.
function walk() {
  if (tour || now < due) return;
  if (held.size) world.go(...[...held.values()].at(-1), now);
  else if (route) follow();
  else return;
  due = now + STEP;
}

// Sent to a tile, I walk there, unless there is a foe I had not seen, or I am
// hurt, or something stands in the way.
function send([x, y]) {
  const steps = world.wayTo(x, y);
  route = steps.length ? { steps, life: world.me.life, foes: new Set(world.foes()) } : null;
}
function follow() {
  const { me } = world, [x, y] = route.steps.shift(), dx = x - me.x, dy = y - me.y;
  const went = Math.abs(dx) + Math.abs(dy) === 1 && world.go(dx, dy, now);
  if (!went || !route.steps.length || me.life < route.life || world.foes().some(f => !route.foes.has(f))) route = null;
}

function key(e) {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.code === 'Escape' && !$('sheet').hidden) (sheet.close(), kept = null);
  else if (e.code === 'Escape' && kept) kept = null;
  else if (e.code === 'Escape' && !$('atlas').hidden) atlas.toggle();
  else if (e.code === 'Escape' && !tour) begin(false);
  else if (e.code === 'Enter') begin(!!tour);
  else if (e.code === 'KeyM') atlas.toggle();
  else if (e.code === 'KeyR') anew();
  else if (e.code === 'Equal') zoom = Math.min(zoom + 1, 4);
  else if (e.code === 'Minus') zoom = Math.max(zoom - 1, -4);
  else if (e.code === 'Tab' && tour) tour.next(now);
  else if (e.code === 'Space' && tour) paused = !paused;
  else if (KEYS[e.code]) {
    if (tour) begin(true);
    // (What was under the pointer has moved on.)
    kept = pointed = route = null;
    sheet.close();
    paused = false;
    if (!e.repeat) (held.set(e.code, KEYS[e.code]), due = 0);
  } else return;
  e.preventDefault();
}

const tileAt = e => { const box = render.canvas.getBoundingClientRect(); return [e.clientX - box.left, e.clientY - box.top].map((v, i) => Math.floor((v * devicePixelRatio / dot + scene.view[i]) / TILE)); };
const under = e => world.seen(...tileAt(e));

// The map is the same under a mouse and a finger: a click or a tap sends me
// there (or, while watching, looks it up); a long press or the right button
// looks it up; the wheel, or two fingers, go nearer and farther.
function handle(map) {
  const HOLD = 420, fingers = new Map();
  let timer = 0, done = false, wide = 0;
  const lookUp = e => {
    done = true;
    kept = under(e);
    if (kept) sheet.show({ text: kept.zh ?? kept.noun.zh, at: 0, tone: kept.tone, noun: kept.noun }, true);
  };
  const nearer = by => zoom = clamp(zoom + by, -4, 4);
  const apart = () => { const [a, b] = [...fingers.values()]; return Math.hypot(a[0] - b[0], a[1] - b[1]); };
  const lift = e => { clearTimeout(timer); fingers.delete(e.pointerId); if (e.pointerType === 'touch') pointed = null; };
  map.addEventListener('pointerdown', e => {
    fingers.set(e.pointerId, [e.clientX, e.clientY]);
    clearTimeout(timer);
    if (fingers.size === 2) return void ([done, wide, pointed] = [true, apart(), null]);
    done = false;
    if (e.button === 0) timer = setTimeout(lookUp, HOLD, e);
  });
  map.addEventListener('pointermove', e => {
    const was = fingers.get(e.pointerId);
    if (e.pointerType !== 'touch') pointed = under(e);
    if (!was) return;
    if (fingers.size === 2) {
      fingers.set(e.pointerId, [e.clientX, e.clientY]);
      const by = apart() / wide;
      if (by > 1.3 || by < 0.77) (nearer(by > 1 ? 1 : -1), wide = apart());
    } else if (Math.hypot(e.clientX - was[0], e.clientY - was[1]) > 10) clearTimeout(timer);
  });
  for (const kind of ['pointerup', 'pointercancel']) map.addEventListener(kind, lift);
  map.addEventListener('pointerleave', e => (lift(e), pointed = null));
  map.addEventListener('contextmenu', e => (e.preventDefault(), clearTimeout(timer), done || lookUp(e)));
  map.addEventListener('wheel', e => (e.preventDefault(), Math.abs(e.deltaY) > 3 && nearer(e.deltaY < 0 ? 1 : -1)), { passive: false });
  map.addEventListener('click', e => {
    if (done) return;
    // (What is open is closed first.)
    if (!$('sheet').hidden) (sheet.close(), kept = null);
    else if (tour) lookUp(e);
    else (kept = null, send(tileAt(e)), due = 0);
  });
}

// ------------------------------------------------------------ the start

// What goes wrong is said on the page.
const wrong = e => $('wrong') ?? document.body.append(make('pre', { id: 'wrong', textContent: [e.message ?? e, e.stack].join('\n') }));

async function start() {
  await Promise.all([...document.fonts].map(f => f.load()));
  // (So that the page is seen before the world is made.)
  await new Promise(done => setTimeout(done, 40));
  render = new Render($('map'));
  glyphs = new Glyphs(render.gl);
  scene = new Scene(glyphs);
  $('gear').append(...Object.values(GEAR).map(g => make('li', {}, zh([[g.zh, 'gear', g]]), en([[g.en, 'faint']]))));
  atlas = new Atlas($('atlas'));
  $('play').onclick = () => { $('play').blur(); begin(!!tour); };
  $('map-key').onclick = () => { $('map-key').blur(); atlas.toggle(); };
  $('new').onclick = () => { $('new').blur(); anew(); };
  // `#8` is that world; `#8@3` its third sight, still.
  const [of, sight] = location.hash.slice(1).split('@').map(Number);
  seed = of || 1 + Math.floor(Math.random() * 99999);
  begin(false);
  $('making').hidden = true;
  if (sight >= 0) {
    while (tour.n < sight % tour.list.length) tour.next(0);
    tour.spot = { ...tour.spot, stay: true };
    now = 1;
  }
  addEventListener('keydown', key);
  addEventListener('keyup', e => held.delete(e.code));
  addEventListener('blur', () => (held.clear(), route = null));
  handle($('map'));
  document.querySelector('aside').addEventListener('click', () => (sheet.close(), kept = null));
  requestAnimationFrame(time => { last = time; loop(time); });
  // The dictionary is long: it comes once the game is up, and what was said
  // before is said again, now in its words.
  dictionaryCame = text => {
    Dictionary.read(text);
    card = pointed = null;
    sheet.close();
    said = Math.max(world.log.length - 14, 0);
    $('log').replaceChildren();
  };
  document.body.append(make('script', { src: 'cedict.js' }));
}

addEventListener('error', wrong);
start().catch(e => { console.error(e); wrong(e); });
