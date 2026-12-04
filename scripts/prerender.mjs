// Escribe en dist/ el HTML ya armado de cada página.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const dist = path.resolve('dist');
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const { render, PAGES } = await import(pathToFileURL(path.resolve('dist-server/entry-server.js')).href);

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

for (const [url, meta] of Object.entries(PAGES)) {
  const appHtml = render(url);
  if (!appHtml.includes('<h1')) throw new Error(`La página ${url} no tiene h1`);
  const html = template
    .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`)
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(meta.title)}</title>`)
    .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${esc(meta.description)}$2`)
    .replace('</head>', url === '/404' ? '    <meta name="robots" content="noindex" />\n  </head>' : '</head>');
  // /solicitar -> solicitar.html (Vercel lo sirve en /solicitar con cleanUrls)
  const out = url === '/' ? path.join(dist, 'index.html') : path.join(dist, `${url.slice(1)}.html`);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
  console.log(`prerender ${url} -> ${path.relative(dist, out)} (${Math.round(html.length / 1024)} KB)`);
}
fs.rmSync(path.resolve('dist-server'), { recursive: true, force: true });
