# Example quality audit (CQ01–CQ06)

December 10, 2026 — PR #175. Base: 837561f4a03cab142f66b9a6e4cc136f94804001.

- All 51 registered entry components reviewed; the initial code review also
  inspected selected rendering helpers, data hooks and validators.
- Git tree inventory at c99e5f5: 615 TS/TSX files, 369 distinct blobs; no local
  CSS files. Forty-four copies of useDimensions are byte-identical; nineteen
  Penguin loaders and parsers are byte-identical. Retain this duplication for
  standalone export. Reviewed the distinct dataset hooks, representative
  interaction lifecycle modules, CSS search results and the largest files.
- The new unit test scans all registered TS/TSX files and CSS for objective
  ownership/cleanup risks and reports static style candidates. Existing lint,
  manifest, import isolation, unit, and readability gates stay enabled.

| Workstream | Changes and evidence                                                                                                                                          |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| CQ01       | 034 measurement deadlock; 020 narrow histogram geometry; invalid layers in 005/007/009, 022–024, 027–029, 037/038/045.                                        |
| CQ02       | Extract brush installation and synchronization; interrupt stale marks; cancel matrix scheduler/listeners; discard stale throttle work.                        |
| CQ03       | Dedicated groups in 005/007/009, React text in 006; remove accidental nested SVG in 027.                                                                      |
| CQ04       | 039 static SVG styles; 012/015 static tooltip layout moved to utilities, preserving dynamic coordinates.                                                      |
| CQ05       | Smaller 020, 022–024, 038, 041–043; preserve source rows/columns in 027–029. Baseline shrinks as measured.                                                    |
| CQ06       | Fix scale test loader; preserve histogram parity and colors; full-directory structural test; registry-wide browser specs and specific responsive regressions. |

## Validation and limits

A required CI run passed at c99e5f5 before the final dataset and quality-check
commit. The PR head must pass again. Browser specs are authored but cannot be
claimed run: the existing maintainer Playwright dependency/lockfile/workflow
setup in COURSE_CI.md is still outstanding. No local checkout or browser was
available. The review is not a claim that every distinct helper has undergone
manual semantic or visual inspection. The remaining source-budget exceptions
retain the existing N43–N52 publication scopes; do not mark them done merely
because this pass lowers some budgets. No data files, teaching order, IDs or
intended visual encodings are changed.

## Reconciliation against current main

Main f377570f7bca4fcc0c20d9db2a41a8a727ba99b8 independently completed N47's 019–024
histogram-family decomposition. Retain its publication-sized modules,
accessibility roles, shared-family parity tests and source-budget reductions.
PR #175's alternative 020 and 022–024 helper modules are superseded rather
than duplicated. Carry forward 020's nonnegative bar widths and minimum
plot dimensions into main's renderMarks/useScales, and conditionally mount
main's HistogramPlot in 022–024 so invalid dimensions remove stale layers
and execute existing transition/brush cleanup. Preserve animation timing,
interval state, all other independent changes, and the browser regression
specs. Re-run required CI for the reconciled head; browser execution remains
subject to the existing maintainer runner setup.
