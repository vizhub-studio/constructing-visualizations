# N49 — Line, area and quantized tooltip modules

**Status:** planned; no implementation or validation credit. **Target:** fresh main, non-stacked PR. **Ownership:** 030–032, 041. **Predecessors / coordination:** N43, N44, N45; N34 palette before overlapping edits.

Part of the [publication source refactor](../PUBLICATION_SOURCE_REFACTOR.md) and [engineering execution DAG](../UNIFIED_COURSE_EXAMPLE_DAG.md#engineering-execution-dag).

## Scope

Targets: 030 SimpleLineChart.tsx (78), 031 MultiLineChart.tsx (86), 032 StackedAreaAndStreamgraph.tsx (86), 041 QuantizedVoronoiTooltip.tsx (113).

- Extract local date/series descriptors, useTimeSeries/useScales where warranted, Lines/renderLines or Areas/renderAreas, Axes/renderAxes, Labels/config. Align 031 and 041 line/legend organization, retain 030 simple black line and 032 stacking/stream offset logic.
- In 041 separate grid lookup, pointer state, exact/quantized overlay and tooltip rendering, and V-key behavior; retain grid.ts/renderOverlay.ts as full modules where suitable. Preserve N23 exact borders and grid tints, focus exclusion, active series and cell-size semantics.
- Preserve UTC parsing, missing-value line gaps, domains, sorting, N34 color changes, legend hover/focus and existing dataset source/credit; no feature additions.

## Tests and acceptance

Unit tests for dates, finite values and gaps, common domains, stack extent/offset, quantized sample equality and legend selection; browser tests for V toggle, pointer/tooltip, cell-size changes, resize and stack mode. Compare render outputs and package.

Apply the shared acceptance contract in the milestone index: formatted complete files, no cross-example imports, source and behavior parity, no new readability violations, existing required CI green, explicit visual verification or recorded debt. Report file-level before/after measurements and complete-file listing candidates. Preserve all previous feature/data gates; no manuscript changes in this PR.
