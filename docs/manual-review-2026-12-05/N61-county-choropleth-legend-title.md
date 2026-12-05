# N61 — County choropleth: centered top legend and title

Status: planned (manual review 2026-12-05). Own example 034 only. Scheduling: N50 follows.

## Source and reference

- [Example source](../../src/examples/034-county-choropleth)
- Starting files/patterns at planning baseline: CountyChoropleth.tsx; reference 008 ScatterPlot.tsx and 013 ColorLegend.tsx/renderColorLegend.ts. Re-resolve paths if a refactor lands first.

## Implementation

Use 008 SVG title class/typography and a dedicated centered top legend band, below the title and above the fitted map. Copy 013's legend structure, typography and spacing locally, adapting to a quantitative sequential scale (ordered labeled swatches or continuous ramp with ticks, not a categorical species scale). Preserve income domain, clamping, ordered ticks and no-data swatch; retain FIPS matching and historical boundary caveat in metadata/docs, not routine on-canvas subtext. Reserve map space after legend layout, preserve tooltip and missing-data semantics.

Read [AGENTS.md](../../AGENTS.md), the [coding style](../DATA_VISUALIZATION_CODING_STYLE.md), and [example creation skill](../../.pi/skills/example-creation/SKILL.md). Keep source self-contained: copy established local components/helpers, never import from another numbered example. Preserve all source rows/columns, stable example IDs, dataset manifests and loading/error semantics. Retain required attribution, material data limitations and meaningful accessible labels; remove redundant visible prose, not provenance. Follow the 20–40 line ideal, 50-line ceiling and 80-column target; do not grow existing readability budgets, and document/shrink exceptions. No unrelated example changes, registry or dataset refresh. Branch from fresh main and serialize with the family refactor; update this plan if the other PR lands first.

## Acceptance and validation

Verify title/legend centered, visible above map and nonoverlapping at narrow/wide sizes, swatches/ticks agree with actual fill including missing and endpoints, projection and FIPS join unchanged. No source refresh.

Run formatting check on touched files, npm run validate:examples (unit tests and source-readability), npm run lint, npm run build, and targeted browser/visual checks at wide and narrow viewport sizes. Preserve unrelated existing tests; update assertions that intentionally encode old behavior. Report any unexecuted checks and attach before/after screenshots or measured interaction evidence. Required CI must pass before merge.
