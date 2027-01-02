// Optional browser check: node tests/playback.test.cjs (requires playwright, serve-static and Chrome).
const assert = require('node:assert/strict');
const http = require('node:http');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright');
const serve = require('serve-static');

const files = serve(path.resolve(__dirname, '..'), {
  setHeaders(res, file) {
    if (file.endsWith('.ts')) res.setHeader('Content-Type', 'video/mp2t');
    if (file.endsWith('.m3u8')) res.setHeader('Content-Type', 'application/vnd.apple.mpegurl');
  },
});
const requests = [];
let fail = false;
const server = http.createServer((req, res) => {
  const url = req.url.split('?')[0];
  if (/\.(m3u8|ts|mp4|webm)$/.test(url)) {
    requests.push(url);
    if (fail) return res.writeHead(404).end();
    // Deliberately leave one seek and one initial playlist outstanding.
    if (url.endsWith('/01/part-013.ts') || url.endsWith('/02/index.m3u8')) return;
  }
  files(req, res, () => res.writeHead(404).end());
});

async function run() {
  let browser;
  try {
    await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
    const site = `http://127.0.0.1:${server.address().port}/`;
    browser = await chromium.launch({ channel: 'chrome' });
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    const errors = [];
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
    const playing = (src, time = 0.2, timeout = 8000) => page.waitForFunction(([src, time]) => {
      const v = document.querySelector('video');
      return v && v.currentSrc.includes(src) && !v.paused && !v.seeking && v.currentTime > time &&
        v.getVideoPlaybackQuality().totalVideoFrames > 0;
    }, [src, time], { timeout });
    await page.goto(site + '#films');
    assert.deepEqual(requests, []);
    await click('reel:0');
    await click('play-video');
    await playing('blob:');
    assert.ok(!requests.some(url => /\.(mp4|webm)$/.test(url)));
    await page.locator('video').evaluate(v => { v.currentTime = 82; });
    await playing('01/film.mp4', 82.1, 28000);
    assert.ok(requests.includes('/assets/films/01/part-013.ts'));
    assert.ok(!requests.some(url => url.endsWith('.webm')));

    await click('reel:1');
    await page.locator('video').evaluate(v => v.pause());
    await page.waitForTimeout(12500);
    assert.ok(!requests.includes('/assets/films/02/film.mp4'));
    await click('reel:2');
    await playing('blob:');
    await page.locator('video').evaluate(v => v.dispatchEvent(new Event('error')));
    await playing('03/film.mp4');
    await page.locator('video').evaluate(v => v.dispatchEvent(new Event('error')));
    await playing('03/film.webm');

    fail = true;
    await click('reel:3');
    await page.waitForSelector('.w-retry a');
    assert.equal(await page.locator('.w-retry a').getAttribute('href'), 'assets/films/04/film.mp4');
    fail = false;
    await click('retry');
    await playing('blob:');
    await page.locator('.more a[href="#demo"]').tap();
    await click('seek:4');
    await playing('tutorial.mp4', 254.1);
    await page.locator('video').evaluate(v => v.dispatchEvent(new Event('error')));
    await playing('tutorial-lite.mp4', 254.2);
    await click('version:1');
    await playing('demo.mp4');
    await page.goto(site + '#shop');
    await click('shop:2');
    await playing('.mp4?v=2');

    const local = pathToFileURL(path.resolve(__dirname, '../index.html')).href;
    const localPlaylists = [];
    page.on('request', req => {
      if (req.url().endsWith('.m3u8')) localPlaylists.push(req.url());
    });
    await page.goto(local + '#films');
    await click('reel:0');
    await click('play-video');
    await playing('01/film.mp4');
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
