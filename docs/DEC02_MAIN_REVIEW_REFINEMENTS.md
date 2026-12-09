# December 2 main review: nine refinement PRs

Reconciled through #128. The table records implementation and review status. See the [active wave](POST_CLEANUP_PR_WAVE.md) for scheduling.

## Execution board

| Scope | Deliverable                                                 | Gate                                                                                                       |
| ----- | ----------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| N34   | Tableau 10 across 027–029, 031, 032, 041                    | Merged [#119](https://github.com/vizhub-studio/constructing-visualizations/pull/119)                       |
| N35   | Horizontal Grouped Bar Chart                                | N34; registration slot                                                                                     |
| N36   | Horizontal Stacked Bar Chart                                | N34, N35 registration                                                                                      |
| N37   | Horizontal Normalized Stacked Bar Chart                     | N34, N36 registration                                                                                      |
| N38   | Replace 040 with Choropleth with Multidimensional Filtering | Held by [N38G review](data-reviews/multidimensional-choropleth.md); coordinate metadata slot after release |
| N39   | 035 remove isolates; pan, zoom and node drag                | Merged [#120](https://github.com/vizhub-studio/constructing-visualizations/pull/120)                       |
| N40   | 036 tree transitions and 044 dendrogram styling             | Merged [#121](https://github.com/vizhub-studio/constructing-visualizations/pull/121)                       |
| N41   | 038 linked scatterplot matrix brushing                      | Merged [#122](https://github.com/vizhub-studio/constructing-visualizations/pull/122)                       |
| N42   | 039 parallel coordinates styling/live brushing              | Merged [#123](https://github.com/vizhub-studio/constructing-visualizations/pull/123)                       |

All implementation PRs target fresh main, never stack branches. Preserve N17's 046 registration and the existing N25–N29 registration order; N38 (existing ID, but changes registry metadata) and N35–N37 follow N29 one at a time, in that order. This serialization is not a pedagogical prerequisite. N38 may prepare data/source review independently but must not hold the registration slot while rights are unresolved: if held, N35–N37 may proceed and N38 takes a later free slot. No new numeric directory IDs reserved here. The three new lessons will increase the curriculum total from 83 to 86 upon canonical addition; no implementation, publication or CI credit is claimed in this planning PR.

## N34 — Categorical palette

Use D3 `schemeTableau10` in 027 Grouped Bar Chart, 028 Stacked Bar Chart, 029 Normalized Stacked Bar Chart, 031 Multiple-Line Chart, 032 Stacked Area and Streamgraph (both modes), and 041 Quantized Voronoi Tooltip. Make the ordinal domain explicit and deterministic; marks, legend and tooltips agree. Keep related series/category mapping consistent across examples with the same data; do not silently recycle colors if there are more than ten categories. Preserve existing data, aggregation, axes and interactions (especially 041's exact/quantized Voronoi toggle). No change to sequential/quantitative ramps. Tests assert palette and mapping stability, unchanged stack totals, line/area modes, and 041 hover/overlay behavior. Visual check all six examples.

## N35 — Horizontal Grouped Bar Chart

Create a separate self-contained example derived from 027. Same checked-in dataset, grouping and order, Tableau 10 category mapping and legend. Swap categorical band axes and numeric value axis, nest bands vertically, use a zero baseline, appropriate horizontal margins and responsive labels/tooltips. Preserve source credit, full dataset, accessors and aggregation. Test same values/categories as 027, no overlaps, label readability at narrow/wide sizes, resize and tooltip. Planned pedagogical prerequisite A027; insert immediately after it in chapter 7. No license-blocked Pew refresh.

## N36 — Horizontal Stacked Bar Chart

Create a separate self-contained example derived from 028. Same source, stack keys/order and aggregation; horizontal rectangles encode stack intervals on a shared quantitative axis, with the same Tableau 10 colors. Preserve zeros/missing semantics, attribution and tooltip values. Test segment endpoints and totals against 028, horizontal geometry, resize and narrow layout. Planned pedagogical prerequisite A028; insert immediately after it in chapter 7. No dataset refresh.

## N37 — Horizontal Normalized Stacked Bar Chart

Create a separate self-contained example derived from 029. Retain the same data, denominator and stack keys/order; use a horizontal 0–100% axis, consistent category colors, explicit handling of zero totals/missing values and appropriate percentage tooltips. Test nonempty groups sum to 100% within tolerance and match 029; empty groups never fabricate shares. Test horizontal geometry, resize and narrow layout. Planned pedagogical prerequisite A029; insert immediately after it in chapter 7. No dataset refresh.

## N38 — Choropleth with Multidimensional Filtering (040 replacement)

Primary source: [maintainer's VizHub example](https://vizhub.com/viz/0cea9786a7f94dd4b2e49982e3aa4f04). Source manifest contains `unemployment-x.csv`, `education.csv`, `histogramBins.js`, `histogramBars.js`, `histogramBrush.js`, `histogramHoveredDatum.js`, `map.js`, and `setupZoom.js`. README identifies BLS August 2016 unemployment rate and USDA 2018–22 bachelor's-or-higher attainment; geometry uses US Atlas counties. Port the reference directly in the repository's React/TypeScript conventions, not the existing NOAA time aggregation. The [Migrant Deaths Fast Brushing](https://vizhub.com/viz/a95f227912474d4a9bbe88a3c6c33ab9) example is supplemental only; N30's independent migrant data gate remains unchanged.

- Before adding data, verify exact upstream versions, reuse/redistribution rights, source URLs, geography/vintage compatibility and coverage. Record reproducible join/profile counts, missing or unmatched records and licenses in a data review. Preserve five-digit FIPS strings; exclude noncounty aggregate rows from county distributions, do not impute missing rates or imply simultaneous measurements. Hold implementation if rights/coverage cannot be verified.
- Preserve the county choropleth, quantile-based color encoding and two genuine count histograms with numeric axes, contiguous binned intervals and rectangular marks (`d3.bin`; reference requests 20 bins). Use stable full-data thresholds and scales; show filtered counts/highlights against full distributions where appropriate. Preserve the reference's hover indicators for both metric values and map highlighting, independent `brushX` selections, live intersection filtering, clear/reset, map pan/zoom and responsive layout. No time axis.
- Keep example ID 040 and DAG identity A040; rename title/directory/component coherently, maintain existing navigation compatibility as needed, update registry/index, curriculum, DAG (proposed prerequisites A034 and A023), dataset matrix, documentation and book/course references. Update datasets.json and source credit; preserve the original NOAA dataset for other consumers.
- Test FIPS joins/coverage, bins and counts, intersection/clearing, missing metrics, hover and zoom coordination, resize with active brushes, and source/attribution. Browser/visual checks include brush motion and hover in both directions if the reference supports it.

## N39 — Force-directed network (035)

Keep the Episode IV source snapshot (22 source nodes, 60 source edges) intact and CC BY 3.0 credit; derive rendered data by excluding degree-zero nodes before simulation. Confirm actual isolate count from the dataset, rather than hardcoding the observed one. No changes to retained edges, node sizes or weights, black nodes/gray edges, existing tooltips, error handling and citation. Do not add persistent labels.

Use `d3.zoom` for background panning, wheel and pinch zoom; use `d3.drag` for individual nodes, reheat simulation on drag start, set/release fixed coordinates on drag/end, and stop node drag from also panning. Drag coordinates must be correct at arbitrary zoom transforms; provide reset view. Clean up simulation/handlers on unmount; preserve responsive sizing. Test source vs rendered counts, degree and retained edges, drag lifecycle, transformed coordinates, pan/zoom/reset and gesture separation. Browser checks at multiple scales and touch if available. N17 inherits this baseline and adds hover/focus neighbor highlighting, not duplicate drag or zoom implementations; keep 046's registration reservation.

## N40 — Tree and dendrogram

036 Tree of World Countries and 044 Dendrogram: black nodes, existing gray edges; preserve data, attribution, topology, clustering and label behavior. For 036 animate Cartesian ↔ radial changes, using stable hierarchy IDs and interpolating node coordinates and link geometry together; label positions/orientations follow. Ensure reversibility, rapid toggles resume from current geometry, resize during motion is safe and reduced motion is honored. Test identical node/edge identities in both modes, finite positions, link endpoints, transition interruption, final geometry and reduced motion. 044 remains its existing cluster layout with aligned leaves and scrollable labels; styling only. Visual checks both modes and narrow/wide sizes.

## N41 — Scatterplot matrix brushing (038)

Keep county-indicator data, existing scales and encodings. Add two-dimensional `d3.brush` to each scatter cell with a single active brush (starting a different cell clears the old brush). Use stable record IDs to highlight the exact selected rows in every projection; fade excluded points, update during drag, clear restores all marks. Do not independently filter each cell or change its domains. Preserve existing diagonal summaries/labels and missing-value semantics; no brush on non-scatter diagonals. Prevent recursive programmatic brush events and preserve selection across resize in data space. Test selected ID sets, cross-cell consistency, switching and clearing brushes, missing values and resize. Browser check real gestures and linked highlights.

## N42 — Parallel coordinates (039)

Reference: [Parallel Coordinates Plot With Brushing](https://vizhub.com/viz/b4a29bfa02bd42c3acb44789a39cfb7b), specifically `parallelCoordinates.js` and `index.js`. Keep the existing OpenRouter model snapshot, numeric axes (context length, input/output prices), shared price domain, missing/free/negative-price semantics, model IDs, source disclosure, count and clear filters. Do not substitute Iris or invent a categorical color dimension. Translate the reference UI into React/TypeScript instead of adding d3-rosetta.

- Adopt the reference's dark chart surface (#090F10), white bottom axis labels, legible white tick labels with dark outlines, restrained axis strokes and screen blending for overlapping paths. Use a suitable contrasting line color for the existing ungrouped data (reference hue-shifted species colors are not a new data encoding here); marks behind axes and brushes, pointer events off on marks. Adapt margins, brush target widths (reference 70px, bounded by axis spacing) and responsive typography. Retain clear filters/count and necessary data notes in a compact, readable form.
- Current 039 only filters on brush end. Update on user `brush` and `end` for immediate multidimensional AND filtering, retaining independent axis brushes. Keep the existing data-space intervals and reproject on resize (do not copy reference's pixel-space filter persistence); guard programmatic moves with sourceEvent. Clear one/all restores rows.
- Key paths by model_id and introduce interruptible fade in/out transitions (reference 500ms linear, tune for responsiveness), remove exited paths after fading, restore re-entering paths without duplicate or stale exits. Respect reduced motion; memoize filter/scale work and avoid brush teardown during gestures. Test domain invariants, live selection before pointer-up, multi-axis intersection, reentry/rapid brush, reset, resizing and no orphan transitions. Visual check dark palette contrast, blended lines, label/brush layout and motion.

## Follow-up publication readability track (December 3)

See [N43–N52](PUBLICATION_SOURCE_REFACTOR.md) and the [integrated engineering DAG](UNIFIED_COURSE_EXAMPLE_DAG.md#engineering-execution-dag). Keep the N34–N42 scopes and registration sequence above. N48/N49 consume N34 palette changes; horizontal variants inherit N48 where possible. N51/N52 normally follow their overlapping N39–N42 refinements. Serialize N38 and N50 on 040; if rights hold N38, refactor current 040 and require the later replacement to inherit the module conventions. N14 continues to gate transition edits. These are engineering dependencies, not additional curriculum lessons.

## Shared acceptance and planning hygiene

Read AGENTS.md, the coding style guide and example-creation skill before implementation; React owns structure, D3 renders marks; per-example self-contained modules, named accessors, full datasets with explicit filteredData, null loading state and local dimensions hook. No cross-example source imports. Run `npm run validate:examples`, lint, build, formatting, unit and available browser/visual checks; report any unavailable checks, link CI runs, no merge with failing/missing required checks. Add browser specs to N14 verification backlog if tooling remains unavailable. Keep registry/index and canonical curriculum synchronized at implementation; use next free IDs and verify DAG acyclicity and counts. No source code, data, registry or canonical curriculum changes in this planning PR; planned pedagogical changes are explicit above and become authoritative with implementation.
