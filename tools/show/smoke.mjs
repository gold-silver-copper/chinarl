// CI only: the packed page makes four worlds, and each can be played.
import { chromium } from 'playwright-core';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import assert from 'node:assert/strict';

const browser = await chromium.launch({ channel: 'chrome', args: ['--enable-unsafe-swiftshader'] });
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } }), errors = [];
  page.on('pageerror', e => errors.push(e));
  await page.goto(`${pathToFileURL(resolve('show/index.html')).href}#8`);
  const made = async seed => {
    for (const n of [1, 2, 3, 4]) {
      const frame = await (await page.waitForSelector(`iframe[title="World maker ${n}"]`)).contentFrame();
      await frame.waitForURL(url => url.hash === `#${seed}`, { waitUntil: 'commit' });
      await frame.getByText('玩', { exact: true }).waitFor({ timeout: 120000 });
    }
  };
  await made(8);
  await page.screenshot({ path: 'show-four.png' });
  await page.getByRole('button', { name: '3', exact: true }).click();
  const three = page.frameLocator('iframe[title="World maker 3"]');
  await three.getByText('玩', { exact: true }).click();
  await three.locator('#ui .foot .key').first().waitFor();
  assert.equal(await page.locator('section:visible').count(), 1);
  await page.screenshot({ path: 'show-one.png' });
  await page.fill('#seed', '77');
  await page.getByRole('button', { name: 'All four' }).click();
  await page.getByRole('button', { name: 'Go' }).click();
  await made(77);
  assert.deepEqual(errors, []);
} finally { await browser.close(); }
