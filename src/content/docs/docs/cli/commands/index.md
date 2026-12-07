---
title: "Commands"
description: "Every command operates on the manifest (`odoopack.json`) and lockfile (`odoopack.lock`) in the current directory, except `cache`, `login`, `logout` and `version`."
sidebar:
  order: 0
  label: Overview
---

Every command operates on the manifest (`odoopack.json`) and lockfile (`odoopack.lock`) in the current directory, except `cache`, `login`, `logout` and `version`.

| Command | Aliases | Description |
| --- | --- | --- |
| [`init`](/docs/cli/commands/init) | | Initialize a new odoopack project. |
| [`require`](/docs/cli/commands/require) | `add`, `req` | Add an addon dependency and install it. |
| [`install`](/docs/cli/commands/install) | `i` | Install all required addons from the lockfile. |
| [`update`](/docs/cli/commands/update) | `up` | Re-resolve requirements against the registry and reinstall. |
| [`outdated`](/docs/cli/commands/outdated) | | Show locked addons that have a newer version or build. |
| [`remove`](/docs/cli/commands/remove) | | Remove an addon from requirements. |
| [`list`](/docs/cli/commands/list) | `l` | List required addons and their install status. |
| [`tree`](/docs/cli/commands/tree) | | Show the resolved dependency tree. |
| [`index`](/docs/cli/commands/index-command) | `idx` | Manage registry indexes. |
| [`cache`](/docs/cli/commands/cache) | | Manage the shared package store. |
| [`login`](/docs/cli/commands/login) | | Sign in to a registry and store its token. |
| [`logout`](/docs/cli/commands/logout) | | Forget the token stored for a registry. |
| [`doctor`](/docs/cli/commands/doctor) | | Check the manifest and lockfile for problems. |
| [`version`](/docs/cli/commands/version) | | Print version information. |

## Global flags

| Flag | Default | Description |
| --- | --- | --- |
| `--config` | `$HOME/.odoopack.yaml` | Path to the config file. |
| `--version` | | Print the version and exit, like the first line of [`version`](/docs/cli/commands/version). |

See [Configuration](/docs/cli/reference/configuration) for config keys and environment variables that apply to all commands.
