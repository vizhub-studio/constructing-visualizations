# N56 — Interactive histogram: gray to black hover

Status: planned (manual review 2026-12-05). Own example 019 only. Scheduling: N47 follows.

## Source and reference

- [Example source](../../src/examples/019-single-histogram)
- Starting files/patterns at planning baseline: config.ts, renderBars.ts and Bars.tsx; compare 022 Histogram.tsx. Re-resolve paths if a refactor lands first.

## Implementation

Use 022 baseline gray #d0d0d0 and selected black #000, rather than black with hover opacity 0.65. Set resting fills to gray and hovered bin black at full opacity; reset on leave, attribute or bin-count changes. Keep hover-only update separate from data join and preserve transitions/readout.

Read [AGENTS.md](../../AGENTS.md), the [coding style](../DATA_VISUALIZATION_CODING_STYLE.md), and [example creation skill](../../.pi/skills/example-creation/SKILL.md). Keep source self-contained: copy established local components/helpers, never import from another numbered example. Preserve all source rows/columns, stable example IDs, dataset manifests and loading/error semantics. Retain required attribution, material data limitations and meaningful accessible labels; remove redundant visible prose, not provenance. Follow the 20–40 line ideal, 50-line ceiling and 80-column target; do not grow existing readability budgets, and document/shrink exceptions. No unrelated example changes, registry or dataset refresh. Branch from fresh main and serialize with the family refactor; update this plan if the other PR lands first.

## Acceptance and validation

Verify all bars start gray, one hovered bar black, mouseleave resets and changing bins cannot leave stale hover; bin counts and hover readout unchanged. Confirm 022 remains unchanged.

Run formatting check on touched files, npm run validate:examples (unit tests and source-readability), npm run lint, npm run build, and targeted browser/visual checks at wide and narrow viewport sizes. Preserve unrelated existing tests; update assertions that intentionally encode old behavior. Report any unexecuted checks and attach before/after screenshots or measured interaction evidence. Required CI must pass before merge.
