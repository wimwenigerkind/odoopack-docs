---
title: "Access control"
description: "Decide who may read and sync an addon, with visibility, groups and admins."
sidebar:
  order: 3
---

Three things decide what somebody may do with an addon: its **visibility**, the **groups** it is shared with, and whether they are an **admin**.

## Visibility

Every addon is public or private. The owner of its repository sets it when registering the addon and can change it on the addon's page at any time.

| | Public | Private |
| --- | --- | --- |
| Anonymous visitors | read, on a public instance | nothing |
| Signed in users and service accounts | read | only through a group |
| Owner of the repository and admins | everything | everything |

On a **private instance** (`instance.mode: private`), anonymous visitors see nothing at all, and public addons are readable for every signed in user and service account.

A private addon that somebody may not read answers "not found", the same as an addon that does not exist. The CLI then moves on to the next index, and a dependency on it shows as external. Nothing reveals which private addons the registry holds.

## Groups

A group collects users and service accounts and grants them access to single addons. Admins manage groups under **Admin**, **Groups**: create a group, add members and service accounts, and share addons with it.

Each share has a role:

| Role | May |
| --- | --- |
| `read` | download the addon and see its versions |
| `write` | also start a sync, build a pinned reference on demand and see build errors |

Settings, visibility and deletion stay with the owner of the repository and the admins; no role grants them.

Typical setups:

- **A team**: a group `acme-developers` with the team's members and `write` on the addons the team maintains.
- **A customer project**: a group per project with `read` on the addons it installs, and the project's CI service account as a member.

A service account has no access of its own: it reads exactly what its groups grant. See [setup-odoopack](/docs/setup-odoopack/guides/authentication) for CI jobs.

## Admins

An admin may do everything an owner may with every addon, and manages users, groups and service accounts. Admins appear in the **Admin** menu.

An admin makes another user an admin on the **Users** page. The first admin comes from the login provider: an OIDC or Entra ID provider with `admin_group` makes every user whose group claim contains that group an admin when they sign in (see [Groups from the login provider](#groups-from-the-login-provider)). Without such a provider, set `is_admin` on the user in the database once:

```sql
UPDATE users SET is_admin = true WHERE email = 'admin@acme.example';
```

## Groups from the login provider

An OIDC or Entra ID provider can keep group memberships in step with the groups of your identity provider. Every sign in reads the token's group claim and applies the mapping:

```yaml
auth:
  entra:
    type: entra
    allow_login: true
    group_claim_name: groups
    admin_group: 3f2b6c1e-0000-4000-8000-000000000001
    group_team_map:
      3f2b6c1e-0000-4000-8000-000000000002: [acme-developers]
      3f2b6c1e-0000-4000-8000-000000000003: [acme-developers, acme-support]
    group_team_map_removal: true
```

| Key | Effect |
| --- | --- |
| `group_claim_name` | The claim that lists the user's groups, `groups` by default |
| `admin_group` | A user with this group in the claim becomes an admin |
| `group_team_map` | Maps a group of the claim to registry groups the user is added to |
| `group_team_map_removal` | Also removes the user from mapped registry groups, and the admin role, when the claim no longer has the group |

Things to know:

- **The registry groups must exist.** The mapping only adds members; create the groups first. A missing group is skipped and logged.
- **Changes apply at the next sign in**, not at once. To lock somebody out right away, disable them (below).
- **Entra ID sends group object ids**, not names, in the `groups` claim unless the app registration is configured otherwise; map the ids.
- **Without `group_team_map_removal`**, the mapping never takes anything away, and memberships added by hand stay as they are. With it, every mapped registry group follows the claim.

## When somebody leaves

An admin disables them on the **Users** page. That ends their sessions, revokes their API tokens and keeps them from signing in with any of their linked accounts. Their groups and the repositories they own stay; enabling them again lets them sign in, but the revoked tokens stay revoked.

Two things to check afterwards:

- **Repositories they own** keep their addons and versions. Ownership cannot be handed over yet, so from now on only admins change their settings. Builds through the person's [git integration](/docs/registry/guides/git-hosts#clone-private-repositories) fail once their account on the host loses access.
- **Service accounts** are not tied to a person and keep working. Rotate a service account's tokens if the person knew them.

An admin cannot disable themselves, and the last active admin cannot be disabled.
