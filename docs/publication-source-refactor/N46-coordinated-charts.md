# N46 — Legends, menus and coordinated charts

**Status:** implemented in two PRs: 013–015 (#169) and 016–018 (this one). **Target:** fresh main, non-stacked PR. **Ownership:** 013–018. **Predecessors / coordination:** N43, N44, N45 (merged); N67 (one penguin loader) first; N53 and N54 per the [December 5 board](../DEC05_MANUAL_COURSE_REVIEW.md).

Part of the [publication source refactor](../PUBLICATION_SOURCE_REFACTOR.md) and [engineering execution DAG](../UNIFIED_COURSE_EXAMPLE_DAG.md#engineering-execution-dag).

## Why now

These six examples are chapters 5 and 6 of the book: 013–016 are chapter 5 (Legends, Menus, and Aggregation) and 017–018 are chapter 6 (Coordinated Views). The curriculum renumbered the course to match. The book prints complete files only, and chapters 1–4 now print the N44/N45 sources. Until 013–018 are split, chapter 5 cannot print them whole, and until N67 lands they teach an older loader than chapter 2 does.

## Audit (main at `24f17a6`, physical lines after Prettier)

52 files across 013–018 exceed the 50-line ceiling; 59 paths in the family are in `docs/source-baseline.json`.

| Example                        | Files / lines | Over 50 lines                                                                                                                                                                                                                                                                                                                                                                        |
| ------------------------------ | ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 013 Interactive Color Legend   | 15 / 641      | `InteractiveColorLegend.tsx` 99, `renderColorLegend.ts` 90, `Marks.tsx` 56, `useScales.ts` 53, `Labels.tsx` 53, `renderMarks.ts` 51, `ColorLegend.tsx` 51                                                                                                                                                                                                                            |
| 014 Scatter Plot with Menus    | 13 / 515      | `ScatterPlotWithMenus.tsx` 95, `config.ts` 60, `Labels.tsx` 59, `useScales.ts` 53                                                                                                                                                                                                                                                                                                    |
| 015 Scatter Plot Explorer      | 25 / 1121     | `Explorer.tsx` 98, `renderVoronoiOverlay.ts` 93, `config.ts` 79, `renderMarks.ts` 76, `renderColorLegend.ts` 70, `ColorLegend.tsx` 68, `VoronoiOverlay.tsx` 58, `InteractionProvider.tsx` 56, `Labels.tsx` 55, `useScales.ts` 53                                                                                                                                                     |
| 016 Species Bar Chart          | 15 / 582      | `config.ts` 88, `SpeciesBarChart.tsx` 84, `Labels.tsx` 54, `renderBars.ts` 52                                                                                                                                                                                                                                                                                                        |
| 017 Scatter Plot and Bar Chart | 24 / 1227     | `config.ts` 143, `ScatterPlot.tsx` 92, `SpeciesBarChart.tsx` 88, `renderBars.ts` 87, `ScatterPlotAndBarChart.tsx` 81, `renderMarks.ts` 73, `Bars.tsx` 63, `ScatterLabels.tsx` 59, `BarChartLabels.tsx` 53, `useScatterScales.ts` 51                                                                                                                                                  |
| 018 Brush Scatter to Bars      | 28 / 1687     | `config.ts` 189, `ScatterPlot.tsx` 122, `BrushScatterToBars.tsx` 119, `renderBars.ts` 111, `SpeciesBarChart.tsx` 109, `renderBrushOverlay.ts` 100, `renderMarks.ts` 76, `useThrottledCallback.ts` 64, `Bars.tsx` 64, `Marks.tsx` 61, `useBarScales.ts` 59, `ScatterLabels.tsx` 59, `BarChartLabels.tsx` 53, `BrushOverlay.tsx` 55, `BackgroundBars.tsx` 52, `useScatterScales.ts` 51 |

Other findings:

- **Missing-value filtering is inline.** 013 (`InteractiveColorLegend.tsx`), 014, 015 (`Explorer.tsx`), 017 and 018 (`ScatterPlot.tsx`) each filter non-finite x/y inside the component. 007–012 use a named `filterRows` in `config.ts`. 014–018 select columns from menus, so their helper takes the two accessors.
- **Dead code.** `useColorScale.ts` in 014 and 016 has no importer (016's bars are already black, as N53 asks; reconcile N53's status).
- **Defensive fallbacks.** 016's measures use `mean(...) ?? 0`, which draws a zero-height bar for a species with no valid values instead of leaving it out; check against the style guide's rule on `?? 0`.
- **Repeated modules.** `margin.ts`, `useDimensions.ts`, `EncodingMenu.tsx`, `MeasureMenu.tsx`, the axes/labels components and the scale hooks recur across 013–018 with small differences. Where two copies do the same job, make them byte-identical so the book can print one and refer back.

## Implementation

- **Loader:** none here; N67 lands first and leaves every penguin example with the same `usePenguinsDataset.ts`, `parseMeasurement.ts` and `DataStatus.tsx`.
- **Valid rows:** add a local `filterRows(data, xAccessor, yAccessor)` (or 013's fixed-accessor form, matching 008) in each example's config split, and call it where the inline filters are now.
- **Config:** split each oversized `config.ts` by responsibility: columns and accessors, measures, visual constants, brush predicate and transitions, types only where independently useful. 018's 189-line config is the main target; carry the same split into 014–017 so later examples extend earlier ones.
- **Top-level components:** move controls into a `Controls.tsx`/header component, chart composition into the chart components, and per-view valid-data and scale wiring into small hooks (as N45 did with `usePenguinScatter`). Keep parent-owned interaction state in 016–018 and the Context boundary introduced in 015.
- **Renderers:** split `renderColorLegend` (013, 015), `renderVoronoiOverlay` (015), `renderBars` (017, 018) and `renderBrushOverlay` (018) into enter/update helpers or layout helpers below 50 lines, without changing the joins, selectors, transition timing or layer order.
- **018 brush:** extract the data-space brush lifecycle (pixel rectangle to `DomainRect`, predicate) and keep throttling, reset on encoding change, stable domains, total vs selected aggregation, and cleanup exactly as now.
- **017/018:** align the shared components and signatures so identical files are byte-identical, without cross-example imports. Add an identity test like `n45-hover-tooltips.test.mjs` for the files that should match.
- Delete the unused `useColorScale.ts` in 014 and 016.
- Shrink `docs/source-baseline.json` for every path that now fits; record any whole-file multipage exception with owner and reason.

## Tests and acceptance

- No file in 013–018 over 50 lines, or a recorded exception; no budget increased; no cross-example imports.
- Behavior unchanged: menu selections, aggregation measures, color domains, legend hover, Voronoi hover and tooltip, both coordinated views, rectangle inversion, filtered bar counts, clearing and reset on encoding change, throttle cleanup, resize and rapid interaction. Before/after screenshots at fixed viewports and states.
- Existing tests kept; parity fixtures and identity tests added.
- `npm run validate:examples`, `npm run lint`, `npm run build` and formatting pass; required CI green. Report file-level before/after measurements, the complete-file listing candidates for the book's chapter 5, and any check that was not run.

## What was done

- **013–015** (#169): 013 follows 008's layer pattern (`filterRows` in `config.ts`, a `scales` object, `useColoredScatter`, the legend split into `renderColorLegend` and `renderLegendTicks`). 014 and 015 split their configs, menus and hooks; 015 reuses 012's `Tooltip`, `toViewportPoint`, `cellPointers` and `useVoronoiToggle`.
- **016:** `config.ts` is slim, with `measures.ts`, `formats.ts`, `useMeasureState.ts`, `MeasureHeader.tsx` and `MeasureMenu.tsx` beside it; `renderBars.ts` draws black bars (N53); the unused `useColorScale.ts` is deleted.
- **017:** one `Labels.tsx` replaces `ScatterLabels`/`BarChartLabels`; `useScatterView.ts` and `useBarView.ts` hold each view's transformation; `highlight.ts`, `growBars.ts` and `speciesDatum.ts` are small shared helpers.
- **018:** the brush is split into `brushPredicate.ts` (`DomainRect`, `createBrushPredicate`, `filterByBrush`), `brushProjection.ts`, `brushConfig.ts`, `renderBrushOverlay.ts` and `useBrushSelection.ts` (throttling, reset on encoding change), with `focus.ts` for the selected/unselected opacity. Every file shared with 017 is byte-identical.
- 014–018 share 014's `columns.ts`, `filterRows.ts`, `EncodingMenu.tsx` and `useEncodingState.ts`; 016–018 share 016's `measures.ts`, `formats.ts`, `MeasureMenu.tsx` and `useMeasureState.ts`. `tests/unit/n46-coordinated-charts.test.mjs` keeps these copies identical.
- `docs/source-baseline.json` lost the 016–018 entries that now fit.

## Verification (016–018)

- `npm run build`, `npm run test:unit` (211 pass), `npm run validate:source-readability`, ESLint on 016–018 and the new test, and Prettier all pass.
- Rendered markup compared with main (production builds, 1200×800, attributes sorted, after transitions settle): identical for 016 (hover a bar, two measure changes), 017 (point and bar hover, measure and axis changes, V key) and 018 (two brushes, measure and axis changes, bar hover).
- Not run: the Playwright browser specs, which cannot run in this environment.

## Out of scope

- 026 (Ranked Population Bar Chart). The book places it in chapter 8 (Composition and Time), but N48 owns it. N48 lists `RankedPopulationBarChart.tsx` (71 then, 115 now); `usePopulationDataset.ts` (76) should be added to N48's targets. `rankCountries.ts` (25) already fits.
- 019–024 (N47) and any 022–024 transition change (N14).
- Visual redesign or new features; no manuscript changes.
