# December 5 manual course review — N53–N66

Baseline: [main 722d9c7b](https://github.com/vizhub-studio/constructing-visualizations/commit/722d9c7b0125b1cec5eacd466a648cf33d34970a) after #129. At inspection there were no open PRs. All 14 targets already existed; reported symptoms were maintainer manual feedback, not independently reproduced browser results. These were separate implementation PRs, not new lessons. Examples are named by title; the scope files keep their N labels.

Status at main `ed563c7` (2026-12-12): **eleven of the fourteen scopes are merged** (N53–N61, N65, N66, in #131–#141). N62, N63 and N64 have no merged pull request under those labels; #187 (N51 follow-up) and #192 (C05, treemap and circle packing simplification) touched Treemap and Circle Packing. Confirm whether each is closed, absorbed or open.

## Scope board

| Scope | Example | Deliverable | Status |
| ----- | ------- | ----------- | ------ |
| [N53](manual-review-2026-12-05/N53-species-bars-black.md) | Species Bar Chart | Remove redundant color | Merged, #131 |
| [N54](manual-review-2026-12-05/N54-brush-overlay-grayscale.md) | Brush Scatter to Bars | Grayscale brush | Merged, #132 |
| [N55](manual-review-2026-12-05/N55-ranked-languages-title-axes.md) | Ranked Languages by Census Population | Simple title and axis labels | Merged, #136 |
| [N56](manual-review-2026-12-05/N56-interactive-histogram-hover.md) | Interactive Histogram | Gray to black hover | Merged, #133 |
| [N57](manual-review-2026-12-05/N57-records-table-stable-layout.md) | Matching Records Table | Fixed two-thirds / one-third layout | Merged, #135 |
| [N58](manual-review-2026-12-05/N58-streamgraph-interactive-legend.md) | Stacked Area and Streamgraph | Allocated interactive color legend | Merged, #139 |
| [N59](manual-review-2026-12-05/N59-grouped-language-explorer-menus.md) | Language Population Grouped Bars | Explorer menus and x label | Merged, #137 |
| [N60](manual-review-2026-12-05/N60-county-hover.md) | Simple County Map | Neutral hover | Merged, #134 |
| [N61](manual-review-2026-12-05/N61-county-choropleth-legend-title.md) | County Choropleth | Centered top legend and title | Merged, #138 |
| [N62](manual-review-2026-12-05/N62-world-tree-layout-menus.md) | Tree of World Countries | Explorer menus and four layout combinations | Not found under this label |
| [N63](manual-review-2026-12-05/N63-treemap-tight-padding.md) | Treemap | Reduce padding and remove footer | Not found under this label |
| [N64](manual-review-2026-12-05/N64-circle-packing-label-halo.md) | Circle Packing | Translucent white text outline | Not found under this label |
| [N65](manual-review-2026-12-05/N65-scatterplot-matrix-performance-layout.md) | Scatterplot Matrix | Fast brushing and centered full-size layout | Merged, #140 |
| [N66](manual-review-2026-12-05/N66-parallel-coordinates-light-brush.md) | Parallel Coordinates with Brushing | Light mode and reliable crossfiltering | Merged, #141 |

## Execution notes (as scheduled on December 5)

- Feature-first for the overlapping refactor families: N53/N54 before N46; N56/N57 before N47; N55/N59 before N48; N58 before N49; N60/N61 before N50; N65/N66 before N52. All of those feature scopes merged on December 6 (#131 to #141) and the refactors that followed them preserved their behavior (see [PUBLICATION_SOURCE_REFACTOR.md](PUBLICATION_SOURCE_REFACTOR.md)).
- N14 remains the gate for transition changes in Histogram with Brushing, Crossfiltered Histograms and Matching Records Table, not a prerequisite for layout-only changes to Matching Records Table.
- N40/N41/N42 were not reopened: N62/N65/N66 are follow-up refinements. N34 categorical mapping stays where it encodes data; Species Bar Chart removes redundant color while Scatter Plot and Bar Chart and Brush Scatter to Bars keep theirs.
- The Interactive Color Legend is categorical; County Choropleth adapts its presentation to a quantitative scale, not by converting income to arbitrary categories. Visible redundant prose is removed while source credit and essential data limitations stay in metadata, docs and accessible context. Scatter Plot's title and Scatter Plot Explorer's menu and layout patterns are applied through local copies, not cross-example imports.
- No new registry slots; no stacked branches. These scopes did not change the canonical lesson counts.

See the [engineering status](UNIFIED_COURSE_EXAMPLE_DAG.md#engineering-scope-status), the [wave plan](POST_CLEANUP_PR_WAVE.md) and the [publication refactor board](PUBLICATION_SOURCE_REFACTOR.md).
