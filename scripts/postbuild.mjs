// After `ng build`: writes sitemap.xml from the prerendered pages and the 404 page Firebase Hosting serves.
import { copyFile, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const dist = 'dist/certare';
const browser = join(dist, 'browser');
const { routes } = JSON.parse(await readFile(join(dist, 'prerendered-routes.json'), 'utf8'));

const entries = [];
for (const route of Object.keys(routes)) {
  const html = await readFile(join(browser, route, 'index.html'), 'utf8').catch(() => '');
  if (!html || /<meta name="robots" content="noindex"/.test(html)) continue;
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  if (!canonical) continue;
  const alternates = [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)]
    .map(([, lang, href]) => `    <xhtml:link rel="alternate" hreflang="${lang}" href="${href}"/>`);
  entries.push(`  <url>\n    <loc>${canonical}</loc>\n${alternates.join('\n')}\n  </url>`);
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`;
await writeFile(join(browser, 'sitemap.xml'), sitemap);
await copyFile(join(browser, 'es', '404', 'index.html'), join(browser, '404.html'));
console.log(`sitemap.xml: ${entries.length} pages · 404.html written`);
