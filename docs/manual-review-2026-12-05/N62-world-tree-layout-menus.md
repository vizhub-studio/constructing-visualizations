# N62 — World tree: explorer menus and four layout combinations

Status: planned (manual review 2026-12-05). Own example 036 only. Scheduling: After N51.

## Source and reference

- [Example source](../../src/examples/036-tree-of-world-countries)
- Starting files/patterns at planning baseline: TreeOfWorldCountries.tsx and local extracted modules; reference 015 EncodingMenu.tsx/Explorer.tsx and 044 dendrogram.ts. Re-resolve paths if a refactor lands first.

## Implementation

Adopt example-local 015 menu and header/plot layout. Two independent controlled selects: Coordinates (Cartesian/radial) and Layout (tidy tree/dendrogram). Use d3-hierarchy tree() or cluster() with compatible coordinate mapping, link geometry and label orientation. Preserve stable node IDs, transitions in both directions, responsive layout and reduced motion from N40. Keep standalone 044 lesson unchanged; this is an exploratory extension, not a replacement.

Read [AGENTS.md](../../AGENTS.md), the [coding style](../DATA_VISUALIZATION_CODING_STYLE.md), and [example creation skill](../../.pi/skills/example-creation/SKILL.md). Keep source self-contained: copy established local components/helpers, never import from another numbered example. Preserve all source rows/columns, stable example IDs, dataset manifests and loading/error semantics. Retain required attribution, material data limitations and meaningful accessible labels; remove redundant visible prose, not provenance. Follow the 20–40 line ideal, 50-line ceiling and 80-column target; do not grow existing readability budgets, and document/shrink exceptions. No unrelated example changes, registry or dataset refresh. Branch from fresh main and serialize with the family refactor; update this plan if the other PR lands first.

## Acceptance and validation

Test all four combinations and every switch direction, equal node/link membership, dendrogram terminal alignment vs tidy tree, radial label readability, keyboard selects, resize and reduced motion. Extend n40 and n11 tests without changing standalone 044.

Run formatting check on touched files, npm run validate:examples (unit tests and source-readability), npm run lint, npm run build, and targeted browser/visual checks at wide and narrow viewport sizes. Preserve unrelated existing tests; update assertions that intentionally encode old behavior. Report any unexecuted checks and attach before/after screenshots or measured interaction evidence. Required CI must pass before merge.
