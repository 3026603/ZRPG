// Stateless static server: no database, no sessions, no in-memory game state.
const http = require('http'), fs = require('fs'), path = require('path');
const pub = path.join(__dirname, 'public');
const hasPublic = fs.existsSync(path.join(pub, 'index.html'));
const dir = hasPublic ? pub : __dirname;
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml',
  '.glb': 'model/gltf-binary', '.jpg': 'image/jpeg', '.png': 'image/png', '.hdr': 'application/octet-stream' };

http.createServer((req, res) => {
  if (req.url === '/healthz') return res.end('ok');
  let p = decodeURIComponent(req.url.split('?')[0]);
  if (p.endsWith('/')) p += 'index.html';
  // Flat layout: only index.html and /assets are public, so server.js etc. are never exposed.
  if (!hasPublic && p !== '/index.html' && !p.startsWith('/assets/')) return res.writeHead(404).end('Not found');
  const f = path.normalize(path.join(dir, p));
  if (!f.startsWith(dir)) return res.writeHead(403).end();
  fs.readFile(f, (err, data) => {
    if (err) return res.writeHead(404).end('Not found');
    res.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream',
      'Cache-Control': p.startsWith('/assets/') ? 'public, max-age=86400' : 'no-cache' });
    res.end(data);
  });
}).listen(process.env.PORT || 3000, '0.0.0.0', () => console.log('Listening on', process.env.PORT || 3000, hasPublic ? '(public/)' : '(root)'));
