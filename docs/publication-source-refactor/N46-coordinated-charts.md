# N46 — Legends, menus and coordinated charts

**Status:** planned; no implementation or validation credit. **Target:** fresh main, non-stacked PR. **Ownership:** 013–018. **Predecessors / coordination:** N43, N44, N45.

Part of the [publication source refactor](../PUBLICATION_SOURCE_REFACTOR.md) and [engineering execution DAG](../UNIFIED_COURSE_EXAMPLE_DAG.md#engineering-execution-dag).

## Scope

Targets: 013 InteractiveColorLegend.tsx (75), 014 ScatterPlotWithMenus.tsx (83), 015 Explorer.tsx (78), 016 SpeciesBarChart.tsx (82), 017 ScatterPlotAndBarChart.tsx (67), 018 BrushScatterToBars.tsx (100), ScatterPlot.tsx (107), SpeciesBarChart.tsx (103), config.ts (173); audit other render/config modules including 015 renderVoronoiOverlay.ts and 018 renderBrushOverlay.ts/renderBars.ts.
- Split oversized config by actual responsibilities: visual constants, columns/accessors, measures, brushPredicate, transitions, types if independently justified. Propagate corresponding splits through 013–019 (019 owned by N47).
- Keep parent state and Context boundaries introduced in 015; extract controls/header, chart composition, valid-data and scale helpers, marks/axes/labels, tooltip content and legend layout. Preserve deliberate incremental differences between simple and coordinated examples.
- Extract data-space brush lifecycle and predicates in 018; retain throttling, reset on encoding changes, stable domains, total vs selected aggregation, transition timing and cleanup. Do not change the renderer's selection semantics.
- Align duplicated components and signatures between 017 and 018 without cross-example imports.

## Tests and acceptance

Verify menu selections, aggregation measures, color domains, hover, tooltip, two coordinated views, rectangle inversion, filtered bar counts, clearing/reset, throttle cleanup, resize and rapid interactions; retain all existing tests and add parity fixtures.

Apply the shared acceptance contract in the milestone index: formatted complete files, no cross-example imports, source and behavior parity, no new readability violations, existing required CI green, explicit visual verification or recorded debt. Report file-level before/after measurements and complete-file listing candidates. Preserve all previous feature/data gates; no manuscript changes in this PR.
