// The parts of odoopack, each with its own sidebar. The config builds the
// topics from this list and the header its navigation; each group is a folder
// below the product's folder in src/content/docs/docs.
export const products = [
  {
    id: 'cli',
    label: 'CLI',
    icon: 'seti:shell',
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
    icon: 'cloud-download',
    description: 'Run your own registry for private addons, with teams and CI access.',
  },
  {
    id: 'setup-odoopack',
    label: 'setup-odoopack',
    icon: 'github',
    description: 'Install the CLI in GitHub and Forgejo Actions, with auth and caching.',
  },
  {
    id: 'formats',
    label: 'Formats',
    icon: 'seti:json',
    description: 'Package names, versions, digests and the registry API.',
  },
]

export const href = (id) => `/docs/${id}`
