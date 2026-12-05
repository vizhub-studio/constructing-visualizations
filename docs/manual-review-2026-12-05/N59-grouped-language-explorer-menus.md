# N59 — Grouped languages: explorer menus and x label

Status: planned (manual review 2026-12-05). Own example 043 only. Scheduling: N48 follows.

## Source and reference

- [Example source](../../src/examples/043-language-population-grouped-bars)
- Starting files/patterns at planning baseline: LanguagePopulationGroupedBars.tsx, groupedBars.ts; 015 EncodingMenu.tsx and Explorer.tsx. Re-resolve paths if a refactor lands first.

## Implementation

Copy the 015 labeled select component and header/plot flex layout locally, adapting only option types and labels (Group by and Measure); use the same styles, spacing and interaction pattern, not bespoke fieldsets/buttons. Retain meaningful group legend. Remove bottom small note and visible source footnote; retain provenance and denominator semantics in metadata/docs and accessible descriptions. Add centered x-axis label Language; retain y label and title; reserve margin for tick labels.

Read [AGENTS.md](../../AGENTS.md), the [coding style](../DATA_VISUALIZATION_CODING_STYLE.md), and [example creation skill](../../.pi/skills/example-creation/SKILL.md). Keep source self-contained: copy established local components/helpers, never import from another numbered example. Preserve all source rows/columns, stable example IDs, dataset manifests and loading/error semantics. Retain required attribution, material data limitations and meaningful accessible labels; remove redundant visible prose, not provenance. Follow the 20–40 line ideal, 50-line ceiling and 80-column target; do not grow existing readability budgets, and document/shrink exceptions. No unrelated example changes, registry or dataset refresh. Branch from fresh main and serialize with the family refactor; update this plan if the other PR lands first.

## Acceptance and validation

Exercise every grouping/measure option, keyboard menu selection, color/legend agreement, missing groups and totals; assert both axis labels, no bottom note, no clipping and original measure semantics. Extend n8 checks.

Run formatting check on touched files, npm run validate:examples (unit tests and source-readability), npm run lint, npm run build, and targeted browser/visual checks at wide and narrow viewport sizes. Preserve unrelated existing tests; update assertions that intentionally encode old behavior. Report any unexecuted checks and attach before/after screenshots or measured interaction evidence. Required CI must pass before merge.
