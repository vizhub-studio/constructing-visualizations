# N47 — Histograms, brushing and crossfiltering

**Status:** planned; no implementation or validation credit. **Target:** fresh main, non-stacked PR. **Ownership:** 019–024. **Predecessors / coordination:** N43, N44, N46; N14 visual gate before touching 022–024 transition logic.

Part of the [publication source refactor](../PUBLICATION_SOURCE_REFACTOR.md) and [engineering execution DAG](../UNIFIED_COURSE_EXAMPLE_DAG.md#engineering-execution-dag).

## Scope

Targets: 019 SingleHistogram.tsx (104), config.ts, renderBars.ts; 020 BasicHistogram.tsx (110); 021 Histogram.tsx (97) and SmallMultiplesHistograms.tsx; 022–024 Histogram.tsx (119 in 022; shared implementation).

- Extract bins, useHistogramScales, marks/axes/labels, brush installation and synchronization, and transition lifecycle at meaningful boundaries. Basic 020 must remain static and understandable; do not backport interaction or animation to early lessons.
- Keep 022–024 identical local copies of all shared histogram implementation modules and update identity tests to cover the extracted family. Keep baseline/selected thresholds, full-data domains, N22 black/gray colors, stable keys, motion preferences and cleanup; never alter transition code before N14 verifies it.
- Split crossfilter state/predicates and records table rendering only where useful; preserve table row identity and self-contained examples.
- 040 is a related pattern but is wholly owned by N50; transfer the agreed histogram/brush contracts to that scope rather than edit its directory here.

## Tests and acceptance

Tests for bin boundaries, stable full-data domains, empty and missing values, interval inversion, programmatic brush event guards, resize, multi-filter intersection, row count/table parity, transitions under reduced motion and cleanup; N14 browser evidence required before modifying transition logic. Preserve existing identity checks and test extracted module equality.

Apply the shared acceptance contract in the milestone index: formatted complete files, no cross-example imports, source and behavior parity, no new readability violations, existing required CI green, explicit visual verification or recorded debt. Report file-level before/after measurements and complete-file listing candidates. Preserve all previous feature/data gates; no manuscript changes in this PR.
