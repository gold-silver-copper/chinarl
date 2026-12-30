// CI: xvfb-run -a node tools/stress.mjs 8 77 4021
import { chromium, firefox } from 'playwright-core';

const seeds = process.argv.slice(2).map(Number);
if (!seeds.length || seeds.some(s => !Number.isSafeInteger(s) || s < 1)) throw Error('Give one or more positive integer seeds');
let current;
setTimeout(() => { console.error('Six minute limit:', current); process.exit(1); }, 360000).unref();

// Force the two short windows where input can arrive: before startup finishes,
// and between uncovering a new world and its first animation frame. Hold the
// dictionary back until we have looked something up without it.
function impatient(seed) {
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
      if (making.hidden) burst('KeyE', 'KeyT', 'Digit1');
      else burst('ArrowRight', 'KeyM', 'KeyM');
    }).observe(making, { attributes: true });
    // 新 and R draw the next seed reproducibly.
    const random = Math.random;
    Math.random = () => making.hidden && !document.getElementById('wrong') ? (seed % 99999 + 0.5) / 99999 : random();
  });
}

async function exercise(page, seed, phone) {
  const acts = current.acts, act = name => { acts.push(name); if (acts.length > 10) acts.shift(); };
  let failed = false;
  const fail = error => {
    failed = true;
    console.error(JSON.stringify(current), error.message, error.stack);
  };
  page.on('pageerror', fail);
  page.on('console', m => { if (m.type() === 'error') fail(Error(m.text())); });
  page.setDefaultTimeout(20000);
  const press = code => (act(code), page.keyboard.press(code));
  const tap = (x, y) => (act(`tap ${x},${y}`), phone ? page.touchscreen.tap(x, y) : page.mouse.click(x, y));
  const key = zh => page.getByText(zh, { exact: true }).first();
  const ready = async () => {
    await page.waitForFunction(() => document.querySelector('#wrong') || (document.querySelector('#making').hidden && scene.eye));
    await check();
  };
  async function check() {
    const { error, hash } = await page.evaluate(() => ({ error: document.querySelector('#wrong')?.textContent, hash: location.hash }));
    current.world = hash;
    if (error || failed) throw Error(error || 'page error');
  }
  await page.addInitScript(impatient, seed);
  act('load; click and keys during startup and on reveal');
  await page.goto(new URL(`../index.html#${seed}`, import.meta.url).href);
  await ready();
  act('玩; click and keys on reveal');
  await key('玩').click();
  await ready();
  act('看 without dictionary');
  await page.evaluate(() => {
    if (Dictionary.words.size) throw Error('dictionary already here');
    if (ui.mode !== '看') burst('KeyE');
    burst();
  });
  await page.locator('.card').waitFor();
  act('tap word; load dictionary');
  await page.locator('.card .word').first().tap();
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
  await tap(1, 1);
  await page.mouse.wheel(0, -120);
  act('walk');
  await page.keyboard.down('ArrowLeft');
  await page.waitForFunction(() => world.turn > 0);
  await page.keyboard.up('ArrowLeft');
  await press('m');
  await page.locator('#atlas').click();
  act('rotate');
  const { width, height } = page.viewportSize();
  await page.setViewportSize({ width: height, height: width });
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
  await page.locator('#atlas').click({ position: { x: 1, y: 1 } });
  act('新 ×3 and R, Enter, Esc');
  await key('新').evaluate(e => {
    for (let i = 0; i < 3; i++) for (const type of ['pointerdown', 'pointerup']) e.dispatchEvent(new PointerEvent(type, { bubbles: true }));
    burst('KeyR', 'Enter', 'Escape');
  });
  await ready();
  await check();
}

for (const engine of [chromium, firefox]) {
  const browser = await engine.launch(engine === chromium ? { channel: 'chrome', args: ['--enable-unsafe-swiftshader'] }
    : { headless: false, firefoxUserPrefs: { 'webgl.force-enabled': true } });
  try {
    rounds: for (const seed of seeds) for (const phone of [false, true]) {
      current = { browser: engine.name(), phone, seed, acts: [] };
      const page = await browser.newPage({ hasTouch: true, viewport: phone ? { width: 375, height: 812 } : { width: 1100, height: 720 } });
      try {
        await exercise(page, seed, phone);
        console.log('ok', JSON.stringify(current));
      } catch (error) {
        console.error(JSON.stringify(current), error);
        process.exitCode = 1;
      } finally { await page.close(); }
      if (process.exitCode) break rounds;
    }
  } finally { await browser.close(); }
}
