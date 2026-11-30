import type { APIRoute } from 'astro';

/**
 * robots.txt is generated so the sitemap URL always matches the origin resolved
 * in astro.config.mjs — no hand-maintained duplicate of the domain.
 */
export const GET: APIRoute = ({ site }) => {
  if (!site) {
    throw new Error('astro.config.mjs must resolve a site origin to emit robots.txt.');
  }

  const origin = site.href.replace(/\/$/, '');
  const body = `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap-index.xml\n`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
