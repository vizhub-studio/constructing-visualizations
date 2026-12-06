# N57 — Records table: fixed two-thirds / one-third layout

Status: planned (manual review 2026-12-05). Own example 024 only. Scheduling: N47 follows; N14 gates transition changes only.

## Source and reference

- [Example source](../../src/examples/024-crossfiltering-records-table)
- Starting files/patterns at planning baseline: CrossfilteringRecordsTable.tsx; Histogram.tsx only if sizing integration requires it. Re-resolve paths if a refactor lands first.

## Implementation

Use a bounded full-height flex/grid layout: after fixed header/count controls, allocate 2/3 of available height to charts and 1/3 to table, with min-height:0 and independent overflow. Remove content-driven flex sizing/minimums that expand the root; on narrow/short viewports scroll the chart grid inside its own region if necessary. Table header/rows scroll within lower region. Preserve 20-row preview and clear controls. Do not modify histogram transition logic under this scope; if necessary defer that work until N14.

Read [AGENTS.md](../../AGENTS.md), the [coding style](../DATA_VISUALIZATION_CODING_STYLE.md), and [example creation skill](../../.pi/skills/example-creation/SKILL.md). Keep source self-contained: copy established local components/helpers, never import from another numbered example. Preserve all source rows/columns, stable example IDs, dataset manifests and loading/error semantics. Retain required attribution, material data limitations and meaningful accessible labels; remove redundant visible prose, not provenance. Follow the 20–40 line ideal, 50-line ceiling and 80-column target; do not grow existing readability budgets, and document/shrink exceptions. No unrelated example changes, registry or dataset refresh. Branch from fresh main and serialize with the family refactor; update this plan if the other PR lands first.

## Acceptance and validation

Measure chart and table region bounding boxes with all records, few records and zero records; dimensions unchanged within rounding tolerance and ratio 2:1. Test table scroll, narrow layout, brushing/clearing, row counts and no page overflow; extend existing N1/N10/N22 checks without claiming N14 passed.

Run formatting check on touched files, npm run validate:examples (unit tests and source-readability), npm run lint, npm run build, and targeted browser/visual checks at wide and narrow viewport sizes. Preserve unrelated existing tests; update assertions that intentionally encode old behavior. Report any unexecuted checks and attach before/after screenshots or measured interaction evidence. Required CI must pass before merge.
