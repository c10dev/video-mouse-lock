// E2E: load the unpacked extension and exercise both site fixtures.
import { chromium } from 'playwright';
import { createRequire } from 'node:module';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const core = require('../../src/core.js');
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const fixtures = path.join(root, 'test/fixtures');

const SITES = [
  { id: 'youtube', url: 'https://www.youtube.com/vlock-fixture', file: 'youtube.html' },
  { id: 'chzzk', url: 'https://chzzk.naver.com/vlock-fixture', file: 'chzzk.html' },
];

function check(site, step, cond) {
  if (!cond) throw new Error(`[${site}] ${step}`);
}

async function opacities(page, adapter) {
  return page.evaluate(
    ({ sels }) => sels.map((s) => {
      const el = document.querySelector(s);
      return el ? getComputedStyle(el).opacity : 'missing';
    }),
    { sels: adapter.hideSelectors }
  );
}

const userDataDir = mkdtempSync(path.join(tmpdir(), 'vlock-'));
const context = await chromium.launchPersistentContext(userDataDir, {
  headless: false,
  args: [`--disable-extensions-except=${root}`, `--load-extension=${root}`],
});

try {
  for (const site of SITES) {
    const adapter = core.findAdapter(new URL(site.url).host);
    const html = readFileSync(path.join(fixtures, site.file), 'utf8');
    await context.route(site.url, (route) =>
      route.fulfill({ status: 200, contentType: 'text/html; charset=utf-8', body: html })
    );
    const page = await context.newPage();
    await page.goto(site.url);
    await page.waitForSelector(adapter.rootSelector);

    const rootHas = () =>
      page.evaluate((sel) => document.querySelector(sel).dataset.vlock || null, adapter.rootSelector);

    await page.click('#fs');
    try {
      await page.waitForFunction(
        () => !!document.fullscreenElement && !!document.fullscreenElement.querySelector('#video-lock-host'),
        null,
        { timeout: 10000 }
      );
    } catch (err) {
      throw new Error(`[${site.id}] enter fullscreen: button host did not appear`);
    }

    await page.keyboard.press('Alt+L');
    await page.waitForFunction((sel) => document.querySelector(sel).dataset.vlock === 'on', adapter.rootSelector, { timeout: 5000 })
      .catch(() => { throw new Error(`[${site.id}] Alt+L lock: data-vlock not on`); });
    check(site.id, 'lock: opacity 0 on every hide selector', (await opacities(page, adapter)).every((o) => o === '0'));

    const size = page.viewportSize() || (await page.evaluate(() => ({ width: innerWidth, height: innerHeight })));
    await page.mouse.move(size.width / 2, size.height / 2);
    check(site.id, 'mouse centre: opacity still 0', (await opacities(page, adapter)).every((o) => o === '0'));

    // Keep the mouse moving: the button must still hide on time.
    for (let i = 0; i < 25; i++) {
      await page.mouse.move(size.width / 2 + (i % 5) * 4, size.height / 2 + (i % 3) * 4);
      await page.waitForTimeout(100);
    }
    check(site.id, 'moving mouse: host opacity 0', (await page.evaluate(() => document.getElementById('video-lock-host').style.opacity)) === '0');

    // The site rebuilds the player root while locked: the lock must come back without input.
    await page.evaluate((sel) => {
      const old = document.querySelector(sel);
      const copy = old.cloneNode(true);
      delete copy.dataset.vlock;
      old.replaceWith(copy);
    }, adapter.rootSelector);
    await page.waitForTimeout(200);
    check(site.id, 'rebuilt root: data-vlock on', (await rootHas()) === 'on');
    check(site.id, 'rebuilt root: opacity 0', (await opacities(page, adapter)).every((o) => o === '0'));

    if (site.id === 'chzzk') {
      const cursor = await page.evaluate(() => getComputedStyle(document.querySelector('.pzp-ad-click-through-button')).cursor);
      check(site.id, 'locked: ad button cursor visible', cursor !== 'none');
      const rootCursor = await page.evaluate((sel) => getComputedStyle(document.querySelector(sel)).cursor, adapter.rootSelector);
      check(site.id, 'locked: root cursor visible', rootCursor !== 'none');
    }

    // Rest the pointer on the button: it must stay visible and clickable.
    const box = await page.locator('#video-lock-host button').boundingBox();
    await page.mouse.move(size.width - 20, 20);
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 5 });
    await page.waitForTimeout(2500);
    const hostState = await page.evaluate(() => {
      const h = document.getElementById('video-lock-host');
      return { opacity: h.style.opacity, pe: h.style.pointerEvents };
    });
    check(site.id, 'hover: host opacity not 0', hostState.opacity !== '0');
    check(site.id, 'hover: pointer-events auto', hostState.pe === 'auto');

    await page.mouse.move(size.width - 20, 20);
    await page.locator('#video-lock-host button').click();
    check(site.id, 'button click: data-vlock removed', (await rootHas()) === null);
    check(site.id, 'button click: opacity 1', (await opacities(page, adapter)).every((o) => o === '1'));

    await page.keyboard.press('Alt+L');
    check(site.id, 'Alt+L relock: data-vlock on', (await rootHas()) === 'on');
    await page.evaluate(() => document.exitFullscreen());
    await page.waitForFunction(() => !document.fullscreenElement, null, { timeout: 5000 });
    await page.waitForTimeout(200);
    check(site.id, 'exit: data-vlock removed', (await rootHas()) === null);
    check(site.id, 'exit: host removed', (await page.evaluate(() => !document.getElementById('video-lock-host'))));
    await page.close();
    console.log(`ok ${site.id}`);
  }
  console.log('E2E OK');
} catch (err) {
  console.error('E2E FAIL:', err.message);
  process.exitCode = 1;
} finally {
  await context.close();
}
