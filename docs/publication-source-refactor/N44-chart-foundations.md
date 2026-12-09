# N44 — Foundational chart composition

**Status:** planned; no implementation or validation credit. **Target:** fresh main, non-stacked PR. **Ownership:** 001–009, 025. **Predecessors / coordination:** N43.

Part of the [publication source refactor](../PUBLICATION_SOURCE_REFACTOR.md) and [engineering execution DAG](../UNIFIED_COURSE_EXAMPLE_DAG.md#engineering-execution-dag).

## Scope

Focus on 008-scatter-plot/ScatterPlot.tsx (110 lines at prior source audit), 005 ResponsivePseudoScatterPlot, 007 ScatterplotBasic, 009 ClickableCircles and 025 LabeledMarksAndChannels. Inspect 001–004 and 006 for matching responsibilities, but retain intentionally elementary files intact.

- Extract local Marks.tsx, Axes.tsx, Labels.tsx and existing renderMarks/renderAxes helpers where 008 benefits; split configuration/accessors, scale derivation and valid-row filtering into coherent modules. Keep SVG layer order, dimensions, margins, labels and missing measurement behavior.
- Apply equivalent local data/config/scale patterns to 005/007/009; retain 004 as the explicit ResizeObserver lesson (intentional teaching exception if needed), and 006's small loader/summary/render modules. For 025 isolate channel configuration and panel/mark rendering where appropriate, preserving N20 HCL and geometry.
- Keep named entry exports, index, dataset paths and local useDimensions copies. No early introduction of menus, hover or complex shared providers.

## Tests and acceptance

Compare mark geometry and counts at fixed viewports; verify dimensions, missing rows, click persistence, all eight channel panels, HCL and N20 size invariants; test pure scale/filter helpers and packaging.

Apply the shared acceptance contract in the milestone index: formatted complete files, no cross-example imports, source and behavior parity, no new readability violations, existing required CI green, explicit visual verification or recorded debt. Report file-level before/after measurements and complete-file listing candidates. Preserve all previous feature/data gates; no manuscript changes in this PR.
