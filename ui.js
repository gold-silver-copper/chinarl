// What lies over the map, which is the whole page: what people say over their
// heads, what a place is called and what was once said of it, three verbs under
// the thumb (打 strike, 问 talk, 看 look), and the dictionary.

// ------------------------------------------------------------ fingers

// What a finger or a mouse does to something: a tap, a hold and what follows
// it, or a drag. (`touch.many` while there are two fingers on the map, whose
// lifting is no tap.)
function touch(e, { tap, hold, move, end }) {
  e.addEventListener('pointerdown', d => {
    if (d.button > 0) return;
    d.stopPropagation();
    const [x0, y0] = [d.clientX, d.clientY];
    let held = false, moved = false;
    const timer = hold && setTimeout(() => { if (!moved && !touch.many) (held = true, hold(x0, y0)); }, 380);
    const over = new AbortController(), on = (type, f) => addEventListener(type, e => e.pointerId === d.pointerId && f(e), over);
    const stop = () => (clearTimeout(timer), over.abort());
    on('pointermove', m => {
      if (touch.many) return;
      if (!held && Math.hypot(m.clientX - x0, m.clientY - y0) > 9) (moved = true, clearTimeout(timer));
      if (moved || held) move?.(m.clientX, m.clientY, held);
    });
    on('pointerup', () => {
      stop();
      if (touch.many) return;
      if (held || moved) end?.(held);
      else tap?.(x0, y0);
    });
    on('pointercancel', stop);
  });
  return e;
}

// ------------------------------------------------------------ words

const box = (name, ...children) => make('div', { className: name }, ...children);
const hanzi = (tag, text) => make(tag, { textContent: text, lang: 'zh' });
const small = text => make('small', { textContent: text });
const textOf = side => side.map(([text]) => text).join('');

// A Chinese text whose every character can be looked up: pointed at with a
// mouse, tapped, or slid over.
function words(text, tone = 'plain', noun = null) {
  return [...text].map((c, at) => {
    if (!chinese(c)) return make('span', { textContent: c, lang: 'zh' });
    const span = Object.assign(hanzi('span', c), { className: `word ${tone}`, what: { text, at, noun } });
    span.onpointerenter = e => e.pointerType === 'mouse' && !e.buttons && ui.open(span.what, { span, held: false });
    span.onpointerleave = e => e.pointerType === 'mouse' && ui.card && !ui.held && ui.shut();
    return touch(span, { tap: () => ui.open(span.what, { span }), hold: (x, y) => ui.aim(x, y), move: (x, y) => ui.aim(x, y), end: () => ui.lift() });
  });
}
const wordsIn = line => line.zh.flatMap(run => words(...run));
// (童 on the map is 孩童: it is the 童 of it that was pointed at.)
const askedOf = ({ noun, glyph }) => ({ text: noun.zh, at: Math.max([...noun.zh].indexOf(glyph), 0), noun });

// Every word that a character is in where it stands, the longest first, with
// all that the dictionary has; the game's own meaning of one comes before.
function provenance({ lot, condition, who }) {
  const path = [];
  function show(a) {
    if (a.inputs) {
      a.inputs.forEach(show);
      path.push(...words(a.verb, 'deed'));
    }
    const e = lexicon[a.word];
    path.push(...words(a.word, 'gear', e && noun(a.word, e.pinyin, e.en)), a.inputs ? ' ' : ` (${address(a.at).join(',')}) `);
  }
  show(lot);
  const [x, y] = address(lot.at), here = world.place(x, y)[0];
  return make('p', {}, ...path, '· ', ...words(here), ` (${x}, ${y}) · ${condition}`, ...(who ? [' · ', ...words(who)] : []));
}
function dictionaryOf({ text, at, noun }) {
  const found = Dictionary.around(text, at);
  if (noun && !found.some(f => f.zh === noun.zh)) found.unshift({ zh: noun.zh });
  return found.map(({ zh }) => {
    const own = noun?.zh === zh ? noun : SMALL[zh], all = Dictionary.find(zh);
    if (own) all.sort((a, b) => (b.pinyin === own.pinyin) - (a.pinyin === own.pinyin));
    return make('section', {},
      box('head', ...words(zh, 'gear'), ...(own ? [make('i', { textContent: own.pinyin }), make('b', { textContent: own.en })] : [])),
      ...(own?.tale ? [provenance(own.tale)] : []),
      ...all.map(f => make('p', {}, make('i', { textContent: `${f.pinyin} ` }), [...f.meanings, ...f.rest].join(' · '))),
      ...(own || all.length ? [] : [make('p', { textContent: Dictionary.words.size ? 'not in the dictionary' : 'the dictionary is still coming' })]));
  });
}

// ------------------------------------------------------------ the page

const ARROWS = { '-1,-1': '↖', '0,-1': '↑', '1,-1': '↗', '-1,0': '←', '1,0': '→', '-1,1': '↙', '0,1': '↓', '1,1': '↘' };
// Once the last of a list is chosen, a second tap on it is not a step.
const QUIET = 380;
const reads = line => 2600 + 190 * textOf(line.zh).length;

const ui = {
  begin() {
    for (const t of this.timers ?? []) clearTimeout(t);
    this.timers = new Set();
    this.pins = new Set();
    this.passed = new Map();  // when each kind of thing last said its name
    this.foes = [];           // who has which row of the list
    Object.assign(this, { turn: null, mode: null, list: null, over: null, quiet: 0, aimed: null, tip: null, card: null, held: false, where: null, hurt: null, sky: null, lit: [] });
    $('ui').replaceChildren();
    if (tour) {
      $('ui').append(box('keys', this.button('玩', 'play', () => begin(true)), this.button('图', 'map', () => atlas.toggle()), this.button('新', 'new world', anew)));
      return;
    }
    this.verbs = Object.fromEntries(Object.keys(VERBS).map(verb => [verb, this.key(verb)]));
    this.list = box('list');
    $('ui').append(this.frame = box('frame', make('p', { textContent: 'tap anything to look it up' })), box('foot', this.list, box('keys', ...Object.values(this.verbs))));
  },

  button(zh, en, tap) { return touch(box('key', hanzi('b', zh), small(en)), { tap }); },
  later(f, ms) { const t = setTimeout(() => (this.timers.delete(t), f()), ms); this.timers.add(t); },
  // Takes something away when it has been read; what is being looked up waits.
  fade(e, ms) {
    this.later(() => {
      if (e.matches('.speech, .sky') && this.card) return this.fade(e, 1500);
      e.classList.add('out');
      this.later(() => e.remove(), 500);
    }, ms);
    return e;
  },

  // Keeps something over a tile, or over someone wherever they go. `up` is how
  // far over it, less than nothing under it, null upon it.
  pin(e, at, up, edge = 8) {
    this.pins.add({ e, at, up, edge });
    $('ui').append(e);
    return e;
  },
  place() {
    const by = dot / devicePixelRatio;
    for (const p of this.pins) {
      if (!p.e.isConnected) { this.pins.delete(p); continue; }
      const [x, y] = [p.at.x, p.at.y].map((v, i) => ((v + 0.5) * TILE - scene.view[i]) * by), w = p.e.offsetWidth, h = p.e.offsetHeight;
      const top = p.up === null ? y - h / 2 : p.up < 0 || y - h - p.up < p.edge ? y + Math.abs(p.up) : y - h - p.up;
      p.e.style.translate = `${clamp(Math.round(x - w / 2), p.edge, Math.max(innerWidth - w - p.edge, p.edge))}px ${clamp(Math.round(top), p.edge, Math.max(innerHeight - h - p.edge, p.edge))}px`;
    }
  },

  // ---------------------------------------------------------- what is said

  say(line) {
    const { kind } = line, e = kind === 'speech' ? box('speech', box('zh', ...words(textOf(line.zh.slice(2)))), small(line.from), make('p', { textContent: textOf(line.en.slice(1)) }))
      : kind === 'quote' ? box('said', box('zh', ...wordsIn(line)), small(line.from), make('p', { textContent: textOf(line.en) })) : null;
    if (kind === 'place') this.title(textOf(line.zh).replace('。', ''), textOf(line.en).replace('.', ''));
    else if (kind === 'deed') {
      $('ui').querySelector('.blow')?.remove();
      this.fade(this.pin(box('blow', ...wordsIn(line)), { x: world.me.x, y: world.me.y - 1 }, 22), 1200);
    } else if (kind === 'speech') {
      $('ui').querySelector('.speech')?.remove();
      // (Over his head, or under him who stands lower than I, not to hide me.)
      const low = line.by.y > world.me.y;
      e.classList.toggle('low', low);
      this.fade(this.pin(e, line.by, low ? -26 : 26), reads(line) + 2200);
    } else if (kind === 'quote') {
      // (While the land is only shown, all that is said of a place is there
      // together, until the next.)
      if (!tour || !this.sky) (this.sky?.remove(), $('ui').append(this.sky = box('sky')));
      this.sky.append(e);
      if (!tour) this.fade(this.sky, reads(line) + 2200);
    }
  },
  title(zh, en) {
    $('ui').querySelector('.title')?.remove();
    if (tour) (this.sky?.remove(), this.sky = null, this.shut());
    const e = box('title', box('zh', ...words(zh)), small(en));
    $('ui').append(e);
    this.fade(e, 2400);
  },

  // ---------------------------------------------------------- every frame

  draw() {
    if (!tour) {
      const { me, turn } = world;
      if (this.turn !== turn) (this.turn = turn, this.turned());
      if (this.hurt !== me.life) {
        this.bar ??= box('hurt');
        if (me.life === MY_LIFE) this.bar.remove();
        else if (!this.bar.isConnected) this.pin(this.bar, me, -22, -99);
        this.bar.style.setProperty('--left', `${100 * me.life / MY_LIFE}%`);
        this.hurt = me.life;
      }
    }
    this.place();
  },

  turned() {
    const [zh, en] = world.place(), named = world.site();
    // (Open country is not named at every change of it.)
    if (zh !== this.where && (named || !this.where || world.turn - this.since > 30)) (this.title(zh, en), this.where = zh, this.since = world.turn);
    this.near = world.beside();
    this.keys();
    if (this.near.length < 5) this.pass();
  },

  // Whatever I pass says what it is, in passing.
  pass() {
    const { me, turn } = world, tags = [...$('ui').querySelectorAll('.tag')], taken = [...$('ui').querySelectorAll('.foot > *, .speech, .sky, .card, .tag')];
    const near = [];
    for (let y = me.y - 2; y <= me.y + 2; y++) for (let x = me.x - 2; x <= me.x + 2; x++) {
      const one = world.standing(x, y);
      if (one !== me && world.sees(x, y) && !world.roof(x, y) && (one || world.tile(x, y).thing)) near.push({ x, y, one, far: Math.hypot(x - me.x, y - me.y) - (one ? 4 : 0) });
    }
    const fresh = [];
    for (const { x, y, one } of near.sort((a, b) => a.far - b.far)) {
      const { noun, tone } = world.seen(x, y);
      if (tags.length + fresh.length > 3) break;
      if (turn - (this.passed.get(noun.zh) ?? -99) < 45) continue;
      this.passed.set(noun.zh, turn);
      fresh.push(this.fade(this.pin(box('tag', ...words(noun.zh, tone, noun), small(noun.en)), one ?? { x, y }, 15), 1900));
    }
    // (One that would lie on something else is left out.)
    this.place();
    const boxes = taken.map(e => e.getBoundingClientRect());
    for (const e of fresh) {
      const b = e.getBoundingClientRect();
      if (boxes.some(t => b.left < t.right && t.left < b.right && b.top < t.bottom && t.top < b.bottom)) e.remove();
      else boxes.push(b);
    }
  },

  // ---------------------------------------------------------- the verbs

  // A key is tapped, or slid from: to one of its list, or from 看 to anything.
  key(verb) {
    return touch(box(`key ${VERBS[verb].tone}`), verb === '看' ? {
      tap: () => this.press(verb), hold: (x, y) => this.aim(x, y), move: (x, y) => this.aim(x, y), end: () => this.lift(),
    } : {
      tap: () => this.press(verb), hold: () => this.turnTo(verb),
      move: (x, y) => {
        if (this.mode !== verb) this.turnTo(verb);
        this.over = document.elementsFromPoint(x, y).find(e => e.target_)?.target_ ?? null;
        for (const row of this.list.children) row.classList.toggle('on', !!row.target_ && row.target_ === this.over);
      },
      end: () => { const { over } = this; this.over = null; if (over) this.choose(over); },
    });
  },
  // Those near that a verb is for: whom I last spoke to is the first.
  of(verb) { return this.near.filter(t => t.verb === verb).sort((a, b) => (b.one.spoke ?? -1) - (a.one.spoke ?? -1)); },
  // Pressed again, a verb is let go of; and where there is only one to do it to,
  // it is done.
  press(verb) {
    const all = this.of(verb);
    if (this.mode === verb) this.turnTo(null);
    else if (verb === '看' || all.length > 1) this.turnTo(verb);
    else if (all.length) this.choose(all[0]);
  },
  choose(target) {
    // (In a fight the list stays; to talk to somebody is to be done with it.)
    if (target.verb !== '打') this.mode = null;
    this.shut();
    this.quiet = performance.now() + QUIET;
    route = null;
    target.verb === '打' ? world.hit(target.one, now) : world.talk(target.one, now);
  },
  // What a tap means now: whom to strike or talk to, what to look up, or (null)
  // where to go.
  turnTo(mode) {
    this.mode = mode;
    if (mode && mode !== '看') this.shut();
    this.keys();
  },

  keys() {
    if (this.mode !== '看' && !this.of(this.mode).length) this.mode = null;
    this.rows();
    this.frame.classList.toggle('on', this.mode === '看');
    for (const [verb, e] of Object.entries(this.verbs)) {
      const all = this.of(verb), look = verb === '看', { en, many } = VERBS[verb];
      e.replaceChildren(hanzi('b', verb), small(look ? (this.mode === verb ? 'done' : en) : !all.length ? en : all.length === 1 ? all[0].what.noun.en.split(' ').at(-1) : `${all.length} ${many}`));
      e.classList.toggle('none', !look && !all.length);
      e.classList.toggle('on', this.mode === verb);
    }
  },
  // Who there is to choose from. In a fight the list stays open, a tap a blow,
  // and a row is one foe's as long as the fight lasts: when he falls it is
  // empty, so that the next tap is never for somebody else.
  rows() {
    const verb = this.mode, all = this.of(verb), fight = verb === '打';
    if (!fight) this.foes = [];
    else for (const t of all) if (!this.foes.includes(t.one)) this.foes.push(t.one);
    const rows = fight ? this.foes.map(one => all.find(t => t.one === one)) : all;
    this.list.classList.toggle('two', fight || rows.length > 3);
    this.list.replaceChildren(...rows.map((t, i) => {
      if (!t) return box('row fallen');
      const { noun, glyph } = t.what;
      const e = touch(box(`row ${VERBS[verb].tone}`, hanzi('b', glyph), fight ? make('em', { textContent: ARROWS[[t.x - world.me.x, t.y - world.me.y]] }) : hanzi('span', noun.zh), small(noun.en)), { tap: () => this.choose(t), hold: () => this.open(askedOf(t.what)) });
      if (fight) e.style.setProperty('--left', `${100 * t.one.life / Math.max(WHO[t.one.who].life, t.one.life)}%`);
      e.target_ = t;
      return e;
    }));
  },

  // ---------------------------------------------------------- the dictionary

  // Says what is under a finger or the mouse, over it, so that it can be seen.
  aim(x, y) {
    const under = document.elementsFromPoint(x, y), span = under.find(e => e.what), tile = !span && under[0] === $('map') && tileAt(x, y), seen = tile && world.seen(...tile);
    this.point();
    this.aimed = span ? { what: span.what, span, y } : seen ? { what: askedOf(seen), y } : null;
    if (!this.aimed) return;
    const { what } = this.aimed, zh = what.noun?.zh ?? Dictionary.around(what.text, what.at)[0].zh, [found] = Dictionary.find(zh);
    const { pinyin, en } = what.noun ?? SMALL[zh] ?? { pinyin: found?.pinyin ?? '', en: found?.meanings[0] ?? '' };
    this.point(tile, x, y, zh, pinyin, en);
  },
  // The label at a tile, or none.
  point(tile, x, y, zh, pinyin, en) {
    this.tip?.remove();
    this.ring?.remove();
    this.tip = this.ring = null;
    if (!zh) return;
    this.tip = box('tip', hanzi('b', zh), make('i', { textContent: pinyin }), small(en.slice(0, 32)));
    $('ui').append(this.tip);
    const w = this.tip.offsetWidth, h = this.tip.offsetHeight;
    this.tip.style.translate = `${clamp(x - w / 2, 6, innerWidth - w - 6)}px ${y - h - 24 < 4 ? y + 34 : y - h - 24}px`;
    if (tile) this.ring = this.pin(box('ring'), { x: tile[0], y: tile[1] }, null, -99);
  },
  lift() {
    const { aimed } = this;
    this.point();
    this.aimed = null;
    if (aimed) this.open(aimed.what, aimed);
  },

  // The card: at the top, or at the foot when that would cover what was asked.
  open(what, { span = null, y = 0, held = true } = {}) {
    if (!held && this.held) return;
    const at = span ? span.getBoundingClientRect().top : y, talk = $('ui').querySelector('.speech, .sky');
    this.show(dictionaryOf(what), at < innerHeight * (talk ? 0.62 : 0.45), held);
    if (!span?.isConnected) return;
    const [{ zh, from = what.at }] = Dictionary.around(what.text, what.at), all = [...span.parentNode.children], first = all.indexOf(span) - (what.at - from);
    this.lit = all.slice(first, first + [...zh].length);
    for (const s of this.lit) s.classList.add('lit');
  },
  show(inside, low = false, held = true) {
    this.shut();
    this.held = held;
    $('ui').append(this.card = box(`card ${low ? 'low' : ''} ${held ? '' : 'passing'}`, ...inside));
  },
  // Closes what is open; true if anything was.
  shut() {
    const { card } = this;
    card?.remove();
    for (const s of this.lit) s.classList.remove('lit');
    Object.assign(this, { card: null, held: false, lit: [] });
    this.point();
    return !!card;
  },

  // ---------------------------------------------------------- the map

  // A tap on the land: what is open closes; then it is somebody beside me, or
  // me, or a place to go to.
  tap(x, y) {
    if (!tour && performance.now() < this.quiet) return;
    if (!$('atlas').hidden) return atlas.toggle();
    if (this.mode === '看' || (tour && !this.card)) return (this.aim(x, y), this.lift());
    if (this.shut() || tour) return;
    const at = tileAt(x, y), one = world.sees(...at) && world.standing(...at), near = this.near.find(t => t.one && t.one === one);
    if (one === world.me) this.self();
    else if (near && near.verb !== '看') this.choose(near);
    else send(at, one && talks(one) ? one : null);
  },

  // Me: where, when, how well, with what; the map, and all that was said.
  self() {
    const [zh, en] = world.place(), [hour_, when] = hour(turning(world));
    this.show([
      box('head', ...words(zh, 'place'), small(en)), box('head', ...words(hour_), small(when)),
      box('life', ...Array.from({ length: MY_LIFE }, (_, i) => Object.assign(hanzi('span', '命'), { className: i < world.me.life ? '' : 'lost' }))),
      box('things', ...Object.values(GEAR).map(g => box('', ...words(g.zh, 'gear', g), small(g.en)))),
      box('keys', this.button('图', 'map', () => (this.shut(), atlas.toggle())), this.button('记', 'said', () => this.log()), this.button('看', 'watch', () => begin(false)), this.button('新', 'new', anew)),
    ]);
  },
  log() {
    this.show(world.log.slice(-40).map(l => make('section', {}, box('zh', ...wordsIn(l)), small(l.from ?? ''), make('p', { textContent: textOf(l.en) }))));
    this.card.classList.add('log');
    this.card.scrollTop = this.card.scrollHeight;
  },
};
