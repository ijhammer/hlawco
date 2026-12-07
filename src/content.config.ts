import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const guides = defineCollection({
  loader: glob({
    pattern: '**/*.{md,mdx}',
    base: './content/he/guides',
    generateId: ({ entry, data }) => (data.slug as string) || entry.replace(/\.mdx?$/, ''),
  }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    slug: z.string(),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
    lang: z.literal('he').default('he'),
    englishCanonicalUrl: z.string().url().optional(),
    answer: z.string().optional(), // 40-60 word direct answer shown at the top
    faqs: z.array(z.object({ question: z.string(), answer: z.string() })).default([]),
    draft: z.boolean().default(false),
    seoTitle: z.string().optional(), // full <title>; default is "Yitzy Hammer | <title>"
    metaDescription: z.string().optional(), // full meta description; default is "יצי המר: <description>"
    bodyHeader: z.boolean().default(false), // markdown carries its own H1 + byline
    image: z.string().optional(), // base name in public/images/guides (.webp + .jpg)
    imageAlt: z.string().optional(),
    license: z.string().url().optional(),
    creditText: z.string().optional(),
    kind: z.enum(['guide', 'article']).optional(),
    related: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
  }),
});

// English practice-area pages: content/en/lanes/<slug>.md -> /<slug>
const lanes = defineCollection({
  loader: glob({
    pattern: '**/*.{md,mdx}',
    base: './content/en/lanes',
    generateId: ({ entry, data }) => (data.slug as string) || entry.replace(/\.mdx?$/, ''),
  }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    slug: z.string(),
    h1: z.string(),
    kind: z.enum(['practice', 'guide', 'article']).default('practice'),
    heUrl: z.string().url().optional(), // Hebrew version, for hreflang
    publishedAt: z.coerce.date().optional(),
    serviceType: z.string(),
    answer: z.string(),
    updatedAt: z.coerce.date(),
    image: z.string().optional(), // base name in public/images/guides (.webp + .jpg)
    imageAlt: z.string().optional(),
    faqs: z.array(z.object({ question: z.string(), answer: z.string() })).min(1),
    related: z.array(z.object({ label: z.string(), href: z.string(), lang: z.string().default('en') })).default([]),
  }),
});

export const collections = { guides, lanes };
