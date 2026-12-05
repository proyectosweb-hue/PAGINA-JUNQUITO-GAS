// Escribe en dist/ el HTML ya armado de cada página.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const dist = path.resolve('dist');
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const { render, PAGES, stations } = await import(pathToFileURL(path.resolve('dist-server/entry-server.js')).href);

const SITE = 'https://junquitogas.com';
const today = new Date().toISOString().slice(0, 10);
// Ficha de cada estación para Google (negocio local) — solo en la portada
const PLACES = {
  'Santiago': ['Santiago de los Caballeros', 'Santiago'],
  'Santiago - Los Ciruelos': ['Santiago de los Caballeros', 'Santiago'],
  'Santiago-Sajoma': ['Santiago de los Caballeros', 'Santiago'],
  'San José De Las Matas': ['San José de las Matas', 'Santiago'],
  'Valverde Mao': ['Mao', 'Valverde'],
  'La Vega': ['La Vega', 'La Vega'],
  'Santo Domingo': ['Santo Domingo', 'Distrito Nacional'],
};
const stationsLd = {
  '@context': 'https://schema.org',
  '@graph': stations.map((s) => {
    const [locality, region] = PLACES[s.location] || ['Santiago de los Caballeros', 'Santiago'];
    const street = s.address ? s.address.split(',').slice(0, s.address.startsWith('Plaza') ? 2 : 1).join(',') : s.location.includes('Plaza') ? s.location.split('-').slice(1).join('-').trim() : undefined;
    const DAYS = { 'Lun a sáb': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], 'Dom': ['Sunday'], 'Todos los días': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'] };
    const hours = s.hours ? s.hours.filter((h) => h.open).map((h) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: DAYS[h.days] || h.days, opens: h.open, closes: h.close })) : undefined;
    return {
      '@type': 'GasStation',
      name: s.name,
      telephone: '+1-809-247-2104',
      address: { '@type': 'PostalAddress', ...(street ? { streetAddress: street } : {}), addressLocality: locality, addressRegion: region, addressCountry: 'DO' },
      hasMap: s.mapsUrl,
      ...(hours ? { openingHoursSpecification: hours } : {}),
      parentOrganization: { '@type': 'Organization', name: 'Junquito Gas, S.R.L.', url: 'https://junquitogas.com/' },
    };
  }),
};
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

for (const [url, meta] of Object.entries(PAGES)) {
  const appHtml = render(url);
  if (!appHtml.includes('<h1')) throw new Error(`La página ${url} no tiene h1`);
  const html = template
    .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`)
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(meta.title)}</title>`)
    .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${esc(meta.description)}$2`)
    .replace('</head>', url === '/' ? `    <script type="application/ld+json">${JSON.stringify(stationsLd)}</script>\n  </head>` : '</head>')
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
