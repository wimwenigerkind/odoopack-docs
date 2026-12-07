---
title: "outdated"
description: "Show locked addons that have a newer version or build."
sidebar:
  order: 5
---

Show locked addons that have a newer version or build.

```console
$ odoopack outdated
╭──────────────────────────────┬────────────┬──────────────────────┬────────────╮
│ Name                         │ Current    │ Wanted               │ Latest     │
├──────────────────────────────┼────────────┼──────────────────────┼────────────┤
│ acme/base-tools (dependency) │ 19.0.1.2.0 │ 19.0.1.3.0           │ 19.0.1.3.0 │
│ acme/health-check            │ 19.0.1.0.0 │ 19.0.1.0.0           │ 19.0.2.0.0 │
│ acme/reports                 │ dev-main   │ dev-main (new build) │ 19.0.1.0.0 │
╰──────────────────────────────┴────────────┴──────────────────────┴────────────╯
```

## Usage

```
odoopack outdated [--direct] [--strict]
```

## Flags

| Flag | Default | Description |
| --- | --- | --- |
| `--direct` | `false` | Only show addons the manifest requires, not their dependencies. |
| `--strict` | `false` | Exit with `1` when an addon is outdated, for a CI job that should fail then. |

## Columns

| Column | Meaning |
| --- | --- |
| Current | The version in `odoopack.lock`. |
| Wanted | What [`update`](/docs/cli/commands/update) would lock: the newest version that meets the addon's constraint in `require`, or for a dependency the newest release of `odoo_series`. `(new build)` marks a branch build whose branch moved on since it was locked. |
| Latest | The newest release of `odoo_series`, whatever the constraint says, or `-` when the addon has none. |

An addon is listed when Wanted differs from Current, when its branch has a new build, or when Latest is a newer release than Current. Wanted ahead of Current means `odoopack update` brings it in. Latest ahead of Wanted means the constraint holds it back, for example a pinned release or a [prefix](/docs/cli/reference/manifest#constraints) such as `19.0.1` that excludes the next major; raise the constraint with [`require`](/docs/cli/commands/require) to take it.

## Behavior

- Reads `odoopack.json` and `odoopack.lock` and changes neither. Without a lockfile there is nothing to compare, and it says so.
- Asks each addon's registry again, the index it is locked to while the manifest still has it, up to 8 addons at once.
- Warns when the lockfile is out of date with the manifest, since it then compares against requirements that changed; run [`install`](/docs/cli/commands/install) first.
- Stops with an error when an addon cannot be looked up, for example when its registry is unreachable or the token expired.
- Prints `all addons are up to date` when nothing is listed.
