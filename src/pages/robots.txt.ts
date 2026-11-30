import type { APIRoute } from 'astro'

// Generated rather than a file in public/, so the sitemap address follows
// `site` in astro.config.mjs. Starlight writes the sitemap as an index.
export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL('/sitemap-index.xml', site).href}\n`, {
    headers: { 'Content-Type': 'text/plain' },
  })
