---
title: Your first project
description: Create a manifest, add an addon and install everything from the lockfile.
sidebar:
  order: 2
---

## Create a project

Initialize a manifest in the current directory:

```console
$ odoopack init
✓ initialized project "my-project"
```

This writes an `odoopack.json` with sensible defaults, including an addons path of `addons/odoopack/`.

## Add an addon

Add an addon by its package name:

```console
$ odoopack require acme/health-check
installing 1 package(s)
  ✓ acme/health-check@19.0.2.1.0
✓ added acme/health-check@19.0.2.1.0 (1 package(s) installed, 0 removed)
```

`require` resolves the addon, updates `odoopack.json` and `odoopack.lock`, and installs that addon immediately. Without a version, the manifest gets the Odoo series of the project (`"acme/health-check": "19.0"`), and the lockfile pins the newest release of that series. [`odoopack update`](/docs/cli/commands/update) moves it to a newer release later.

To stay on one release, or to follow a branch, give the version after `@`:

```console
$ odoopack require acme/health-check@19.0.1.0.0
$ odoopack require acme/health-check@dev-19.0
```

See [Constraints](/docs/cli/reference/manifest#constraints) for the forms a version takes.

## Install everything

To install every requirement from the lockfile, for example on a fresh checkout or in CI:

```console
$ odoopack install
```

`install` rebuilds the addons path from scratch, so it always reflects exactly what is locked.
