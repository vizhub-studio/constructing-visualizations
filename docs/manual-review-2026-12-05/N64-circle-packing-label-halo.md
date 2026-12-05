# N64 — Circle packing: translucent white text outline

Status: planned (manual review 2026-12-05). Own example 045 only. Scheduling: After N51.

## Source and reference

- [Example source](../../src/examples/045-circle-packing)
- Starting files/patterns at planning baseline: CirclePacking.tsx and extracted local label renderer. Re-resolve paths if a refactor lands first.

## Implementation

Add SVG paint-order: stroke (before fill), white stroke with stroke-opacity 0.3, named modest stroke width (start at 2–3 px; visually calibrate) and preserve dark text fill at full opacity. Keep pointer-events none, current label fit/visibility logic and circle geometry.

Read [AGENTS.md](../../AGENTS.md), the [coding style](../DATA_VISUALIZATION_CODING_STYLE.md), and [example creation skill](../../.pi/skills/example-creation/SKILL.md). Keep source self-contained: copy established local components/helpers, never import from another numbered example. Preserve all source rows/columns, stable example IDs, dataset manifests and loading/error semantics. Retain required attribution, material data limitations and meaningful accessible labels; remove redundant visible prose, not provenance. Follow the 20–40 line ideal, 50-line ceiling and 80-column target; do not grow existing readability budgets, and document/shrink exceptions. No unrelated example changes, registry or dataset refresh. Branch from fresh main and serialize with the family refactor; update this plan if the other PR lands first.

## Acceptance and validation

Assert paint order, white stroke and independent stroke opacity, unchanged fill opacity and circle packing totals; visual check overlapping colors and small circles, no lost hover/native title. Extend n16 checks.

Run formatting check on touched files, npm run validate:examples (unit tests and source-readability), npm run lint, npm run build, and targeted browser/visual checks at wide and narrow viewport sizes. Preserve unrelated existing tests; update assertions that intentionally encode old behavior. Report any unexecuted checks and attach before/after screenshots or measured interaction evidence. Required CI must pass before merge.
