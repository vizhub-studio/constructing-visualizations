# N65 — Scatterplot matrix: fast brushing and centered full-size layout

Status: planned (manual review 2026-12-05). Own example 038 only. Scheduling: N52 follows.

## Source and reference

- [Example source](../../src/examples/038-scatterplot-matrix)
- Starting files/patterns at planning baseline: ScatterplotMatrix.tsx, countyIndicators.ts; existing n41 browser spec. Re-resolve paths if a refactor lands first.

## Implementation

Profile baseline drag: current highlight scans source points, selects every circle and writes opacity on every start/brush/end event. Cache keyed mark selections/geometry and source cell membership; coalesce live highlight work to animation frames or diff selected FIPS/DOM writes; flush exact final selection on end, cancel pending frames on clear/unmount/resize, ignore programmatic events. Preserve linked highlighting and single active cell. Use 008 SVG title style, simple title US county indicators (no em dash), remove summary and footer from normal canvas; keep source and coverage caveats in metadata/accessible description. Fit square matrix to available width/height below title, translate to center horizontally and vertically; retain cell labels/meaningful counts.

Read [AGENTS.md](../../AGENTS.md), the [coding style](../DATA_VISUALIZATION_CODING_STYLE.md), and [example creation skill](../../.pi/skills/example-creation/SKILL.md). Keep source self-contained: copy established local components/helpers, never import from another numbered example. Preserve all source rows/columns, stable example IDs, dataset manifests and loading/error semantics. Retain required attribution, material data limitations and meaningful accessible labels; remove redundant visible prose, not provenance. Follow the 20–40 line ideal, 50-line ceiling and 80-column target; do not grow existing readability budgets, and document/shrink exceptions. No unrelated example changes, registry or dataset refresh. Branch from fresh main and serialize with the family refactor; update this plan if the other PR lands first.

## Acceptance and validation

Record same-data baseline and after drag frame timing/DOM update counts at fixed viewport, target one highlight pass per animation frame and demonstrable reduction without sacrificing final selection. Test drag across cells, clear, resize/reproject, stale-frame cancellation and exact FIPS selection. Check centering, wide/tall/narrow layout, title and no extra prose. Preserve join and dataset.

Run formatting check on touched files, npm run validate:examples (unit tests and source-readability), npm run lint, npm run build, and targeted browser/visual checks at wide and narrow viewport sizes. Preserve unrelated existing tests; update assertions that intentionally encode old behavior. Report any unexecuted checks and attach before/after screenshots or measured interaction evidence. Required CI must pass before merge.
