// Local preview of site/dist, with the question endpoint.
//
//   node site/build.mjs && npm install --prefix site/dist && node site/dev.mjs [port]
//
// TYPESAFE_API_KEY and ANTHROPIC_API_KEY switch on Jev and the written answer.
// Without them the endpoint replies with the passages it found.
//
// It serves the files the way Vercel does: a file when one exists, the
// document of the folder, and otherwise the application in the language of
// the path.
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const dist = path.join(path.dirname(fileURLToPath(import.meta.url)), 'dist');
const { default: perguntar } = await import(pathToFileURL(path.join(dist, 'api/perguntar.js')).href);
const port = Number(process.argv[2]) || 4792;

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.md': 'text/markdown', '.txt': 'text/plain', '.json': 'application/json' };
const isFile = (file) => fs.existsSync(file) && fs.statSync(file).isFile();

http
  .createServer((req, res) => {
    if (req.url.startsWith('/api/perguntar')) return perguntar(req, res);
    let pathname;
    try { pathname = decodeURIComponent(new URL(req.url, 'http://x').pathname); }
    catch { res.statusCode = 400; return res.end(); }
    if (pathname.split(/[\/\\]/).some(part => part.startsWith('.'))) { res.statusCode = 404; return res.end(); }
    const wanted = path.join(dist, pathname);
    const file = wanted !== dist && !wanted.startsWith(dist + path.sep) ? null
      : isFile(wanted) ? wanted
      : isFile(path.join(wanted, 'index.html')) ? path.join(wanted, 'index.html')
      : path.join(dist, pathname.startsWith('/pt/') || pathname === '/pt' ? 'pt/index.html' : 'index.html');
    if (!file) { res.statusCode = 400; return res.end(); }
    res.setHeader('content-type', `${TYPES[path.extname(file)] || 'application/octet-stream'}; charset=utf-8`);
    res.end(fs.readFileSync(file));
  })
  .listen(port, () => console.log(`http://localhost:${port}`));
