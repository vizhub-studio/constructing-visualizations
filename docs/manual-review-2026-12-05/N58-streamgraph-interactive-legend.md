# N58 — Streamgraph: allocated interactive color legend

Status: planned (manual review 2026-12-05). Own example 032 only. Scheduling: N49 follows.

## Source and reference

- [Example source](../../src/examples/032-stacked-area-and-streamgraph)
- Starting files/patterns at planning baseline: StackedAreaAndStreamgraph.tsx; use 013 ColorLegend.tsx, renderColorLegend.ts and config.ts as reference. Re-resolve paths if a refactor lands first.

## Implementation

Replace the collapsed Activity legend details/list with an example-local copy of the 013 legend component and renderer adapted only for activity keys/labels. Allocate a dedicated right-side legend band, independent from plot geometry, vertically centered when it fits; support many/long entries with responsive reserved space and internal scrolling or a dedicated narrow-view region. Match dot, typography, spacing and hover behavior, link highlighting to activity bands in both stack/stream modes. Keep N34 Tableau palette/domain and stack totals.

Read [AGENTS.md](../../AGENTS.md), the [coding style](../DATA_VISUALIZATION_CODING_STYLE.md), and [example creation skill](../../.pi/skills/example-creation/SKILL.md). Keep source self-contained: copy established local components/helpers, never import from another numbered example. Preserve all source rows/columns, stable example IDs, dataset manifests and loading/error semantics. Retain required attribution, material data limitations and meaningful accessible labels; remove redundant visible prose, not provenance. Follow the 20–40 line ideal, 50-line ceiling and 80-column target; do not grow existing readability budgets, and document/shrink exceptions. No unrelated example changes, registry or dataset refresh. Branch from fresh main and serialize with the family refactor; update this plan if the other PR lands first.

## Acceptance and validation

Check all activity keys are reachable without opening a disclosure, labels/swatches match bands, hover and leave restore visibility, both modes and narrow/large viewports avoid overlap. Verify stack geometry/totals and reduced motion.

Run formatting check on touched files, npm run validate:examples (unit tests and source-readability), npm run lint, npm run build, and targeted browser/visual checks at wide and narrow viewport sizes. Preserve unrelated existing tests; update assertions that intentionally encode old behavior. Report any unexecuted checks and attach before/after screenshots or measured interaction evidence. Required CI must pass before merge.
