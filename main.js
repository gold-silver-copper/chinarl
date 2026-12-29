// The page: the land showing itself, or in your hands, and a map of the whole.
// What lies over it is ui.js.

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
let said = 0, looked = '';         // how much of the log has been shown, and what I saw from

// Begins to show the world, or to play it. (Each has it fresh: what lived
// while it was shown did not happen.)
function begin(play) {
  world = new World(seed);
  tour = play ? null : new Tour(world);
  [now, said, looked, route] = [0, 0, '', null];
  scene?.begin();
  atlas?.begin(world);
  ui.begin(play);
  location.hash = seed;
}

// Another world. (It takes a moment to make one, and the page says so first.)
function anew() {
  seed = 1 + Math.floor(Math.random() * 99999);
  $('making').hidden = false;
  setTimeout(() => { begin(!tour); $('making').hidden = true; }, 40);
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
    canvas.onclick = e => {
      const [x, y] = [e.offsetX / canvas.clientWidth * WIDE, e.offsetY / canvas.clientHeight * DEEP].map(Math.floor);
      if (tour) tour.next(now, { at: [x, y], when: 'noon', stay: true });
      this.toggle();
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

function key(e) {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const verb = { KeyF: '打', KeyT: '问', KeyE: '看' }[e.code], row = /^Digit([1-8])$/.exec(e.code)?.[1];
  if (e.code === 'Escape') {
    if (!$('atlas').hidden) atlas.toggle();
    else if (ui.shut()) return;
    else if (ui.reading) ui.read(false);
    else if (ui.asked) ui.ask(null);
    else if (!tour) begin(false);
  } else if (verb && !tour) verb === '看' ? ui.read(!ui.reading) : ui.press(verb);
  else if (row && ui.asked) { const t = ui.list.children[row - 1]?.target_; if (t) ui.choose(t); }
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
    route = null;
    ui.shut();
    paused = false;
    if (!e.repeat) (held.set(e.code, KEYS[e.code]), due = 0);
  } else return;
  e.preventDefault();
}

const tileAt = (...at) => at.map((v, i) => Math.floor((v * devicePixelRatio / dot + scene.view[i]) / TILE));

// The map is the same under a mouse and a finger: a tap is ui.tap; a hold, or
// the right button, looks a tile up; two fingers, or the wheel, go nearer and
// farther. A mouse that only points is told what it is on.
function handle(map) {
  const fingers = new Map(), nearer = by => zoom = clamp(zoom + by, -4, 4);
  const apart = () => { const [a, b] = [...fingers.values()]; return Math.hypot(a[0] - b[0], a[1] - b[1]); };
  let wide = 0;
  map.addEventListener('pointerdown', e => {
    fingers.set(e.pointerId, [e.clientX, e.clientY]);
    if (fingers.size === 2) (touch.many = true, wide = apart(), ui.point());
  });
  addEventListener('pointermove', e => {
    if (!fingers.has(e.pointerId)) return;
    fingers.set(e.pointerId, [e.clientX, e.clientY]);
    if (fingers.size !== 2) return;
    const by = apart() / wide;
    if (by > 1.3 || by < 0.77) (nearer(by > 1 ? 1 : -1), wide = apart());
  });
  // (After everyone has been told that the finger is up.)
  for (const kind of ['pointerup', 'pointercancel']) addEventListener(kind, e => setTimeout(() => { fingers.delete(e.pointerId); if (!fingers.size) touch.many = false; }));
  touch(map, { tap: (x, y) => ui.tap(x, y), hold: (x, y) => ui.aim(x, y), move: (x, y, held) => held && ui.aim(x, y), end: held => held && ui.lift() });
  map.addEventListener('pointermove', e => { if (e.pointerType === 'mouse' && !e.buttons && !ui.card) ui.aim(e.clientX, e.clientY); });
  map.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse' && !e.buttons) ui.point(); });
  map.addEventListener('contextmenu', e => { e.preventDefault(); if (e.button === 2 && !fingers.size) (ui.aim(e.clientX, e.clientY), ui.lift()); });
  map.addEventListener('wheel', e => (e.preventDefault(), Math.abs(e.deltaY) > 3 && nearer(e.deltaY < 0 ? 1 : -1)), { passive: false });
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
  atlas = new Atlas($('atlas'));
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
  requestAnimationFrame(time => { last = time; loop(time); });
  // The dictionary is long: it comes once the game is up.
  document.body.append(make('script', { src: 'cedict.js' }));
}

addEventListener('error', wrong);
start().catch(e => { console.error(e); wrong(e); });
