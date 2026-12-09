# Initial whole-file inventory

Snapshot `ab47d019`. Audited 310 source files in 45 examples. The initial baseline records 223 paths exceeding at least one budget. The validator emits the measurements for every individual file, including those already within budget.

| Example                                   | Owning scope | Files | Over budget | Longest file (lines) | Widest line (columns) |
| ----------------------------------------- | ------------ | ----: | ----------: | -------------------: | --------------------: |
| 001-pseudo-scatter-plot                   | N44          |     1 |           0 |                   12 |                    48 |
| 002-pseudo-bar-chart                      | N44          |     1 |           0 |                   10 |                    60 |
| 003-pseudo-line-chart                     | N44          |     1 |           0 |                   19 |                    35 |
| 004-responding-to-resize                  | N44          |     1 |           1 |                   32 |                    99 |
| 005-responsive-pseudo-scatter-plot        | N44          |     2 |           1 |                   55 |                    92 |
| 006-loading-and-summarizing-data          | N44          |     5 |           3 |                   46 |                    86 |
| 007-scatterplot-basic                     | N44          |     5 |           2 |                   47 |                    94 |
| 008-scatter-plot                          | N44          |     7 |           4 |                  110 |                    99 |
| 009-clickable-circles                     | N44          |     3 |           2 |                   58 |                    87 |
| 010-hovering                              | N45          |     6 |           3 |                   80 |                    91 |
| 011-tooltips                              | N45          |    14 |          10 |                  104 |                   113 |
| 012-vanilla-tooltips                      | N45          |    14 |          10 |                  104 |                    99 |
| 013-interactive-color-legend              | N46          |    14 |          10 |                   88 |                   133 |
| 014-scatter-plot-with-menus               | N46          |    12 |           7 |                   83 |                   127 |
| 015-scatter-plot-explorer                 | N46          |    24 |          17 |                   80 |                   147 |
| 016-species-bar-chart                     | N46          |    14 |           8 |                   84 |                    99 |
| 017-scatter-plot-and-bar-chart            | N46          |    23 |          16 |                  127 |                   124 |
| 018-brush-scatter-to-bars                 | N46          |    27 |          22 |                  173 |                   180 |
| 019-single-histogram                      | N47          |    14 |          12 |                  117 |                   100 |
| 020-basic-histogram                       | N47          |     4 |           2 |                  110 |                   119 |
| 021-small-multiples-histograms            | N47          |     5 |           4 |                  100 |                   113 |
| 022-histogram-with-brushing               | N47          |     9 |           8 |                  119 |                   198 |
| 023-crossfiltered-histograms              | N47          |     9 |           8 |                  119 |                   215 |
| 024-crossfiltering-records-table          | N47          |     9 |           8 |                  119 |                   487 |
| 025-labeled-marks-and-channels            | N44          |     2 |           1 |                   50 |                   126 |
| 026-ranked-population-bar-chart           | N48          |     3 |           2 |                   71 |                   204 |
| 027-grouped-bar-chart                     | N48          |     4 |           3 |                   86 |                   196 |
| 028-stacked-bar-chart                     | N48          |     4 |           3 |                   88 |                   196 |
| 029-normalized-stacked-bar-chart          | N48          |     4 |           3 |                   89 |                   211 |
| 030-simple-line-chart                     | N49          |     3 |           2 |                   78 |                   199 |
| 031-multi-line-chart                      | N49          |     4 |           3 |                   86 |                   186 |
| 032-stacked-area-and-streamgraph          | N49          |     3 |           2 |                   86 |                   234 |
| 033-simple-county-map                     | N50          |     4 |           3 |                   33 |                   217 |
| 034-county-choropleth                     | N50          |     5 |           4 |                   59 |                   217 |
| 035-force-directed-network                | N51          |     5 |           4 |                   61 |                   163 |
| 036-tree-of-world-countries               | N51          |     3 |           2 |                  118 |                   120 |
| 037-treemap                               | N51          |     4 |           3 |                  111 |                   148 |
| 038-scatterplot-matrix                    | N52          |     4 |           3 |                  140 |                   264 |
| 039-parallel-coordinates-with-brushing    | N52          |     4 |           3 |                  115 |                   341 |
| 040-coordinated-map-time-histogram        | N50          |     7 |           6 |                   56 |                   217 |
| 041-quantized-voronoi-tooltip             | N49          |     6 |           5 |                  113 |                   202 |
| 042-ranked-languages-by-census-population | N48          |     4 |           3 |                   86 |                   190 |
| 043-language-population-grouped-bars      | N48          |     5 |           4 |                  103 |                   155 |
| 044-dendrogram                            | N51          |     4 |           3 |                   75 |                   142 |
| 045-circle-packing                        | N51          |     4 |           3 |                  111 |                   195 |
