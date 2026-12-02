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

## Unit and browser tests (N12)

Unit tests (`tests/unit/*.test.mjs`, `node:test`) import each example's pure
modules and read the checked-in datasets. Until their own job exists they run
inside `npm run validate:examples`. Browser specs (`tests/browser/*.spec.mjs`)
run with Playwright in Chromium against `vite preview` at the course base path,
configured in `playwright.config.mjs`.

The GitHub App that opens most course PRs cannot edit `.github/workflows`, and
no lockfile update was generated with N12, so a maintainer completes it:

1. Install the runner and commit the lockfile:
   `npm install --save-dev @playwright/test` and add
   `"test:browser": "playwright test"` to `package.json` scripts.
2. Remove `&& npm run test:unit` from `validate:examples`.
3. Add to the `validate` matrix in `course-pr-validation.yml`:

   ```yaml
          - name: Unit tests
            command: npm run test:unit
   ```

4. Add a separate job and list it in the `required` job's `needs`:

   ```yaml
  browser:
    name: Browser tests
    runs-on: ubuntu-latest
    timeout-minutes: 30
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 24
          cache: npm
      - run: npm ci
      - run: npx playwright install --with-deps chromium
      - run: npm run test:browser
      - uses: actions/upload-artifact@v4
        if: failure()
        with:
          name: playwright-report
          path: playwright-report
   ```

   and change the required step to check both results:

   ```yaml
    needs: [validate, browser]
    ...
        env:
          RESULTS: ${{ join(needs.*.result, ' ') }}
        run: test "$RESULTS" = "success success"
   ```

5. Run the suite, fix spec or code defects in the same PR or file each as a
   follow-up, and confirm the `Course CI required` check now depends on both.

Locally: `npx playwright install chromium` once, then `npm run test:browser`
(reuses a running preview server outside CI).

### Visual check of 023 (N1), recorded in N12

With motion enabled, record a short screen capture or GIF of example 23 and
attach it to the N12 PR showing: the staggered entrance (bins grow left to
right over about 1.5 s); a brush on one histogram updating the others within
a fraction of a second; rapid back-and-forth brushing ending in still bars;
Clear filters restoring full heights; and a window resize keeping the brush.
Repeat once with the OS reduced-motion setting on (no animation). N10 (022 and
024) merges only after this check passes.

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
