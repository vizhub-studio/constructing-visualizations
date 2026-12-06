# N63 — Treemap: reduce padding and remove footer

Status: planned (manual review 2026-12-05). Own example 037 only. Scheduling: After N51.

## Source and reference

- [Example source](../../src/examples/037-treemap)
- Starting files/patterns at planning baseline: Treemap.tsx and local layout/render modules. Re-resolve paths if a refactor lands first.

## Implementation

Reduce outer/inner/top padding from current 3/2/20-or-2 values to smaller named constants; choose minimum space for readable hierarchy labels and boundaries, not a zero-padding mandate. Remove bottom small text/footer from visualization; move required credit and missing observations to metadata/docs and accessible description. Keep missing-not-zero and hierarchy/model semantics.

Read [AGENTS.md](../../AGENTS.md), the [coding style](../DATA_VISUALIZATION_CODING_STYLE.md), and [example creation skill](../../.pi/skills/example-creation/SKILL.md). Keep source self-contained: copy established local components/helpers, never import from another numbered example. Preserve all source rows/columns, stable example IDs, dataset manifests and loading/error semantics. Retain required attribution, material data limitations and meaningful accessible labels; remove redundant visible prose, not provenance. Follow the 20–40 line ideal, 50-line ceiling and 80-column target; do not grow existing readability budgets, and document/shrink exceptions. No unrelated example changes, registry or dataset refresh. Branch from fresh main and serialize with the family refactor; update this plan if the other PR lands first.

## Acceptance and validation

Compare area utilization and legibility at two viewports; ensure no negative/overlapping rectangles, stable hierarchy/totals, labels fit or hide gracefully, no footer. Extend n5 checks; preserve missing 2023 observations in diagnostics.

Run formatting check on touched files, npm run validate:examples (unit tests and source-readability), npm run lint, npm run build, and targeted browser/visual checks at wide and narrow viewport sizes. Preserve unrelated existing tests; update assertions that intentionally encode old behavior. Report any unexecuted checks and attach before/after screenshots or measured interaction evidence. Required CI must pass before merge.
