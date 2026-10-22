// Tiny static file server for dist/. Node built-ins only, no dependencies.
// Binds 0.0.0.0 so a phone on the same LAN can reach http://<PC-LAN-IP>:PORT/demo.html
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { join, extname, normalize } from 'node:path';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const distDir = join(root, 'dist');
const port = Number(process.env.PORT) || 8080;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.webmanifest': 'application/manifest+json'
};

const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost');
    let pathname = decodeURIComponent(url.pathname);
    if (pathname === '/') pathname = '/index.html';
    const safePath = normalize(pathname).replace(/^(\.\.[/\\])+/, '');
    const filePath = join(distDir, safePath);
    if (!filePath.startsWith(distDir)) {
      res.writeHead(403); res.end('Forbidden'); return;
    }
    const st = await stat(filePath);
    const finalPath = st.isDirectory() ? join(filePath, 'index.html') : filePath;
    const data = await readFile(finalPath);
    const type = MIME[extname(finalPath)] || 'application/octet-stream';
    res.writeHead(200, { 'Content-Type': type });
    res.end(data);
  } catch (e) {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Not found. Run "npm run build" first so dist/ exists.');
  }
});

server.listen(port, '0.0.0.0', () => {
  console.log('Serving ' + distDir + ' at http://0.0.0.0:' + port + '/');
  console.log('On your phone (same LAN/Wi-Fi), open http://<PC-LAN-IP>:' + port + '/demo.html');
});
