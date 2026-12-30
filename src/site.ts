import { getCollection } from 'astro:content';

export const SITE = 'https://www.hlawco.com';

// Production indexing guard: noindex everywhere EXCEPT a Vercel production build.
export const IS_PROD = process.env.VERCEL_ENV === 'production';

// Personal profiles only. Firm profiles go on ORG.
export const SAME_AS = [
  'https://www.linkedin.com/in/ijhammer/',
  'https://x.com/ijhammer',
  'https://dltlaw.io',
  'https://byndthecode.substack.com/',
  'https://beyondthecode.fm',
  'https://www.youtube.com/@byndthecode',
  'https://open.spotify.com/show/7x77TlOnI7BSz4fnIkhvVs',
  'https://podcasts.apple.com/il/podcast/beyond-the-code/id1673598418',
  'https://chambers.com/lawyer/yitzy-hammer-fintech-49:27620898',
];

export const ORG = {
  '@type': 'LegalService',
  '@id': `${SITE}/#organization`,
  name: 'Hammer & Co.',
  legalName: 'Hammer & Co. Law Offices',
  alternateName: ['Yitzy Hammer', 'Hammer & Co. Law Offices', 'Yitzy Hammer Law Offices', 'המר ושות׳'],
  url: `${SITE}/`,
  founder: { '@id': `${SITE}/#person` },
  sameAs: ['https://www.linkedin.com/company/hlawco'],
};

export const PERSON = {
  '@type': 'Person',
  '@id': `${SITE}/#person`,
  name: 'Yitzy Hammer',
  alternateName: ['יצי המר', 'עו״ד יצי המר'],
  url: `${SITE}/`,
  email: 'yitzy@hlawco.com',
  jobTitle: 'Emerging Technology Lawyer',
  award: 'Individually ranked Band 3 in FinTech Legal (Israel) in Chambers FinTech 2027',
  worksFor: [
    { '@id': `${SITE}/#organization` },
    { '@type': 'LegalService', name: 'DLT Law', url: 'https://dltlaw.io' },
  ],
  knowsAbout: [
    'AI governance',
    'AI usage policy',
    'EU AI Act',
    'GDPR and cross-border data protection',
    'Fractional general counsel',
    'FinTech and crypto regulation',
    'Israel Privacy Protection Law Amendment 13',
    'Israel Privacy Protection Law Amendment 15 (draft)',
    'NFT intellectual property law',
    'Post-quantum cryptography and Bitcoin',
  ],
  sameAs: SAME_AS,
  subjectOf: {
    '@type': 'BlogPosting',
    headline: 'The right to be forgotten',
    url: 'https://blogs.timesofisrael.com/the-right-to-be-forgotten-2/',
    datePublished: '2014-05-22',
    publisher: { '@type': 'Organization', name: 'The Times of Israel' },
    author: { '@type': 'Person', name: 'Yitzy Hammer' },
  },
};

export async function lanePages() {
  const all = await getCollection('lanes');
  const order = ['ai-governance', 'data-privacy', 'commercial-tech', 'fintech-regulation', 'eu-ai-act', 'fractional-gc', 'why-hourly-billing-is-broken-ai-era', 'guides/mica-guide-israeli-companies', 'guides/nft-ip-law-yuga-labs-ripps', 'guides/dpia-ai-first-eu-customer', 'guides/bitcoin-quantum-risk-explained', 'guides/israel-privacy-enforcement-ai-amendment-13', 'guides/ai-usage-policy-template'];
  return all.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
}

export const guideUrl = (slug: string) => `${SITE}/he/guides/${slug}`;

export async function publishedGuides() {
  const all = await getCollection('guides', ({ data }) => !data.draft);
  return all.sort((a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime());
}

export const lastMod = (g: { data: { publishedAt: Date; updatedAt?: Date } }) =>
  g.data.updatedAt ?? g.data.publishedAt;

export const heDate = (d: Date) =>
  d.toLocaleDateString('he-IL', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'Asia/Jerusalem' });
