# CLAUDE.md

Guidance for Claude Code when working in this repository.

## Language

- All code, comments, identifiers, documentation and Markdown files are written in English.
- Chat replies to the user stay in German.

## Code Style

- No redundant comments. Comment only non-obvious decisions, constraints or trade-offs.
- No package comments.
- Do not restate in a comment what the code already says.
- Match the style, naming and idiom of the surrounding code.

## Configuration

- Keep configuration minimal. Expose a value only when it genuinely differs
  between environments; everything else stays a constant in the code.
- Prefer one value over several derived ones: `address` instead of host and port.
- No environment variable prefix.

## Local development

- The site runs on the host with `task run` (`astro dev`). Docker only builds
  the image for deployment.
- `.env.example` lists every key the site reads.

## TODO

- `TODO.md` holds open findings and decisions. Add an entry when something is
  found and not fixed right away; delete it in the commit that fixes it.

## Git Workflow

- Never commit or push on your own. Always ask for approval first.
- Sign commits with `-S`.
- Use Conventional Commits: `type(scope): subject` (`feat`, `fix`, `chore`,
  `docs`, `refactor`, `test`, `build`, `ci`).
- A commit message is the subject line only. No body, no description and no
  trailers, in particular no `Co-Authored-By` and no session link.
- When a command produces committable content, commit exactly that content on
  its own, using the command as the message:

  ```
  go get github.com/foo/bar   ->   git commit -S -m '$ go get github.com/foo/bar'
  ```

  Hand-written changes get a Conventional Commit message instead.

## Working Agreement

- Work in small, reviewable steps. Present each step and wait for approval
  before moving on.
- Do not bundle unrelated changes into one step.
- Use subagents for research and for independent work that can run in parallel.
  Never run more than five at a time.
- Run the project's own checks (build, vet, lint, tests) before saying something works.

## Tooling

- Use `bun` and `bunx`, never npm, npx or yarn.
- Run what the project already defines (a Taskfile target, a package.json script)
  rather than inventing a command.

## Versions

- A new dependency, image or action starts on its newest stable release.
  Look the version up and verify it exists before writing it down; never take
  one from memory or from another project.

## APIs

- Always verify APIs against their current documentation before using them.
  Do not rely on memory for signatures, options or behaviour.
- Prefer the context7 MCP server for library, framework and SDK documentation.
- Check the installed version of a dependency before referencing its API.

## Website

- Astro, static output, served by Caddy from a scratch image. No framework
  runtime unless a page genuinely needs one; interactivity is a small script.
- The docs are Starlight pages in `src/content/docs/docs/`, so they answer
  under `/docs`. Every product in `src/products.mjs` has a folder there and
  its own sidebar (starlight-sidebar-topics); the header and the docs home
  read the same list.
- The look follows the registry dashboard: its colors, Geist and its radius,
  as `--odp-*` tokens and Starlight's `--sl-*` tokens in `src/styles/theme.css`.
- The root page `/` goes through `src/layouts/Layout.astro` with its own
  `title`, `description` and `path`. Starlight writes the sitemap for all pages.
- All copy of the non-docs pages lives in `src/i18n/<lang>.ts`; components
  never hold text.
- Design tokens live in `src/styles/global.css`; components use them, never
  raw colors or sizes.
- Every dependency is pinned exactly (`bunfig.toml`).
- The docs describe the newest release of each odoopack repository, not its
  main branch. A change to a command, a flag or a file format there comes with
  the matching change here.
