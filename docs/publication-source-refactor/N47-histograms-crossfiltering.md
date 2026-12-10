# N47 — Histograms, brushing and crossfiltering

**Status:** source refactor merged in [#176](https://github.com/vizhub-studio/constructing-visualizations/pull/176) (`f377570`); CV-H01 residual correctness and regression coverage proposed; runtime/publication verification remains outstanding. **Target:** fresh main, non-stacked PR. **Ownership:** 019–024. **Predecessors / coordination:** N43, N44, N46; N14 visual gate before touching 022–024 transition logic.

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

## December 10 residual correctness (CV-H01)

N47 already extracted histogram modules, corrected interactive SVG roles,
and standardized the small-multiple breakpoint. The upstream 020 margin guard
and width clamp are present; stale book exports do not represent main.
CV-H01 adds the missing 019 margin guard and unmount cleanup, clarifies the 020
introductory comment, and removes the test-only settle-time helper identically
from 022–024. It does not modify live transition timing, joins or filtering.
The new browser spec covers rendered roles, narrow/invalid plot geometry,
shrink-and-restore, the actual 640px breakpoint, hover/readout and bin controls,
reduced motion, brush reprojection and local clear. Existing N1/N10 specs retain
normal-motion and multi-filter coverage. N14 visual verification, required CI,
VizHub parity, and book exports/captures are separate, unverified acceptance
steps; no new lesson or publication credit is claimed.
