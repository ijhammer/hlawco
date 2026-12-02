import { getCollection } from 'astro:content';

export const SITE = 'https://www.hlawco.com';

// Production indexing guard: noindex everywhere EXCEPT a Vercel production build.
export const IS_PROD = process.env.VERCEL_ENV === 'production';

export const SAME_AS = [
  SITE + '/',
  'https://byndthecode.substack.com/',
  'https://dltlaw.io',
  'https://www.linkedin.com/in/ijhammer/',
  'https://twitter.com/ijhammer',
  'https://chambers.com/lawyer/yitzy-hammer-fintech-49:27620898',
];

export const PERSON = {
  '@type': 'Person',
  '@id': `${SITE}/#person`,
  name: 'Yitzy Hammer',
  alternateName: 'יצי המר',
  url: `${SITE}/`,
  jobTitle: 'Emerging Technology Lawyer',
  worksFor: { '@id': `${SITE}/#organization` },
  sameAs: SAME_AS,
};

export const guideUrl = (slug: string) => `${SITE}/he/guides/${slug}`;

export async function publishedGuides() {
  const all = await getCollection('guides', ({ data }) => !data.draft);
  return all.sort((a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime());
}

export const lastMod = (g: { data: { publishedAt: Date; updatedAt?: Date } }) =>
  g.data.updatedAt ?? g.data.publishedAt;

export const heDate = (d: Date) =>
  d.toLocaleDateString('he-IL', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'Asia/Jerusalem' });
