---
title: "tree"
description: "Show the resolved dependency tree from the lockfile."
sidebar:
  order: 7
---

Show the resolved dependency tree from the lockfile.

```console
$ odoopack tree
my-project
└── acme/health-check@19.0.2.1.0
    ├── acme/base-tools@19.0.1.2.0
    │   └── base (external)
    ├── mail (external)
    └── web (external)
```

## Usage

```
odoopack tree
```

## Behavior

Reads `odoopack.json` for the project name and `odoopack.lock` for the packages. It does not contact any registry, so it shows what is locked, not what a new resolution would give.

- The root is the `name` of the manifest.
- Below it are the packages `odoopack.json` requires, each with its locked version, and below each package what it depends on.
- A module no index provides, such as a module that ships with Odoo, is marked `(external)`. See `external_modules` in the [lockfile](/docs/cli/reference/lockfile).
- A package that already appeared further up is shown again with `(↑)` and not expanded a second time.
- A dependency without an entry in the lockfile is marked `(missing)`; run [`install`](/docs/cli/commands/install) to lock it.

Without a lockfile, or with an empty one, it prints `no dependencies (run 'odoopack install')`.
