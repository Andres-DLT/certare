// Serves the prerendered site like Firebase Hosting does (clean URLs, 404 page), for local checks and e2e tests.
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';

const root = process.argv[2] ?? 'dist/certare/browser';
const port = Number(process.env.PORT ?? 4300);
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.woff2': 'font/woff2', '.json': 'application/json', '.txt': 'text/plain', '.xml': 'application/xml' };

async function file(path) {
  try { return (await stat(path)).isFile() ? path : null; } catch { return null; }
}

createServer(async (req, res) => {
  const url = new URL(req.url ?? '/', 'http://localhost');
  if (url.pathname === '/') { res.writeHead(301, { location: '/es' }).end(); return; }
  const rel = normalize(decodeURIComponent(url.pathname)).replace(/^(\.\.[/\\])+/, '');
  const target = (await file(join(root, rel))) ?? (await file(join(root, rel, 'index.html')));
  const status = target ? 200 : 404;
  const path = target ?? (await file(join(root, '404.html'))) ?? join(root, 'index.csr.html');
  const body = await readFile(path);
  res.writeHead(status, { 'content-type': TYPES[extname(path)] ?? 'application/octet-stream' }).end(body);
}).listen(port, () => console.log(`Serving ${root} on http://localhost:${port}`));
