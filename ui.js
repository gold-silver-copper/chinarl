// What lies over the map, which is the whole page: what people say over their
// heads, what a place is called and what was once said of it, three verbs under
// the thumb (打 strike, 问 talk, 看 look), and the dictionary.

// ------------------------------------------------------------ fingers

// What a finger or a mouse does to something: a tap, a hold and what follows
// it, or a drag. (`touch.many` while there are two fingers on the map, whose
// lifting is no tap.)
function touch(e, { tap, hold, move, end }) {
  input(e, 'pointerdown', d => {
    if (d.button > 0) return;
    d.stopPropagation();
    const [x0, y0] = [d.clientX, d.clientY];
    // The map itself survives a change of world. A gesture on it does not.
    const here = world, current = () => world === here && e.isConnected && making.hidden;
    let held = false, moved = false;
    const timer = hold && setTimeout(guard(() => { if (current() && !moved && !touch.many) (held = true, hold(x0, y0)); }), 380);
    const over = new AbortController(), on = (type, f) => addEventListener(type, guard(e => e.pointerId === d.pointerId && f(e)), over);
    const stop = () => (clearTimeout(timer), over.abort());
    on('pointermove', m => {
      if (!current() || touch.many) return;
      if (!held && Math.hypot(m.clientX - x0, m.clientY - y0) > 9) (moved = true, clearTimeout(timer));
      if (moved || held) move?.(m.clientX, m.clientY, held);
    });
    on('pointerup', () => {
      stop();
      if (!current() || touch.many) return;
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
// mouse, tapped, or slid over. (`named` is true of the names of men and books.)
function words(text, tone = 'plain', noun = null, named = false) {
  return [...text].map((c, at) => {
    if (!chinese(c)) return make('span', { textContent: c, lang: 'zh' });
    const span = Object.assign(hanzi('span', c), { className: `word ${tone}`, what: { text, at, noun, named } });
    input(span, 'pointerenter', e => e.pointerType === 'mouse' && !e.buttons && ui.open(span.what, { span, held: false }));
    input(span, 'pointerleave', e => e.pointerType === 'mouse' && ui.card && !ui.held && ui.shut());
    return touch(span, { tap: () => ui.open(span.what, { span }), hold: (x, y) => ui.aim(x, y), move: (x, y) => ui.aim(x, y), end: () => ui.lift() });
  });
}
// A running text of both languages, in which what is Chinese can be looked up.
const lookable = (text, named) => text.split(/(\p{Script=Han}+)/u).flatMap(part => chinese(part) ? words(part, 'plain', null, named) : [part]);
const wordsIn = line => line.zh.flatMap(run => words(...run));
// The English of a line under it, each word in the colour that it has above.
const glossesOf = line => make('small', {}, ...line.en.map(([text, tone]) => make('span', { textContent: text, className: tone })));
// A word that the page says itself, and what it means.
const said_ = zh => [hanzi('span', zh), ` ${noun(zh).en}`];
// (童 on the map is 孩童: it is the 童 of it that was pointed at.)
const askedOf = ({ noun, glyph, tale, read }) => ({ text: noun.zh, at: Math.max([...noun.zh].indexOf(glyph), 0), noun, glyph, tale, read });

// Every word that a character is in where it stands, the longest first, with
// all that the dictionary has; the meaning that the game goes by comes before. A
// thing may be seen as a character that is not in its name (雉 is 野鸡): then that
// is told of too. What only sends its reader on to another word is followed.
function dictionaryOf({ text, at, noun: word, glyph, named }) {
  const found = Dictionary.around(text, at);
  if (word && !found.some(f => f.zh === word.zh)) found.unshift({ zh: word.zh });
  if (glyph && !text.includes(glyph)) found.splice(1, 0, { zh: glyph });
  for (const { zh } of [...found]) for (const on of Dictionary.beyond(zh)) if (!found.some(f => f.zh === on)) found.push({ zh: on });
  return found.map(({ zh }) => {
    const own = word?.zh === zh ? word : null, all = Dictionary.find(zh), same = f => own && soundOf(f.pinyin) === soundOf(own.pinyin);
    if (own) all.sort((a, b) => same(b) - same(a));
    // (老子 who wrote the book, before 老子 the father.)
    else if (named) all.sort((a, b) => /^[A-Z]/.test(b.pinyin) - /^[A-Z]/.test(a.pinyin));
    return make('section', {},
      box('head', ...words(zh, 'gear', own), ...(own ? [make('i', { textContent: own.pinyin }), make('b', { textContent: own.en })] : [])),
      ...all.map(f => make('p', {}, ...(same(f) ? [] : [make('i', { textContent: `${f.pinyin} ` })]), ...lookable([...f.meanings, ...f.rest].join(' · ')))),
      ...(own || all.length ? [] : [make('p', {}, ...said_(Dictionary.words.size ? '无' : '等候'))]));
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
    Object.assign(this, { turn: null, mode: null, list: null, over: null, quiet: 0, aimed: null, tip: null, card: null, held: false, under: null, keep: null, where: null, hurt: null, sky: null, lit: [] });
    $('ui').replaceChildren();
    if (tour) {
      $('ui').append(box('keys', this.button('玩', () => begin(true)), this.button('图', () => atlas.toggle()), this.button('新', anew)));
      return;
    }
    this.verbs = Object.fromEntries(Object.keys(VERBS).map(verb => [verb, this.key(verb)]));
    this.list = box('list');
    $('ui').append(this.frame = box('frame', make('p', {}, ...said_('查阅'))), box('foot', this.list, box('keys', ...Object.values(this.verbs))));
  },

  button(zh, tap) { return touch(box('key', hanzi('b', zh), small(noun(zh).en)), { tap }); },
  later(f, ms) { const t = setTimeout(guard(() => (this.timers.delete(t), f())), ms); this.timers.add(t); },
  // Takes something away when it has been read. What was said stays while I stand
  // where I heard it, or look a word up, or have the mouse on it.
  fade(e, ms, turn = world.turn) {
    const said = e.matches('.speech, .sky');
    this.later(() => {
      if (!e.isConnected) return;
      if (said && (this.card || e.matches(':hover') || (!tour && world.turn === turn))) return this.fade(e, 700, turn);
      e.classList.add('out');
      this.later(() => {
        // (Whoever was about to touch it does not want to walk there.)
        if (said) this.quiet = performance.now() + QUIET;
        e.remove();
      }, 500);
    }, ms);
    return e;
  },
  // What was said, that a tap beside its words puts away.
  told(e) { return touch(e, { tap: () => this.shut() || tour || e.remove() }); },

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
    const { kind } = line, e = kind === 'speech' ? this.told(box('speech', box('zh', ...words(textOf(line.zh.slice(2)))), make('small', {}, ...lookable(line.from ?? '', true)), make('p', { textContent: textOf(line.en.slice(1)) })))
      : kind === 'quote' ? this.told(box('said', box('zh', ...wordsIn(line)), make('small', {}, ...lookable(line.from ?? '', true)), make('p', { textContent: textOf(line.en) }))) : null;
    if (kind === 'place') this.title(line);
    else if (kind === 'deed') {
      $('ui').querySelector('.blow')?.remove();
      this.fade(this.pin(box('blow', box('zh', ...wordsIn(line)), glossesOf(line)), { x: world.me.x, y: world.me.y - 1 }, 22), 1200);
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
  title(line) {
    $('ui').querySelector('.title')?.remove();
    if (tour) (this.sky?.remove(), this.sky = null, this.clear());
    const e = box('title', box('zh', ...wordsIn(line)), glossesOf(line));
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
    const place = world.place(), { zh } = place, named = world.site();
    // (Open country is not named at every change of it.)
    if (zh !== this.where && (named || !this.where || world.turn - this.since > 30)) (this.title(arrive(place)), this.where = zh, this.since = world.turn);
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
    this.clear();
    this.quiet = performance.now() + QUIET;
    route = null;
    target.verb === '打' ? world.hit(target.one, now) : world.talk(target.one, now);
  },
  // What a tap means now: whom to strike or talk to, what to look up, or (null)
  // where to go.
  turnTo(mode) {
    this.mode = mode;
    if (mode && mode !== '看') this.clear();
    this.keys();
  },

  keys() {
    if (this.mode !== '看' && !this.of(this.mode).length) this.mode = null;
    this.rows();
    this.frame.classList.toggle('on', this.mode === '看');
    for (const [verb, e] of Object.entries(this.verbs)) {
      const all = this.of(verb), look = verb === '看', { en } = VERBS[verb];
      e.replaceChildren(hanzi('b', verb), small(all.length > 1 ? `${en} · ${all.length}` : !look && all.length ? all[0].what.noun.en : en));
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
    this.aimed = span ? { what: span.what, span, y } : seen ? { what: askedOf(seen), y, x } : null;
    if (!this.aimed) return;
    const { what } = this.aimed, zh = what.noun?.zh ?? Dictionary.around(what.text, what.at)[0].zh, [found] = Dictionary.find(zh);
    const { pinyin, en } = what.noun ?? { pinyin: found?.pinyin ?? '', en: found?.meanings[0] ?? '' };
    this.point(tile, x, y, zh, pinyin, en);
  },
  // The label at a tile, or none.
  point(tile, x, y, zh, pinyin, en) {
    this.tip?.remove();
    this.ring?.remove();
    this.tip = this.ring = null;
    if (!zh) return;
    this.tip = box('tip', hanzi('b', zh), make('i', { textContent: pinyin }), small(en));
    $('ui').append(this.tip);
    const w = this.tip.offsetWidth, h = this.tip.offsetHeight;
    this.tip.style.translate = `${clamp(x - w / 2, 6, innerWidth - w - 6)}px ${y - h - 24 < 4 ? y + 34 : y - h - 24}px`;
    if (!tile) return;
    this.ring = this.pin(box('ring'), { x: tile[0], y: tile[1] }, null, -99);
    this.ring.style.width = this.ring.style.height = `${TILE * dot / devicePixelRatio}px`;
  },
  lift() {
    const { aimed } = this;
    this.point();
    this.aimed = null;
    if (aimed) this.open(aimed.what, aimed);
  },

  // The card of a word or of what is at a tile. What was asked of, with all that
  // was said there, stays in sight beside it; a word of a card opens in its place.
  open(what, { span = null, x = innerWidth / 2, y = 0, held = true } = {}) {
    if (!held && this.held) return;
    const from_ = span?.closest('.card'), about = span?.closest('.speech, .said, .title') ?? span;
    const keep = from_ ? this.keep : about ? about.getBoundingClientRect() : { left: x - 24, right: x + 24, top: y - 24, bottom: y + 24 };
    const inside = dictionaryOf(what), tale = what.tale?.();
    // (How a thing came to be there is said after what it is.)
    if (tale) inside.splice(1, 0, make('section', {}, box('zh', ...wordsIn(tale)), glossesOf(tale)));
    if (what.read) inside.splice(1, 0, box('keys', this.button('读', () => this.shelf(what.read))));
    // (What was said, what I am and what I read are there again when the word is closed.)
    const under = from_?.matches('.log, .self, .book') ? { card: from_, top: from_.scrollTop } : from_ ? this.under : null;
    this.show(inside, keep, held);
    this.under = under;
    if (!span?.isConnected) return;
    const [{ zh, from = what.at }] = Dictionary.around(what.text, what.at), all = [...span.parentNode.children], first = all.indexOf(span) - (what.at - from);
    this.lit = all.slice(first, first + [...zh].length);
    for (const s of this.lit) s.classList.add('lit');
  },
  show(inside, keep = null, held = true) {
    this.under = null;
    this.shut();
    Object.assign(this, { held, keep });
    $('ui').append(this.card = box(`card ${held ? '' : 'passing'}`, ...inside));
    if (keep) this.beside(keep);
  },
  // Puts the card where all or most of it has room beside `keep`: over it, under
  // it, or at a side, and no larger than that room.
  beside(keep) {
    const { style } = this.card, gap = 12, foot = $('ui').querySelector('.foot, .keys').getBoundingClientRect(), low = foot.top - gap;
    const wide = Math.min(420, innerWidth - 2 * gap), middle = (innerWidth - wide) / 2, need = this.card.scrollHeight + 6;
    const rooms = [
      { left: middle, wide, top: gap, bottom: Math.min(keep.top - gap, low) },
      { left: middle, wide, top: Math.max(keep.bottom + gap, gap), bottom: low },
      { left: gap, wide: Math.min(wide, keep.left - 2 * gap), top: gap, bottom: foot.left < keep.left - gap ? low : innerHeight - gap },
      { left: innerWidth - gap - Math.min(wide, innerWidth - keep.right - 2 * gap), wide: Math.min(wide, innerWidth - keep.right - 2 * gap), top: gap, bottom: foot.right > keep.right + gap ? low : innerHeight - gap },
    ].map(r => ({ ...r, good: r.wide < 240 ? 0 : Math.min((r.bottom - r.top) / (need * wide / r.wide), 1) }));
    const best = rooms.reduce((a, b) => b.good > a.good ? b : a);
    // (Where there is hardly any, it lies on what was said, as low as it can.)
    const room = best.good === 1 || best.bottom - best.top > 90 ? best : { left: middle, wide, top: gap, bottom: low };
    Object.assign(style, { left: `${room.left}px`, right: 'auto', width: `${room.wide}px`, margin: 0, maxHeight: `${room.bottom - room.top}px` });
    const high = this.card.offsetHeight, top = room === rooms[0] ? room.top : room === rooms[1] ? room.bottom - high : clamp(keep.top, room.top, Math.max(room.bottom - high, room.top));
    style.top = `${top}px`;
  },
  clear() { while (this.shut()); },
  // Closes what is open, and shows again what a word was opened from; true if
  // anything was open.
  shut() {
    const { card, under } = this;
    card?.remove();
    for (const s of this.lit) s.classList.remove('lit');
    Object.assign(this, { card: null, held: false, lit: [], under: null, keep: null });
    this.point();
    if (under) {
      $('ui').append(this.card = under.card);
      this.held = true;
      under.card.scrollTop = under.top;
    }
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
    this.turnTo(null);
    const lines = [arrive(world.place()), hour(turning(world))];
    this.show([
      ...lines.map(line => box('head', ...wordsIn(line), glossesOf(line))),
      box('life', ...Array.from({ length: MY_LIFE }, (_, i) => Object.assign(hanzi('span', '命'), { className: i < world.me.life ? '' : 'lost' }))),
      box('things', ...Object.values(GEAR).map(g => box('', ...words(g.zh, 'gear', g), small(g.en)))),
      box('keys', this.button('图', () => (this.shut(), atlas.toggle())), this.button('记', () => this.log()), this.button('看', () => begin(false)), this.button('新', anew)),
    ]);
    this.card.classList.add('self');
  },
  // The books that somebody has, to choose one of; `at` is where to open what is dipped into.
  shelf({ books, at }) {
    if (books.length === 1) return this.read(DIPPED.has(books[0]) ? at : 0, books[0]);
    this.show(books.map(by => this.leaf(SHELVED[by], TRANSLATIONS[by], () => this.read(DIPPED.has(by) ? at : 0, by))));
    this.card.classList.add('book');
  },
  leaf(zh, en, tap) { return touch(box('leaf', hanzi('b', zh), small(en)), { tap }); },
  // A tale of a book: which, by a number as large as you like.
  read(n, by = 'strange') {
    const tales = SHELF[by];
    if (!tales) {
      this.show([box('head', ...said_('等候'))]);
      const { card } = this;
      // (Unless something else has been opened since.)
      return document.body.append(make('script', { src: `book-${by}.js`, onload: guard(() => this.card === card && this.read(n, by)) }));
    }
    const at = (n % tales.length + tales.length) % tales.length, { zh, en, from, steps } = tales[at];
    this.show([
      box('head', ...words(zh, 'gear', null, true), make('b', { textContent: en })), make('small', {}, ...lookable(from, true)),
      ...steps.map(step => step ? make('section', {}, box('zh', ...words(step[0])), make('p', { textContent: step[1] })) : box('gap', '……')),
      ...(tales.length > 1 ? [box('keys', this.button('上页', () => this.read(at - 1, by)), this.button('目录', () => this.contents(by, at)), this.button('下页', () => this.read(at + 1, by)))] : []),
    ]);
    this.card.classList.add('book');
  },
  contents(by, at) {
    this.show(SHELF[by].map(({ zh, en }, i) => this.leaf(zh, en, () => this.read(i, by))));
    this.card.classList.add('book');
    this.card.children[at].scrollIntoView({ block: 'center' });
  },
  log() {
    this.show(world.log.slice(-40).map(l => make('section', {}, box('zh', ...wordsIn(l)), ...(l.from ? [make('small', {}, ...lookable(l.from, true)), make('p', { textContent: textOf(l.en) })] : [glossesOf(l)]))));
    this.card.classList.add('log');
    this.card.scrollTop = this.card.scrollHeight;
  },
};
