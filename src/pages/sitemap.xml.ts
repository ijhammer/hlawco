import { SITE, publishedGuides, guideUrl, lastMod, lanePages } from '../site';

// Bump the date when a page's content changes.
const STATIC: Record<string, string> = {
  '/': '2026-12-06',
  '/about.html': '2026-12-06',
  '/podcast.html': '2026-12-06',
  '/media.html': '2026-12-06',
  '/degen-mode.html': '2026-12-06',
  '/guides': '2026-12-30',
  '/workshops': '2026-12-29',
  '/he/workshops': '2026-12-29',
};
const GUIDES_INDEX_FALLBACK = '2026-12-02';
const HE_GUIDES_INDEX = '2026-12-29';
const PDFS: Record<string, string> = {
  '/downloads/hlawco-ai-for-israeli-lawyers-en.pdf': '2026-12-15',
  '/downloads/hlawco-ai-for-israeli-lawyers-he.pdf': '2026-12-15',
  '/downloads/hlawco-ai-for-israeli-accountants-en.pdf': '2026-12-15',
  '/downloads/hlawco-ai-for-israeli-accountants-he.pdf': '2026-12-15',
  '/downloads/hlawco-ai-usage-policy-template-en.pdf': '2026-12-30',
  '/downloads/hlawco-ai-usage-policy-template-en.docx': '2026-12-30',
};

export async function GET() {
  const guides = await publishedGuides();
  const lanes = await lanePages();
  const newest = guides[0] ? lastMod(guides[0]) : undefined;
  const urls = [
    ...Object.entries(STATIC).map(([p, d]) => ({ loc: SITE + p, lastmod: new Date(d) })),
    ...Object.entries(PDFS).map(([p, d]) => ({ loc: SITE + p, lastmod: new Date(d) })),
    ...lanes.map((l) => ({ loc: `${SITE}/${l.id}`, lastmod: l.data.updatedAt })),
    { loc: `${SITE}/he/guides`, lastmod: (() => { const fromGuides = newest ?? new Date(GUIDES_INDEX_FALLBACK); const bump = new Date(HE_GUIDES_INDEX); return fromGuides > bump ? fromGuides : bump; })() },
    ...guides.map((g) => ({ loc: guideUrl(g.id), lastmod: lastMod(g) })),
  ];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u.loc}</loc><lastmod>${u.lastmod.toISOString().slice(0, 10)}</lastmod></url>`).join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
