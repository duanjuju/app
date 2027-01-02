// Optional browser check: node tests/playback.test.cjs (requires playwright, serve-static and Chrome).
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium, devices } = require('playwright');
const serve = require('serve-static');

const files = serve(path.resolve(__dirname, '..'), {
  setHeaders(res, file) {
    if (file.endsWith('.ts')) res.setHeader('Content-Type', 'video/mp2t');
    if (file.endsWith('.m3u8')) res.setHeader('Content-Type', 'application/vnd.apple.mpegurl');
  },
});
const requests = [];
const held = new Set();
let slowSegment = null;
// The first two segments cover 0-3s, so the 82s seek lands in segment 28 (81-84s).
const seekSegment = '/assets/films/01/part-028.ts';
let fail = false;
const server = http.createServer((req, res) => {
  const url = req.url.split('?')[0];
  // A local mirror lets us verify priority and failover without any public requests.
  if (url === '/assets/media-config.js') {
    res.writeHead(200, { 'Content-Type': 'application/javascript' });
    return res.end('window.WLAI_MEDIA_BASES = [location.origin + "/mirror"];');
  }
  if (/\.(m3u8|ts|mp4|webm)$/.test(url)) {
    requests.push(url);
    if (fail) return res.writeHead(404).end();
    if (url.endsWith(seekSegment)) return;
  }
  if (held.has(url)) return;
  if (url === slowSegment) {
    const data = fs.readFileSync(path.join(__dirname, '..', url));
    res.writeHead(200, { 'Content-Type': 'video/mp2t', 'Content-Length': data.length });
    res.write(data.subarray(0, 32000));
    setTimeout(() => res.write(data.subarray(32000, 64000)), 2100);
    return setTimeout(() => res.end(data.subarray(64000)), 4500);
  }
  files(req, res, () => res.writeHead(404).end());
});

function playing(page, src, time = 0.2, timeout = 8000) {
  return page.waitForFunction(([src, time]) => {
    const v = document.querySelector('video');
    return v && v.currentSrc.includes(src) && !v.paused && !v.seeking && v.currentTime > time &&
      v.getVideoPlaybackQuality().totalVideoFrames > 0;
  }, [src, time], { timeout });
}

async function compatibility(browser, site, errors) {
  const iphone = devices['iPhone 13'];
  const android = devices['Pixel 7'];
  const hlsScript = '/assets/vendor/hls.js/hls.light.min.js';
  const mp4 = '/assets/films/01/film.mp4';
  const playlist = '/assets/films/01/index.m3u8';
  const open = async (device, setup, clock = false) => {
    const page = await browser.newPage(device);
    page.setDefaultTimeout(6000);
    if (clock) await page.clock.install();
    page.on('pageerror', error => errors.push(error.message));
    const urls = [];
    page.on('request', req => urls.push(new URL(req.url()).pathname));
    if (setup) await page.addInitScript(setup);
    await page.goto(site + '#film', { waitUntil: 'domcontentloaded' });
    await page.locator('.w-movie').first().tap();
    assert.equal(await page.locator('#page-title').textContent(), '成片展示');
    return { page, urls };
  };

  // Exercise selection with device profiles, but require real decoded frames in Chromium.
  for (const [device, setup] of [
    [iphone],
    [{ ...iphone, userAgent: iphone.userAgent + ' MicroMessenger/8.0' }],
    [{ ...iphone, userAgent: devices['Desktop Safari'].userAgent }, () => {
      Object.defineProperty(navigator, 'maxTouchPoints', { value: 5 });
    }],
    [android],
  ]) {
    const { page, urls } = await open(device, setup);
    await playing(page, device === android ? 'blob:' : mp4);
    assert.equal(urls.find(url => /\.(mp4|m3u8|webm)$/.test(url)), device === android ? playlist : mp4);
    assert.equal(urls.includes(hlsScript), device === android);
    if (device === android) {
      const first = await page.locator('video').elementHandle();
      const media = [];
      page.on('request', req => {
        const url = new URL(req.url());
        if (/\/films\/02\/.*\.(m3u8|ts)$/.test(url.pathname)) media.push(url);
      });
      await page.locator('[data-do="next"]').tap();
      await playing(page, 'blob:', 3.2);
      assert.ok(await first.evaluate(v => v.paused && !v.isConnected && !v.hasAttribute('src')));
      const version = media[0].searchParams.get('v');
      assert.ok(version && media.every(url => url.searchParams.get('v') === version));
      assert.ok(urls.includes('/assets/films/02/part-002.ts'));
      assert.ok(!urls.some(url => /\.(mp4|webm)$/.test(url)));
    }
    assert.ok(!urls.some(url => url.startsWith('/mirror/')));
    await page.close();
  }

  // Switch on the first decoded frames while the previous film is still downloading.
  const secondSegment = '/assets/films/02/part-000.ts';
  const secondMp4 = '/assets/films/02/film.mp4';
  held.add('/assets/films/01/part-001.ts');
  held.add(secondSegment);
  const fast = await open(android);
  await playing(fast.page, 'blob:', 0);
  const first = await fast.page.locator('video').elementHandle();
  await fast.page.locator('[data-do="next"]').tap();
  await playing(fast.page, secondMp4, 0.2, 5500);
  assert.ok(fast.urls.includes(secondSegment));
  assert.ok(await first.evaluate(v => v.paused && !v.isConnected && !v.hasAttribute('src')));
  assert.equal(await fast.page.locator('.w-retry').textContent(), '');

  // An intermediate click with a pending download must not take over the last selection.
  const pending = '/assets/films/03/film.mp4';
  held.add(pending);
  await Promise.all([
    fast.page.waitForRequest(req => new URL(req.url()).pathname === pending),
    fast.page.locator('[data-do="reel:2"]').tap(),
  ]);
  const third = await fast.page.locator('video').elementHandle();
  await fast.page.locator('[data-do="next"]').tap();
  await playing(fast.page, '/04/film.mp4', 4.2);
  assert.ok(await third.evaluate(v => v.paused && !v.isConnected && !v.hasAttribute('src')));
  assert.ok(!fast.urls.some(url => /\/films\/0[34]\/index\.m3u8$/.test(url)));
  assert.ok(await fast.page.locator('.w-retry').isHidden());
  await fast.page.close();
  held.clear();

  // A first fragment arriving in chunks is slow, not dead, even after four seconds.
  slowSegment = secondSegment;
  const slow = await open(android);
  await playing(slow.page, 'blob:');
  await slow.page.locator('[data-do="reel:1"]').tap();
  await playing(slow.page, 'blob:');
  assert.ok(slow.urls.includes(secondSegment) && !slow.urls.includes(secondMp4));
  assert.equal(await slow.page.locator('.w-retry').textContent(), '');
  await slow.page.close();
  slowSegment = null;
  console.log('Immediate switch, unresponsive segment, rapid switches and slow transfer passed.');

  // This browser needs hls.js, but the script connection never completes.
  held.add(hlsScript);
  const noNative = () => {
    const canPlay = HTMLMediaElement.prototype.canPlayType;
    HTMLMediaElement.prototype.canPlayType = function (type) {
      return /mpegurl/i.test(type) ? '' : canPlay.call(this, type);
    };
  };
  const blocked = await open(android, noNative);
  await playing(blocked.page, mp4, 0.2, 6500);
  assert.ok(blocked.urls.includes(hlsScript) && !blocked.urls.includes(playlist));
  await blocked.page.close();
  held.clear();

  held.add(mp4);
  const stalled = await open(iphone, noNative);
  await stalled.page.evaluate(() => {
    const v = document.querySelector('video');
    setInterval(() => v.dispatchEvent(new Event('waiting')), 300);
  });
  await stalled.page.locator('[data-do="switch-video"]').waitFor();
  assert.equal(await stalled.page.locator('.w-retry a').getAttribute('href'), mp4.slice(1));
  await playing(stalled.page, 'blob:', 0.2, 7000);
  assert.ok(stalled.urls.includes(playlist));
  assert.ok(await stalled.page.locator('.w-retry').isHidden());
  await stalled.page.close();

  // Check the native HLS choice independently of Chromium's HLS implementation.
  held.add(playlist);
  const nativeHls = () => {
    const canPlay = HTMLMediaElement.prototype.canPlayType;
    HTMLMediaElement.prototype.canPlayType = function (type) {
      return /mpegurl/i.test(type) ? 'probably' : canPlay.call(this, type);
    };
  };
  const manual = await open(iphone, nativeHls);
  await manual.page.locator('[data-do="switch-video"]').tap();
  await manual.page.waitForFunction(() => new URL(document.querySelector('video').src, location.href).pathname.endsWith('01/index.m3u8'));
  assert.ok(!manual.urls.includes(hlsScript));
  await manual.page.locator('[data-do="next"]').tap();
  await playing(manual.page, '/02/film.mp4');
  await manual.page.close();

  held.add('/assets/films/01/film.webm');
  const { page, urls } = await open(iphone, nativeHls, true);
  const hide = hidden => page.evaluate(hidden => {
    Object.defineProperty(document, 'hidden', { configurable: true, value: hidden });
    document.dispatchEvent(new Event('visibilitychange'));
  }, hidden);
  await hide(true);
  await page.clock.fastForward(30000);
  assert.ok(!urls.includes(playlist));
  assert.ok(await page.locator('.w-retry').isHidden());
  await hide(false);
  for (const path of [playlist, '/assets/films/01/film.webm']) {
    await page.clock.fastForward(8100);
    assert.equal(new URL(await page.locator('video').getAttribute('src'), site).pathname, path);
  }
  await page.clock.fastForward(8100);
  assert.ok(await page.locator('[data-do="retry"]').isVisible());
  assert.equal(await page.locator('video').getAttribute('src'), null);
  assert.ok(!urls.some(url => url.startsWith('/mirror/')));
  held.clear();
  await page.locator('[data-do="retry"]').tap();
  await playing(page, mp4);
  await page.close();
  requests.length = 0;
  console.log('Device routing, blocked script, repeated waiting, manual switch, next film, visibility and timeout passed.');
}

async function run() {
  let browser;
  try {
    await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
    const site = `http://127.0.0.1:${server.address().port}/`;
    browser = await chromium.launch({ channel: 'chrome' });
    const errors = [];
    await compatibility(browser, site, errors);
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    page.on('pageerror', error => errors.push(error.message));
    page.setDefaultTimeout(8000);
    await page.addInitScript(() => {
      delete Object.hasOwn;
      delete Element.prototype.replaceChildren;
      delete Array.prototype.findLastIndex;
      const media = HTMLMediaElement.prototype;
      const play = media.play;
      media.play = function () {
        media.play = play;
        return Promise.reject(new DOMException('User gesture required', 'NotAllowedError'));
      };
    });
    const click = action => page.locator(`[data-do="${action}"]`).first().tap();
    const expectPlayback = (src, time, timeout) => playing(page, src, time, timeout);
    await page.goto(site + '#films');
    assert.deepEqual(requests, []);
    await click('reel:0');
    await click('play-video');
    await expectPlayback('blob:');
    assert.ok(!requests.some(url => /\.(mp4|webm)$/.test(url)));
    await page.locator('video').evaluate(v => { v.currentTime = 82; });
    await expectPlayback('01/film.mp4', 82.1, 28000);
    assert.ok(requests.includes(seekSegment));
    assert.ok(!requests.some(url => url.endsWith('.webm')));

    held.add('/assets/films/02/index.m3u8');
    await click('reel:1');
    await expectPlayback('02/film.mp4', 0.2, 3000);
    assert.ok(!requests.includes('/assets/films/02/index.m3u8'));
    assert.ok(await page.locator('video').evaluate(v => v.currentTime < 3));
    await page.locator('.w-back a').first().tap();
    requests.length = 0;
    await click('reel:0');
    await expectPlayback('blob:');
    await Promise.all([
      page.waitForRequest(req => req.url().includes('/02/index.m3u8')),
      click('reel:1'),
    ]);
    await page.locator('video').evaluate(v => v.pause());
    await page.waitForTimeout(12500);
    assert.ok(!requests.includes('/assets/films/02/film.mp4'));
    held.clear();
    await click('reel:2');
    await expectPlayback('blob:');
    await page.locator('video').evaluate(v => v.dispatchEvent(new Event('error')));
    await expectPlayback('03/film.mp4');
    await page.locator('video').evaluate(v => v.dispatchEvent(new Event('error')));
    await expectPlayback('03/film.webm');

    fail = true;
    await click('reel:3');
    await page.waitForSelector('[data-do="retry"]');
    assert.equal(requests.find(url => url.includes('/films/04/')), '/assets/films/04/film.webm');
    assert.ok(requests.some(url => url.startsWith('/mirror/')));
    assert.equal(await page.locator('.w-retry a').getAttribute('href'), 'assets/films/04/film.mp4');
    fail = false;
    await click('retry');
    await expectPlayback('blob:');
    await page.locator('.more a[href="#demo"]').tap();
    await click('seek:4');
    await expectPlayback('tutorial.mp4', 254.1);
    await page.locator('video').evaluate(v => v.dispatchEvent(new Event('error')));
    await expectPlayback('tutorial-lite.mp4', 254.2);
    await click('version:1');
    await expectPlayback('demo.mp4');
    await page.goto(site + '#shop');
    await click('shop:2');
    await expectPlayback('.mp4?v=2');

    const local = pathToFileURL(path.resolve(__dirname, '../index.html')).href;
    const localPlaylists = [];
    page.on('request', req => {
      if (new URL(req.url()).pathname.endsWith('.m3u8')) localPlaylists.push(req.url());
    });
    await page.goto(local + '#films');
    await click('reel:0');
    await click('play-video');
    await expectPlayback('01/film.mp4');
    assert.deepEqual(localPlaylists, []);
    assert.deepEqual(errors, []);
    console.log('Playback, seeking, fallback, pause, retry, tutorial switching and local files passed.');
  } finally {
    if (browser) await browser.close();
    server.closeAllConnections();
    server.close();
  }
}

run().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
