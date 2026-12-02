---
title: "Publish an addon"
description: "Register an addon from a Git repository and release versions with tags and branches."
sidebar:
  order: 1
---

An addon is published from a Git repository. You register it once; after that, every release tag becomes a version and every branch a development version.

## Register the addon

On the registry, choose **Register addon**:

| Field | What to enter |
| --- | --- |
| Repository | A repository you registered before, or a new Git URL such as `https://git.example.com/acme/odoo-addons.git` |
| Default branch | The branch the registry builds first, usually `main` or the newest Odoo series |
| Integration | How the registry clones a private repository; leave it empty for a public one |
| Name | The package name the CLI uses: `vendor/name`, such as `acme/health-check` |
| Subpath | The folder that holds `__manifest__.py`, such as `health_check`; empty if it is the repository root |
| Visibility | **Public** for everybody, **Private** for you, the admins and the groups you share it with |

A package name has one or two parts separated by `/`, each made of lowercase letters, digits, `_` and `-`, starting with a letter or digit, at most 128 characters in all.

A repository with several addons is registered once; register each addon in it with its own name and subpath. They all sync together.

### Private repositories

The registry clones a private repository with the account of a **git integration**, which you connect in your profile. See [Connect a Git host](/docs/registry/guides/git-hosts).

## Release a version

A version is a Git ref of the repository:

| Ref | Published as | Changes |
| --- | --- | --- |
| Tag `19.0.1.2.0` or `v19.0.1.2.0` | `19.0.1.2.0` | never |
| Branch `main` | `dev-main` | on every push |
| Branch `19.0` | `dev-19.0` | on every push |

To release, tag the commit and push the tag:

```console
$ git tag 19.0.1.2.0
$ git push origin 19.0.1.2.0
```

Things to know about versions:

- **A release tag has five numbers**: the Odoo series and then major, minor and patch, as in the `version` of an Odoo manifest. Numbers have no leading zeros, so `19.0.01.0.0` and `1.2.0` are skipped instead of published.
- **A release never changes.** Once a tag is published, the registry keeps that build, even when the tag is moved to another commit later. Release a new version instead.
- **Development versions follow their branch.** A push builds `dev-<branch>` again. A lockfile pins the build it installed by its digest, and that build stays downloadable after later pushes.
- **One branch per Odoo series** (`17.0`, `18.0`, `19.0`) gives each series its own development version, so a project can follow `dev-19.0` while another stays on `dev-18.0`.
- **A sync looks at the newest refs only**: the 50 newest release tags and 10 branches, the default branch first. An admin can change these limits.

## Sync

The registry builds new versions when the addon is **synced**. Start a sync on the addon's page (at most once a minute), or let every push start one through a webhook, see [Connect a Git host](/docs/registry/guides/git-hosts#sync-on-every-push).

## When a build fails

The versions tab of the addon shows each version's status. A failed version shows its build error to the owner and to groups with write access. The usual causes:

- **The registry cannot clone the repository**: it is private and has no integration, or the integration's account lost access.
- **The subpath is wrong in that ref**: the folder with `__manifest__.py` is missing or was moved.
- **The addon is too large**: by default a zip may have 100 MiB and a clone 1 GiB.
- **The sync took too long**: by default a sync may run 10 minutes.

A failed sync is tried up to three times. A version that does not appear at all was skipped, usually because its tag is not a canonical five-number version; the registry's log names the reason.
