# N50 — Geographic projection and map layers

**Status:** planned; no implementation or validation credit. **Target:** fresh main, non-stacked PR. **Ownership:** 033–034, 040. **Predecessors / coordination:** N43, N44; coordinate N47 histogram contract and N38 replacement.

Part of the [publication source refactor](../PUBLICATION_SOURCE_REFACTOR.md) and [engineering execution DAG](../UNIFIED_COURSE_EXAMPLE_DAG.md#engineering-execution-dag).

## Scope

Targets: 033 SimpleCountyMap.tsx, 034 CountyChoropleth.tsx (59), useCountyIncome.ts and geo helpers; current 040 StateMap.tsx, MonthlyHistogram.tsx and coordinator. This PR owns all source paths under 040.

- Extract local projection/path derivation, renderCounties, income/FIPS join and legend/config where warranted; align 033/034 without adding choropleth logic to the simple map. Preserve geometry, fit extent, five-character FIPS, ACS vintage, missing color, match reporting, error states and attribution.
- If N38 has merged, apply the same local map and histogram boundaries to the replacement and preserve real linked brushes, hover, zoom, and data gates. If N38 is held or not ready, refactor the existing NOAA example (including its histogram) without altering its identity or dataset; N38 subsequently must inherit these conventions. Never edit 040 concurrently with N38; rebase/re-scope from fresh main. N38 rights/coverage review may proceed concurrently; no gate bypass or mandatory wait for its implementation.
- Keep 033/034 export-ready for downstream new saved revisions; do not claim the private manuscript snapshot recovery here.

## Tests and acceptance

Test FIPS joins, missing values, match counts, projections and finite path geometry, fit/resize, legends and data credit. For 040 test existing linked filtering/hover/zoom as applicable to actual main; retain N38 tests and rights evidence if merged. Verify independent VizHub packages.

Apply the shared acceptance contract in the milestone index: formatted complete files, no cross-example imports, source and behavior parity, no new readability violations, existing required CI green, explicit visual verification or recorded debt. Report file-level before/after measurements and complete-file listing candidates. Preserve all previous feature/data gates; no manuscript changes in this PR.
