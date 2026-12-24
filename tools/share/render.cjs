// Makes the share picture and video from tools/share/card.html, using the site's own graphics.
// node tools/share/render.cjs [still|video|probe]   Needs Playwright (PLAYWRIGHT=/path) and ffmpeg.
const fs = require('fs'), path = require('path'), { spawn } = require('child_process');
const { chromium } = require(process.env.PLAYWRIGHT || 'playwright'), R = path.join(__dirname, '../..'), mode = process.argv[2] || 'still';
const LENGTH = 14, FPS = 30, WHIRL0 = +(process.env.WHIRL0 || 1.2), HERO0 = +(process.env.HERO0 || 8.5), STILL = +(process.env.STILL || 13.9), out = process.env.OUT || path.join(R, 'img');
const logo = fs.readFileSync(R + '/img/battersby-logo-blue.svg', 'utf8').replace('fill="#2a5384"', 'fill="currentColor"');
const html = fs.readFileSync(__dirname + '/card.html', 'utf8').replaceAll('LOGO', logo).replaceAll('WHIRL0', WHIRL0).replaceAll('HERO0', HERO0);
const open = async browser => {
  const page = await (await browser.newContext({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 2 })).newPage(); page.on('pageerror', e => console.log(e.message));
  await page.route('**/*', r => { const f = new URL(r.request().url()).pathname; return f === '/card' ? r.fulfill({ contentType: 'text/html', body: html }) : r.fulfill({ path: path.join(R, f) }); });
  // The page's clock only moves when a frame is asked for.
  await page.addInitScript(() => { let now = 0, q = [], id = 0; window.realSetTimeout = setTimeout.bind(window); performance.now = () => now; window.requestAnimationFrame = f => { q.push([++id, f]); return id; }; window.cancelAnimationFrame = i => { q = q.filter(x => x[0] !== i); }; window.step = ms => { now += ms; const l = q; q = []; l.forEach(x => x[1](now)); }; });
  await page.goto('http://share.test/card'); await page.evaluate(() => ready()); return page;
};
const args = ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'];
(async () => {
  const launch = () => chromium.launch({ args, ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}) });
  const browser = await launch();
  if (mode === 'video') {
    // Four pages each draw a quarter of the frames.
    const dir = fs.mkdtempSync(require('os').tmpdir() + '/share-'), n = LENGTH * FPS, parts = 4;
    await Promise.all(Array.from({ length: parts }, async (_, k) => { const from = Math.round(n * k / parts), to = Math.round(n * (k + 1) / parts), p = await open(browser); await p.evaluate(f => { for (let i = 0; i < f; i++) step(1000 / 30); }, from); for (let i = from; i < to; i++) { await p.evaluate(t => { step(1000 / 30); draw(t); }, i / FPS); await p.screenshot({ path: `${dir}/${String(i).padStart(4, '0')}.jpg`, type: 'jpeg', quality: 96 }); } }));
    await new Promise((ok, no) => spawn('ffmpeg', ['-v', 'error', '-y', '-framerate', FPS, '-i', dir + '/%04d.jpg', '-vf', 'scale=1200:630:flags=lanczos,format=yuv420p', '-c:v', 'libx264', '-crf', '20', '-preset', 'slow', '-profile:v', 'high', '-an', '-movflags', '+faststart', path.join(out, 'share.mp4')], { stdio: 'inherit' }).on('close', c => c ? no(c) : ok()));
    fs.rmSync(dir, { recursive: true });
  } else {
    const p = await open(browser);
    if (mode === 'probe') for (const t of process.argv[3].split(',')) { await p.evaluate(t => { step(33); t < 0 ? draw(20, -t) : draw(t); }, +t); await p.screenshot({ path: `${out}/p${t}.png` }); }
    else { await p.evaluate(t => { for (let i = 0; i < 60; i++) step(33); draw(20, t); }, STILL); await p.screenshot({ path: out + '/share.png' }); }
  }
  await browser.close();
})();
