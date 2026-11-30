// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

/**
 * Production origin, resolved at build time. It drives canonical URLs, Open
 * Graph URLs, robots.txt and the sitemap.
 *
 * Resolution order:
 *   1. SITE_URL                        – explicit override (staging, other hosts)
 *   2. VERCEL_PROJECT_PRODUCTION_URL   – set by Vercel on every deployment,
 *                                        including previews; no scheme, so add it
 *   3. http://localhost:4321           – local builds
 *
 * Nothing is hard-coded: add the domain in Vercel → Settings → Domains and it
 * becomes the canonical origin on the next build. System env vars must be
 * enabled in Vercel → Settings → Environment Variables.
 */
const vercelDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const site =
  process.env.SITE_URL ??
  (vercelDomain ? `https://${vercelDomain}` : 'http://localhost:4321');

export default defineConfig({
  site,
  output: 'static',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
  build: {
    inlineStylesheets: 'auto',
  },
});
