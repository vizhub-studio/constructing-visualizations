# N48 — Ranked, grouped, stacked and normalized bars

**Status:** planned; no implementation or validation credit. **Target:** fresh main, non-stacked PR. **Ownership:** 026–029, 042–043; horizontal variants from N35–N37. **Predecessors / coordination:** N43, N44; coordinate N34 palette first; N48 before N35–N37 where not already landed.

Part of the [publication source refactor](../PUBLICATION_SOURCE_REFACTOR.md) and [engineering execution DAG](../UNIFIED_COURSE_EXAMPLE_DAG.md#engineering-execution-dag).

## Scope

Targets: 026 RankedPopulationBarChart.tsx (71), 027 GroupedBarChart.tsx (86), 028 StackedBarChart.tsx (88), 029 NormalizedStackedBarChart.tsx (89); 042 RankedLanguagesByCensusPopulation.tsx, 043 LanguagePopulationGroupedBars.tsx and model modules (size candidates).

- Extract local ranking/aggregation model, useScales, Bars/renderBars, Axes/renderAxes, Labels, config and legends as warranted. Align 027–029 using religionPopulations.ts and parallel module names/signatures; differences should primarily be nested bands, stacking and normalization. Avoid general-purpose chart framework.
- Preserve N34 Tableau 10 and existing approved Pew snapshot/rights hold; no dataset refresh. Preserve exact ordering, units, denominator, zero/missing semantics, attribution, existing labels/margins.
- Apply analogous rank/aggregation split to 042–043 with their own source-specific logic. N35–N37 should inherit the refactored vertical patterns; if any land first, include those new horizontal directories in this family audit/refactor, without changing IDs or registration order.

## Tests and acceptance

Compare rank/order, aggregate and per-segment totals, nested-band geometry, normalized nonempty totals and empty groups, color assignments, axes/labels, resize and existing tooltips. Run visual parity at narrow/wide sizes and package all affected examples.

Apply the shared acceptance contract in the milestone index: formatted complete files, no cross-example imports, source and behavior parity, no new readability violations, existing required CI green, explicit visual verification or recorded debt. Report file-level before/after measurements and complete-file listing candidates. Preserve all previous feature/data gates; no manuscript changes in this PR.
