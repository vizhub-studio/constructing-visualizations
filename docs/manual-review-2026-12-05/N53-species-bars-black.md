# N53 — Species bars: remove redundant color

Status: planned (manual review 2026-12-05). Own example 016 only. Scheduling: N46 follows.

## Source and reference

- [Example source](../../src/examples/016-species-bar-chart)
- Starting files/patterns at planning baseline: renderBars.ts, Bars.tsx, SpeciesBarChart.tsx, config.ts and useColorScale.ts. Re-resolve paths if a refactor lands first.

## Implementation

Set every bar to black on enter, update and measure transitions. Remove unused color scale/value props and local code if genuinely unused; keep species as the x encoding. No changes to 017 or 018 categorical mark colors; their linked color is meaningful.

Read [AGENTS.md](../../AGENTS.md), the [coding style](../DATA_VISUALIZATION_CODING_STYLE.md), and [example creation skill](../../.pi/skills/example-creation/SKILL.md). Keep source self-contained: copy established local components/helpers, never import from another numbered example. Preserve all source rows/columns, stable example IDs, dataset manifests and loading/error semantics. Retain required attribution, material data limitations and meaningful accessible labels; remove redundant visible prose, not provenance. Follow the 20–40 line ideal, 50-line ceiling and 80-column target; do not grow existing readability budgets, and document/shrink exceptions. No unrelated example changes, registry or dataset refresh. Branch from fresh main and serialize with the family refactor; update this plan if the other PR lands first.

## Acceptance and validation

Check each measure and settled/animated fills; count, aggregation, order, zero baseline and geometry unchanged. Verify 017 and 018 retain species colors and linked hover.

Run formatting check on touched files, npm run validate:examples (unit tests and source-readability), npm run lint, npm run build, and targeted browser/visual checks at wide and narrow viewport sizes. Preserve unrelated existing tests; update assertions that intentionally encode old behavior. Report any unexecuted checks and attach before/after screenshots or measured interaction evidence. Required CI must pass before merge.
