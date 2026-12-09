# N52 — Multidimensional models and interactive exploration

**Status:** planned; no implementation or validation credit. **Target:** fresh main, non-stacked PR. **Ownership:** 038–039. **Predecessors / coordination:** N43, N47; N41/N42 before overlapping edits (or explicitly serialize and preserve their scopes).

Part of the [publication source refactor](../PUBLICATION_SOURCE_REFACTOR.md) and [engineering execution DAG](../UNIFIED_COURSE_EXAMPLE_DAG.md#engineering-execution-dag).

## Scope

Targets: 038 ScatterplotMatrix.tsx (68), countyIndicators.ts (140); 039 ParallelCoordinatesWithBrushing.tsx (115), openRouterModels.ts (111).

- 038 extract county parsing, FIPS join/diagnostics, field descriptors/domain, matrixCells, matrix scales and renderCells; retain county data semantics, shared per-field domains, diagonal summaries, identity-based linked brushing from N41, clear and resize.
- 039 extract parseModelRow, axes, prepareModels, axisScale, matchesFilters, renderLines/renderAxes, useAxisBrushes. Keep shared price domain, context scale and eligibility/free/negative/missing semantics. Preserve N42 dark surface, live AND filtering, data-space intervals, guarded brush moves, keyed interrupted transitions and reduced motion.
- Reuse N47 data-space brush conventions locally without forcing identical interfaces for 1D horizontal, 2D matrix and nonlinear vertical axes. Keep source disclosures, count/readouts and accessible controls.

## Tests and acceptance

Tests for invalid/duplicate/unmatched FIPS, missing fields, domains, stable selected IDs across cells, brush switch/clear/resize, price conversion/eligibility, nonlinear inverse, simultaneous filters, live updates, interrupted transitions and cleanup; browser parity with N41/N42 behavior and packaging.

Apply the shared acceptance contract in the milestone index: formatted complete files, no cross-example imports, source and behavior parity, no new readability violations, existing required CI green, explicit visual verification or recorded debt. Report file-level before/after measurements and complete-file listing candidates. Preserve all previous feature/data gates; no manuscript changes in this PR.
