// @ts-check
import starlight from '@astrojs/starlight'
import { defineConfig } from 'astro/config'

export default defineConfig({
  // Canonical addresses, the sitemap and robots.txt are absolute, and this is
  // their host.
  site: 'https://example.com',
  // about.html rather than about/index.html, so /about answers without a
  // redirect to /about/.
  build: { format: 'file' },
  trailingSlash: 'never',
  integrations: [
    // The pages live in src/content/docs/docs, so they answer at /docs and
    // the root stays free for the landing page in src/pages.
    starlight({
      title: 'odoopack',
      favicon: '/favicon.svg',
      social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/wimwenigerkind/odoopack' }],
      sidebar: [{ label: 'Docs', items: [{ autogenerate: { directory: 'docs' } }] }],
    }),
  ],
})
