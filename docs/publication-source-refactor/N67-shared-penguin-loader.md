# N67 — One penguin loader for every example

**Status:** implemented on the scoping branch (PR #168); awaiting review and CI. **Target:** fresh main, non-stacked PR. **Ownership:** the penguin loader and its call sites in 013–024; removal of the unused loader copies in 027–029. **Predecessors:** N26 (#158) and #161, merged. **Before:** N46 and N47, so that both refactor against one loader.

Part of the [publication source refactor](../PUBLICATION_SOURCE_REFACTOR.md).

## Why

N26 fixed the penguin loader in 006–008, and N45 carried it to 011–012. The book now teaches that loader in chapter 2: blank fields become `NaN` through `parseMeasurement`, the hook returns `{ data, error }`, and `DataStatus` shows loading, error and empty states inside the measured container. The later penguin examples still use older loaders, so the book's chapter 5 would silently undo chapter 2.

Audit of `usePenguinsDataset.ts` on main at `24f17a6` (21 copies, four variants):

| Variant          | Examples                | Parsing                                          | Failure              | Returns                  |
| ---------------- | ----------------------- | ------------------------------------------------ | -------------------- | ------------------------ |
| Current (N26)    | 006, 007, 008, 011, 012 | `parseMeasurement`                               | `error` state        | `{ data, error }`        |
| Inline parse     | 022, 023, 024           | `?.trim() ? Number() : NaN`, repeated four times | `error` state        | `{ data, error }`        |
| Old              | 013–020                 | unary `+` (`+""` is `0`)                         | `console.error` only | `data`                   |
| Old, reformatted | 021                     | unary `+`                                        | `console.error` only | `data`                   |
| Old, unused      | 027, 028, 029           | unary `+`                                        | `console.error` only | not imported by anything |

Every non-penguin loader (026–032, 035–046 and the 033/034/039 hooks) already returns `{ data, error }` and none logs to the console. The penguin loader in 013–021 is the only outlier, so this scope brings it to the shared contract rather than inventing a new one.

The penguins CSV marks missing values as `NA`, which unary `+` also turns into `NaN`, so this change does not alter any chart today. It does remove the `+""` trap, the console-only failure, and four copies of the same code drifting apart.

## Implementation

- Copy the current `usePenguinsDataset.ts`, `parsePenguinRow.ts`, `parseMeasurement.ts` and `DataStatus.tsx` byte-for-byte into 013–024. Examples stay self-contained; no cross-example imports.
- 022–024: replace the inline parsing with `parseMeasurement`, and replace the three hand-written status paragraphs with one `DataStatus` early return. Their histograms measure their own containers, so the early return is safe; no transition logic changes.
- 013–021: change each caller from `const data = usePenguinsDataset()` to `const { data, error } = usePenguinsDataset()`. Render `<DataStatus data={data} error={error} />` **inside** the container that `useDimensions` measures, as 006–008 do after #161; never return early in place of that container.
  - 013 `InteractiveColorLegend.tsx`, 014 `ScatterPlotWithMenus.tsx`, 016 `SpeciesBarChart.tsx`, 017 `ScatterPlotAndBarChart.tsx`, 018 `BrushScatterToBars.tsx`, 019 `SingleHistogram.tsx`, 020 `BasicHistogram.tsx`, 021 `SmallMultiplesHistograms.tsx`.
  - 015: `DataProvider.tsx` puts `error` in the context next to `data`; `DataContext.ts` gains `error: string | null`; `Explorer.tsx` renders `DataStatus`.
  - 017 and 018 have two charts in one layout; show one `DataStatus` for the page, below the menus, not one per chart.
  - 019's header readout no longer says "Loading…" (it also said so after a failure); `DataStatus` reports the state.
  - 021 and 022–024 measure their charts inside child components, so they keep an early return and render `DataStatus` in it. 021's messages change from "Loading Palmer Penguins…" and "No penguin records available." to the shared wording.
- Delete `usePenguinsDataset.ts` and its now-orphaned `parsePenguinRow.ts` from 027, 028 and 029 (no importers).
- Add `tests/unit/n67-penguin-loader.test.mjs`: every `usePenguinsDataset.ts`, `parsePenguinRow.ts`, `parseMeasurement.ts` and `DataStatus.tsx` under `src/examples/` is identical to 006's, and no example source contains `console.error`.
- Shrink `docs/source-baseline.json` for 006–024 loader paths that now fit; do not raise any budget.

Not in scope: missing-value filtering (`filterRows`) and the split of oversized files in 013–018, which belong to N46; 019–024 layout and transitions, which belong to N47 and N14; the non-penguin loaders, which already follow the contract.

## Acceptance

- One penguin loader: the identity test passes for every copy, and no penguin example calls `usePenguinsDataset()` without reading `error`.
- Each of 013–024 shows "Loading penguins…", the error text (`role="alert"`), or "No penguin records." when the request is pending, fails (rename the CSV locally), or returns no rows; charts appear once data arrives, at the same size as before.
- Charts unchanged at fixed viewports and interaction states (hover, menus, brush, crossfilter) in before/after screenshots.
- `npm run validate:examples`, `npm run lint`, `npm run build` and formatting pass; required CI green. Report any browser check that was not run.

## Verification before conflict resolution

- `npm run build` (including `tsc -b`) passes. All four N67 unit tests pass.
- `npm run test:unit`: 168 pass and 3 fail. The same 3 fail on unchanged main (`n24-network-style`, `county-modules`, `grouped-bar-modules`); none of them touches 013–029.
- `npm run validate:source-readability` and `npm run lint` report the same errors as unchanged main, plus none new. The readability run fixes three (the 56-line loaders in 022–024). The budgets for the deleted 027–029 loaders are removed, and 021's loader gets 006's budget.
- Browser check of 013–024 (production build, 1200×800, after 2.5 s): same SVG mark counts as main for every example. With the CSV request answered by a 404, every example now shows `Error: 404 Not Found` in a `role="alert"` paragraph. On main, 013–021 showed nothing (021 kept showing "Loading Palmer Penguins…"). Screenshots of 013, 016 and 019–024 are pixel-identical to main. The ones for 014, 015, 017 and 018 differ, but they differ just as much between two runs of unchanged main.
- Not run: the Playwright browser specs, and interaction states (hover, menus, brush) beyond the first render.

## Merge reconciliation

Main at `62a0aed` introduced immutable typed row conversion and an absolute, pointer-transparent status overlay. Preserve those implementations, using the equivalent line-wrapped versions in 050 and 051 as the common copies for all penguin examples. Keep the chart containers mounted; in 017–018 place the overlay in the relative chart region below the header, and give the early-return states in 021–024 a relative full-size container. Remove the unused parser companions in 027–029 and narrow the parsing test to existing parsers. Extend the identity test to include `parsePenguinRow.ts`. The verification above predates this reconciliation; fresh CI and browser verification are required.

## Downstream

The book's chapter 5 and later chapters can then say "the same loader as Example 006" instead of reprinting it. After merge, follow [VIZHUB_SYNC](../VIZHUB_SYNC.md) for 013–024.
