# December 5 manual course review — N53–N66

Baseline: [main 722d9c7b](https://github.com/vizhub-studio/constructing-visualizations/commit/722d9c7b0125b1cec5eacd466a648cf33d34970a) after #129. At inspection there were no open PRs. All 14 targets already exist; reported symptoms are maintainer manual feedback, not independently reproduced browser results. These are separate implementation PRs, not new lessons; leave 45 registered / 38 planned / 83 canonical unchanged.

## Scope board

| Scope                                                                        | Example | Deliverable                                                     | Ordering                                       |
| ---------------------------------------------------------------------------- | ------- | --------------------------------------------------------------- | ---------------------------------------------- |
| [N53](manual-review-2026-12-05/N53-species-bars-black.md)                    | 016     | Species bars: remove redundant color                            | N46 follows                                    |
| [N54](manual-review-2026-12-05/N54-brush-overlay-grayscale.md)               | 018     | Scatter-to-bars grayscale brush                                 | N46 follows                                    |
| [N55](manual-review-2026-12-05/N55-ranked-languages-title-axes.md)           | 042     | Ranked languages: simple title and axis labels                  | N48 follows                                    |
| [N56](manual-review-2026-12-05/N56-interactive-histogram-hover.md)           | 019     | Interactive histogram: gray to black hover                      | N47 follows                                    |
| [N57](manual-review-2026-12-05/N57-records-table-stable-layout.md)           | 024     | Records table: fixed two-thirds / one-third layout              | N47 follows; N14 gates transition changes only |
| [N58](manual-review-2026-12-05/N58-streamgraph-interactive-legend.md)        | 032     | Streamgraph: allocated interactive color legend                 | N49 follows                                    |
| [N59](manual-review-2026-12-05/N59-grouped-language-explorer-menus.md)       | 043     | Grouped languages: explorer menus and x label                   | N48 follows                                    |
| [N60](manual-review-2026-12-05/N60-county-hover.md)                          | 033     | Simple county map: neutral hover                                | N50 follows                                    |
| [N61](manual-review-2026-12-05/N61-county-choropleth-legend-title.md)        | 034     | County choropleth: centered top legend and title                | N50 follows                                    |
| [N62](manual-review-2026-12-05/N62-world-tree-layout-menus.md)               | 036     | World tree: explorer menus and four layout combinations         | After N51                                      |
| [N63](manual-review-2026-12-05/N63-treemap-tight-padding.md)                 | 037     | Treemap: reduce padding and remove footer                       | After N51                                      |
| [N64](manual-review-2026-12-05/N64-circle-packing-label-halo.md)             | 045     | Circle packing: translucent white text outline                  | After N51                                      |
| [N65](manual-review-2026-12-05/N65-scatterplot-matrix-performance-layout.md) | 038     | Scatterplot matrix: fast brushing and centered full-size layout | N52 follows                                    |
| [N66](manual-review-2026-12-05/N66-parallel-coordinates-light-brush.md)      | 039     | Parallel coordinates: light mode and reliable crossfiltering    | N52 follows                                    |

## Execution and ownership

- Eleven scopes (N53–N61, N65–N66) are independently eligible from main; N62–N64 wait for already-ready N51 so that hierarchy publication work remains the priority and does not collide. Existing N44 and N17 remain eligible. No new registry slots; no stacked branches. All feature scopes are example-local and do not edit the common planning files until reconciliation.
- Feature-first for the remaining overlapping families: N53/N54 before N46; N56/N57 before N47; N55/N59 before N48; N58 before N49; N60/N61 before N50; N65/N66 before N52. If an overlapping refactor already opens/lands, serialize and invert only the corresponding edge in a reconciliation; preserve both contracts. Read reference examples from fresh main and copy their components locally. N14 remains the gate for 022–024 transition changes, not a prerequisite for 024 layout-only changes; if the fix requires transition changes, defer that part. No claim of browser gate completion.
- N40/N41/N42 remain merged, not reopened: N62/N65/N66 are follow-up refinements. N34 categorical mapping stays where it encodes data; 016 removes redundant color while 017/018 keep theirs. N17 and all future lesson registration/data holds are unchanged.
- The 013 legend is categorical; 034 must adapt its presentation to a quantitative scale, not convert income to arbitrary categories. Remove visible redundant prose while preserving source credit and essential data limitations in metadata/docs and accessible context. Apply 008 title and 015 menu/layout patterns through local copies, not cross-example imports.

See [engineering DAG](UNIFIED_COURSE_EXAMPLE_DAG.md#engineering-execution-dag), [active wave](POST_CLEANUP_PR_WAVE.md), and [publication refactor board](PUBLICATION_SOURCE_REFACTOR.md). No runtime changes or validation claims in this planning PR.
