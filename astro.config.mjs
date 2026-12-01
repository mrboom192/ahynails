// @ts-check
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// The canonical production URL. Set SITE_URL in your build environment once
// AHYNAILS' real domain is connected (used for sitemap, canonical + OG tags).
const site = process.env.SITE_URL ?? 'https://ahynails.example';

// https://astro.build/config
export default defineConfig({
  site,
  // Marketing pages are prerendered (static). Opt individual routes into
  // on-demand rendering with `export const prerender = false` (e.g. /api/*).
  output: 'static',
  adapter: cloudflare({
    imageService: 'compile',
  }),
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
