---
title: "Caching"
description: "Keep the package store between CI runs, so a job downloads only the addons that changed."
sidebar:
  order: 2
---

`odoopack install` keeps every downloaded addon in the [package store](/docs/cli/commands/cache). With `cache: true`, the action saves that store at the end of the job and restores it at the start of the next:

```yaml
- uses: wimwenigerkind/setup-odoopack@v0
  with:
    cache: true
- run: odoopack install --frozen-lockfile
```

## How it works

- The action sets `ODOOPACK_CACHE_DIR` to a directory in the runner's temp directory, so the path is the same on restore and save.
- It restores and saves the store with [actions/cache](https://github.com/actions/cache), keyed by the runner's OS and architecture and the hash of every `odoopack.lock` in the repository.
- An unchanged lockfile restores the exact store and downloads nothing. A changed lockfile restores the store of an earlier lockfile and downloads only the addons it adds.

The `cache-hit` output tells whether the store was restored for exactly this lockfile:

```yaml
- id: odoopack
  uses: wimwenigerkind/setup-odoopack@v0
  with:
    cache: true
- if: steps.odoopack.outputs.cache-hit != 'true'
  run: echo "the lockfile changed"
```

## On Forgejo Actions

actions/cache talks to the cache server that the Forgejo runner brings along. It is on by default (`cache.enabled` in the runner's configuration). When it is off, the restore finds nothing and the save is skipped; the job still installs, only without the cache.

## Things to know

- **Permissions are checked when the lockfile changes.** A package found in the store is not requested from the registry again; the checksum in the lockfile still verifies its content. A revoked read permission therefore shows up only once the lockfile changes.
- **Installed files are read-only**, because they are hard linked to the store. If a later step patches an addon, install with `--no-cache`; the cache then has nothing to save.
- **The saved cache can grow** with every addon version a changed lockfile adds. Run `odoopack cache prune` after the install to drop the packages the current lockfile no longer uses before the cache is saved.
