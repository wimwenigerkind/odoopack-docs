---
title: "doctor"
description: "Check the project manifest and lockfile for problems."
sidebar:
  order: 13
---

Check the project manifest and lockfile for problems.

```console
$ odoopack doctor
✓ name: my-project
✓ odoo series: 19.0
✓ addons_dir: addons/odoopack
✓ 1 index(es) configured
! lockfile is out of date (run 'odoopack install')

! no errors, 1 warning(s)
```

## Usage

```
odoopack doctor
```

## Checks

`doctor` loads `odoopack.json` first. A manifest that does not pass [validation](/docs/cli/reference/manifest#validation) stops it with every problem found, like any other command. Then it checks:

| Check | Result |
| --- | --- |
| `name` | Printed when the manifest has one. |
| `odoo_series` | Printed. |
| `addons_dir` | An error when it is not a directory strictly inside the project, also through symlinks. See [install](/docs/cli/commands/install). |
| `indexes` | A warning when there is none, since then no addon can be resolved. |
| `odoopack.lock` | A warning when it is missing or out of date with the manifest, an error when it cannot be read or parsed. Up to date, it prints the number of locked packages. |

It does not contact any registry.

## Exit status

`doctor` exits with `1` when a check found an error, and with `0` otherwise, also when there are warnings. The last line sums up the result: `all checks passed`, `no errors, N warning(s)` or `N error(s), N warning(s)`.
