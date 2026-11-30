---
title: "update"
description: "Re-resolve requirements against the registry and reinstall."
sidebar:
  order: 4
---

Re-resolve requirements against the registry and reinstall.

```console
$ odoopack update
installing 2 package(s)
  ✓ acme/base-tools@19.0.1.2.0
  ✓ acme/health-check@19.0.2.1.0
✓ updated 2 addon(s)
```

Aliases: `up`.

## Usage

```
odoopack update [addon]
```

## Arguments

- `[addon]`: optional. When given, only that addon and the packages it depends on are re-resolved. It must already be present in `odoopack.json`.

## Flags

| Flag | Default | Description |
| --- | --- | --- |
| `--no-cache` | `false` | Install without the shared [package store](/docs/cli/commands/cache). Same as `ODOOPACK_NO_CACHE=1`. |

## Behavior

- **Without an argument:** recomputes the whole lockfile from the current requirements and indexes, saves it, and reinstalls all addons.
- **With an argument:** re-resolves that addon and its dependency tree; every other locked package keeps its locked version as long as it still satisfies its requirements. New dependencies are added to `odoopack.lock`, dependencies nothing needs any more are dropped, and the addon stays marked as `direct`. Then it installs every package whose locked version or distribution changed and deletes the directories of dropped packages.

What `update` picks up depends on the [constraint](/docs/cli/reference/manifest#constraints) of a requirement:

- **Series** (`19.0`): the newest release of the series. Dependencies are resolved the same way, so they move to their newest release as well.
- **Branch build** (`dev-19.0`): the current head of the branch.
- **Release** (`19.0.1.0.0`): nothing; the requirement stays on that release until you change it in `odoopack.json`.
