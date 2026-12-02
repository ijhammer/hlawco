import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

export default defineConfig({
  site: 'https://www.hlawco.com',
  trailingSlash: 'never',
  build: { format: 'directory' }, // /he/guides/slug/index.html -> /he/guides/slug
  markdown: { smartypants: false }, // keep Hebrew quotes / gershayim as typed
  integrations: [mdx()],
});
