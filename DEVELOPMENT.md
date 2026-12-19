# Development

This guide covers the technical workflow for this repository. For how Talentear uses GitHub to coordinate contributions, see the [organization contribution guide](https://github.com/talentear-hq/.github/blob/main/CONTRIBUTING.md).

## Local setup

Use Node.js and pnpm versions that satisfy the ranges in [package.json](package.json). Run `pnpm install` to install dependencies and set up the Husky pre-commit hook.

Use [mise](https://mise.jdx.dev/) and run `mise install` to install the same linters as CI. The workflow scripts use Bash and the GitHub CLI (`gh`).

## Common tasks

Edit reusable workflows in [`.github/workflows/`](.github/workflows/) and their Bash scripts in [`.github/scripts/`](.github/scripts/). Keep the workflow step's environment and the script's inputs and outputs in sync.

## Project conventions

- Keep event triggers in caller repositories. The reusable workflow defines its inputs and secrets through `workflow_call`.
- When a reusable workflow needs its scripts, check out the called workflow's repository and commit. This keeps scripts and workflow definitions from different revisions from getting mixed.
- Use GitHub Actions variables for settings likely to change, such as project URLs or label names. Pass them to scripts through the step environment so maintainers can update those values independently of workflow releases.

## Validation

Run `pnpm run check` for all repository checks.

- `pnpm run lint` checks Bash, Markdown, local links, YAML and GitHub Actions workflows.
- `pnpm run format:check` checks formatting. Use `pnpm run format` to apply it.

The pre-commit hook uses lint-staged to check staged files. GitHub Actions runs `pnpm run check` for pull requests targeting `main`.

Test workflow changes in GitHub Actions from a Talentear test repository. You can also use a test branch in an existing repository if the caller's trigger supports it. Set the caller's `uses` reference to the commit you want to test, which can be on a test branch in `workflows`.

For an issue triage change, set up the caller on the test repository's default branch, which GitHub Actions uses for the `issues` event. Open test issues as an organization member and as a non-member. In the caller's Actions run, verify that a member issue reaches the shared project, an allowed non-member issue receives the configured triage label, and a disallowed non-member issue is closed with guidance.

## Releases and deployment

On pushes to `main`, semantic-release uses squash commit titles to determine the next version. For each release, it commits `CHANGELOG.md`, tags that commit and publishes a GitHub Release.

Use `fix` for bug fixes and `perf` for performance improvements. Both trigger a patch release. Use `feat` for a minor release and add `!` to any type for a breaking change. Types such as `refactor`, `docs` and `chore` ship with the next release unless marked as breaking.

Calling repositories pin workflows by commit SHA. Dependabot proposes routine updates. Review breaking changes and update callers manually for major versions.
