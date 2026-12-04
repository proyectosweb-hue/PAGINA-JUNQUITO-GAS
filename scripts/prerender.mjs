// Escribe en dist/ el HTML ya armado de cada página.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const dist = path.resolve('dist');
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const { render, PAGES } = await import(pathToFileURL(path.resolve('dist-server/entry-server.js')).href);

const SITE = 'https://junquitogas.com';
const today = new Date().toISOString().slice(0, 10);
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

for (const [url, meta] of Object.entries(PAGES)) {
  const appHtml = render(url);
  if (!appHtml.includes('<h1')) throw new Error(`La página ${url} no tiene h1`);
  const html = template
    .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`)
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(meta.title)}</title>`)
    .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${esc(meta.description)}$2`)
    .replace('</head>', url === '/404'
      ? '    <meta name="robots" content="noindex" />\n  </head>'
      : `    <link rel="canonical" href="${SITE}${url === '/' ? '/' : url}" />\n  </head>`);
  // /solicitar -> solicitar.html (Vercel lo sirve en /solicitar con cleanUrls)
  const out = url === '/' ? path.join(dist, 'index.html') : path.join(dist, `${url.slice(1)}.html`);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
  console.log(`prerender ${url} -> ${path.relative(dist, out)} (${Math.round(html.length / 1024)} KB)`);
}
// sitemap.xml con las páginas públicas
const urls = Object.keys(PAGES).filter((u) => u !== '/404');
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
  .map((u) => `  <url><loc>${SITE}${u}</loc><lastmod>${today}</lastmod><priority>${u === '/' ? '1.0' : u === '/solicitar' ? '0.9' : '0.5'}</priority></url>`)
  .join('\n')}\n</urlset>\n`;
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap);
console.log(`sitemap.xml (${urls.length} páginas)`);
fs.rmSync(path.resolve('dist-server'), { recursive: true, force: true });
