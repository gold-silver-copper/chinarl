// CI: xvfb-run -a node tools/stress.mjs 8 77 4021
import { chromium, firefox } from 'playwright-core';

const seeds = process.argv.slice(2).map(Number);
if (!seeds.length || seeds.some(s => !Number.isSafeInteger(s) || s < 1)) throw Error('Give one or more positive integer seeds');
let current;
setTimeout(() => { console.error('Six minute limit:', current); process.exit(1); }, 360000).unref();

// Force the two short windows where input can arrive: before startup finishes,
// and between uncovering a new world and its first animation frame. Hold the
// dictionary back until we have looked something up without it.
function impatient({ phone, early }) {
  window.pointers = [];
  for (const type of ['pointerdown', 'pointerup', 'pointercancel']) addEventListener(type, e => {
    pointers.push([type, e.target.id || e.target.className, e.pointerType, e.pointerId, e.button, e.clientX, e.clientY]);
    if (pointers.length > 6) pointers.shift();
  }, true);
  const append = Element.prototype.append;
  Element.prototype.append = function (...nodes) {
    if (nodes[0]?.src?.endsWith('/cedict.js')) {
      Element.prototype.append = append;
      window.deliver = () => append.apply(this, nodes);
    } else append.apply(this, nodes);
  };
  window.burst = (...codes) => {
    const map = document.getElementById('map');
    for (const type of ['pointermove', 'pointerdown', 'pointerup']) map.dispatchEvent(new PointerEvent(type, {
      bubbles: true, pointerType: 'mouse', pointerId: 42, clientX: innerWidth / 2, clientY: innerHeight / 2,
    }));
    for (const code of codes) for (const type of ['keydown', 'keyup']) dispatchEvent(new KeyboardEvent(type, { code }));
  };
  addEventListener('DOMContentLoaded', () => {
    burst('Enter', 'KeyR', 'KeyM', 'KeyE', 'ArrowLeft');
    const making = document.getElementById('making');
    new MutationObserver(() => {
      if (!making.hidden) burst('Equal', 'KeyM', 'KeyM');
      else if (early && (document.querySelector('.foot') || phone)) burst('KeyE', 'KeyT', 'Digit1');
    }).observe(making, { attributes: true });
  });
}

async function exercise(page, seed, phone) {
  const acts = current.acts, act = name => { acts.push(name); if (acts.length > 10) acts.shift(); };
  let failed = false;
  const fail = error => {
    failed = true;
    process.exitCode = 1;
    console.error(JSON.stringify(current), error.message, error.stack);
  };
  page.on('pageerror', fail);
  page.on('console', m => { if (m.type() === 'error') fail(Error(m.text())); });
  page.setDefaultTimeout(20000);
  const press = code => (act(code), page.keyboard.press(code));
  const tap = (x, y) => (act(`tap ${x},${y}`), phone ? page.touchscreen.tap(x, y) : page.mouse.click(x, y));
  const click = locator => phone ? locator.tap() : locator.click();
  const key = zh => page.locator('.keys .key').filter({ hasText: zh }).first();
  const ready = async () => {
    await page.waitForFunction(() => document.querySelector('#wrong') || (document.querySelector('#making').hidden && scene.eye));
    await check();
  };
  async function check() {
    const { error, hash } = await page.evaluate(() => ({ error: document.querySelector('#wrong')?.textContent, hash: location.hash }));
    current.world = hash;
    if (error || failed) throw Error(error || 'page error');
  }
  await page.addInitScript(impatient, { phone, early: seed === seeds[0] });
  act('load; click and keys during startup and on reveal');
  await page.goto(new URL(`../index.html#${seed}`, import.meta.url).href);
  await ready();
  act('玩; click and keys on reveal');
  await click(key('玩'));
  await ready();
  act('看 without dictionary');
  await page.evaluate(() => {
    if (tour) throw Error('玩 did not enter play');
    if (Dictionary.words.size) throw Error('dictionary already here');
    if (ui.mode !== '看') dispatchEvent(new KeyboardEvent('keydown', { code: 'KeyE' }));
    burst();
  });
  await page.locator('.card').waitFor();
  act('tap word; load dictionary');
  await click(page.locator('.card .word').first());
  await page.evaluate(() => deliver());
  await page.waitForFunction(() => Dictionary.words.size > 0);
  await press('Escape');
  act('看 with dictionary: people and things');
  const targets = await page.evaluate(() => {
    const found = {};
    for (let y = 24; y < innerHeight - 80; y += 16) for (let x = 16; x < innerWidth; x += 16) {
      if (document.elementFromPoint(x, y) !== document.querySelector('#map')) continue;
      const at = tileAt(x, y);
      if (!world.sees(...at)) continue;
      const one = world.standing(...at);
      if (one) found[one === world.me ? 'me' : 'person'] ??= [x, y];
      else if (world.tile(...at).thing) found.thing ??= [x, y];
    }
    return found;
  });
  for (const [what, at] of Object.entries(targets)) {
    act(what);
    await tap(...at);
    await page.locator('.card').waitFor();
    await press('Escape');
  }
  act('what is said, and the cards of its words');
  const amiss = await page.evaluate(() => {
    const out = [], over = (a, b) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom, all = Object.values(SPEAKERS).flat();
    const tap = e => { const b = e.getBoundingClientRect(), at = { bubbles: true, pointerType: 'mouse', pointerId: 7, clientX: b.left + b.width / 2, clientY: b.top + b.height / 2 }, on = document.elementFromPoint(at.clientX, at.clientY); for (const type of ['pointerdown', 'pointerup']) on.dispatchEvent(new PointerEvent(type, at)); return on; };
    for (let k = 0; k < 60; k++) {
      ui.clear();
      for (const e of document.querySelectorAll('.speech, .sky, .title, .tag')) e.remove();
      const who = all[k % all.length], [line] = sayings(who, k);
      if (!line) continue;
      const q = recite(line);
      ui.say({ kind: 'speech', by: { x: world.me.x + k % 3 - 1, y: world.me.y + Math.floor(k / 3) % 5 - 2, who }, from: q.from, zh: [['', ''], ['', ''], ...q.zh], en: [['', ''], ...q.en] });
      ui.place();
      const said = document.querySelector('.speech'), spans = [...said.querySelectorAll('.word')], one = spans[k * 7 % spans.length], next = spans[(k * 7 + 3) % spans.length];
      tap(one);
      const card = document.querySelector('.card');
      if (!card?.querySelector('.head').textContent.includes(one.textContent)) out.push(`${one.textContent}: another word's card`);
      else if (innerHeight > 500 && over(card.getBoundingClientRect(), said.getBoundingClientRect())) out.push(`${one.textContent}: its card hides what was said`);
      else if (innerHeight > 500 && tap(next) !== next) out.push(`${next.textContent}: cannot be reached`);
    }
    ui.clear();
    // What is seen as a character that is not in its name is told of all the same.
    for (const noun of [...Object.values(WHO), ...Object.values(THING)]) if (noun.glyph && !noun.zh.includes(noun.glyph)) {
      ui.open(askedOf({ noun, glyph: noun.glyph }), { y: 300 });
      if (![...ui.card.querySelectorAll('.head .word')].some(e => e.textContent === noun.glyph)) out.push(`${noun.glyph}: not told of`);
      ui.clear();
    }
    ui.self();
    ui.log();
    const log = ui.card;
    tap(log.querySelector('.word'));
    ui.shut();
    if (ui.card !== log) out.push('what was said is lost behind a word');
    ui.clear();
    for (const e of document.querySelectorAll('.speech')) e.remove();
    return out;
  });
  if (amiss.length) throw Error(amiss.slice(0, 8).join('; '));
  act('read a book, look a word of it up, and turn the page');
  await page.evaluate(() => ui.read(3));
  await page.locator('.card.book .zh .word').first().waitFor();
  const read = await page.evaluate(() => {
    const { card } = ui, title = card.querySelector('.head').textContent;
    ui.open(card.querySelector('.zh .word').what, { span: card.querySelector('.zh .word') });
    if (ui.card === card) return 'no word';
    ui.shut();
    if (ui.card !== card) return 'the book is lost behind a word';
    ui.read(4);
    const other = ui.card.querySelector('.head').textContent;
    ui.contents('strange', 4);
    if (ui.card.querySelectorAll('.leaf').length !== SHELF.strange.length) return 'the contents are not whole';
    ui.shelf(7);
    if (ui.card.querySelectorAll('.leaf').length !== Object.keys(SHELVED).length) return 'a book is not on the shelf';
    ui.shut();
    return other === title ? 'the same page' : '';
  });
  if (read) throw Error(read);
  for (const by of await page.evaluate(() => Object.keys(SHELVED))) {
    await page.evaluate(by => ui.read(0, by), by);
    await page.locator('.card.book .zh .word').first().waitFor();
    await page.evaluate(() => ui.shut());
  }
  await tap(1, 1);
  await page.mouse.wheel(0, -120);
  act('walk');
  const direction = await page.evaluate(() => {
    const { x, y } = world.me;
    return ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].find(code => {
      const [dx, dy] = KEYS[code];
      return world.open('me', x + dx, y + dy) && !world.standing(x + dx, y + dy);
    }) ?? '.';
  });
  act(`hold ${direction}`);
  await page.keyboard.down(direction);
  await page.waitForFunction(() => world.turn > 0);
  await page.keyboard.up(direction);
  await press('m');
  act('no walk under the map');
  const strayed = await page.evaluate(code => {
    const { turn } = world, [dx, dy] = KEYS[code] ?? [0, 0];
    const still = what => { due = 0; walk(); return world.turn === turn ? [] : [what]; };
    route = { steps: [[world.me.x - dx, world.me.y - dy]], to: null, left: 60, life: world.me.life, foes: new Set(world.foes()) };
    const out = still('sent');
    route = null;
    held.set(code, [-dx, -dy]);
    out.push(...still('held'));
    held.clear();
    return out;
  }, direction);
  if (strayed.length) throw Error(`walked under the map: ${strayed}`);
  await page.locator('#atlas').click();
  act('rotate');
  const { width, height } = page.viewportSize();
  await page.setViewportSize({ width: height, height: width });
  act('watch, and come back');
  // (Who is still on his way somewhere would not be where he was.)
  const left = await page.evaluate(() => (route = null, held.clear(), [world.me.x, world.me.y, world.turn]));
  for (const play of [false, true]) {
    await press('Enter');
    await ready();
    await page.waitForFunction(play => !tour === play, play);
  }
  if (String(await page.evaluate(() => [world.me.x, world.me.y, world.turn])) !== String(left)) throw Error('not where I was');
  act('hold verb across Enter');
  const b = await page.locator('.foot .key').first().boundingBox();
  await page.mouse.move(b.x + 10, b.y + 10);
  await page.mouse.down();
  await press('Enter');
  await ready();
  await page.mouse.move(1, 1);
  await page.mouse.up();
  await check();
  await press('m');
  act('atlas edge');
  await page.locator('#atlas').waitFor();
  const bounds = await page.locator('#atlas').boundingBox();
  await tap(Math.ceil(bounds.x + 4), Math.floor(width / 2));
  act('新 ×3 and R, Enter, Esc');
  await key('新').evaluate((e, seed) => {
    const random = Math.random;
    Math.random = () => (seed % 99999 + 0.5) / 99999;
    for (let i = 0; i < 3; i++) for (const type of ['pointerdown', 'pointerup']) e.dispatchEvent(new PointerEvent(type, { bubbles: true }));
    burst('KeyR', 'Enter', 'Escape');
    Math.random = random;
  }, seed);
  await ready();
  if (current.world !== `#${seed % 99999 + 1}`) throw Error('wrong seed after 新');
}

for (const engine of [chromium, firefox]) {
  const browser = await engine.launch(engine === chromium ? { channel: 'chrome', args: ['--enable-unsafe-swiftshader'] }
    : { headless: false, firefoxUserPrefs: { 'webgl.force-enabled': true } });
  try {
    for (const seed of seeds) for (const phone of [false, true]) {
      current = { browser: engine.name(), phone, seed, acts: [] };
      const page = await browser.newPage({ hasTouch: phone, viewport: phone ? { width: 375, height: 812 } : { width: 1100, height: 720 } });
      try {
        await exercise(page, seed, phone);
        console.log('ok', JSON.stringify(current));
      } catch (error) {
        const state = await page.evaluate(() => ({ play: !!document.querySelector('.foot'), mode: ui.mode, pointers,
          card: !!ui.card, many: touch.many, error: document.querySelector('#wrong')?.textContent })).catch(() => null);
        console.error(JSON.stringify(current), state, error);
        process.exitCode = 1;
      } finally { await page.close(); }
    }
  } finally { await browser.close(); }
}
