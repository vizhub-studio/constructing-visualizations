# Next PR wave after the N8–N13 merge (December 2)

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
