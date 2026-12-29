// The second round (`ux.html?set=2&ux=1`): one thumb, and up to eight things
// round me. All six share BASE; what differs is how one of the eight is chosen.

const KEYS8 = [[-1, -1], [0, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [0, 1], [1, 1]];
const ARROW = { '-1,-1': '↖', '0,-1': '↑', '1,-1': '↗', '-1,0': '←', '1,0': '→', '-1,1': '↙', '0,1': '↓', '1,1': '↘' };
const VERB = { 打: 'strike', 问: 'talk to', 看: 'look at' };
// (Anybody can be talked to, as often as I like.)
const talks = one => one && /^[位名个]$/.test(WHO[one.who].one) && !hostile(one.who);
const verbOf = (one, what) => what.tone === 'foe' ? '打' : talks(one) ? '问' : '看';
const rankOf = t => '打问看'.indexOf(t.verb) * 10 + (t.one ? 0 : 5);

// What is on the eight tiles beside me.
function eight() {
  const { me } = world;
  return KEYS8.flatMap(([dx, dy]) => {
    const [x, y] = [me.x + dx, me.y + dy], one = world.standing(x, y);
    if (!world.sees(x, y) || (!one && (!world.tile(x, y).thing || world.roof(x, y)))) return [];
    const what = world.seen(x, y);
    return what ? [{ x, y, dx, dy, one, what, verb: verbOf(one, what), key: what.noun.zh }] : [];
  });
}
const ranked = list => list.map((t, i) => [t, i]).sort((a, b) => rankOf(a[0]) - rankOf(b[0]) || a[1] - b[1]).map(([t]) => t);

const BASE = {
  init() {
    this.told = new Map(); this.k = this.was = null;
    this.eye = touch(el('eye3', make('span', { textContent: '译', lang: 'zh' })), { tap: () => this.gloss(!this.on), hold: () => this.gloss(true), end: (x, y, dx, dy, held) => held && this.gloss(false) });
    root.append(this.eye, this.ui = el('ui'));
    this.on = false;
    this.build?.();
  },
  // The first thing to do to someone or something, wherever it is.
  act(t) {
    this.shut();
    const near = Math.max(Math.abs(t.x - world.me.x), Math.abs(t.y - world.me.y)) <= 1;
    if (t.verb === '打') near ? (world.strike(world.me, t.one, now), world.go(0, 0, now)) : send([t.x, t.y]);
    else if (t.verb === '问') near ? (world.talk(t.one, now), world.go(0, 0, now)) : send([t.one.x, t.one.y]);
    else this.look(t.what);
  },
  tap(x, y) {
    const { me } = world;
    if (x === me.x && y === me.y) { root.append(el('card3 pop self3', lives(), gear(), el('row', button('图', 'map', openMap), button('记', 'said', () => { this.shut(); root.append(el('card3 pop', history(12))); }), button('看', 'watch', () => begin(!!tour)), button('新', 'new', anew)))); return true; }
    const t = eight().find(t => t.x === x && t.y === y);
    if (t && !(t.one && t.verb === '看')) return this.act(t), true;
  },
  look(what) { this.shut(); root.append(el('card3 pop', dict({ text: what.noun.zh, at: 0, noun: what.noun }))); },
  word(what) { this.shut(); root.append(el('card3 pop', dict(what))); },
  place(zh, en) { root.querySelector('.land')?.remove(); const p = el('land', el('zh', ...words(zh)), make('small', { textContent: en })); root.append(p); gone(p, 2200); },
  say(line, kind) {
    if (kind === 'arrive' || kind === 'sight') return;
    if (kind === 'deed') { root.querySelector('.hit')?.remove(); return gone(pin(el('hit', ...wordsIn(line)), [world.me.x, world.me.y - 1], { up: 22 }), 1200); }
    root.querySelector('.bubble, .sky')?.remove();
    const small = make('small', { textContent: line.from }), en = make('p', { textContent: englishOf(line).replace(/^[^:]{1,20}: /, '') });
    const e = kind === 'speech' ? pin(el('bubble', el('zh', ...words(line.zh.slice(2).map(r => r[0]).join(''))), small, en), speaker(line), { up: 26 }) : el('sky', el('zh', ...wordsIn(line)), small, en);
    if (kind !== 'speech') root.append(e);
    gone(e, long(line) + 2200);
  },
  life(n) {
    if (this.was !== null && n < MY_LIFE) { this.bar ??= pin(el('hurt3'), world.me, { up: -22, keep: -99 }); this.bar.style.setProperty('--left', `${n / MY_LIFE * 100}%`); }
    if (n === MY_LIFE) (this.bar?.remove(), this.bar = null);
    this.was = n;
  },
  gloss(on) {
    this.on = on; this.eye.classList.toggle('on', on);
    for (const l of root.querySelectorAll('.label')) l.remove();
    if (!on) return;
    for (const t of about(9).slice(0, 24)) pin(el(`label ${t.what.tone}`, make('i', { textContent: t.what.noun.pinyin }), make('small', { textContent: t.what.noun.en })), t.one ?? [t.x, t.y], { up: -13, keep: 2 });
    place(); this.sift('.label');
  },
  // Of labels that would lie on one another, the nearer to me is kept.
  sift(what) { const taken = [...root.querySelectorAll('.eye3, .ui > *, .bubble, .sky, .card3')].map(e => e.getBoundingClientRect()); for (const l of root.querySelectorAll(what)) { const b = l.getBoundingClientRect(); if (taken.some(t => t.width && b.left < t.right - 2 && t.left < b.right - 2 && b.top < t.bottom - 2 && t.top < b.bottom - 2)) l.remove(); else taken.push(b); } },
  // Whatever I pass says what it is, in passing.
  pass() {
    for (const t of about(3)) {
      const near = Math.max(Math.abs(t.x - world.me.x), Math.abs(t.y - world.me.y)), last = this.told.get(t.what.noun.zh) ?? -99;
      if (near > 2 || world.turn - last < 45 || root.querySelectorAll('.tag').length > 3) continue;
      this.told.set(t.what.noun.zh, world.turn);
      gone(pin(el('tag', ...words(t.what.noun.zh, t.what.tone, t.what.noun), make('small', { textContent: t.what.noun.en })), t.one ?? [t.x, t.y], { up: 15 }), 1900);
    }
    place(); this.sift('.tag');
  },
  each() {
    const k = `${world.turn} ${world.me.x} ${world.me.y} ${this.again ?? ''}`;
    if (k === this.k) return;
    this.k = k; this.near = eight(); this.draw?.();
    if (this.on) this.gloss(true); else if (this.near.length < 5) this.pass();
  },
  async demo(t) {
    await t.cap(this.intro); await t.wait(1900);
    await t.walk(5, 0, 'Walking past things: each says what it is in English, and is quiet again.');
    await t.meet('People speak over their own heads.');
    await t.hold('.eye3', 'Hold 译 when lost: everything in sight explains itself.', 2300);
    await t.tapMe('No button for me: I tap myself.'); await t.wait(1700); await t.close();
    await trial(t, this);
    await t.cap('And with everything moving: a real fight.');
    await brawl(t, this);
  },
};
const chip3 = (t, cls, ...kids) => { const e = touch(el(`${cls} v${'打问看'.indexOf(t.verb)}`, ...kids), { tap: () => D.act(t), hold: () => D.look(t.what) }); e.dataset.k = t.key; return e; };
const Z = (tag, text) => make(tag, { textContent: text, lang: 'zh' });

const THUMBS = [
  { // 1. One row, the likeliest first; the rest is a swipe away.
    intro: 'A row of verb and noun, the most pressing first. It scrolls.',
    build() { this.ui.className = 'ui row3'; },
    draw() {
      const near = ranked(this.near), far = about(7).filter(t => t.one && !near.some(n => n.one === t.one)).map(t => ({ ...t, verb: verbOf(t.one, t.what), key: t.what.noun.zh })).filter(t => t.verb !== '看').slice(0, 3);
      this.ui.replaceChildren(...[...near, ...far].map(t => chip3(t, 'chip3', el('zh', Z('b', t.verb), Z('span', t.key)), make('small', { textContent: `${VERB[t.verb]} ${t.what.noun.en}` }))));
      this.ui.scrollLeft = 0;
    },
    async reach(h, t) { const e = h.item(t.key); if (!e) return false; const b = e.getBoundingClientRect(); if (b.right > innerWidth - 4 || b.left < 0) { await h.go(b.left > 0 ? innerWidth - 70 : 70, innerHeight - 46, 260); await h.press(50); this.ui.scrollBy({ left: b.left - 60, behavior: 'smooth' }); await h.slideTo(clamp(h.at[0] - (b.left - 60), 30, innerWidth - 30), h.at[1], 300); h.swipes++; await h.liftOff(); await h.wait(350); } return h.tapItem(t.key); },
  },
  { // 2. A pad whose keys are the tiles about me.
    intro: 'Nine keys, laid out as the ground is: what is on my left is the left key. An empty way is a step.',
    build() { this.ui.className = 'ui pad3'; },
    draw() {
      const { me } = world;
      this.ui.replaceChildren(...[[-1, -1], [0, -1], [1, -1], [-1, 0], [0, 0], [1, 0], [-1, 1], [0, 1], [1, 1]].map(([dx, dy]) => {
        const t = this.near.find(t => t.dx === dx && t.dy === dy);
        if (t) return chip3(t, 'key3', Z('span', t.what.glyph ?? t.key), make('small', { textContent: t.what.noun.en.split(' ').at(-1).slice(0, 8) }));
        if (!dx && !dy) return touch(el('key3 mid3', Z('span', '等'), make('small', { textContent: 'wait' })), { tap: () => world.go(0, 0, now) });
        const way = !(dx && dy) && world.open('me', me.x + dx, me.y + dy);
        return touch(el(`key3 ${way ? 'way3' : 'no3'}`, make('b', { textContent: way ? { '0,-1': '▲', '0,1': '▼', '-1,0': '◀', '1,0': '▶' }[`${dx},${dy}`] : '' })), { tap: () => way && (this.shut(), world.go(dx, dy, now)) });
      }));
    },
    reach: (h, t) => h.tapItem(t.key),
  },
  { // 3. All of them at once, in two short rows, and nothing when there is nobody.
    intro: 'Nothing on the screen until something is beside me; then all of it at once, four to a row.',
    build() { this.ui.className = 'ui grid3'; },
    draw() { this.ui.replaceChildren(...ranked(this.near).map(t => chip3(t, 'cell3', el('zh', Z('b', t.verb), Z('span', t.what.glyph ?? t.key)), make('small', { textContent: t.what.noun.en.split(' ').at(-1).slice(0, 9) })))); },
    reach: (h, t) => h.tapItem(t.key),
  },
  { // 4. No buttons: when it is crowded I am shown it from nearer.
    intro: 'No buttons at all. When there are several about me the view comes in, until the tiles are the size of a thumb.',
    build() { zoom = 0; },
    draw() {
      const n = this.near.length, close = this.close_ ? n > 1 : n > 2;
      if (close !== this.close_) (this.close_ = close, zoom = close ? 3 : 0);
      for (const l of root.querySelectorAll('.verb3')) l.remove();
      if (close) for (const t of this.near) pin(el(`verb3 v${'打问看'.indexOf(t.verb)}`, Z('b', t.verb), make('small', { textContent: t.what.noun.en.split(' ').at(-1).slice(0, 8) })), t.one ?? [t.x, t.y], { up: -23, keep: 2 });
    },
    async reach(h, t) { await h.go(...spotOf(t.x, t.y), 340); h.size(TILE * scale()); await h.press(70); await h.lift(); return true; },
  },
  { // 5. One button that knows the likeliest thing; a slide from it means another.
    intro: 'One button, always in one place. Tap: the obvious thing. Slide from it towards someone: them.',
    build() {
      this.ui.className = 'ui one3';
      this.pick = null;
      const at = (dx, dy) => Math.hypot(dx, dy) < 26 ? null : KEYS8.map(k => [k, (k[0] * dx + k[1] * dy) / Math.hypot(...k)]).sort((a, b) => b[1] - a[1])[0][0];
      const aim = (dx, dy) => { const k = at(dx, dy); this.pick = k && { k, t: this.near.find(t => t.dx === k[0] && t.dy === k[1]) }; this.rose(true); };
      this.btn = touch(el('btn3'), { tap: () => this.best && this.act(this.best), hold: () => this.rose(true), move: (x, y, dx, dy) => aim(dx, dy), end: () => { const { pick } = this; this.pick = null; this.rose(false); if (pick?.t) this.act(pick.t); else if (pick && !(pick.k[0] && pick.k[1])) world.go(...pick.k, now); } });
      this.ui.append(this.btn);
    },
    rose(on) {
      for (const e of this.ui.querySelectorAll('.petal3')) e.remove();
      this.mark?.remove();
      if (on) for (const t of this.near) { const hot = this.pick?.t === t, e = el(`petal3 v${'打问看'.indexOf(t.verb)} ${hot ? 'on' : ''}`, Z('span', t.what.glyph ?? t.key), make('small', { textContent: t.what.noun.en.split(' ').at(-1).slice(0, 8) })), r = 92 / Math.hypot(t.dx, t.dy); e.style.translate = `${t.dx * r}px ${t.dy * r}px`; this.ui.append(e); if (hot) this.mark = pin(el('mark'), [t.x, t.y], { up: null, keep: -99 }); }
      const t = this.pick?.t ?? (this.pick ? null : this.best);
      this.btn.replaceChildren(Z('b', t ? t.verb : this.pick ? '走' : '等'), Z('span', t ? t.key : ''), make('small', { textContent: t ? `${VERB[t.verb]} ${t.what.noun.en}` : this.pick ? 'step' : 'nothing near' }));
      if (t) this.btn.dataset.k = t.key; else delete this.btn.dataset.k;
      this.btn.className = `btn3 v${t ? '打问看'.indexOf(t.verb) : 9}`;
    },
    draw() { this.best = ranked(this.near)[0]; this.rose(false); },
    async reach(h, t) {
      const b = this.btn.getBoundingClientRect(); h.size(this.best?.key === t.key ? b.width : 48);
      await h.go(b.left + b.width / 2, b.top + b.height / 2, 260); await h.press(70);
      if (this.best?.key !== t.key) { const n = Math.hypot(t.dx, t.dy), [x, y] = h.at; await h.slideTo(x + t.dx / n * 62, y + t.dy / n * 62, 260); h.swipes++; await h.wait(180); }
      await h.lift(); return true;
    },
  },
  { // 6. First what to do, then to whom.
    intro: 'Three keys that never move: 打 strike, 问 talk, 看 look, and how many there are of each. One: it is done. Several: it asks which.',
    build() { this.ui.className = 'ui verbs3'; this.open = null; },
    draw() {
      const by = v => this.near.filter(t => t.verb === v);
      if (this.open && by(this.open).length < 2) this.open = null;
      this.ui.replaceChildren(...(this.open ? [el('list3', ...by(this.open).map(t => chip3(t, 'item3', Z('span', t.key), make('small', { textContent: t.what.noun.en }))))] : []),
        el('three3', ...Object.keys(VERB).map((v, i) => { const n = by(v).length, e = touch(el(`verb6 v${i} ${n ? '' : 'none'} ${this.open === v ? 'on' : ''}`, Z('b', v), make('small', { textContent: `${VERB[v].split(' ')[0]}${n > 1 ? ' ' + n : ''}` })), { tap: () => { if (n === 1) (this.open = null, this.act(by(v)[0])); else if (n) (this.open = this.open === v ? null : v, this.draw()); } }); e.dataset.v = v; return e; })));
    },
    async reach(h, t) { if (this.open !== t.verb || !h.item(t.key)) await h.tapOn(this.ui.querySelector(`[data-v="${t.verb}"]`)); return this.near.filter(o => o.verb === t.verb).length > 1 && this.open ? h.tapItem(t.key) : true; },
  },
  { // 7. The verbs again: 看 is the dictionary, of anything at all.
    // (童 on the map is 孩童: it is the 童 of it that was tapped.)
    asked_(seen) { return { text: seen.noun.zh, at: Math.max([...seen.noun.zh].indexOf(seen.glyph), 0), noun: seen.noun }; },
    intro: 'Three verbs, and nothing else on the screen.',
    init() {
      this.told = new Map(); this.k = this.was = this.last = this.aimed = null; this.asked = null; this.foes = []; this.reading = false; this.quiet = 0;
      root.append(this.frame = el('frame7', make('p', { textContent: 'tap anything to look it up' })), this.ui = el('ui verbs7'));
      this.keys = Object.fromEntries(Object.keys(VERB).map((v, i) => [v, this.key(v, i)]));
      this.ui.append(this.list = el('list7'), el('three7', ...Object.values(this.keys)));
    },
    // A key is tapped, or slid from: to one of its list, or, from 看, to anything.
    key(v, i) {
      const e = touch(el(`verb7 v${i}`), v === '看'
        ? { tap: () => this.read(!this.reading), hold: (x, y) => this.aim(x, y), move: (x, y) => this.aim(x, y), end: () => this.lift() }
        : { tap: () => this.press(v), hold: () => this.ask(v), move: (x, y) => { if (this.asked !== v) this.ask(v); this.over = document.elementsFromPoint(x, y).find(e => e.t); for (const o of this.list.children) o.classList.toggle('on', o === this.over); }, end: () => { const { over } = this; this.over = null; if (over) this.pickOne(over.t); else if (over === undefined && this.asked && this.slid) this.ask(null); } });
      e.dataset.v = v;
      return e;
    },
    of(v) { const all = this.near.filter(t => t.verb === v), rank = t => (t.one === this.last ? 0 : 1) * 100 + (v === '打' ? t.one.life : 0); return all.map((t, i) => [t, i]).sort((a, b) => rank(a[0]) - rank(b[0]) || a[1] - b[1]).map(([t]) => t); },
    press(v) { const all = this.of(v); if (!all.length) return; if (all.length === 1 && this.asked !== v) this.pickOne(all[0]); else this.ask(this.asked === v ? null : v); },
    pickOne(t) { this.last = t.one; if (t.verb !== '打') this.ask(null); this.read(false); this.quiet = performance.now() + 380; this.act(t); },
    ask(v) { this.asked = v; if (v) (this.shut(), this.read(false)); this.draw(); },
    // Who there is to choose from. In a fight the list stays open, a blow a tap,
    // and a row is one foe's for as long as it lasts: when he falls it is empty,
    // so that the next tap is never for somebody else.
    rows() {
      const v = this.asked, all = v ? this.of(v) : [], fight = v === '打';
      if (!fight) this.foes = [];
      else for (const t of all) if (!this.foes.includes(t.one)) this.foes.push(t.one);
      const list = fight ? this.foes.map(one => all.find(t => t.one === one)) : all;
      this.list.classList.toggle('two', fight || list.length > 3);
      this.list.replaceChildren(...list.map(t => {
        if (!t) return el('item7 fallen');
        const e = touch(el(`item7 v${'打问看'.indexOf(v)}`, Z('b', t.what.glyph ?? t.key), fight ? make('em', { textContent: ARROW[`${t.dx},${t.dy}`] }) : Z('span', t.key), make('small', { textContent: t.what.noun.en })), { tap: () => this.pickOne(t), hold: () => this.open(this.asked_(t.what)) });
        if (fight) e.style.setProperty('--left', `${100 * t.one.life / Math.max(WHO[t.one.who].life ?? 1, t.one.life)}%`);
        e.t = t; e.dataset.k = t.key;
        return e;
      }));
    },
    rowOf(t) { return [...this.list.children].find(e => e.t?.one === t.one); },
    read(on) { this.reading = on; this.frame.classList.toggle('on', on); if (on) this.ask(null); this.draw(); },
    // What a finger is on, said over it, so that it can be seen what it is on.
    aim(px, py) {
      const s = document.elementsFromPoint(px, py).find(e => e.what), box = this.ui.lastChild.getBoundingClientRect(), [x, y] = tileAt({ clientX: px, clientY: py }), seen = !s && py < box.top - 4 && world.seen(x, y);
      this.aimed = s ? { what: s.what, s, py } : seen ? { what: this.asked_(seen), py, xy: [x, y] } : null;
      this.tip?.remove(); this.ring?.remove(); this.tip = this.ring = null;
      if (!this.aimed) return;
      const [e] = entries(this.aimed.what);
      this.tip = el('tip7', Z('b', e.zh), make('i', { textContent: e.pinyin }), make('small', { textContent: (e.en ?? '').slice(0, 26) })); root.append(this.tip);
      this.tip.style.translate = `${clamp(px - this.tip.offsetWidth / 2, 6, innerWidth - this.tip.offsetWidth - 6)}px ${py - 104 < 4 ? py + 40 : py - 104}px`;
      if (this.aimed.xy) this.ring = pin(el('ring7'), this.aimed.xy, { up: null, keep: -99 });
    },
    slide(x, y) { this.aim(x, y); },
    lift() { const { aimed } = this; this.tip?.remove(); this.ring?.remove(); this.aimed = this.tip = this.ring = null; if (aimed) this.open(aimed.what, aimed.s, aimed.py); },
    // While reading, a tap on the map is a look and not a walk.
    raw(x, y) { if (performance.now() < this.quiet) return true; if (!this.reading) return false; this.aim(x, y); this.lift(); return true; },
    open(what, s, py = 0) {
      this.shut();
      const c = el(`card3 card7 pop ${(s ? s.getBoundingClientRect().top : py) < innerHeight * (root.querySelector('.bubble, .sky') ? 0.62 : 0.45) ? 'low' : ''}`, dict(what)); root.append(c);
      if (s) { const [{ from = what.at, zh }] = Dictionary.around(what.text, what.at), kids = [...s.parentNode.children], first = kids.indexOf(s) - (what.at - from); for (const k of kids.slice(first, first + [...zh].length)) k.classList.add('lit7'); }
    },
    closed() { for (const s of root.querySelectorAll('.lit7')) s.classList.remove('lit7'); },
    look(what, x, y, px, py) { px === undefined ? this.open(this.asked_(what)) : this.aim(px, py); },
    word(what, s) { this.open(what, s); }, holdWord(what, s, x, y) { this.aim(x, y); },
    draw() {
      if (this.asked && !this.of(this.asked).length) this.asked = null;
      this.rows();
      for (const [v, e] of Object.entries(this.keys)) {
        const all = this.of(v), one = all[0], n = all.length;
        e.replaceChildren(Z('b', v), make('small', { textContent: v === '看' ? (this.reading ? 'done' : 'look up') : !n ? VERB[v].split(' ')[0] : n === 1 ? one.what.noun.en.split(' ').at(-1) : `${n} ${v === '打' ? 'foes' : 'people'}` }));
        e.classList.toggle('none', v !== '看' && !n); e.classList.toggle('on', v === '看' ? this.reading : this.asked === v);
      }
    },
    async reach(h, t) {
      if (t.verb === '打' && (this.asked === '打' || this.of('打').length > 1)) { if (this.asked !== '打') await h.tapOn(this.keys['打']); return h.tapOn(this.rowOf(t)); }
      const key = this.keys[t.verb], [x, y] = h.centre(key), b = key.getBoundingClientRect(), alone = t.verb === '打' || t.verb === '问' && this.of('问').length === 1;
      if (alone) return h.tapOn(key);
      h.size(b.height); await h.go(x, y, 300); await h.press(60);
      if (t.verb === '看') { await h.slideTo(...spotOf(t.x, t.y), 480); h.size(TILE * scale()); }
      else { await h.slideTo(x, y - 30, 120); const e = h.item(t.key); if (!e) { await h.lift(); return false; } h.size(e.getBoundingClientRect().height); await h.slideTo(...h.centre(e), 260); }
      h.swipes++; await h.wait(260); await h.lift(); return true;
    },
    async demo(t) {
      const key = v => `.verb7[data-v="${v}"]`;
      await t.cap(this.intro); await t.wait(1200);
      await t.walk(5, 0, 'Walking past things: each says what it is in English, and is quiet again.');
      await t.meet('Somebody to talk to.'); await t.wait(900);
      const near = () => this.near.some(n => n.verb === '问');
      for (const say of ['问: talk. And again…', '…and again. There is always more to say.']) if (near()) { await t.tap(key('问'), say); await t.wait(500); if (this.asked) await t.tap('.item7:first-child'); await t.wait(1700); }
      await t.tap('.bubble .c:nth-child(3)', 'A word of what was said: tap it. No button needed.'); await t.wait(1900);
      await t.tap('.bubble .c:nth-child(6)', 'And another. The speech waits while I read.'); await t.wait(1900); await t.close();
      await t.tap(key('看'), '看: now a tap means "what is this?"'); await t.wait(700);
      const list = about(6), kinds = [['a person', list.find(n => talks(n.one))], ['a thing', list.find(n => !n.one)]];
      for (const [name, n] of kinds) if (n) { await t.cap(`…${name}`); await t.go(...spotOf((n.one ?? n).x, (n.one ?? n).y)); await t.press(); await t.lift(); await t.wait(1500); }
      const { me } = world, bare = KEYS8.map(([a, b]) => [me.x + a * 2, me.y + b * 2]).find(([x, y]) => world.sees(x, y) && !world.tile(x, y).thing && !world.standing(x, y) && document.elementFromPoint(...spotOf(x, y)) === $('map'));
      if (bare) { await t.cap('…the ground itself'); await t.go(...spotOf(...bare)); await t.press(); await t.lift(); await t.wait(1500); }
      await t.tap('.card7 .c', 'And a character of the answer, to go into it.'); await t.wait(1500);
      await t.tap(key('看'), 'Done looking.'); await t.close();
      await t.cap('Or in one stroke: slide from 看 onto it, and let go.');
      await t.go(...t.centre(t.find(key('看')))); await t.press(120); for (const n of about(5).slice(0, 3)) { await t.slideTo(...spotOf(n.x, n.y), 420); await t.wait(500); } await t.lift(); await t.wait(1500); await t.close();
      await t.tapMe('I tap myself for the rest.'); await t.wait(1500); await t.close();
      await trial(t, this);
      await t.cap('Three wolves. 打 opens the list and it stays open: a tap a blow, on the one I choose.'); await brawl(t, this, 3);
    },
  },
].map(d => Object.assign(Object.create(null), BASE, d));

// ------------------------------------------------------------ the same crowd for all

// Eight about me, who stand still while each design is asked for six of them.
const CROWD = [['wolf', 1], ['well', 0], ['scholar', 1], ['child', 1], ['merchant', 1], ['lantern', 0], ['dog', 1], ['stele', 0]];
const ASKED = ['wolf', 'child', 'stele', 'merchant', 'well', 'scholar'];
function stage() {
  const { me } = world, free = (x, y) => KEYS8.concat([[0, 0]]).every(([a, b]) => { const t = world.tile(x + a, y + b), o = world.standing(x + a, y + b); return t && !t.house && !t.thing && (!o || o === me) && world.open('me', x + a, y + b); });
  let spot = null;
  for (let r = 0; r < 40 && !spot; r++) for (let y = me.y - r; y <= me.y + r && !spot; y++) for (let x = me.x - r; x <= me.x + r; x++) if (Math.max(Math.abs(x - me.x), Math.abs(y - me.y)) === r && free(x, y)) { spot = [x, y]; break; }
  if (!spot) return null;
  world.at.delete(me.y * WIDE + me.x); world.walk(me, ...spot, now); me.from = [...spot]; me.life = MY_LIFE;
  world.think = () => {};
  // (On bare earth, for on snow a well can hardly be seen.)
  for (const [a, b] of [...KEYS8, [0, 0]]) world.put(me.x + a, me.y + b, 'soil', null);
  const made = {};
  CROWD.forEach(([who, alive], i) => { const [x, y] = [me.x + KEYS8[i][0], me.y + KEYS8[i][1]]; if (alive) { made[who] = world.arrive(who, x, y); if (made[who]) (made[who].life = who === 'wolf' ? 1 : 9, made[who].greeted = false); } else world.put(x, y, undefined, who); });
  world.look(0); world.turn++;
  return { spot, made };
}
async function trial(h, d) {
  await h.close();
  for (const e of root.querySelectorAll('.bubble, .sky, .tag')) e.remove();
  await h.cap('Now the hard part: eight things round me at once.');
  const s = stage(); if (!s) return tell('miss', 'no open ground');
  await h.wait(1900);
  let clear = 0, all = 0;
  for (let y = 8; y < innerHeight; y += 16) for (let x = 8; x < innerWidth; x += 16) { all++; const e = document.elementFromPoint(x, y); if (e === $('map') || e?.closest('.tag')) clear++; }
  Object.assign(h, { taps: 0, swipes: 0, travel: 0, least: 999, bits: 0, right: 0, slips: 0, timing: true });
  // (The thumb rests low on the right.)
  await h.go(innerWidth - 80, innerHeight - 110, 200); h.travel = 0; h.bits = 0;
  for (const who of ASKED) {
    const noun = (WHO[who] ?? THING[who]), t = d.near.find(t => t.what.noun === noun || t.key === noun.zh);
    if (!t) { tell('miss', `${who} is not there`); continue; }
    await h.cap(`${VERB[t.verb][0].toUpperCase()}${VERB[t.verb].slice(1)} the ${noun.en}.`);
    const before = world.log.length, foe = s.made.wolf?.life;
    const did = await d.reach(h, t);
    await h.wait(650);
    // Would a second tap, in the same place, have been for somebody else?
    const now_ = document.elementFromPoint(...h.pressed)?.closest('[data-k]')?.dataset.k;
    if (now_ && now_ !== t.key) h.slips++;
    const text = world.log.slice(before).map(l => l.zh.map(r => r[0]).join('')).join(), card = root.querySelector('.card3')?.textContent ?? '';
    const ok = t.verb === '打' ? s.made.wolf.life < foe : t.verb === '问' ? t.one.greeted && text.includes(noun.zh) : card.includes(noun.zh);
    if (did && ok) h.right++; else tell('miss', `${VERB[t.verb]} ${noun.en}`);
    await h.wait(900);
    for (const e of root.querySelectorAll('.bubble')) e.remove();
    d.shut();
  }
  h.timing = false;
  tell('score', JSON.stringify({ right: `${h.right}/${ASKED.length}`, taps: h.taps, slides: h.swipes, slips: h.slips, travel: Math.round(h.travel), least: Math.round(h.least), bits: +h.bits.toFixed(1), cover: Math.round(100 * (1 - clear / all)) }));
}
async function brawl(h, d, many = 2) {
  const { me } = world, at = [];
  for (const [a, b] of KEYS8) { const one = world.standing(me.x + a, me.y + b); if (one) (world.at.delete(one.y * WIDE + one.x), world.actors.splice(world.actors.indexOf(one), 1)); world.put(me.x + a, me.y + b, undefined, null); }
  delete world.think;
  for (const [dx, dy] of [[0, -1], [1, 0], [-1, 0]]) { if (at.length === many) break; if (world.open('wolf', me.x + dx, me.y + dy) && !world.standing(me.x + dx, me.y + dy)) { const w = world.arrive('wolf', me.x + dx, me.y + dy); w.life = 3; at.push(w); } }
  world.look(0); world.turn++; await h.wait(700);
  for (let i = 0; i < 26 && at.some(w => w.life > 0); i++) {
    // (Where there is a choice: the last of them first, until it falls.)
    const foes = d.near.filter(t => t.verb === '打'), t = many > 2 ? foes.find(t => t.one === d.last) ?? foes.at(-1) : foes[0];
    if (t) await d.reach(h, t); else { await h.wait(120); if (!d.near.some(t => t.verb === '打')) world.go(0, 0, now); }
    await h.wait(130);
  }
  if (!at.length) tell('miss', 'no wolves'); if (at.some(w => w.life > 0)) tell('miss', 'the wolves lived');
  await h.wait(1500);
}
