const http = require('http'), fs = require('fs'), path = require('path');
const root = __dirname, types = { '.js': 'text/javascript', '.wasm': 'application/wasm', '.html': 'text/html', '.png': 'image/png' };
const srv = http.createServer((q, r) => {
  const f = path.join(root, decodeURIComponent(q.url.split('?')[0]));
  if (!f.startsWith(root) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
}).listen(5199);
const puppeteer = require(process.argv[2]);
(async () => {
  const b = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: 'new', args: ['--use-gl=angle'] });
  const p = await b.newPage();
  p.on('console', m => { if (m.type() === 'error') console.log('page:', m.text()); });
  await p.goto('http://localhost:5199/index.html');
  await p.evaluate(() => window.ready);
  const frames = fs.readdirSync(path.join(root, 'frames')).filter(f => f.endsWith('.png')).sort();
  const limit = Number(process.argv[3] || frames.length);
  for (const f of frames.slice(0, limit)) {
    const data = await p.evaluate(u => window.segment(u), `/frames/${f}`);
    fs.writeFileSync(path.join(root, 'masks', f), Buffer.from(data.split(',')[1], 'base64'));
  }
  console.log('masks', limit);
  await b.close(); srv.close();
})().catch(e => { console.error(e); process.exit(1); });
