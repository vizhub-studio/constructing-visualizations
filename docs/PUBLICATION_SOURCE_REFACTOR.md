# Publication readability refactor — N43–N52

N43 merged in [#118](https://github.com/vizhub-studio/constructing-visualizations/pull/118). N44 and N51 are ready on main after #128. The original individual scope files preserve their acceptance criteria; use this board for scheduling.

## Goal and invariants

The book reproduces complete instructional files, including imports, not line-range excerpts. Refactor upstream into small, conceptually cohesive files that fit readable print; use the 20–40 line ideal, proposed 50-line ceiling and 80-column target pending physical print calibration. A documented readable whole-file multipage exception is preferable to unnatural splitting, shortened names or compressed formatting. Keep all examples self-contained: local copies of equivalent helpers, not cross-example imports or a generic visualization framework. Apply a family-wide pattern even when a particular file is shorter than the budget, while preserving the incremental teaching sequence. React owns structure and static labels; D3 renders dynamic marks in typed helpers. Keep full datasets, named accessors, null loading semantics and local dimensions hooks. Preserve behavior, data, source credit and stable IDs; no new examples or visual redesign in this track.

## Execution board

| Scope                                                                  | Deliverable                                         | Ownership                                                         | Gate / coordination                                                                            |
| ---------------------------------------------------------------------- | --------------------------------------------------- | ----------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| [N43](publication-source-refactor/N43-standards-and-audit.md)          | Publication source standards and audit              | All 001–045; future numbered examples                             | Merged #118                                                                                    |
| [N44](publication-source-refactor/N44-chart-foundations.md)            | Foundational chart composition                      | 001–009, 025                                                      | Ready                                                                                          |
| [N45](publication-source-refactor/N45-hover-tooltips.md)               | Hover, Voronoi and tooltip extraction               | 010–012                                                           | N43; N44 for settled foundational conventions (branch from fresh main)                         |
| [N67](publication-source-refactor/N67-shared-penguin-loader.md)        | One penguin loader for every example                | Loader and call sites in 013–024; remove unused copies in 027–029 | N26 and #161 merged; before N46 and N47                                                        |
| [N46](publication-source-refactor/N46-coordinated-charts.md)           | Legends, menus and coordinated charts               | 013–018                                                           | N43, N44, N45; N67                                                                             |
| [N47](publication-source-refactor/N47-histograms-crossfiltering.md)    | Histograms, brushing and crossfiltering             | 019–024                                                           | N43, N44, N46; N14 visual gate before touching 022–024 transition logic                        |
| [N48](publication-source-refactor/N48-bar-chart-families.md)           | Ranked, grouped, stacked and normalized bars        | 026–029, 042–043; horizontal variants from N35–N37                | N43, N44; coordinate N34 palette first; N48 before N35–N37 where not already landed            |
| [N49](publication-source-refactor/N49-time-series.md)                  | Line, area and quantized tooltip modules            | 030–032, 041                                                      | N43, N44, N45; N34 palette before overlapping edits                                            |
| [N50](publication-source-refactor/N50-geography.md)                    | Geographic projection and map layers                | 033–034, 040                                                      | N43, N44; coordinate N47 histogram contract and N38 replacement                                |
| [N51](publication-source-refactor/N51-networks-hierarchies.md)         | Networks and hierarchy layouts                      | 035–037, 044–045                                                  | Ready after #118, #120 and #121                                                                |
| [N52](publication-source-refactor/N52-multidimensional-exploration.md) | Multidimensional models and interactive exploration | 038–039                                                           | N43, N47; N41/N42 before overlapping edits (or explicitly serialize and preserve their scopes) |

## Manual-review coordination (N53–N66)

The [December 5 manual review](DEC05_MANUAL_COURSE_REVIEW.md) adds visual/interaction feature changes, separately from behavior-preserving publication refactoring. Use these additional execution gates (also encoded in the engineering DAG):

| Refactor | Additional coordination                                                     |
| -------- | --------------------------------------------------------------------------- |
| N46      | After N53 (016) and N54 (018)                                               |
| N47      | After N56 (019) and N57 (024 layout only); N14 still gates transition logic |
| N48      | After N55 (042) and N59 (043)                                               |
| N49      | After N58 (032)                                                             |
| N50      | After N60 (033) and N61 (034)                                               |
| N51      | Remains ready; N62 (036), N63 (037), N64 (045) follow it                    |
| N52      | After N65 (038) and N66 (039), in addition to existing N41/N42/N47          |

Feature PRs inherit N43 standards and must not increase existing path budgets. Later refactors preserve accepted feature behavior, including grayscale, title/menu/legend layout and live brush semantics. If a conflicting refactor starts first, serialize and reconcile the affected edge; do not make stacked branches or broaden a refactor into a visual redesign. N44/N51 and N17 remain eligible; no registration/data holds change.

## Scheduling with the existing wave

- N43 establishes tooling/naming first. All PRs branch from fresh main; no stacked branches. N44–N47 form the foundations/interaction sequence. N48 and N49 wait for N34 palette changes, N49 also follows the tooltip conventions. N35–N37 inherit N48's bar architecture where possible; do not change N17's 046 reservation or the N25–N29 / N38 / N35–N37 registration sequencing. New examples must meet N43 conventions once merged.
- N14 remains maintainer-only: no changes to 022–024 transition logic before its visual check. N47 may prepare other examples offline but must not bypass that gate. N50 alone owns 040 (including its histogram), with N47's contract as guidance; serialize with N38, without making N38 rights clearance a prerequisite for refactoring current 040. If the replacement lands later, N38 inherits the conventions. N39/N40 and N41/N42 must not overlap their respective refactor families; prefer feature-first (N51/N52), and preserve all original acceptance. N17 can proceed after N39 according to existing registration order; if 046 exists at N51 review it for equivalent patterns. For any reversed order, explicitly reconcile DAG and ensure the later PR uses the extracted modules.
- N30–N33 independent reviews, data holds, N38 source rights gate, N14, and existing lesson/video milestones remain unchanged. No additional registration slots or curriculum nodes: still 45 registered / 38 planned / 83 canonical lessons at baseline, with three prospective horizontal lessons from #116. Track engineering separately from recordings and publication.

## Integrated audit baseline after #128

The audit covers 310 files. The baseline contains 223 over-budget paths. Seven existing budgets changed when the independently developed feature branches were integrated. Use the merged measurements below as the starting point for reductions.

| Owning scope | File                                | Line / column budget |
| ------------ | ----------------------------------- | -------------------- |
| N49          | MultiLineChart.tsx                  | 87 / 186             |
| N49          | StackedAreaAndStreamgraph.tsx       | 88 / 234             |
| N49          | QuantizedVoronoiTooltip.tsx         | 114 / 202            |
| N51          | ForceDirectedNetwork.tsx            | 84 / 163             |
| N51          | TreeOfWorldCountries.tsx            | 117 / 160            |
| N52          | ScatterplotMatrix.tsx               | 106 / 264            |
| N52          | ParallelCoordinatesWithBrushing.tsx | 121 / 341            |

Combined [main validation and deployment](https://github.com/vizhub-studio/constructing-visualizations/actions/runs/47571212511) passed. N14 retains browser gesture verification and the 022–024 transition check. Physical inspection of the print proof remains outstanding.

## Common implementation acceptance

- Read AGENTS.md, coding style guide and example-creation skill; inventory all matching files in the owned family and update local copies consistently. No forced abstraction in deliberately simple examples. Preserve public exports, layer order, selectors, meaningful accessibility, data manifests, data semantics, interaction state and timing unless a separately approved feature PR changes them.
- Measure physical lines and printable width after Prettier; record complete-file listing candidates and all unresolved exceptions. Use a shrinking baseline rather than disable validation. Confirm newly extracted modules are included by vizhub:package and validate/compare packages where applicable. Do not label live source as saved export evidence.
- Run npm run validate:examples (includes unit tests), npm run lint, npm run build, formatting and N43 readability check; use existing browser specs or extend N14 verification backlog, compare before/after at fixed viewports and interaction states. Add focused pure-function/fixture tests, and update identity tests when shared local modules move. Required CI must pass before merge. Explicitly report unexecuted local/browser checks, no invented results.
- Reconcile this board and the engineering DAG after each merge; preserve prior milestones and distinguish merged/verified/recorded/published. No shared index or curriculum edits except genuine separately scoped registration work.

## Downstream publication handoff (separate repository/work)

Once upstream changes merge and are reviewed, pin the accepted course commit, package and reimport the 42 approved book examples into VizHub, save new revisions (recover 033/034 by new authoritative revision), verify exact saved ZIP contents and dataset/runtime parity, update private export locks, and replace excerpt entries with complete files. Render code and matching scenario screenshots from the same approved revision. Identical files need not be reprinted every time; reference their previous complete listing. No firstLine/lastLine truncation, no fabricated historical provenance. The private strict validator/build remains a downstream acceptance gate. 040/042/043 are included here for upstream consistency but not added to the current book selection.
