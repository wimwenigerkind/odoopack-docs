---
title: "Authentication"
description: "Sign a CI job in to a private registry, with a stored token or through workload identity."
sidebar:
  order: 1
---

A private registry needs a token. The action takes one of two kinds and exports it as `ODOOPACK_AUTH`, scoped to the host of `registry-url`, for all following steps of the job.

| | Token | Workload identity |
| --- | --- | --- |
| Secret in the repository | yes | none |
| Lifetime | until revoked | 15 minutes |
| Belongs to | a user | a service account |

Use workload identity where the registry has it configured; a stored token is the fallback.

`registry-url` must use `https`. Plain `http` is accepted for `localhost` only, because odoopack sends a token nowhere else over `http`.

## Token

Create an API token in the registry under your profile, **Tokens**, store it as a secret of the repository, and pass it with the registry URL it belongs to:

```yaml
- uses: wimwenigerkind/setup-odoopack@v0
  with:
    registry-url: https://registry.example.com
    token: ${{ secrets.ODOOPACK_TOKEN }}
- run: odoopack install --frozen-lockfile
```

The token reads everything its user may read. Revoke it in the registry when it leaks or is no longer needed.

## Workload identity

Instead of a stored token, the job exchanges its own OIDC token for a short-lived registry token of a service account. Nothing has to be stored in the repository, and the registry decides from the claims of the job (repository, branch) which service account it gets.

In the registry, an admin:

1. configures the CI as a workload identity provider, for example `github`;
2. creates a service account, for example `acme-ci`, and binds it to the provider with a subject such as `repo:acme/odoo:*`;
3. gives the service account's groups read access to the addons the job installs.

The action then requests the job's OIDC token with `registry-url` as its audience and trades it for a token of the service account. That token is valid for 15 minutes, so run `odoopack` in the same job right after the action.

### On GitHub Actions

The job needs the `id-token: write` permission:

```yaml
jobs:
  install:
    runs-on: ubuntu-latest
    permissions:
      contents: read
      id-token: write
    steps:
      - uses: actions/checkout@v7
      - uses: wimwenigerkind/setup-odoopack@v0
        with:
          registry-url: https://registry.example.com
          workload-identity-provider: github
          service-account: acme-ci
      - run: odoopack install --frozen-lockfile
```

### On Forgejo Actions

The job needs `enable-openid-connect: true` instead:

```yaml
jobs:
  install:
    runs-on: ubuntu-latest
    enable-openid-connect: true
    steps:
      - uses: actions/checkout@v7
      - uses: https://github.com/wimwenigerkind/setup-odoopack@v0
        with:
          registry-url: https://registry.example.com
          workload-identity-provider: forgejo
          service-account: acme-ci
      - run: odoopack install --frozen-lockfile
```

Keeping the provider and the service account in repository variables (`${{ vars.ODOOPACK_SERVICE_ACCOUNT }}`) lets a shared workflow template run in every repository unchanged.

### When the exchange fails

- **No OIDC token available**: the permission above is missing on the job.
- **The registry refused the token exchange**: the provider name is wrong, or no binding of the service account matches the job's claims. The registry's log names the reason.
- **An addon is not found** although it exists: the service account's groups have no read access to it. The registry answers a missing permission with "not found" on purpose.
