# N48 — Ranked, grouped, stacked and normalized bars

**Status:** source refactor merged in [#179](https://github.com/vizhub-studio/constructing-visualizations/pull/179) (`83f4af7`) with follow-ups `c89b3dd`, `74066d2` and `4d262f5`; closeout (029 axis line, identity test, measurements) in this change; runtime/publication verification remains outstanding. **Target:** fresh main, non-stacked PR. **Ownership:** 026–029, 042–043; horizontal variants from N35–N37. **Predecessors / coordination:** N43, N44; coordinate N34 palette first; N48 before N35–N37 where not already landed.

Part of the [publication source refactor](../PUBLICATION_SOURCE_REFACTOR.md) and [engineering execution DAG](../UNIFIED_COURSE_EXAMPLE_DAG.md#engineering-execution-dag).

## Scope

Targets: 026 RankedPopulationBarChart.tsx (71), 027 GroupedBarChart.tsx (86), 028 StackedBarChart.tsx (88), 029 NormalizedStackedBarChart.tsx (89); 042 RankedLanguagesByCensusPopulation.tsx, 043 LanguagePopulationGroupedBars.tsx and model modules (size candidates).

- Extract local ranking/aggregation model, useScales, Bars/renderBars, Axes/renderAxes, Labels, config and legends as warranted. Align 027–029 using religionPopulations.ts and parallel module names/signatures; differences should primarily be nested bands, stacking and normalization. Avoid general-purpose chart framework.
- Preserve N34 Tableau 10 and existing approved Pew snapshot/rights hold; no dataset refresh. Preserve exact ordering, units, denominator, zero/missing semantics, attribution, existing labels/margins.
- Apply analogous rank/aggregation split to 042–043 with their own source-specific logic. N35–N37 should inherit the refactored vertical patterns; if any land first, include those new horizontal directories in this family audit/refactor, without changing IDs or registration order.

## Tests and acceptance

Compare rank/order, aggregate and per-segment totals, nested-band geometry, normalized nonempty totals and empty groups, color assignments, axes/labels, resize and existing tooltips. Run visual parity at narrow/wide sizes and package all affected examples.

Apply the shared acceptance contract in the milestone index: formatted complete files, no cross-example imports, source and behavior parity, no new readability violations, existing required CI green, explicit visual verification or recorded debt. Report file-level before/after measurements and complete-file listing candidates. Preserve all previous feature/data gates; no manuscript changes in this PR.

## Closeout (December 11)

- `029-normalized-stacked-bar-chart/Axes.tsx` had one 89-column line (the y-axis call) and failed the readability check; the call is now wrapped (29 lines, 75 columns).
- `tests/unit/n48-bar-chart-family.test.mjs` keeps the shared copies byte-identical (`DataStatus.tsx` and `useDimensions.ts` in all six examples; `Marks.tsx`, `filterRows.ts`, `parseReligionRow.ts` and `useReligionDataset.ts` in 027–029; `Legend.tsx` and `StackedBarPlot.tsx` in 028–029; `census.ts`, `parseLanguageCensusRow.ts` and `useLanguageCensusDataset.ts` in 042–043) and checks every `.ts`/`.tsx` file in the six examples against the 50-line, 80-column budget.

### Measurements (TypeScript files: count / total lines / longest)

| Example | Before (`83f4af7^`) | After (`main`) |
| ------- | ------------------- | -------------- |
| 026     | 5 / 263 / 115       | 13 / 358 / 43  |
| 027     | 11 / 332 / 50       | 14 / 385 / 50  |
| 028     | 9 / 309 / 72        | 14 / 399 / 49  |
| 029     | 9 / 310 / 72        | 14 / 395 / 49  |
| 042     | 8 / 364 / 104       | 16 / 457 / 49  |
| 043     | 11 / 560 / 140      | 24 / 741 / 50  |

Complete-file listing candidates are chosen per chapter in the book repo's plans; this scope no longer blocks them. No visual verification is recorded here.
