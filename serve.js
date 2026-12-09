// Tiny local server for the closet app: node serve.js  ->  http://localhost:5178
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = __dirname;
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.css': 'text/css',
                '.webmanifest': 'application/manifest+json' };

http.createServer((req, res) => {
  const rel = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const p = path.normalize(path.join(ROOT, rel === '/' ? 'index.html' : rel));
  if (!p.startsWith(ROOT) || p.endsWith('serve.js')) { res.writeHead(403); return res.end(); }
  fs.readFile(p, (e, d) => {
    if (e) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(p)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
    res.end(d);
  });
}).listen(5178, '127.0.0.1', () => console.log('Closet app: http://localhost:5178'));
