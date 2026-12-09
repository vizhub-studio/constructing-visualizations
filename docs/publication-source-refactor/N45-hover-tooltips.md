# N45 — Hover, Voronoi and tooltip extraction

**Status:** scoped file by file (below); no implementation or validation credit. **Target:** fresh main, non-stacked PR. **Ownership:** 010–012, plus 004 (see "Also in this PR"). **Predecessors / coordination:** N43; N44 (#142, merged 2026-12-06) for the foundational conventions; N26 (#158) first, because it edits the V-key handler in 010 and the Floating UI options in 011.

Part of the [publication source refactor](../PUBLICATION_SOURCE_REFACTOR.md) and [engineering execution DAG](../UNIFIED_COURSE_EXAMPLE_DAG.md#engineering-execution-dag).

## Scope

Targets: 010 Hovering.tsx, 011 Tooltips.tsx and Tooltip.tsx, 012 VanillaTooltips.tsx and renderVoronoiOverlay.ts.

- Extract local point data/config/scales, useVoronoiToggle.ts, hover state/derived datum where substantial, and PenguinTooltipContent.tsx. Split view composition and layer props only when it improves readability.
- In 011 extract useVirtualReference.ts (visualization-local anchor to viewport rectangle) from Floating UI Tooltip; retain portal, middleware, pointer-event behavior. In 012 preserve direct DOMPoint/getScreenCTM viewport coordinate conversion; extract coordinate helper and rendering logic if needed. Do not unify away the instructional contrast.
- Align equivalent copies with N46 (015) and N49 (041) via the documented conventions; keep distinct overlay geometry and local modules. Preserve actual V-key and focus semantics in each example, not a new interaction feature.

## Why now

These three examples are book chapter 4 (Interaction and Tooltips). The book prints complete files only, so today it would need excerpts of `Hovering.tsx`, `Tooltips.tsx` and 012's `renderVoronoiOverlay.ts`. After this PR every file the chapter prints fits the 50-line ceiling.

## File plan

Line counts in parentheses are **physical lines** on `main` at `3d390ad` (what the book prints, and what VizHub's file manifest reports). The `source-baseline.json` budgets are lower (for example 104 for `Tooltips.tsx`, which is 122 physical lines), so measure targets in physical lines after Prettier.

### Conventions to reuse from N44 (008)

N44 already settled the shape 011 and 012 should follow, in `008-scatter-plot`:

- `config.ts` holds `xValue`, `yValue`, `margin`, the label settings and `filterRows(data)`, which drops rows whose x or y is not finite.
- The component calls `useMemo(() => filterRows(data), [data])` instead of an inline filter.
- Layers take a `scales` object (`<Marks data scales />`, `<Axes scales height />`, `<Labels width height />`) and import `margin` and the accessors from `config.ts`, instead of receiving them as props.

Applying this to 011 and 012 is what lets `Tooltips.tsx`, `VanillaTooltips.tsx` and `ScatterLayers.tsx` reach their targets: the inline filter alone is 7 lines, and the current layer props are about 30.

### Pattern shared by 010, 011 and 012

| New or changed file                               | Content                                                                                                                                                                   | Target           |
| ------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------- |
| `useVoronoiToggle.ts` (new, one copy per example) | The V-key effect and its cleanup, returning `showVoronoi`. Carries N26's modifier and editable-target guard. Byte-identical in 010, 011 and 012                           | 20–25            |
| `renderVoronoiOverlay.ts`                         | Import `xValue`, `yValue` and `margin` from the local `config.ts` instead of passing them as options. Removes three fields from the options interface and the destructure | see each example |
| `VoronoiOverlay.tsx` (010: 45, 011: 66, 012: 69)  | Same removal from the props interface, destructure and effect dependencies; take `scales` like 008's layers                                                               | ≤ 45             |

### 010 Hovering

| File                           | Change                                                                                   | Target |
| ------------------------------ | ---------------------------------------------------------------------------------------- | ------ |
| `Hovering.tsx` (85)            | Keep dimensions, hover state, the toggle hook and the two layers                         | ≤ 40   |
| `config.ts` (new)              | The ten points with IDs, `ORIGINAL_WIDTH`, `ORIGINAL_HEIGHT`                             | ≈ 20   |
| `useScales.ts` (new)           | The memoized pair of linear scales from dimensions, matching 009's `scalesForSize` shape | ≈ 20   |
| `useVoronoiToggle.ts` (new)    | Shared pattern                                                                           | 20–25  |
| `renderVoronoiOverlay.ts` (57) | Unchanged geometry (whole SVG, no margin). Measure; split only if over 50                | ≤ 50   |

### 011 Tooltips

| File                                  | Change                                                                                                                                                                                                                                                           | Target    |
| ------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| `Tooltips.tsx` (122)                  | Data, `filterRows` from `config.ts`, scales, hover state, derived hovered row and anchor, then `<ScatterLayers>` and `<Tooltip>`                                                                                                                                 | ≤ 45      |
| `config.ts` (18)                      | Add `filterRows`, as in 008, and the `aria-label` constant                                                                                                                                                                                                       | ≤ 30      |
| `ScatterLayers.tsx` (new)             | The SVG with `Marks`, `VoronoiOverlay`, `Axes`, `Labels`, in the current order, passing a `scales` object. The long `aria-label` moves to `config.ts` to fix the 99-column line. If it is still over 45, pass `dimensions` whole instead of `width` and `height` | ≤ 45      |
| `Marks.tsx`, `Axes.tsx`, `Labels.tsx` | Take `scales` and read `margin` and the accessors from `config.ts`, as 008 does. Not printed in the book                                                                                                                                                         | ≤ 50      |
| `PenguinTooltipContent.tsx` (new)     | Species, bill length, bill depth and formatted body mass, with the `Intl.NumberFormat`                                                                                                                                                                           | ≈ 20      |
| `Tooltip.tsx` (80)                    | `useFloating` with fixed strategy, top placement, `offset(8)`, `flip`, `shift({ padding: 8 })`, plus N26's `autoUpdate`; the portal; `pointer-events: none`. Long class string split across lines                                                                | ≤ 40      |
| `useVirtualReference.ts` (new)        | Local point plus the container's `getBoundingClientRect()` as a zero-size viewport rectangle, plus N26's `contextElement`                                                                                                                                        | ≈ 30      |
| `renderVoronoiOverlay.ts` (74)        | Join, styling and the `mouseover`/`mouseout` handlers only                                                                                                                                                                                                       | ≤ 45      |
| `voronoiCells.ts` (new)               | `Delaunay.from` and `voronoi(...)` clipped to the plot area inside the margin                                                                                                                                                                                    | ≈ 20      |
| `Labels.tsx` (54)                     | Also hoist the Y-label transform string into a named constant. Shared shape with 013–018 (N46), so make the same change in the same way                                                                                                                          | ≤ 50 / 80 |

### 012 Vanilla Tooltips

| File                                                                                                                                           | Change                                                                                                   | Target    |
| ---------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | --------- |
| `VanillaTooltips.tsx` (122)                                                                                                                    | As 011, with `tooltip: TooltipState` as the single interaction state and `hoveredIndex` derived from it  | ≤ 45      |
| `config.ts`, `ScatterLayers.tsx`, `Marks.tsx`, `Axes.tsx`, `Labels.tsx`, `PenguinTooltipContent.tsx`, `voronoiCells.ts`, `useVoronoiToggle.ts` | Byte-identical to 011's copies, except the overlay prop that sets state                                  | —         |
| `renderVoronoiOverlay.ts` (94)                                                                                                                 | Join, styling and handlers; the `mouseover` handler calls `toViewportPoint` and sets `{ x, y, index }`   | ≤ 45      |
| `toViewportPoint.ts` (new)                                                                                                                     | SVG point to viewport point with `getScreenCTM()` and `DOMPoint.matrixTransform`                         | ≈ 15      |
| `Tooltip.tsx` (37)                                                                                                                             | Column fix only: split the class string. Keep `position: fixed` and `translate(-50%, calc(-100% - 8px))` | ≤ 40 / 80 |

The contrast between 011 and 012 then sits in exactly three files: `Tooltip.tsx`, `renderVoronoiOverlay.ts`, and `useVirtualReference.ts` versus `toViewportPoint.ts`. Everything else is byte-identical (apart from the one overlay prop), so the book can print 012's differing files and refer to 011 for the rest.

## Also in this PR: 004 introduces `useDimensions`

Today `004-responding-to-resize/RespondingToResize.tsx` (47 lines) writes the `ResizeObserver` effect inline, and 005 is the first example with `useDimensions.ts`. The book therefore prints the same 23 lines twice in chapter 1: inline in 004, then as `useDimensions.ts` in 005. N44 kept 004 inline as a teaching exception; this reverses that decision.

| File                                                   | Change                                                                                                                          | Target |
| ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------- | ------ |
| `004-responding-to-resize/useDimensions.ts` (new)      | Byte-identical to 005's copy (the same file every later example carries)                                                        | 23     |
| `004-responding-to-resize/RespondingToResize.tsx` (47) | `const { ref: divRef, dimensions } = useDimensions();` replaces the ref, state and effect. Same two diagonal lines, same markup | ≈ 30   |

No behavior change. Each example keeps its own local copy (no cross-example imports); the point is that the book shows the hook once, in Example 004, and every later example can say "the dimensions hook from Example 004". Extend the identity test below to include 004's copy.

## Not in this PR

- `useScales.ts` (54) in 011 and 012 is already identical in size to 008's after N44; leave it.
- `usePenguinsDataset.ts` (47) in 011 and 012. After N26, 006–008 return `{ data, error }` and parse blanks with `parseMeasurement`, while 011 and 012 still return the data alone. Aligning them is a behavior change (loading and error states), so it is a separate decision, not part of this split.
- 009 belongs to N44. Its two printed files are already 41 and 42 lines.
- No behavior changes: same layer order, class names, radii, opacities, V key, `data.indexOf(d)` lookup, tooltip offset, flip and shift.

## Tests and acceptance

Tests for finite anchors under resize/scroll, hover clear, debug toggle and listener cleanup, clipping and viewport positioning, null data, mark/overlay layering. Compare both tooltip approaches, including live hover. Package each example independently.

Pure-function tests to add: `voronoiCells` (one cell per row, all inside the plot rectangle), `toViewportPoint` (identity matrix, translated matrix), `useVirtualReference` rectangle arithmetic, `filterRows` (drops non-finite x or y, keeps zero), and identity tests that the shared files in 011 and 012 match byte for byte and that every `useDimensions.ts` from 004 on matches 005's.

Apply the shared acceptance contract in the milestone index: formatted complete files, no cross-example imports, source and behavior parity, no new readability violations, existing required CI green, explicit visual verification or recorded debt. Report file-level before/after measurements in physical lines and complete-file listing candidates. Preserve all previous feature/data gates; no manuscript changes in this PR.

Remove the 004 and 010–012 entries from `source-baseline.json` that this PR brings under budget; do not raise any.

## Downstream

After merge and VizHub reimport of 004 and 010–012, the book (`curran/constructing-visualizations-book`):

- Chapter 1, Example 004 prints `RespondingToResize.tsx` and `useDimensions.ts`; the text introduces the hook there. Example 005 drops its `useDimensions.ts` listing and refers back to 004. In `manifests/listings.json`, add `004-useDimensions-js` and remove `005-useDimensions-js`.
- Chapter 4 prints complete files:
  - 009: `ClickableCircles.tsx`, `renderCircles.ts`
  - 010: `Hovering.tsx`, `config.ts`, `useVoronoiToggle.ts`, `VoronoiOverlay.tsx`, `renderVoronoiOverlay.ts`
  - 011: `Tooltips.tsx`, `PenguinTooltipContent.tsx`, `Tooltip.tsx`, `useVirtualReference.ts`
  - 012: `VanillaTooltips.tsx`, `renderVoronoiOverlay.ts`, `toViewportPoint.ts`, `Tooltip.tsx`
