# Publication readability refactor — N43–N52, N67

Status at main `ed563c7` (2026-12-12): N43 to N49 and N51 are merged. N50 and N52 have no merged pull request under those labels; N67 was scoped in #168 and no implementation was found. See the board below and [UNIFIED_COURSE_EXAMPLE_DAG.md](UNIFIED_COURSE_EXAMPLE_DAG.md#engineering-scope-status). The original individual scope files preserve their acceptance criteria. Examples are named by title; the scope files and older notes may cite registry IDs.

## Goal and invariants

The book reproduces complete instructional files, including imports, not line-range excerpts. Refactor upstream into small, conceptually cohesive files that fit readable print; use the 20–40 line ideal, proposed 50-line ceiling and 80-column target pending physical print calibration. A documented readable whole-file multipage exception is preferable to unnatural splitting, shortened names or compressed formatting. Keep all examples self-contained: local copies of equivalent helpers, not cross-example imports or a generic visualization framework. Apply a family-wide pattern even when a particular file is shorter than the budget, while preserving the incremental teaching sequence. React owns structure and static labels; D3 renders dynamic marks in typed helpers. Keep full datasets, named accessors, null loading semantics and local dimensions hooks. Preserve behavior, data, source credit and stable IDs; no new examples or visual redesign in this track.

## Execution board

| Scope | Deliverable | Examples | Status | Pull requests |
| ----- | ----------- | -------- | ------ | ------------- |
| [N43](publication-source-refactor/N43-standards-and-audit.md) | Publication source standards and audit | all | Merged | #118 |
| [N44](publication-source-refactor/N44-chart-foundations.md) | Foundational chart composition | Pseudo Scatter Plot through Clickable Circles, and Labeled Marks and Channels | Merged | #142 |
| [N45](publication-source-refactor/N45-hover-tooltips.md) | Hover, Voronoi and tooltip extraction | Hovering, Tooltips, Vanilla Tooltips (and Responding to Resize) | Merged | #160 (scope), #161 |
| [N67](publication-source-refactor/N67-shared-penguin-loader.md) | One penguin loader for every example | Interactive Color Legend through Matching Records Table; remove unused copies in the grouped, stacked and normalized bar charts | Scoped; implementation not found | #168 (scope) |
| [N46](publication-source-refactor/N46-coordinated-charts.md) | Legends, menus and coordinated charts | Interactive Color Legend through Brush Scatter to Bars | Merged | #169, #171 |
| [N47](publication-source-refactor/N47-histograms-crossfiltering.md) | Histograms, brushing and crossfiltering | Interactive Histogram through Matching Records Table | Merged | #176, then #177 (CV-H01 residuals) |
| [N48](publication-source-refactor/N48-bar-chart-families.md) | Ranked, grouped, stacked and normalized bars | The bar-chart family, Ranked Languages by Census Population and Language Population Grouped Bars | Merged; horizontal variants (N35–N37) not started | #179, then #198 |
| [N49](publication-source-refactor/N49-time-series.md) | Line, area and quantized tooltip modules | Simple Line Chart, Multiple-Line Chart, Stacked Area and Streamgraph, Quantized Voronoi Tooltip | Merged | #178 |
| [N50](publication-source-refactor/N50-geography.md) | Geographic projection and map layers | Simple County Map, County Choropleth, Coordinated Map and Time Histogram | No PR under this label; #148 refactored the county maps. Confirm. | — |
| [N51](publication-source-refactor/N51-networks-hierarchies.md) | Networks and hierarchy layouts | Force-Directed Network, Tree of World Countries, Treemap, Dendrogram, Circle Packing (and Interactive Star Wars Network) | Merged | #143, then #187 |
| [N52](publication-source-refactor/N52-multidimensional-exploration.md) | Multidimensional models and interactive exploration | Scatterplot Matrix, Parallel Coordinates with Brushing | No PR under this label; #140, #141 and #204 changed both. Confirm. | — |

## Manual-review coordination (N53–N66)

The [December 5 manual review](DEC05_MANUAL_COURSE_REVIEW.md) added visual and interaction feature changes, separately from behavior-preserving publication refactoring. Every feature scope that preceded a refactor has merged:

| Refactor | Feature scopes that preceded it | Status |
| -------- | ------------------------------- | ------ |
| N46 | N53 (Species Bar Chart), N54 (Brush Scatter to Bars) | Both merged (#131, #132); N46 merged |
| N47 | N56 (Interactive Histogram), N57 (Matching Records Table, layout only) | Both merged (#133, #135); N47 merged. N14 still gates transition logic. |
| N48 | N55 (Ranked Languages by Census Population), N59 (Language Population Grouped Bars) | Both merged (#136, #137); N48 merged |
| N49 | N58 (Stacked Area and Streamgraph) | Merged (#139); N49 merged |
| N50 | N60 (Simple County Map), N61 (County Choropleth) | Both merged (#134, #138); N50 not found |
| N51 | N62 (Tree of World Countries), N63 (Treemap), N64 (Circle Packing) follow it | Not found under these labels |
| N52 | N65 (Scatterplot Matrix), N66 (Parallel Coordinates with Brushing) | Both merged (#140, #141); N52 not found |

Feature PRs inherit N43 standards and must not increase existing path budgets. Later refactors preserve accepted feature behavior, including grayscale, title, menu and legend layout and live brush semantics. If a conflicting refactor starts first, serialize and reconcile the affected edge; do not make stacked branches or broaden a refactor into a visual redesign.

## Scheduling rules that still apply

- All pull requests branch from fresh main; no stacked branches.
- N14 remains maintainer-only: no changes to the transition logic of Histogram with Brushing, Crossfiltered Histograms and Matching Records Table before its visual check.
- N50, if it is still open, alone owns Coordinated Map and Time Histogram, including its histogram, with N47's contract as guidance. Serialize it with the N38 replacement without making N38's rights clearance a prerequisite for refactoring the current example. If the replacement lands later, N38 inherits the conventions.
- New examples must meet N43 conventions. Registration, data holds and curriculum counts are tracked in the DAG, not here; at the original baseline they were 45 registered, 38 planned and 83 lessons.
- Track engineering separately from recordings and publication.

## Audit baseline after #128 (historical)

The audit then covered 310 files with 223 over-budget paths. Seven budgets changed when independently developed feature branches were integrated. N49 and N51 have since merged, so re-measure before using these numbers.

| Owning scope | File | Line / column budget |
| ------------ | ---- | -------------------- |
| N49 | MultiLineChart.tsx | 87 / 186 |
| N49 | StackedAreaAndStreamgraph.tsx | 88 / 234 |
| N49 | QuantizedVoronoiTooltip.tsx | 114 / 202 |
| N51 | ForceDirectedNetwork.tsx | 84 / 163 |
| N51 | TreeOfWorldCountries.tsx | 117 / 160 |
| N52 | ScatterplotMatrix.tsx | 106 / 264 |
| N52 | ParallelCoordinatesWithBrushing.tsx | 121 / 341 |

## Common implementation acceptance

- Read AGENTS.md, coding style guide and example-creation skill; inventory all matching files in the owned family and update local copies consistently. No forced abstraction in deliberately simple examples. Preserve public exports, layer order, selectors, meaningful accessibility, data manifests, data semantics, interaction state and timing unless a separately approved feature PR changes them.
- Measure physical lines and printable width after Prettier; record complete-file listing candidates and all unresolved exceptions. Use a shrinking baseline rather than disable validation. Confirm newly extracted modules are included by vizhub:package and validate/compare packages where applicable. Do not label live source as saved export evidence.
- Run npm run validate:examples (includes unit tests), npm run lint, npm run build, formatting and N43 readability check; use existing browser specs or extend N14 verification backlog, compare before/after at fixed viewports and interaction states. Add focused pure-function/fixture tests, and update identity tests when shared local modules move. Required CI must pass before merge. Explicitly report unexecuted local/browser checks, no invented results.
- Reconcile this board and the engineering DAG after each merge; preserve prior milestones and distinguish merged/verified/recorded/published. No shared index or curriculum edits except genuine separately scoped registration work.

## Downstream publication handoff (separate repository/work)

Once upstream changes merge and are reviewed, pin the accepted course commit, package and reimport the approved book examples into VizHub, save new revisions (recover Simple County Map and County Choropleth by new authoritative revision), verify exact saved ZIP contents and dataset/runtime parity, update private export locks, and replace excerpt entries with complete files. Render code and matching scenario screenshots from the same approved revision. Identical files need not be reprinted every time; reference their previous complete listing. No firstLine/lastLine truncation, no fabricated historical provenance. The private strict validator/build remains a downstream acceptance gate. Coordinated Map and Time Histogram is kept upstream for consistency but is not in the book selection (maintainer decision, 2026-12-12); Ranked Languages by Census Population and Language Population Grouped Bars are in the book's chapter 8.
