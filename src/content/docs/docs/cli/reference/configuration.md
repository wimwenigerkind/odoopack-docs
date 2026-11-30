---
title: "Configuration"
description: "odoopack reads configuration from a config file and from environment variables, on top of built-in defaults."
sidebar:
  order: 3
---

odoopack reads configuration from a config file and from environment variables, on top of built-in defaults.

## Config file

By default the CLI looks for `$HOME/.odoopack.yaml`. Override the path with the global `--config` flag.

## Keys and defaults

The manifest is always `odoopack.json` and the lockfile always `odoopack.lock`, in the working directory: their names are part of the format, like `composer.json`, and not configurable.

| Key | Default | Description |
| --- | --- | --- |
| `default_index_url` | `https://registry.odoopack.dev` | Built-in default registry, which [`init`](/docs/cli/commands/init) adds to a new manifest as the index `default`. Resolution searches only the indexes of the manifest. See [index](/docs/cli/commands/index-command#resolution-order). |
| `addons_dir` | `addons/odoopack` | Directory [`init`](/docs/cli/commands/init) writes into a new manifest as `addons_dir`. A project then uses the one in its manifest. |
| `auth` | (unset) | Registry tokens for CI. Set through the `ODOOPACK_AUTH` environment variable. Interactive users run [`odoopack login`](/docs/cli/commands/login) instead. |
| `cache_dir` | `$XDG_CACHE_HOME/odoopack`, else `~/.cache/odoopack` | Directory of the shared [package store](/docs/cli/commands/cache). |
| `no_cache` | `false` | Install without the package store. Also the `--no-cache` flag. |

## Environment variables

Every key can be set through the environment as `ODOOPACK_` followed by its name in upper case. Variables without the prefix, such as `MANIFEST` or `LOCK`, are ignored, so that a generic variable of a CI job does not change what odoopack reads.

| Variable | Key |
| --- | --- |
| `ODOOPACK_AUTH` | `auth` |
| `ODOOPACK_CACHE_DIR` | `cache_dir` |
| `ODOOPACK_NO_CACHE` | `no_cache` |
| `ODOOPACK_FROZEN_LOCKFILE` | `frozen_lockfile` |
| `ODOOPACK_DEFAULT_INDEX_URL` | `default_index_url` |
| `ODOOPACK_ADDONS_DIR` | `addons_dir` |

`ODOOPACK_AUTH` holds a JSON object of bearer tokens keyed by registry host. It takes precedence over tokens stored by [`odoopack login`](/docs/cli/commands/login), so CI keeps using it unchanged. See [Private registries](/docs/cli/guides/private-registries).

## Stored tokens

[`odoopack login`](/docs/cli/commands/login) stores tokens in the keychain of the operating system. Without a keychain it writes them to `odoopack/auth.json` in the user config directory (`$XDG_CONFIG_HOME` or `~/.config` on Linux, `~/Library/Application Support` on macOS, `%AppData%` on Windows), with mode `0600`, in the same JSON shape as `ODOOPACK_AUTH`. [`odoopack logout`](/docs/cli/commands/logout) removes them from both.
