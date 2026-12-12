# Chapter 12 upstream readiness

Base: course main `548da5d3aa986b5a01d99d1bb70a11abb94635d0`.
The course PR does not change the book, capture figures, or publish examples.

## C12-01: recovery audit

The merged-PR search for targets other than main returned #186, #189,
and #190. #200 already recovered #189 and #190, including 055 and
056, their registry entries and their tests. Main contains the intended
052 simplification from #186 (map and histogram, no extra controls).

The recovery branch, 055 and 056 feature branches, the 054 choropleth
and throttling branches, and 047–049 review branches compare behind
main with no unique changed files. The 054 original feature branch has
one ahead commit but no changed files. The two 052 branches are
diverged, with historical files also present or superseded on main;
do not merge them wholesale. No new recovery was justified by this targeted audit.

### Historical branch ancestry

Compared all 201 pre-existing non-main branch heads against the base:
175 have no ahead commits, 26 have ahead commits (one of those has no
unique changed files). The new C12 branch is excluded.

Twenty divergent branches correspond to merged PRs: cleanup Q1–Q13
(#58–70), curriculum renumbering (#172), composition (#182), migrant
dataset and map (#183–184, #186), RIAA (#185), and 054 (#188).
The three non-main PRs were reconciled above. Do not replay old commits
over newer source.

The other six branch heads were inspected individually:

| Branch | Decision |
| --- | --- |
| `course/dec-10-book-review` | Typography experiment; current source uses the standardized tick sizes and extracted plot modules. No wholesale replay. |
| `crossfilter-stepladder-docs` | GitHub Pages base-path change already in main's Vite config. |
| `copilot/nasa-exoplanets-data-visualization` | Unmerged historical example 016 proposal; conflicts with the current 016 Species Bar Chart registry. Not a Chapter 12 recovery. |
| `copilot/nasa-exoplanets-scatter-plot` | Alternate unmerged 016 proposal; same registry conflict. |
| `feat/dataset-pew-global-religious-futures` (#54) | Closed unmerged, blocked on authorized source and redistribution verification. Do not recover automatically. |
| `docs/course-completion-five-video-waves-20261119` (#51) | Closed unmerged historical planning proposal, not missing course code. |

No additional genuinely missing Chapter 12 implementation was found.
The audit establishes branch ancestry and PR disposition, not semantic
equivalence of every file on every old branch.

## C12-02–08: source contract

- 054: finite, empty, and constant data handling; nondegenerate
  histogram domains; D3-derived quantize thresholds; preserve the
  current map tint, stroke removal, and palette choices. Brush updates now
  coalesce to the latest interval with requestAnimationFrame; release flushes
  immediately and cleanup cancels pending work. See the animation-frame
  throttling diagram in the course gallery.
- 047: separate the mechanism scales from display rows; document the
  difference between quantitative, ordinal and centered scales.
- 048: distinguish scheme families and discrete/continuous palettes;
  use a responsive layout and independent palette sampling module.
- 049: palette and redundant shapes are independent controls. The
  simulation still uses the original Machado matrices.
- 055: identify the median, extend the diverging domain if necessary
  to contain it, use actual quantile thresholds in the legend, omit
  empty tied intervals, distinguish empty/error/loading states.
- 056: preserve HSL lightness (not HCL); retain a readable minimum
  scrollable plot size; test renderer geometry and value order.
- Keep source modules self-contained and remove the obsolete 047
  readability exception. No readability limits or CI checks relaxed.

## C12-09: downstream source migration inventory

For the next book export, pin the course ref to a single merged SHA.
Do not revert these upstream changes to match old listings.

| Upstream area | Migration notes |
| --- | --- |
| #199, 022–024 | Keyed histogram joins; `renderMarks`, `renderOptions`, `useBinLayers`, `exitAndSnap`, clear controls and panel composition. Keep the shared copies synchronized. |
| #199, 026–029 | Selection-based renderers and composition marks; updated axes and model modules. |
| #204, 024 | Record formatting extracted into `formatCell.ts`; table rendering changes. |
| #204, 035/046 | Attribution moved to `NetworkCredit.tsx`. |
| #204, 037/045 | Extracted or reflowed hierarchy models. |
| #204, 038 | `brushCoordinates.ts`, `installCellBrush.ts`, `matrixSummary.ts`, `renderCellFrame.ts`, `renderCellPoints.ts`, `useMatrixModel.ts` support the matrix and brushing. |
| #204, 052 | `projectMap.ts` owns projection; `renderMap.ts` owns keyed point rendering and re-exports projection. `IncidentMapSvg.tsx` owns the SVG; `dateBrushRange.ts` owns rounding. `useTimeBrush.ts` installs and synchronizes the brush. |
| C12, 047 | `scales.ts` defines the scales; `rows.ts` defines display rows. |
| C12, 048 | `paletteSwatches.ts` provides palette and ramp helpers. |
| C12, 055 | `incomeValues.ts` and `quantileLegend.ts` hold testable domain and legend logic. |

052 date filtering remains a half-open interval; its monthly histogram
is the full timeline. The removed date inputs were its keyboard
alternative; restoring that interaction or designing keyboard brush
controls is a separate accessibility decision, not a silent reversal
of the map-and-histogram-only design.

## C12-10: curriculum

Retain teaching order 054, 047, 048, 049, 055, 056. Registry and
curriculum already agree; the DAG now marks V101–V103 as source merged
and aligns V101 prerequisites with the registry. All six remain
unpublished in the VizHub registry; source presence is not publication.

## Validation

GitHub MCP source reads and incremental commits only. No checkout,
local builds, unit test execution, screenshots, book changes, or
publication. New unit tests are intended for normal CI; verify the
existing example, curriculum, lint, build, packaging, registry and
source-readability checks. Browser-only interaction, visual legibility,
screen captures and downstream source-map/listing changes are deferred.
