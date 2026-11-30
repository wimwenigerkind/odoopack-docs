// @ts-check
import starlight from '@astrojs/starlight'
import { defineConfig } from 'astro/config'
import starlightSidebarTopics from 'starlight-sidebar-topics'

import { href, products } from './src/products.mjs'

export default defineConfig({
  // Canonical addresses, the sitemap and robots.txt are absolute, and this is
  // their host.
  site: 'https://odoopack.dev',
  // Starlight writes "file" builds into its links as /about.html, so pages
  // build as about/index.html and Caddy answers /about without a redirect.
  trailingSlash: 'never',
  // The docs are the whole site until there is a landing page. In the image
  // Caddy answers / with a real redirect before this page is reached.
  redirects: { '/': '/docs', '/docs/cli/guides/ci-github-actions': '/docs/setup-odoopack' },
  // Loading the next page on hover makes moving through the docs feel instant.
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  integrations: [
    // The pages live in src/content/docs/docs, so they answer at /docs and
    // the root stays free for the landing page in src/pages.
    starlight({
      title: 'odoopack',
      description: 'Documentation for odoopack, the package manager for Odoo addons.',
      logo: { src: './src/assets/logo.svg' },
      favicon: '/favicon.svg',
      customCss: ['@fontsource-variable/geist', '@fontsource-variable/jetbrains-mono', './src/styles/theme.css'],
      social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/wimwenigerkind/odoopack' }],
      editLink: { baseUrl: 'https://github.com/wimwenigerkind/odoopack-docs/edit/main/' },
      components: {
        Header: './src/components/overrides/Header.astro',
        Sidebar: './src/components/overrides/Sidebar.astro',
        PageTitle: './src/components/overrides/PageTitle.astro',
      },
      expressiveCode: {
        themes: ['github-dark-default', 'github-light-default'],
        // The GitHub themes colour the output of a console block like code;
        // muted text tells it apart from the command.
        customizeTheme: (theme) => {
          theme.settings.push({
            scope: ['meta.output.shell-session'],
            settings: { foreground: theme.type === 'dark' ? '#9198a1' : '#59636e' },
          })
        },
        styleOverrides: {
          borderRadius: 'var(--odp-radius)',
          borderColor: 'var(--sl-color-hairline)',
          codeBackground: 'var(--odp-card)',
          codeFontFamily: 'var(--__sl-font-mono)',
          uiFontFamily: 'var(--__sl-font)',
          frames: {
            shadowColor: 'transparent',
            terminalTitlebarBackground: 'var(--odp-sunken)',
            editorTabBarBackground: 'var(--odp-sunken)',
            editorActiveTabBackground: 'var(--odp-card)',
            editorActiveTabIndicatorTopColor: 'transparent',
            editorActiveTabIndicatorBottomColor: 'var(--sl-color-accent)',
          },
        },
      },
      plugins: [
        starlightSidebarTopics(
          products.map((p) => ({
            id: p.id,
            label: p.label,
            link: href(p.id),
            icon: p.icon,
            items: [
              { label: 'Overview', slug: `docs/${p.id}` },
              ...(p.groups ?? []).map((g) => ({
                label: g.label,
                items: [{ autogenerate: { directory: `docs/${p.id}/${g.directory}` } }],
              })),
            ],
          })),
          // The docs home belongs to no product.
          { exclude: ['/docs'] },
        ),
      ],
    }),
  ],
})
