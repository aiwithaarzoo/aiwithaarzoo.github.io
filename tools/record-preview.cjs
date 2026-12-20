// Frame-perfect recorder: virtual clock (performance.now / Date.now / rAF / timers) stepped at 60 sim-fps,
// keeping every Nth step -> smooth 30fps output that is `N/2` times real speed.
// usage: node record.cjs <puppeteer-core> <index.html> <outDir> <simSeconds> <N> [WxH] [selector]
const fs = require('fs'), path = require('path');
const [, , PUP, PAGE, OUT, SECS, N, SIZE = '960x720', SEL = 'canvas'] = process.argv;
const [VW, VH] = SIZE.split('x').map(Number);
const clock = `(() => {
  let now = 0, id = 0, tid = 0; const raf = new Map(), timers = []; const base = Date.now();
  performance.now = () => now; Date.now = () => base + now;
  window.requestAnimationFrame = cb => { raf.set(++id, cb); return id; };
  window.cancelAnimationFrame = i => raf.delete(i);
  window.setTimeout = (cb, ms = 0, ...a) => { timers.push({ id: ++tid, at: now + (+ms || 0), cb: () => typeof cb === 'function' && cb(...a) }); return tid; };
  window.setInterval = (cb, ms = 0, ...a) => { timers.push({ id: ++tid, at: now + (+ms || 16), every: +ms || 16, cb: () => cb(...a) }); return tid; };
  window.clearTimeout = window.clearInterval = i => { const k = timers.findIndex(t => t.id === i); if (k >= 0) timers.splice(k, 1); };
  window.__step = dt => {
    now += dt;
    for (;;) { timers.sort((a, b) => a.at - b.at); if (!timers.length || timers[0].at > now) break;
      const t = timers.shift(); try { t.cb(); } catch (e) { console.error(e); } if (t.every) { t.at += t.every; timers.push(t); } }
    const cbs = [...raf.values()]; raf.clear(); for (const cb of cbs) { try { cb(now); } catch (e) { console.error(e); } }
  };
})();`;
(async () => {
  const puppeteer = require(PUP);
  const b = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: 'new', args: ['--allow-file-access-from-files', '--autoplay-policy=no-user-gesture-required', '--mute-audio'] });
  const p = await b.newPage();
  await p.setViewport({ width: VW, height: VH, deviceScaleFactor: 1 });
  p.on('pageerror', e => console.log('pageerror', e.message));
  await p.evaluateOnNewDocument(clock);
  await p.goto('file://' + path.resolve(PAGE), { waitUntil: 'domcontentloaded', timeout: 20000 });
  await new Promise(r => setTimeout(r, 1500));          // let the embedded photo decode (real time)
  fs.mkdirSync(OUT, { recursive: true });
  const steps = Math.round(+SECS * 60), n = +N; let f = 0;
  for (let s = 0; s < steps; s++) {
    await p.evaluate(() => window.__step(1000 / 60));
    if (s % n === 0) {
      const data = await p.evaluate(sel => document.querySelector(sel).toDataURL('image/jpeg', 0.92), SEL);
      fs.writeFileSync(path.join(OUT, String(f++).padStart(4, '0') + '.jpg'), Buffer.from(data.split(',')[1], 'base64'));
    }
  }
  console.log('frames', f);
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
