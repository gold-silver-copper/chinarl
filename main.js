// The page: the land showing itself, or in your hands, and a map of the whole.
// What lies over it is ui.js.

const $ = id => document.getElementById(id);

const make = (tag, props = {}, ...children) => {
  const e = Object.assign(document.createElement(tag), props);
  e.append(...children);
  return e;
};

const making = $('making');
const input = (element, type, f, options) => element.addEventListener(type, guard(e => {
  if (making.hidden && !$('wrong')) f(e);
}), options);

let render, glyphs, scene, atlas;
let kept = null;                   // the world that I left to look at the land, as it was
let seed, world, tour = null, now = 0, paused = false;
let zoom = 0;                     // as much nearer as was asked for
let dot = 2;                      // canvas pixels to one of the face's
let said = 0, looked = '';         // how much of the log has been shown, and what I saw from

// Begins to show the world, or to play it. (What lived while it was shown did
// not happen; and what I left to look at it, I come back to as it was.)
function enter(play, sight) {
  if (world && !tour) kept = { world, now, said };
  if (kept?.world.seed !== seed) kept = null;
  const back = play && kept;
  world = back ? back.world : new World(seed);
  tour = play ? null : new Tour(world);
  [now, said, looked, route, paused] = [back ? back.now : 0, back ? back.said : 0, '', null, false];
  scene.begin();
  atlas.begin(world);
  ui.begin();
  location.hash = seed;
  if (sight >= 0) {
    while (tour.n < Math.floor(sight) % tour.list.length) tour.next(0);
    tour.spot = { ...tour.spot, stay: true };
    now = 1;
  }
  // tileAt needs scene.view, and the verbs need ui.near, from this very world.
  frame();
  making.hidden = true;
}

// (It takes a moment to make one, and the page says so first.)
function begin(play) {
  making.hidden = false;
  held.clear();
  due = 0;
  setTimeout(guard(() => enter(play), true), 60);
}

// Another world.
function anew() {
  seed = 1 + Math.floor(Math.random() * 99999);
  begin(!tour);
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
  for (; said < world.log.length; said++) ui.say(world.log[said]);
  ui.draw();
}

// ------------------------------------------------------------ the map

// The whole land, a pixel a tile: what is known of it, and where I am.
class Atlas {
  constructor(canvas) {
    this.canvas = Object.assign(canvas, { width: WIDE, height: DEEP });
    this.pen = canvas.getContext('2d');
    input(canvas, 'click', e => {
      if (canvas.hidden) return;
      const x = clamp(Math.floor(e.offsetX / canvas.clientWidth * WIDE), 0, WIDE - 1);
      const y = clamp(Math.floor(e.offsetY / canvas.clientHeight * DEEP), 0, DEEP - 1);
      if (tour) tour.next(now, { at: [x, y], when: 'noon', stay: true });
      this.toggle();
    });
  }
  begin(of) { this.world = of; this.turn = null; this.canvas.hidden = true; }
  toggle() { this.canvas.hidden = !this.canvas.hidden; this.turn = null; }
  draw(now) {
    if (this.canvas.hidden || this.turn === (this.turn = `${this.world.turn} ${Math.floor(now * 3)}`)) return;
    const { world: w, pen } = this, image = pen.createImageData(WIDE, DEEP), out = new Uint32Array(image.data.buffer);
    for (let i = 0; i < out.length; i++) {
      if (!w.open_ && !w.known[i]) { out[i] = 0xff2c1c1a; continue; }
      const roof = w.places.houses[w.house[i]]?.roof, thing = roof ? null : w.thingAt(i), ground = roof ?? w.groundAt(i).key;
      const hex = thing?.tree || thing?.ore ? thing.color : (w.styles[w.style[i]]?.colors[ground] ?? GROUND[ground].colors)[0];
      // (A tree is a dot of its colour on the green.)
      const by = thing?.tree ? 0.72 : 1;
      out[i] = 0xff000000 | ((hex & 255) * by) << 16 | ((hex >> 8 & 255) * by) << 8 | (hex >> 16 & 255) * by;
    }
    pen.putImageData(image, 0, 0);
    // (Where there are books to read is seen from afar.)
    pen.fillStyle = '#ffd860';
    for (const h of w.places.houses) if (h?.kind === 'library' && (w.open_ || w.known[h.y * WIDE + h.x])) pen.fillRect(h.x - 1, h.y - 1, h.w + 2, h.h + 2);
    const [x, y] = tour ? tour.eye(now) : [w.me.x, w.me.y];
    if (Math.floor(now * 3) % 2 || paused) (pen.fillStyle = '#fff', pen.fillRect(x - 3, y, 7, 1), pen.fillRect(x, y - 3, 1, 7));
  }
}

let last = 0;
const loop = guard(time => {
  const dt = Math.min((time - last) / 1000, 0.1);
  last = time;
  if (making.hidden && !render.gl.isContextLost()) {
    if (!paused) now += dt;
    // (The land waits while a word of it is read.)
    if (tour && ui.card && !paused) tour.since += dt;
    walk();
    frame();
  }
  requestAnimationFrame(loop);
}, true);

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
  // (Nobody walks with his eyes on the map.)
  if (tour || !$('atlas').hidden || now < due) return;
  if (held.size) world.go(...[...held.values()].at(-1), now);
  else if (route) follow();
  else return;
  due = now + STEP;
}

// Sent to a tile I walk there, and sent to someone I walk to them, wherever
// they go, and talk; unless there is a foe I had not seen, or I am hurt, or
// something stands in the way.
function send([x, y], to = null) {
  const steps = world.wayTo(x, y);
  route = steps.length ? { steps, to, left: 60, life: world.me.life, foes: new Set(world.foes()) } : null;
  due = 0;
}
function follow() {
  const { me } = world, { to } = route;
  if (to) {
    if (world.beside().some(t => t.one === to)) return void (route = null, world.talk(to, now));
    route.steps = route.left-- > 0 && world.sees(to.x, to.y) ? world.wayTo(to.x, to.y) : [];
    if (!route.steps.length) return void (route = null);
  }
  const [x, y] = route.steps.shift(), dx = x - me.x, dy = y - me.y;
  const went = Math.abs(dx) + Math.abs(dy) === 1 && world.go(dx, dy, now);
  if (!went || (!to && !route.steps.length) || me.life < route.life || world.foes().some(f => !route.foes.has(f))) route = null;
}

// What else a key does, while it is played or while it is watched.
const ALWAYS = {
  Escape: () => {
    if (!$('atlas').hidden) atlas.toggle();
    else if (ui.shut()) return;
    else if (ui.mode) ui.turnTo(null);
    else if (!tour) ui.self();
  },
  Enter: () => begin(!!tour), KeyM: () => atlas.toggle(),
  Equal: () => nearer(1), Minus: () => nearer(-1),
};
const WATCHING = { KeyR: anew, Tab: () => tour.next(now), Space: () => paused = !paused };
const PLAYING = {
  KeyF: () => ui.press('打'), KeyT: () => ui.press('问'), KeyE: () => ui.press('看'),
  ...Object.fromEntries([1, 2, 3, 4, 5, 6, 7, 8].map(n => [`Digit${n}`, () => { const row = ui.list.children[n - 1]?.target_; if (row) ui.choose(row); }])),
};
const nearer = by => zoom = clamp(zoom + by, -4, 4);

function key(e) {
  const act = ALWAYS[e.code] ?? (tour ? WATCHING : PLAYING)[e.code];
  if (e.ctrlKey || e.metaKey || e.altKey || !(act ?? KEYS[e.code])) return;
  e.preventDefault();
  if (act) return act();
  if (tour) begin(true);
  route = null;
  if (!$('atlas').hidden) return atlas.toggle();
  // (What was under the pointer has moved on.)
  ui.clear();
  if (!e.repeat) (held.set(e.code, KEYS[e.code]), due = 0);
}

const tileAt = (...at) => at.map((v, i) => Math.floor((v * devicePixelRatio / dot + scene.view[i]) / TILE));

// The map is the same under a mouse and a finger: a tap is ui.tap; a hold, or
// the right button, looks a tile up; two fingers, or the wheel, go nearer and
// farther. A mouse that only points is told what it is on.
function handle(map) {
  const fingers = new Map();
  const apart = () => { const [a, b] = [...fingers.values()]; return Math.hypot(a[0] - b[0], a[1] - b[1]); };
  let wide = 0;
  input(map, 'pointerdown', e => {
    fingers.set(e.pointerId, [e.clientX, e.clientY]);
    if (fingers.size === 2) (touch.many = true, wide = apart(), ui.point());
  });
  input(window, 'pointermove', e => {
    if (!fingers.has(e.pointerId)) return;
    fingers.set(e.pointerId, [e.clientX, e.clientY]);
    if (fingers.size !== 2) return;
    const by = apart() / wide;
    if (by > 1.3 || by < 0.77) (nearer(by > 1 ? 1 : -1), wide = apart());
  });
  // (After everyone has been told that the finger is up.)
  for (const kind of ['pointerup', 'pointercancel']) addEventListener(kind, guard(e => setTimeout(guard(() => {
    fingers.delete(e.pointerId);
    if (!fingers.size) touch.many = false;
  }))));
  touch(map, { tap: (x, y) => ui.tap(x, y), hold: (x, y) => ui.aim(x, y), move: (x, y, held) => held && ui.aim(x, y), end: held => held && ui.lift() });
  input(map, 'pointermove', e => { if (e.pointerType === 'mouse' && !e.buttons && !ui.card) ui.aim(e.clientX, e.clientY); });
  input(map, 'pointerleave', e => { if (e.pointerType === 'mouse' && !e.buttons) ui.point(); });
  input(map, 'contextmenu', e => { e.preventDefault(); if (e.button === 2 && !fingers.size) (ui.aim(e.clientX, e.clientY), ui.lift()); });
  input(map, 'wheel', e => (e.preventDefault(), Math.abs(e.deltaY) > 3 && nearer(e.deltaY < 0 ? 1 : -1)), { passive: false });
}

// ------------------------------------------------------------ the start

function graphics() {
  render = new Render($('map'));
  glyphs = new Glyphs(render.gl);
  if (scene) scene.glyphs = glyphs;
  else scene = new Scene(glyphs);
}

async function start() {
  await Promise.all([...document.fonts].map(async f => {
    try { await f.load(); } catch (e) { wrong(e); }
  }));
  // (So that the page is seen before the world is made.)
  await new Promise(done => setTimeout(done, 40));
  graphics();
  $('map').addEventListener('webglcontextlost', guard(e => {
    e.preventDefault();
    wrong(`等候 ${noun('等候').en}`);
  }));
  $('map').addEventListener('webglcontextrestored', guard(graphics, true));
  atlas = new Atlas($('atlas'));
  // `#8` is that world; `#8@3` its third sight, still.
  const [of, sight] = location.hash.slice(1).split('@').map(Number);
  seed = of || 1 + Math.floor(Math.random() * 99999);
  enter(false, sight);
  input(window, 'keydown', key);
  addEventListener('keyup', guard(e => held.delete(e.code)));
  addEventListener('blur', guard(() => (held.clear(), route = null)));
  handle($('map'));
  requestAnimationFrame(time => { last = time; loop(time); });
  // The dictionary is long: it comes once the game is up.
  dictionaryCame = guard(dictionaryCame);
  document.body.append(make('script', { src: 'cedict.js' }));
}

start().catch(e => wrong(e, true));
