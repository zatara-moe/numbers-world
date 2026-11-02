// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Static output, deployed to Cloudflare via GitHub (moved from Vercel, Nov 2026).
// wrangler.jsonc serves dist/ as plain files; keep it, or the deploy breaks.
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
