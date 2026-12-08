# N45 — Hover, Voronoi and tooltip extraction

**Status:** scoped file by file (below); no implementation or validation credit. **Target:** fresh main, non-stacked PR. **Ownership:** 010–012. **Predecessors / coordination:** N43; N44 for settled foundational conventions (branch from fresh main); N26 (#158) first, because it edits the V-key handler in 010 and the Floating UI options in 011.

Part of the [publication source refactor](../PUBLICATION_SOURCE_REFACTOR.md) and [engineering execution DAG](../UNIFIED_COURSE_EXAMPLE_DAG.md#engineering-execution-dag).

## Scope

Targets: 010 Hovering.tsx (80), 011 Tooltips.tsx (104), Tooltip.tsx (79), 012 VanillaTooltips.tsx (104), renderVoronoiOverlay.ts (80).
- Extract local point data/config/scales, useVoronoiToggle.ts, hover state/derived datum where substantial, and PenguinTooltipContent.tsx. Split view composition and layer props only when it improves readability.
- In 011 extract useVirtualReference.ts (visualization-local anchor to viewport rectangle) from Floating UI Tooltip; retain portal, middleware, pointer-event behavior. In 012 preserve direct DOMPoint/getScreenCTM viewport coordinate conversion; extract coordinate helper and rendering logic if needed. Do not unify away the instructional contrast.
- Align equivalent copies with N46 (015) and N49 (041) via the documented conventions; keep distinct overlay geometry and local modules. Preserve actual V-key and focus semantics in each example, not a new interaction feature.

## Why now

These three examples are book chapter 4 (Interaction and Tooltips). The book prints complete files only, so today it would need excerpts of `Hovering.tsx`, `Tooltips.tsx` and 012's `renderVoronoiOverlay.ts`. After this PR every file the chapter prints fits the 50-line ceiling.

## File plan

Line counts are the current `source-baseline.json` budgets (lines / columns), or the file's physical length where it is not in the baseline. Targets are estimates; measure after Prettier.

### Pattern shared by all three

| New or changed file | Content | Target |
| --- | --- | --- |
| `useVoronoiToggle.ts` (new, one copy per example) | The V-key effect and its cleanup, returning `showVoronoi`. Carries N26's modifier and editable-target guard. Byte-identical in 010, 011 and 012 | 20–25 |
| `renderVoronoiOverlay.ts` | Import `xValue`, `yValue` and `margin` from the local `config.ts` instead of passing them as options, as 008's `Axes.tsx` already does for `margin`. Removes three fields from the options interface and the destructure | see each example |
| `VoronoiOverlay.tsx` (011, 012: 54) | Same removal from the props interface, destructure and effect dependencies | ≤ 45 |

### 010 Hovering

| File | Change | Target |
| --- | --- | --- |
| `Hovering.tsx` (80) | Keep dimensions, hover state, the toggle hook and the two layers | ≤ 40 |
| `config.ts` (new) | The ten points with IDs, `ORIGINAL_WIDTH`, `ORIGINAL_HEIGHT` | ≈ 20 |
| `useScales.ts` (new) | The memoized pair of linear scales from dimensions, matching 009's `scalesForSize` shape | ≈ 20 |
| `useVoronoiToggle.ts` (new) | Shared pattern | 20–25 |
| `renderVoronoiOverlay.ts` (57 physical) | Unchanged geometry (whole SVG, no margin). Measure; split only if over 50 | ≤ 50 |

### 011 Tooltips

| File | Change | Target |
| --- | --- | --- |
| `Tooltips.tsx` (104 / 99) | Data, filtered rows, scales, hover state, derived hovered row and anchor, then `<ScatterLayers>` and `<Tooltip>` | ≤ 45 |
| `ScatterLayers.tsx` (new) | The SVG with `Marks`, `VoronoiOverlay`, `Axes`, `Labels`, in the current order. The long `aria-label` moves to a `config.ts` constant to fix the 99-column line | ≤ 45 |
| `PenguinTooltipContent.tsx` (new) | Species, bill length, bill depth and formatted body mass, with the `Intl.NumberFormat` | ≈ 20 |
| `Tooltip.tsx` (79 / 113) | `useFloating` with fixed strategy, top placement, `offset(8)`, `flip`, `shift({ padding: 8 })`, plus N26's `autoUpdate`; the portal; `pointer-events: none`. Long class string split across lines | ≤ 40 |
| `useVirtualReference.ts` (new) | Local point plus the container's `getBoundingClientRect()` as a zero-size viewport rectangle, plus N26's `contextElement` | ≈ 30 |
| `renderVoronoiOverlay.ts` (73) | Join, styling and the `mouseover`/`mouseout` handlers only | ≤ 45 |
| `voronoiCells.ts` (new) | `Delaunay.from` and `voronoi(...)` clipped to the plot area inside the margin | ≈ 20 |
| `Labels.tsx` (53 / 94) | Hoist the Y-label transform string into a named constant. Shared shape with 013–018 (N46), so make the same change in the same way | ≤ 50 / 80 |

### 012 Vanilla Tooltips

| File | Change | Target |
| --- | --- | --- |
| `VanillaTooltips.tsx` (104 / 99) | As 011, with `tooltip: TooltipState` as the single interaction state and `hoveredIndex` derived from it | ≤ 45 |
| `ScatterLayers.tsx`, `PenguinTooltipContent.tsx`, `voronoiCells.ts`, `useVoronoiToggle.ts` (new) | Byte-identical to 011's copies, except the overlay prop that sets state | — |
| `renderVoronoiOverlay.ts` (80) | Join, styling and handlers; the `mouseover` handler calls `toViewportPoint` and sets `{ x, y, index }` | ≤ 45 |
| `toViewportPoint.ts` (new) | SVG point to viewport point with `getScreenCTM()` and `DOMPoint.matrixTransform` | ≈ 15 |
| `Tooltip.tsx` (50 / 93) | Column fix only: split the class string. Keep `position: fixed` and `translate(-50%, calc(-100% - 8px))` | ≤ 40 / 80 |

The contrast between 011 and 012 then sits in exactly three files: `Tooltip.tsx`, `renderVoronoiOverlay.ts`, and `useVirtualReference.ts` versus `toViewportPoint.ts`. Everything else is byte-identical, so the book can print 012's differing files and refer to 011 for the rest.

### Not in this PR

- `useScales.ts` (53) and `usePenguinsDataset.ts` (50 / 84) in 011 and 012 follow whatever N44 settles for 007–008; take the same change when N44 lands.
- 009 belongs to N44. Its two printed files are already 41 and 42 lines.
- No behavior changes: same layer order, class names, radii, opacities, V key, `data.indexOf(d)` lookup, tooltip offset, flip and shift.

## Tests and acceptance

Tests for finite anchors under resize/scroll, hover clear, debug toggle and listener cleanup, clipping and viewport positioning, null data, mark/overlay layering. Compare both tooltip approaches, including live hover. Package each example independently.

Pure-function tests to add: `voronoiCells` (one cell per row, all inside the plot rectangle), `toViewportPoint` (identity matrix, translated matrix), `useVirtualReference` rectangle arithmetic, and an identity test that the shared files in 011 and 012 match byte for byte.

Apply the shared acceptance contract in the milestone index: formatted complete files, no cross-example imports, source and behavior parity, no new readability violations, existing required CI green, explicit visual verification or recorded debt. Report file-level before/after measurements and complete-file listing candidates. Preserve all previous feature/data gates; no manuscript changes in this PR.

Remove the 010–012 entries from `source-baseline.json` that this PR brings under budget; do not raise any.

## Downstream

After merge and VizHub reimport, the book's chapter 4 prints complete files:

- 009: `ClickableCircles.tsx`, `renderCircles.ts`
- 010: `Hovering.tsx`, `config.ts`, `useVoronoiToggle.ts`, `VoronoiOverlay.tsx`, `renderVoronoiOverlay.ts`
- 011: `Tooltips.tsx`, `PenguinTooltipContent.tsx`, `Tooltip.tsx`, `useVirtualReference.ts`
- 012: `VanillaTooltips.tsx`, `renderVoronoiOverlay.ts`, `toViewportPoint.ts`, `Tooltip.tsx`
