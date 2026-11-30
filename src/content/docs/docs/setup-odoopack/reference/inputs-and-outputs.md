---
title: "Inputs and outputs"
description: "Every input and output of the setup-odoopack action, and the runners it supports."
sidebar:
  order: 1
---

## Inputs

| Input | Default | Description |
| --- | --- | --- |
| `version` | `latest` | odoopack release to install: `0.0.13`, `v0.0.13` or `latest`. |
| `registry-url` | `''` | Base URL of the private registry, for example `https://registry.example.com`. Required with `token` or workload identity. |
| `token` | `''` | API token for the registry. Not together with workload identity. |
| `workload-identity-provider` | `''` | Name of a workload identity provider configured in the registry. With `service-account`, replaces `token`. |
| `service-account` | `''` | Service account bound to the job through that provider. |
| `cache` | `false` | Restore and save the package store with actions/cache, keyed by `odoopack.lock`. |

See [Authentication](/docs/setup-odoopack/guides/authentication) and [Caching](/docs/setup-odoopack/guides/caching).

## Outputs

| Output | Description |
| --- | --- |
| `version` | The release tag that was installed. |
| `odoopack-path` | Absolute path to the installed `odoopack` binary. |
| `cache-hit` | Whether the package store was restored for exactly this `odoopack.lock`. |

## Environment

The action sets these variables for the following steps of the job:

| Variable | When | Value |
| --- | --- | --- |
| `ODOOPACK_AUTH` | with a token or workload identity | The token, scoped to the host of `registry-url`. |
| `ODOOPACK_CACHE_DIR` | with `cache: true` | The cache directory in the runner's temp directory. |

## Runners

Linux, macOS and Windows runners on x86_64 and arm64. The binary comes from the [odoopack releases](https://github.com/wimwenigerkind/odoopack/releases) on GitHub and is verified against the release's checksums. Authentication needs `jq`, which the GitHub-hosted runners ship with; a self-hosted runner needs it on the `PATH`.
