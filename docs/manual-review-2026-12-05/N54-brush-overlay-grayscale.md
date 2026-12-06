# N54 — Scatter-to-bars grayscale brush

Status: planned (manual review 2026-12-05). Own example 018 only. Scheduling: N46 follows.

## Source and reference

- [Example source](../../src/examples/018-brush-scatter-to-bars)
- Starting files/patterns at planning baseline: config.ts and renderBrushOverlay.ts. Re-resolve paths if a refactor lands first.

## Implementation

Replace blue brushFill/brushStroke with neutral grayscale; preserve translucent selection, legible handles/border and contrast. Keep colored scatter points and bars; no changes to domain selection, throttling or transitions.

Read [AGENTS.md](../../AGENTS.md), the [coding style](../DATA_VISUALIZATION_CODING_STYLE.md), and [example creation skill](../../.pi/skills/example-creation/SKILL.md). Keep source self-contained: copy established local components/helpers, never import from another numbered example. Preserve all source rows/columns, stable example IDs, dataset manifests and loading/error semantics. Retain required attribution, material data limitations and meaningful accessible labels; remove redundant visible prose, not provenance. Follow the 20–40 line ideal, 50-line ceiling and 80-column target; do not grow existing readability budgets, and document/shrink exceptions. No unrelated example changes, registry or dataset refresh. Branch from fresh main and serialize with the family refactor; update this plan if the other PR lands first.

## Acceptance and validation

Assert selection fill and stroke have neutral RGB channels, drag/move/resize/clear and resize reprojection produce correct linked aggregates, no category palette changes.

Run formatting check on touched files, npm run validate:examples (unit tests and source-readability), npm run lint, npm run build, and targeted browser/visual checks at wide and narrow viewport sizes. Preserve unrelated existing tests; update assertions that intentionally encode old behavior. Report any unexecuted checks and attach before/after screenshots or measured interaction evidence. Required CI must pass before merge.
