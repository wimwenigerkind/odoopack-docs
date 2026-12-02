// The parts of odoopack, each with its own sidebar. The config builds the
// topics from this list and the header its navigation; each group is a folder
// below the product's folder in src/content/docs/docs.
/** @type {{ id: string, label: string, icon: import('@astrojs/starlight/types').StarlightIcon, description: string, groups?: { label: string, directory: string }[] }[]} */
export const products = [
  {
    id: 'cli',
    label: 'CLI',
    icon: 'laptop',
    description: 'Declare, lock and install the addons of an Odoo project.',
    groups: [
      { label: 'Get started', directory: 'get-started' },
      { label: 'Commands', directory: 'commands' },
      { label: 'Guides', directory: 'guides' },
      { label: 'Reference', directory: 'reference' },
    ],
  },
  {
    id: 'registry',
    label: 'Registry',
    icon: 'server',
    description: 'Run your own registry for private addons, with teams and CI access.',
    groups: [{ label: 'Guides', directory: 'guides' }],
  },
  {
    id: 'setup-odoopack',
    label: 'setup-odoopack',
    icon: 'github',
    description: 'Install the CLI in GitHub and Forgejo Actions, with auth and caching.',
    groups: [
      { label: 'Guides', directory: 'guides' },
      { label: 'Reference', directory: 'reference' },
    ],
  },
  {
    id: 'formats',
    label: 'Formats',
    icon: 'document',
    description: 'Package names, versions, digests and the registry API.',
  },
]

export const href = (id) => `/docs/${id}`
