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
Initialized project "odoopack"
```

This writes an `odoopack.json` with sensible defaults, including an addons path of `addons/odoopack/`.

## Add an addon

Requirements are always pinned to an explicit version. Use `name@version`, where the version must exactly match a version advertised by the registry (for example a release version or a branch build):

```console
$ odoopack require acme/health-check@19.0.1.0.0
Added acme/health-check@19.0.1.0.0
```

`require` resolves the addon, updates `odoopack.json` and `odoopack.lock`, and installs that addon immediately.

## Install everything

To install every requirement from the lockfile, for example on a fresh checkout or in CI:

```console
$ odoopack install
```

`install` rebuilds the addons path from scratch, so it always reflects exactly what is locked.
