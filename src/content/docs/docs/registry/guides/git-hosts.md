---
title: "Connect a Git host"
description: "Clone private repositories through a git integration and sync addons on every push."
sidebar:
  order: 2
---

The registry talks to your Git host in two directions: it **clones** your repositories to build versions, and the host **notifies** it after a push, so new versions appear without a manual sync.

| Host | Private repositories | Sync on push |
| --- | --- | --- |
| Forgejo | git integration | webhook |
| Gitea | public repositories only | webhook |
| GitHub | git integration | CI job |
| Bitbucket | git integration | CI job |
| Any other host | public repositories only | CI job |

## Clone private repositories

A public repository needs nothing: the registry clones it anonymously. A private one is cloned with the account of a **git integration**, an OAuth connection between your registry account and your account on the host.

1. In your profile, open **Integrations** and connect the host. The list shows the hosts the instance allows integrations for; ask an admin if yours is missing.
2. Authorize the registry on the host. It asks for read access to your repositories (`repo` on GitHub, `read:repository` on Forgejo).
3. When you register the repository, select that integration.

The integration's account must be able to read the repository. On GitHub, an organization may have to approve the registry's OAuth app before its repositories can be read.

Things to know:

- **An integration belongs to you.** Builds of every repository that uses it clone with your account. When you leave, the owner of the repository should connect their own.
- **You cannot disconnect an integration that a repository still uses.** The registry names the repositories; switch them to another integration first.
- **Lost access fails the build.** If the account loses access to the repository, its builds fail until you connect an account that can read it again. Connecting the same account again replaces the stored tokens and keeps the repositories linked.

## Sync on every push

### Forgejo and Gitea

In the repository's settings on Forgejo or Gitea, add a webhook of the type **Forgejo** (or **Gitea**):

| Setting | Value |
| --- | --- |
| Target URL | `https://registry.example.com/webhooks/forgejo` (the registry's address plus `/webhooks/forgejo`) |
| HTTP method | `POST` |
| Content type | `application/json` |
| Trigger on | Push events |
| Branch filter | `*`, or the branches you publish |
| Secret | The webhook secret of the repository, see below |

Generate the secret on the repository's page in the registry, under **Webhook secret**, and paste it into the webhook's **Secret** field. The host signs every delivery with it, and the registry syncs every addon of exactly that repository. The secret is shown once. Rotating it invalidates the old one at once, so update the host right after.

**Test delivery** on the host sends a push event and queues a sync; the answer names how many addons were queued.

Instead of a secret, the webhook can send an API token with only the `addons:sync` scope as its **Authorization header** (`Bearer <token>`). The host stores that header in plain text, so prefer the secret. Once a repository has a secret, it refuses unsigned deliveries.

### GitHub, Bitbucket and other hosts

The registry has no webhook for GitHub or Bitbucket yet. A CI job on push can call the same endpoint with a token instead. On GitHub Actions:

```yaml
on:
  push:

jobs:
  sync:
    runs-on: ubuntu-latest
    steps:
      - run: |
          curl -fsS https://registry.example.com/webhooks/forgejo \
            -H "Authorization: Bearer $ODOOPACK_SYNC_TOKEN" \
            -H "X-Forgejo-Event: push" \
            -H "Content-Type: application/json" \
            -d '{"repository": {"clone_url": "${{ github.server_url }}/${{ github.repository }}.git"}}'
        env:
          ODOOPACK_SYNC_TOKEN: ${{ secrets.ODOOPACK_SYNC_TOKEN }}
```

The token needs the `addons:sync` scope; store it as a secret of the repository. A personal token syncs the matching repositories its user owns, a service account token the addons its groups may write. The repository must not have a webhook secret.

### When a push syncs nothing

The registry finds the repository by the URL in the payload. It compares host and path exactly and ignores the case of the host, a port, a `.git` suffix and a trailing slash. If a push syncs nothing, the repository was registered with another URL than the host reports, for example another host name for the same server. Register it with the URL the host shows for cloning.

A repository or token may deliver 30 webhooks at once and then one every 2 seconds; beyond that the registry answers `429`, and the host's delivery log shows it.
