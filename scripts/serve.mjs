#!/usr/bin/env node
/*
 * Tiny static server (Node built-ins only) for local checks.
 * Serves the project folder at "/" and also under "/first-steps-with-hve/" so a GitHub Pages
 * project sub-path can be tested without installing anything.
 *
 * Usage: node scripts/serve.mjs [port]
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const port = Number(process.argv[2]) || 8080;
const SUBPATH = '/first-steps-with-hve';
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.md': 'text/markdown; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8'
};

// Live reload: pages served here get a tiny script that reloads them when a project file changes.
const LIVE = '/__live';
const LIVE_SCRIPT = `<script src="${LIVE}.js"></script>`;
const clients = new Set();
let reloadTimer;
try {
  fs.watch(root, { recursive: true }, (_event, name) => {
    if (!name || String(name).split(/[\\/]/).some((p) => p.startsWith('.'))) return;
    clearTimeout(reloadTimer);
    reloadTimer = setTimeout(() => clients.forEach((c) => c.write('data: reload\n\n')), 150);
  });
} catch {
  console.log('File watching is unavailable here; refresh the page by hand after edits.');
}

const server = http.createServer((req, res) => {
  if (req.url === `${LIVE}.js` || req.url === `${SUBPATH}${LIVE}.js`) {
    res.writeHead(200, { 'Content-Type': TYPES['.js'], 'Cache-Control': 'no-store' });
    res.end(`new EventSource('${LIVE}').onmessage = () => location.reload();\n`);
    return;
  }
  if (req.url === LIVE) {
    res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-store', Connection: 'keep-alive' });
    res.write(': connected\n\n');
    clients.add(res);
    req.on('close', () => clients.delete(res));
    return;
  }
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  } catch {
    res.writeHead(400).end('Bad request');
    return;
  }
  if (pathname.includes('\0')) {
    res.writeHead(400).end('Bad request');
    return;
  }
  if (pathname === SUBPATH) {
    res.writeHead(301, { Location: `${SUBPATH}/` }).end();
    return;
  }
  if (pathname.startsWith(`${SUBPATH}/`)) pathname = pathname.slice(SUBPATH.length);
  if (pathname.endsWith('/')) pathname += 'index.html';

  const file = path.resolve(root, `.${pathname}`);
  const rel = path.relative(root, file);
  // Hidden files and folders (.git, .copilot-tracking, .env, ...) are never served, whatever their letter case.
  const blocked = rel.startsWith('..') || path.isAbsolute(rel) || rel.split(path.sep).some((p) => p.startsWith('.'));
  if (blocked) {
    res.writeHead(403).end('Forbidden');
    return;
  }
  fs.stat(file, (err, stat) => {
    if (err || !stat.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end('Not found');
      return;
    }
    const ext = path.extname(file).toLowerCase();
    const headers = { 'Content-Type': TYPES[ext] || 'application/octet-stream', 'Cache-Control': 'no-store' };
    if (ext === '.html') {
      fs.readFile(file, 'utf8', (readErr, html) => {
        if (readErr) {
          res.writeHead(500).end('Read error');
          return;
        }
        // Local only: let the page open the reload stream. The file on disk keeps connect-src 'none'.
        const local = html.replace("connect-src 'none'", "connect-src 'self'");
        const body = local.includes('</body>') ? local.replace('</body>', `${LIVE_SCRIPT}</body>`) : local + LIVE_SCRIPT;
        res.writeHead(200, headers).end(body);
      });
      return;
    }
    res.writeHead(200, headers);
    const stream = fs.createReadStream(file);
    stream.on('error', () => res.destroy());
    stream.pipe(res);
  });
});

server.listen(port, '127.0.0.1', () => {
  console.log(`Serving ${root}`);
  console.log(`  http://127.0.0.1:${port}/`);
  console.log(`  http://127.0.0.1:${port}${SUBPATH}/  (Pages-style sub-path)`);
  console.log('Pages reload by themselves when you save a file.');
});
