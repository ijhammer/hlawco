import { SITE, publishedGuides, guideUrl, lastMod } from '../site';

const STATIC = ['/', '/about.html', '/podcast.html', '/media.html', '/degen-mode.html', '/he/guides'];

export async function GET() {
  const guides = await publishedGuides();
  const newest = guides[0] ? lastMod(guides[0]) : undefined;
  const urls = [
    ...STATIC.map((p) => ({ loc: SITE + p, lastmod: p === '/he/guides' ? newest : undefined })),
    ...guides.map((g) => ({ loc: guideUrl(g.id), lastmod: lastMod(g) })),
  ];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod.toISOString().slice(0, 10)}</lastmod>` : ''}</url>`).join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
