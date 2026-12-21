import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';
import { site } from '../config';

/**
 * Sitemap XML en /sitemap.xml (la URL que se envía a Google Search
 * Console y Bing Webmaster Tools). Incluye portada, blog, entradas
 * publicadas y resumen gratuito. Se regenera en cada build.
 */
export async function GET(context: APIContext) {
  const base = (context.site ?? new URL(site.url)).href.replace(/\/$/, '');
  const posts = (await getCollection('blog', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
  );
  const latest = posts[0]?.data.pubDate.toISOString().slice(0, 10);
  const urls: { loc: string; lastmod?: string; changefreq: string; priority: string }[] = [
    { loc: `${base}/`, lastmod: latest, changefreq: 'weekly', priority: '1.0' },
    { loc: `${base}/blog/`, lastmod: latest, changefreq: 'weekly', priority: '0.8' },
    ...posts.map((post) => ({
      loc: `${base}/blog/${post.id}/`,
      lastmod: post.data.pubDate.toISOString().slice(0, 10),
      changefreq: 'monthly',
      priority: '0.7',
    })),
    { loc: `${base}/resumen-gratis/`, changefreq: 'monthly', priority: '0.6' },
    { loc: `${base}/privacidad/`, changefreq: 'yearly', priority: '0.3' },
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>${u.lastmod ? `\n    <lastmod>${u.lastmod}</lastmod>` : ''}
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>
`;
  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
