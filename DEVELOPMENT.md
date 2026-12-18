# Development

This guide covers the technical workflow for this repository. For how Talentear uses GitHub to coordinate contributions, see the [organization contribution guide](https://github.com/talentear-hq/.github/blob/main/CONTRIBUTING.md).

## Local setup

Use Bash and ShellCheck to validate the scripts locally. Use Prettier with the repository configuration to format Markdown, JSON, and YAML. This repository has no dependency installation or build step. The scripts that query or modify GitHub use the GitHub CLI (`gh`).

## Common tasks

Edit reusable workflows in [`.github/workflows/`](.github/workflows/) and their Bash scripts in [`.github/scripts/`](.github/scripts/). Keep the workflow step's environment and the script's inputs and outputs in sync.

## Project conventions

- Keep event triggers in caller repositories. The reusable workflow defines its inputs and secrets through `workflow_call`.
- When a reusable workflow needs its scripts, check out the called workflow's repository and commit. This keeps scripts and workflow definitions from different revisions from getting mixed.
- Use GitHub Actions variables for settings likely to change, such as project URLs or label names. Pass them to scripts through the step environment so maintainers can update those values independently of workflow releases.

## Validation

Run these checks manually from the repository root.

```sh
for script in .github/scripts/*.sh; do bash -n "$script" || exit; done
shellcheck .github/scripts/*.sh
prettier --check --ignore-unknown .
```

Test workflow changes in GitHub Actions from a Talentear test repository. You can also use a test branch in an existing repository if the caller's trigger supports it. Set the caller's `uses` reference to the commit you want to test, which can be on a test branch in `workflows`.

For an issue triage change, set up the caller on the test repository's default branch, which GitHub Actions uses for the `issues` event. Open test issues as an organization member and as a non-member. In the caller's Actions run, verify that a member issue reaches the shared project, an allowed non-member issue receives the configured triage label, and a disallowed non-member issue is closed with guidance.

## Releases and deployment

Workflow versions are marked by Git tags. After publishing a tag, verify that it resolves to the intended commit. Calling repositories pin workflows by commit SHA and use Dependabot to propose routine updates. Upgrade major versions manually. Review breaking changes and make any required changes to the caller along with the new pin.
