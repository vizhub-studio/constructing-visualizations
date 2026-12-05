# Next implementation wave after #128

Main `b8636965` contains 45 registered examples and 38 planned lessons across 83 canonical lessons. Combined [main validation and deployment](https://github.com/vizhub-studio/constructing-visualizations/actions/runs/47571212511) passed. N14 retains browser gesture verification and the 022–024 transition check. Physical inspection of the print proof remains outstanding.

## December 5 manual testing follow-up (N53–N66)

[Dedicated manual review board](DEC05_MANUAL_COURSE_REVIEW.md) supplements, rather than replaces, the existing three ready PRs below. Eleven additional example-local scopes are eligible now; N62–N64 wait for N51. The active queue therefore has 14 eligible scopes including the three below at the inspected baseline, subject to fresh-main recheck. Prioritize N57/N65/N66 functional defects; preserve N44/N51 publication priority and N17 registration slot. No feature branches in this planning change.

| Scope | Example | Ordering |
| --- | --- | --- |
| [N53 · Species bars: remove redundant color](manual-review-2026-12-05/N53-species-bars-black.md) | 016 | N46 follows |
| [N54 · Scatter-to-bars grayscale brush](manual-review-2026-12-05/N54-brush-overlay-grayscale.md) | 018 | N46 follows |
| [N55 · Ranked languages: simple title and axis labels](manual-review-2026-12-05/N55-ranked-languages-title-axes.md) | 042 | N48 follows |
| [N56 · Interactive histogram: gray to black hover](manual-review-2026-12-05/N56-interactive-histogram-hover.md) | 019 | N47 follows |
| [N57 · Records table: fixed two-thirds / one-third layout](manual-review-2026-12-05/N57-records-table-stable-layout.md) | 024 | N47 follows; N14 gates transition changes only |
| [N58 · Streamgraph: allocated interactive color legend](manual-review-2026-12-05/N58-streamgraph-interactive-legend.md) | 032 | N49 follows |
| [N59 · Grouped languages: explorer menus and x label](manual-review-2026-12-05/N59-grouped-language-explorer-menus.md) | 043 | N48 follows |
| [N60 · Simple county map: neutral hover](manual-review-2026-12-05/N60-county-hover.md) | 033 | N50 follows |
| [N61 · County choropleth: centered top legend and title](manual-review-2026-12-05/N61-county-choropleth-legend-title.md) | 034 | N50 follows |
| [N62 · World tree: explorer menus and four layout combinations](manual-review-2026-12-05/N62-world-tree-layout-menus.md) | 036 | After N51 |
| [N63 · Treemap: reduce padding and remove footer](manual-review-2026-12-05/N63-treemap-tight-padding.md) | 037 | After N51 |
| [N64 · Circle packing: translucent white text outline](manual-review-2026-12-05/N64-circle-packing-label-halo.md) | 045 | After N51 |
| [N65 · Scatterplot matrix: fast brushing and centered full-size layout](manual-review-2026-12-05/N65-scatterplot-matrix-performance-layout.md) | 038 | N52 follows |
| [N66 · Parallel coordinates: light mode and reliable crossfiltering](manual-review-2026-12-05/N66-parallel-coordinates-light-brush.md) | 039 | N52 follows |

N46–N50 and N52 now also wait for their corresponding manual-review feature fixes (see DAG and publication board). N14 still gates transition changes; N57 must remain layout-only. Any already-started overlapping PR must serialize rather than stack; reconcile the order if needed. All prior data holds and canonical counts are unchanged.

## Three independent PRs from main

| Priority | Scope | Ownership and acceptance |
| --- | --- | --- |
| 1 | [N44 · Chart foundations](publication-source-refactor/N44-chart-foundations.md) | 001–009 and 025. Preserve elementary examples, mark geometry, click persistence and eight channel panels. Report file-level budget reductions. |
| 2 | [N51 · Networks and hierarchies](publication-source-refactor/N51-networks-hierarchies.md) | 035–037 and 044–045. Preserve transformed dragging, 21 connected nodes and 60 links, reversible tree transitions, reduced motion and population totals. |
| 3 | [N17 · Interactive Star Wars network](#n17--interactive-star-wars-network-v92-046) | Own 046 and the shared registry. Build on merged 035. Test keyboard and hover neighbor highlighting, shared-scene tooltips and Escape reset. |

After N44, schedule N45; N48 additionally waits for N55/N59 and N50 for N60/N61, coordinating histogram conventions and ownership of 040. N17 releases the registration slot to N25. Continue N25–N29 serially.

## Merged implementation

- N43 [#118](https://github.com/vizhub-studio/constructing-visualizations/pull/118) — Whole-file audit, path budgets and print proof.
- N34 [#119](https://github.com/vizhub-studio/constructing-visualizations/pull/119) — Tableau 10 across six categorical charts.
- N39 [#120](https://github.com/vizhub-studio/constructing-visualizations/pull/120) — Isolate filtering and transformed network interaction.
- N40 [#121](https://github.com/vizhub-studio/constructing-visualizations/pull/121) — Tree layout animation and dendrogram styling.
- N41 [#122](https://github.com/vizhub-studio/constructing-visualizations/pull/122) — Linked scatterplot matrix brushing.
- N42 [#123](https://github.com/vizhub-studio/constructing-visualizations/pull/123) — Live parallel-coordinates filtering.

## Completed data reviews

| Review | Held scope | Evidence needed to release |
| --- | --- | --- |
| N30 [#124](https://github.com/vizhub-studio/constructing-visualizations/pull/124) | V83 | [Release-specific redistribution terms and incident precision/missingness profile](data-reviews/migrant-deaths.md) |
| N31 [#125](https://github.com/vizhub-studio/constructing-visualizations/pull/125) | V97 | [State geometry and ACS estimate join with measured coverage](data-reviews/state-choropleth.md) |
| N32 [#126](https://github.com/vizhub-studio/constructing-visualizations/pull/126) | V111 | [Release-specific benchmark input license](data-reviews/performance-benchmark.md) |
| N33 [#127](https://github.com/vizhub-studio/constructing-visualizations/pull/127) | V79 | [Census definition establishing one language per resident and matching denominator](data-reviews/language-composition.md) |
| N38G [#128](https://github.com/vizhub-studio/constructing-visualizations/pull/128) | N38 | [Versioned county inputs, reuse rights and three-way FIPS coverage](data-reviews/multidimensional-choropleth.md) |

## Earlier wave history and scope specifications

### December 2 baseline

Main after #114: `04a0e3c397830a4af30f2a6febe67fa9ec7de4a6`. All nine independent scopes merged; the curriculum registry has **45 registered / 38 planned / 83 total** (54.2%). V912 is 045. N17 and maintainer-only N14 remain open work, not open implementation PRs.

| PR | Scope | Merged outcome | PR CI run (success) |
| --- | --- | --- | --- |
| #106 | N24 | 035 black nodes; no on-canvas labels or summary; retain attribution | 46985292599 |
| #107 | N22 | 022–024 black filtered / gray background histograms | 46985312658 |
| #108 | N21 | Stable sidebar selection/focus geometry | 46985329741 |
| #109 | N20 | Larger 025 marks and HCL hues | 46985507584 |
| #110 | N23 | 041 V-key exact Voronoi and quantized grid | 46986536100 |
| #111 | N16 | V912 registered as 045 Circle Packing | 46985664805 |
| #112 | N15 | Five census aliases, pinned Natural Earth v5.1.2 GeoJSON, zero-unmatched gate | 46986515681 |
| #113 | N18 | Restricted ACS migration pass | 46986183669 |
| #114 | N19 | Annual LAUS pass; monthly hold | 46986327262 |

GitHub reported success for each listed PR workflow. Combined main deployment [46987088263](https://github.com/vizhub-studio/constructing-visualizations/actions/runs/46987088263) was pending at reconciliation. Do not infer visual/browser verification, recording or publication from merge or CI. N14 still needs a maintainer to install Playwright, commit lockfile/workflow changes, run accumulated specs (including the new wave), record 022–024 visual behavior and measure 042/043 load time. No further changes to 022–024 transition logic until that check. The review SQL in N18/N19 was not executed.

## December 2 interactive review: N34–N42

The [main review refinement scopes](DEC02_MAIN_REVIEW_REFINEMENTS.md) add nine proposed implementation PRs. N34 (Tableau 10), N39 (network), N40 (hierarchy), N41 (scatterplot matrix), and N42 (parallel coordinates) can branch independently from fresh main. N39 must merge before N17; N17 inherits pan/zoom/drag and isolate filtering. N38 replaces 040 after source-rights/coverage review, retaining its ID. N35–N37 add horizontal grouped, stacked and normalized stacked examples after N34. Preserve N17's 046 reservation and N25–N29 registration order; then serialize N38 (if ready) and N35–N37, with no directory IDs reserved. If N38 is held, allow the horizontal variants to proceed and assign N38 a later free slot. See the [engineering DAG](UNIFIED_COURSE_EXAMPLE_DAG.md#engineering-execution-dag). No implementation or registration is claimed by this planning addition.

## December 3 publication readability refactor: N43–N52

[Dedicated scope index and execution board](PUBLICATION_SOURCE_REFACTOR.md) adds ten engineering PRs, preserving the N34–N42 scopes merged as planning in #116. All 45 examples are audited; no new lesson IDs or source changes in this planning PR. N43 first; N44–N52 follow the [integrated engineering DAG](UNIFIED_COURSE_EXAMPLE_DAG.md#engineering-execution-dag). Preserve N14 transition verification, N34 palette changes, N39–N42 behavior, and N17/N25–N29 registration order. N48 informs horizontal variants; N50 owns 040 and must serialize with N38 without bypassing its rights gate or waiting indefinitely on that gate. No existing work is marked complete by this addition.

## Lesson and review specifications

### N17 — Interactive Star Wars Network (V92, 046)
Use 035 as refined by N39, preserving the Episode IV source snapshot and CC BY 3.0 credit. Inherit isolate filtering, pan/zoom, reset and node dragging; keep black nodes, gray edges, no persistent labels. Hover/focus highlights the selected character and neighbors, dims unrelated marks, exposes character and shared-scene tooltips; Escape resets highlight. Test adjacency sets and degree/weighted degree for retained nodes, inherited viewport and drag behavior, highlight reset and keyboard interaction. Register 046 after N39. Unlocks V93.

### N25 — Geographic Distribution of Languages (V86)
Use N15's pinned 1:110m GeoJSON, M49 numeric codes with leading zeros and reviewed aliases. Map selected named language share of the single Total-language row in each country's latest census, Total area and Both Sexes. Exclude residual categories from named-language choices; show year and caveats about differing census definitions. Distinguish reported zero, language not reported, no census, invalid denominator, and missing geometry; no imputation or cross-country ranking. Seven areas lack a single denominator, and geometry exceptions/omissions must be disclosed. Test 92-name concordance, denominator/slice selection, missing states, known shares and geometry join; browser-test selector and tooltip. Unlocks V124 alongside V78/A024.

### N26 — County Migration Flows (V94)
Implement the restricted N18 subset: ACS 2016–2020 directed county-to-county flows into NY (destination prefix 36), estimate >=500 and greater than MOE, matched geometry and no self-flows. Expect 207 edges, 72 origins, 39 destinations, 380,215 estimated movers. Draw direction explicitly, encode estimated movers by width, use tooltips with origin, destination, estimate and 90% MOE. Disclose filtering, snapshot and missing/suppressed-edge limitations; no inference of zero, net migration or statistical significance. Test join, direction, threshold, count/sum and largest edge; browser-test tooltip and resize. Unlocks V95.

### N27 — Overview and Detail Time Series (V141)
Use N19 annual means, 62 NY counties x 26 years (2000–2025), 1,612 rows. Default Albany County 36001. County selector, full-range overview and brushed year range controlling detail with clear/reset and resize; no fabricated months, no 2026, no interpolation over missing observations. Label unemployment rate (%) and generator aggregation (mean of available monthly values, not necessarily official annual average), not seasonally adjusted. Test coverage, Albany 2000/2020/2025 values (3.3/6.9/3.4%), brush domain and reset; browser-test selection and keyboard accessibility. Monthly variant remains held.

### N28 — Icicle (V913)
Use the same reviewed 2023 M49 matched population hierarchy as 037/045; missing leaves listed and excluded, never zero. Use d3.partition with rectangular depth bands and proportional width; label sufficiently large marks, accessible ancestry/population tooltip, responsive layout, source credit and explicit matched-root label. Tests reproduce root/region totals, partition containment and sibling non-overlap, deterministic ordering; browser-test narrow/wide layouts. Unlocks V914.

### N29 — Color-Scale Laboratory (V101)
Build an interactive comparison of categorical, sequential and diverging scales, with a small deterministic teaching dataset and legend. Show numeric domain, range and midpoint for diverging scales, demonstrate ordered lightness and categorical hue, handle missing values distinctly and provide non-color labels/accessible controls. Reuse no source imports from other examples; follow A025 HCL lessons without changing A025. Test mapping, monotonic sequential lightness for chosen ramp, diverging midpoint, categorical stability and unknown handling; browser-test switching and legend. Unlocks V102/V103.

### N30 — Migrant deaths data gate (review only)
Identify authoritative source and license/redistribution terms, precise geographic and temporal coverage, unit of observation, location precision, missing dates/coordinates, duplication and ethical framing; document schema and reproducible profiling queries in docs/data-reviews/migrant-deaths.md. No download/redistribution without verified rights; no lesson or registration. Explicit pass/hold for V83 (and downstream V84/V85/V121/V131).

### N31 — State choropleth data gate (review only)
Evaluate authoritative state geometry, FIPS compatibility and ACS state-level estimates versus inappropriate county-rate averaging, vintage alignment, missing areas, Alaska/Hawaii and Puerto Rico handling. Define one supported measure, numerator/denominator and aggregation policy; record provenance and reproducible join checks in docs/data-reviews/state-choropleth.md. Pass/hold V97; V98 remains dependent.

### N32 — Performance benchmark design (review only)
Evaluate checked-in or reproducibly generated Online Retail II / alternate data for rights, row counts, size, schema, deterministic sampling and comparable computations. Specify baseline crossfilter task, fixed inputs, result-equivalence checks, cold/warm trials, browser/environment metadata, median and p95 timing, memory and responsiveness, and repeatable protocol in docs/data-reviews/performance-benchmark.md. Pass/hold V111; no runtime claims or optimizations yet.

### N33 — Linguistic composition definition gate (review only)
Follow #92: seek authoritative census metadata establishing mutually exclusive single-response categories, coverage, denominator and residence/sex consistency for a concrete census slice. Profile residual and missing categories; cite source and reproduce totals with tolerances. Update docs/data-reviews/language-composition.md with explicit pass or retain hold for V79. No composition implementation if definition/rights cannot be established.

## Dependencies and subsequent wave

V93 follows N17; V124 follows N25; V95 follows N26 and V122 follows V95; V914 follows N28 and V142 follows V914; V102/V103 follow N29. These remain subsequent-wave candidates, not part of this implementation wave. V83/V97/V111/V79 need positive decisions from N30/N31/N32/N33 respectively. V96/V123 require their own global airport coverage review; domestic data is not a global network. Pew refresh remains blocked on licensing. Maintain the canonical pedagogical graph separately from execution-only gates and registration serialization.

For every lesson read AGENTS.md, the coding style guide and example-creation skill. Keep examples self-contained; retain whole datasets with explicit filteredData, typed accessors, null loading state, provenance, datasets.json, index and curriculum registration. Run validation, lint, build, formatting, unit tests and visual/browser checks where available; report unavailable checks; do not merge with failing or missing required CI.

## Historical scope (superseded)

The prior N14–N24 plan below is retained for acceptance-criteria traceability; its baseline counts, status, holds and merge order are historical, not active instructions.

### Archived N8–N13 baseline and N14–N24 scopes

## Merged baseline

N8–N13 merged on 2026-12-02 (#99–#104); each PR passed all required checks on its own head before merge, and #103 was tested on top of #99. There are now 44 registered examples and 39 planned lessons (83 nodes). Implementation is not runtime, recording or publication verification.

| PR | Scope | Outcome |
| --- | --- | --- |
| #99 | N8 V78 | Registered as **043**: Åland 2020 grouped bars by sex or residence, counts or same-group shares, totals never drawn |
| #100 | N9 035 | Star Wars Episode IV: 22 characters, 60 links, area = scenes, width = shared scenes, CC BY 3.0 credit; unlocks V92/V93 |
| #101 | N13 V86 gate | Geometry chosen (Natural Earth 1:110m via `world-atlas`, joined by ISO numeric = M49 code); census→M49 concordance **on hold** (UNSD vs ISO-style names need a reviewed alias table) |
| #102 | N10 022/024 | N1 transitions ported; shared modules byte-identical to 023 |
| #103 | N11 V910 | Registered as **044**: `d3.cluster` dendrogram of M49, countries aligned at the right, scrollable labels |
| #104 | N12 (partial) | `playwright.config.mjs`, ignores and the CI runbook; the dependency, lockfile and workflow jobs still need a maintainer |

### Verification debt

- No browser spec has run (`q01`–`q13`, `v76`, `n1`–`n5`, `n8`–`n11`).
- The 023 visual check is outstanding, and **N10 merged before it**, so any transition defect now applies to 022, 023 and 024.
- Main CI after the combined N8–N13 merge has not been read back in this reconciliation; this PR's own CI run covers it.
- The N13 concordance figures are printed by its test (CI annotations and the Example validation log) but not yet copied into the review.
- 042 and 043 each load the full 14 MB language CSV; measure load time before publication.

## Next wave: N14–N24

All target main; no stacked branches. **N16 and N17 both register lessons and merge in ID order: N16 (045), then N17 (046).** The other nine are disjoint from each other and from the registry. Only N14 edits `package.json`, the lockfile or workflows; only N21 edits `src/App.tsx`; only N22 edits 022–024; only N23 edits 041; only N24 edits 035.

| PR | Scope | Acceptance criteria |
| --- | --- | --- |
| N14 | Finish test CI and visual checks (maintainer, local) | Complete the `COURSE_CI.md` steps: add `@playwright/test` with its lockfile, `test:browser`, a **Unit tests** matrix job (and drop the chain from `validate:examples`), and a **Browser tests** job required by `Course CI required`. Run every spec and fix spec or code defects. Attach recordings of 022, 023 and 024 (entrance stagger, linked brushing, rapid brushing, clear, resize, reduced motion) and note 042/043 load time. |
| N15 | Lift the V86 hold | Copy the `concordance` and coverage results from the N13 test into `language-geography.md`; add a reviewed census-name → M49-code alias table and change the test to require zero unmatched names. Add the world geometry dataset under `public/datasets/` with README, license, generator, the Natural Earth and `world-atlas` versions, GeoJSON output and a test that every country feature joins an M49 leaf by code or is listed. Record the V86 decision. No lesson implementation. |
| N16 | V912 Circle Packing → **045** | M49 hierarchy sized by 2023 population, reusing 037's reviewed model (matched leaves only, missing leaves listed, never zero; WDI + M49 credit; root label “Population of matched countries and areas, 2023”). `d3.pack`; region circles labeled; country labels when the circle is large enough; tooltips with ancestry and population. Tests reproduce the #81 region and root totals and check every child circle lies inside its parent. Registers 045. |
| N17 | V92 Interactive Star Wars Network → **046** | Builds on 035's Episode IV network as left by N24 (black nodes, no on-canvas text, citation at the bottom): hover highlights a character and its neighbors and dims the rest, and shows the hovered character's name in a tooltip; links show shared scenes on hover; nodes are draggable with the simulation reheated and released on drag end; keyboard focus and Escape clear the highlight. Same credit and data checks as 035. Tests cover neighbor sets for every character, degree and weighted degree, and drag/highlight state logic. Registers 046 **after N16 merges**. |
| N18 | County migration flows data review (V94/V95) | Review only. `acs-migration-flows`: survey years and ACS table, flow direction (origin/destination), units and margins of error, self-flows, suppressed or missing flows, foreign and Puerto Rico rows, and joins to `county_geoids.csv` and county geometry by five-character FIPS. Choose a teachable subset (e.g. flows above a threshold for one state) and record pass or hold with reproducible DuckDB SQL in `docs/data-reviews/county-migration.md`. |
| N19 | LAUS time-series data review (V141) | Review only. `bls-laus`: series coverage, monthly vs annual, seasonal adjustment, preliminary vs revised values, missing months and county FIPS validity. Choose a series set for an overview-and-detail chart (e.g. one state's counties or a national series) and record pass or hold in `docs/data-reviews/laus-time-series.md`. |
| N20 | 025 Labeled Marks and Channels: larger marks, HCL hues | From review of main. **Larger marks:** about 1.5× the current symbol areas in every panel (default 480 → ~720; shape panel 780 → ~1,170; size ramp 100 + 155·i → ~150 + 230·i; position marks 100 → ~150) and length bars 14 → ~20 px tall; widen spacing and enlarge each panel's `viewBox` so no mark clips or overlaps at any breakpoint. **Hue:** replace `hsl(72·i, 0.7, 0.46)` with five colors from D3's HCL space (`hcl` from `d3-color`), evenly spaced in hue (72° apart), with one shared chroma and one shared luminance so only hue varies. Make them clearly brighter than today: target luminance around 70 and chroma as high as stays in sRGB, checked with `displayable()` and lowered uniformly until all five pass. Lightness and Saturation panels unchanged. Tests: five distinct hues 72° apart, equal L and C, every color displayable, luminance ≥ 65, and new mark sizes within each panel's `viewBox`. Visual check of all eight panels at narrow and wide widths. No registry change. |
| N21 | Sidebar selection without layout shift | From review of main: arrow-key navigation makes the sidebar jump. In `src/App.tsx` the selected button switches to `font-bold` (wider text, so long names such as “Ranked Languages by Census Population” can re-wrap to another line) and the programmatically focused button gets the browser's default focus outline. **The selected and focused states must not change any button's size or position:** same font weight, padding, border width and line wrapping in every state; mark the selection with background color, text color and/or an inset `box-shadow` (no border, margin or padding change); replace the default outline with a `focus-visible` ring that draws inside the box (inset shadow or negative `outline-offset`). Keep `aria-current="page"` and visible keyboard focus with sufficient contrast. Tests: a browser spec that records every sidebar button's bounding box, presses ArrowDown through the whole list and ArrowUp back, and asserts no box moves or resizes (and the nav's scroll height is unchanged); plus a check that the selected and unselected class lists differ only in non-layout utilities. |
| N22 | Grayscale histogram bars in 022, 023 and 024 | From review of main: Histogram with Brushing (022), Crossfiltered Histograms (023) and Matching Records Table (024) use blues. Make the **highlighted bars (records matching the active filters) black**, which is also what you see with no filter, and the **faded full-data background bars a light gray** (around `#d0d0d0`, light enough that black bars stand out on top and dark enough to read on white). The three share a byte-identical `Histogram.tsx`, enforced by the N10 test, so they change in one commit. Change only the two color constants; transitions, keys and brushing are untouched. Brush selection styling stays legible over black bars (adjust the brush fill/stroke if needed). Tests: the N10 identity test still passes, the color constants are black and the agreed gray, and the browser specs check rect fills. |
| N23 | V toggles the Voronoi overlay in 041 | From review of main: match 015's Scatter Plot Explorer, where pressing **V** toggles the Voronoi cell borders. 041 finds the nearest point at each grid cell's center (`grid.ts`) rather than drawing a Delaunay overlay, so its overlay shows both layers: the **exact Voronoi cell borders** of the current points (`d3-delaunay`, clipped to the plot area, thin black strokes like 015) and the **quantized grid** at the selected cell size with each cell lightly tinted in the series color of its sampled point, which shows where snapping differs from the exact cells. Compute the tint with `Delaunay.find` per cell center so the 4 px setting stays responsive. The overlay follows the series filter from the legend, the cell-size menu and resizes; it is hidden by default, ignores pointer events so hover keeps working, and V is ignored while a form control (the cell-size `select`) has focus. Same key handling as 015 (`key.toLowerCase() === 'v'`, listener removed on unmount). Tests: tinted cells agree with `makeLookup` at sampled cell centers, the overlay's cell count matches the grid, and a browser spec toggles V on and off and checks hover still updates the readout. |
| N24 | 035 Force-Directed Network: black nodes, no on-canvas text | From review of main. Draw the Episode IV character circles in **black** instead of `#4c78a8`; keep the gray links (`#999`, with their opacity). **Remove all text except the citation:** delete the summary line above the chart (“Episode IV character interactions: 22 characters, 60 links…”) and every character label drawn next to the circles. What read as a broken color legend (“GOLD FIVE” at the bottom) is the label of the Gold Five pilot node, so it goes with the labels; there is no legend to fix. Keep the names reachable through the circles' hover `<title>` tooltips (with scene counts) and the links' tooltips, keep the CC BY 3.0 citation footer exactly as is, keep the error alert for failed loads and data problems, and keep a descriptive `aria-label` on the SVG. Sizes, simulation and data checks are unchanged. Tests: the node fill constant is black; the component renders no `text` elements and no summary header; the credit footer still includes the author, DOI and license link; update `tests/browser/n9.spec.mjs` (drop its `.summary` assertion) and check circle fills and the absence of SVG text. N17 (V92) builds on this version. |

### Merge order

1. N14, N15, N16, N18, N19, N20, N21, N22, N23 and N24 in any order.
2. N17 after N16 (registry IDs) and after N24 (so V92 starts from black nodes without on-canvas text).
3. Nothing may change the 022–024 **transition** code until N14 records their visual check. N22 changes colors only and may merge before it; N14's recordings then show the grayscale version.

## Not in this wave

| Candidate | Reason |
| --- | --- |
| V86 Geographic Distribution of Languages | After N15 lifts the hold; then registers the next free ID. |
| V79 Linguistic Composition | Held by N7 until a single-response language definition is cited. |
| V913 Icicle → V914 Sunburst | After V912 lands; allocate sequentially. |
| V93 Reorderable Adjacency Matrix | After V92 establishes the interactive Episode IV pattern. |
| V101 Color-Scale Laboratory | Pedagogically ready; deferred to keep two registry-owning PRs per wave. |
| V94/V95 implementation | After N18 passes. |
| V141 implementation | After N19 passes. |
| V83–V85, V121 Migrant deaths | No migrant-deaths dataset is checked in; source and licensing review first. |
| V97/V98 State choropleth | Needs state geometry and an ACS state aggregation check. |
| V111–V114 Performance | Needs a benchmark design first. |
| V124 Language explorer | Needs V86. |
| Pew refresh | Still blocked on licensing; 027–029 keep the existing snapshot. |
