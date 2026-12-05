# N55 — Ranked languages: simple title and axis labels

Status: planned (manual review 2026-12-05). Own example 042 only. Scheduling: N48 follows.

## Source and reference

- [Example source](../../src/examples/042-ranked-languages-by-census-population)
- Starting files/patterns at planning baseline: RankedLanguagesByCensusPopulation.tsx; compare 008 ScatterPlot.tsx. Re-resolve paths if a refactor lands first.

## Implementation

Match 008's SVG title class, typography and placement, centered single title with no total/subtitle below it. Remove bottom on-canvas source/subtext; preserve source and relevant caveats in accessible metadata and documentation. Add a rotated y-axis label (Language), retain existing x-axis population label; adjust margins to avoid collisions.

Read [AGENTS.md](../../AGENTS.md), the [coding style](../DATA_VISUALIZATION_CODING_STYLE.md), and [example creation skill](../../.pi/skills/example-creation/SKILL.md). Keep source self-contained: copy established local components/helpers, never import from another numbered example. Preserve all source rows/columns, stable example IDs, dataset manifests and loading/error semantics. Retain required attribution, material data limitations and meaningful accessible labels; remove redundant visible prose, not provenance. Follow the 20–40 line ideal, 50-line ceiling and 80-column target; do not grow existing readability budgets, and document/shrink exceptions. No unrelated example changes, registry or dataset refresh. Branch from fresh main and serialize with the family refactor; update this plan if the other PR lands first.

## Acceptance and validation

Check all ranked bars and source totals unchanged, one visible title, both axis labels, no subtitle/footer, no overlaps at wide/narrow sizes. Extend n2 unit/browser coverage as appropriate.

Run formatting check on touched files, npm run validate:examples (unit tests and source-readability), npm run lint, npm run build, and targeted browser/visual checks at wide and narrow viewport sizes. Preserve unrelated existing tests; update assertions that intentionally encode old behavior. Report any unexecuted checks and attach before/after screenshots or measured interaction evidence. Required CI must pass before merge.
