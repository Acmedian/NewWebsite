import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';
import keystatic from '@keystatic/astro';
import cloudflare from '@astrojs/cloudflare';

/* The Cloudflare build sandbox reports an epoch-zero clock, so "today" is
   pinned here, in Node, and read as import.meta.env.BUILD_DATE. */
const BUILD_DATE = new Date().toISOString().slice(0, 10);

export default defineConfig({
  site: 'https://www.acmedian.com',
  // The site is static; only the Keystatic admin routes are rendered on demand.
  adapter: cloudflare(),
  integrations: [sitemap({ filter: (p) => !p.includes('/keystatic') }), react(), keystatic()],
  build: { inlineStylesheets: 'always', assets: 'assets' },
  vite: { define: { 'import.meta.env.BUILD_DATE': JSON.stringify(BUILD_DATE) } },
});
