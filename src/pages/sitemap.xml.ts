import type { APIRoute } from 'astro';
import { absoluteUrl } from '../utils/paths';

const routes = [
  '/',
  '/uzmanliklar/',
  '/waterproof-beton-008/',
  '/kurumsal/',
  '/iletisim/',
];

export const GET: APIRoute = ({ site }) => {
  const urls = routes
    .map(
      (route) => `  <url>
    <loc>${absoluteUrl(route, site)}</loc>
    <changefreq>monthly</changefreq>
  </url>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
