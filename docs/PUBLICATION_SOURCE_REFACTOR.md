# Publication readability refactor — N43–N52, N67

Status at main `ed563c7` (2026-12-12): N43 to N49 and N51 are merged. N50 and N52 have no merged pull request under those labels; N67 was scoped in #168 and no implementation was found. See the board below and [UNIFIED_COURSE_EXAMPLE_DAG.md](UNIFIED_COURSE_EXAMPLE_DAG.md#engineering-scope-status). The original individual scope files preserve their acceptance criteria.

## Goal and invariants

The book reproduces complete instructional files, including imports, not line-range excerpts. Refactor upstream into small, conceptually cohesive files that fit readable print; use the 20–40 line ideal, proposed 50-line ceiling and 80-column target pending physical print calibration. A documented readable whole-file multipage exception is preferable to unnatural splitting, shortened names or compressed formatting. Keep all examples self-contained: local copies of equivalent helpers, not cross-example imports or a generic visualization framework. Apply a family-wide pattern even when a particular file is shorter than the budget, while preserving the incremental teaching sequence. React owns structure and static labels; D3 renders dynamic marks in typed helpers. Keep full datasets, named accessors, null loading semantics and local dimensions hooks. Preserve behavior, data, source credit and stable IDs; no new examples or visual redesign in this track.

## Execution board

| Scope | Deliverable | Examples | Status | Pull requests |
| ----- | ----------- | -------- | ------ | ------------- |
| [N43](publication-source-refactor/N43-standards-and-audit.md) | Publication source standards and audit | all | Merged | #118 |
| [N44](publication-source-refactor/N44-chart-foundations.md) | Foundational chart composition | 001–009, 025 | Merged | #142 |
| [N45](publication-source-refactor/N45-hover-tooltips.md) | Hover, Voronoi and tooltip extraction | 010–012 (and 004) | Merged | #160 (scope), #161 |
| [N67](publication-source-refactor/N67-shared-penguin-loader.md) | One penguin loader for every example | 013–024; remove unused copies in 027–029 | Scoped; implementation not found | #168 (scope) |
| [N46](publication-source-refactor/N46-coordinated-charts.md) | Legends, menus and coordinated charts | 013–018 | Merged | #169, #171 |
| [N47](publication-source-refactor/N47-histograms-crossfiltering.md) | Histograms, brushing and crossfiltering | 019–024 | Merged | #176, then #177 (CV-H01 residuals) |
| [N48](publication-source-refactor/N48-bar-chart-families.md) | Ranked, grouped, stacked and normalized bars | 026–029, 042–043 | Merged; horizontal variants (N35–N37) not started | #179, then #198 |
| [N49](publication-source-refactor/N49-time-series.md) | Line, area and quantized tooltip modules | 030–032, 041 | Merged | #178 |
| [N50](publication-source-refactor/N50-geography.md) | Geographic projection and map layers | 033–034, 040 | No PR under this label; #148 refactored the county maps. Confirm. | — |
| [N51](publication-source-refactor/N51-networks-hierarchies.md) | Networks and hierarchy layouts | 035–037, 044–045 (and 046) | Merged | #143, then #187 |
| [N52](publication-source-refactor/N52-multidimensional-exploration.md) | Multidimensional models and interactive exploration | 038–039 | No PR under this label; #140, #141 and #204 changed 038 and 039. Confirm. | — |

## Manual-review coordination (N53–N66)

The [December 5 manual review](DEC05_MANUAL_COURSE_REVIEW.md) added visual and interaction feature changes, separately from behavior-preserving publication refactoring. Every feature scope that preceded a refactor has merged:

| Refactor | Feature scopes that preceded it | Status |
| -------- | ------------------------------- | ------ |
| N46 | N53 (016), N54 (018) | Both merged (#131, #132); N46 merged |
| N47 | N56 (019), N57 (024 layout only) | Both merged (#133, #135); N47 merged. N14 still gates transition logic. |
| N48 | N55 (042), N59 (043) | Both merged (#136, #137); N48 merged |
| N49 | N58 (032) | Merged (#139); N49 merged |
| N50 | N60 (033), N61 (034) | Both merged (#134, #138); N50 not found |
| N51 | N62 (036), N63 (037), N64 (045) follow it | Not found under these labels |
| N52 | N65 (038), N66 (039) | Both merged (#140, #141); N52 not found |

Feature PRs inherit N43 standards and must not increase existing path budgets. Later refactors preserve accepted feature behavior, including grayscale, title, menu and legend layout and live brush semantics. If a conflicting refactor starts first, serialize and reconcile the affected edge; do not make stacked branches or broaden a refactor into a visual redesign.

## Scheduling rules that still apply

- All pull requests branch from fresh main; no stacked branches.
- N14 remains maintainer-only: no changes to 022–024 transition logic before its visual check.
- N50, if it is still open, alone owns 040, including its histogram, with N47's contract as guidance. Serialize it with the N38 replacement without making N38's rights clearance a prerequisite for refactoring current 040. If the replacement lands later, N38 inherits the conventions.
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

Once upstream changes merge and are reviewed, pin the accepted course commit, package and reimport the approved book examples into VizHub, save new revisions (recover 033/034 by new authoritative revision), verify exact saved ZIP contents and dataset/runtime parity, update private export locks, and replace excerpt entries with complete files. Render code and matching scenario screenshots from the same approved revision. Identical files need not be reprinted every time; reference their previous complete listing. No firstLine/lastLine truncation, no fabricated historical provenance. The private strict validator/build remains a downstream acceptance gate. Example 040 is kept upstream for consistency but is not in the book selection (maintainer decision, 2026-12-12); 042 and 043 are in the book's chapter 8.
