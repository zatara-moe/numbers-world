// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Static output, deployed to Vercel via GitHub (existing pipeline).
export default defineConfig({
  site: 'https://numbersworld.org',
  output: 'static',
  integrations: [
    sitemap({
      // Utility pages stay out of the sitemap: composed readings and the 404.
      filter: (page) => !page.includes('/angel-numbers/read/') && !page.includes('/404') && !page.includes('/offline/') && !page.includes('/me/') && !page.includes('/story/'),
    }),
  ],
  build: { inlineStylesheets: 'auto' },
});
