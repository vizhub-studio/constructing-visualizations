# Course CI and deployment

N0 restores a verifiable baseline. GitHub-hosted CI runs for every pull request
targeting main, including drafts and forks, and is called by the main Pages
workflow before building and deploying. Manual runs are also available.
Node 24 and npm ci are used consistently.

## Required checks

The independent matrix jobs run example validation, VizHub registry validation,
curriculum tests, lint, build, and representative example packaging. The
`Course CI required` job fails if any matrix job fails, is skipped, or is
cancelled. In repository Settings > Rules > Rulesets (or branch protection),
require pull requests and the exact emitted `Course CI required` status check
on main, require branches to be up to date, and disallow bypasses. Verify the
check name after the first run. This repository setting is not managed by
workflow YAML; an administrator must configure it. Do not merge N0 or
subsequent changes until the required jobs pass.

Formatting: run Prettier on changed files and review the diff. The repository
already contains unformatted files; a blocking formatting job requires a
formatting baseline cleanup and is not enabled in this first commit.
Visual/browser checks remain separate from the automated build.

## Deployment

Only main may deploy. The workflow calls the same CI checks and uploads an
artifact only after success. A repository-wide Pages concurrency group serializes
deployment runs and leaves the running deployment intact; GitHub may replace a
pending run with a newer push. PR CI cancellation is scoped to the same PR.
Pages source must be GitHub Actions and the github-pages environment must allow
main. If an earlier deployment is already active, let it finish before rerunning
the failed deployment. The deployment logs in run 46949676985 demonstrated this
collision.

## Baseline and verification

N0 repairs the two stacked bar width attributes and manifests for 027–029 and
037. Existing local Penguins loaders remain listed; the new Pew and population
CSV files are listed alongside them. No CSV or license is changed.
N5 retains the substantive 037 year, totals, and missing-leaf reconciliation.

Acceptance: green PR CI, successful main CI and Pages deploy, failed required
check for a deliberately broken disposable PR, verified branch rules, and
successful serialization during rapid successive main pushes. No validation
success is inferred from opening or merging a PR.
