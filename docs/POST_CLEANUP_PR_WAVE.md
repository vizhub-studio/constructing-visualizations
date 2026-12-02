# Next PR wave after the example cleanup

All 13 cleanup PRs (#58–#70) merged on December 2, 2026. They touched 19 registered examples. The curriculum still has 40 registered examples and 43 planned lessons. Merge status records implementation only. Browser behavior, recording and publication remain separate milestones.

## Six PRs from the same main branch

Select one new numbered lesson and five dataset investigations. Each investigation owns a separate dataset-specific review document and any focused validation fixtures. This keeps their changes independent of each other and of the example registry. Record the exact source files, reproduction steps, observed counts, exceptions and a pass or hold decision in each review. A documented failed data gate completes the investigation and keeps its downstream lesson on hold.

| PR | Scope and deliverable | Acceptance and downstream decision |
| --- | --- | --- |
| 1. Quantized Voronoi Tooltip (V76) | Extend the multi-line FRED lesson from A031 using the interaction patterns in A012. Copy the necessary helpers into one new numbered example. Sample nearest-point assignments on a grid and explain the effect of grid size in the lesson notes. | Pointer movement resolves a finite observation and shows its series, date and value. Define tie and empty-cell behavior, clear on leave, and recompute on resize. Check known point assignments and pointer behavior. Register the example and map it to V76 using the next available number. |
| 2. UN language census | Inspect the checked-in observations and documentation for country, census year, language, residence, sex, suppression, totals and footnotes. Identify a reproducible country/year slice for V56. | Show the applied filters and ranked counts for a single census. Disclose exclusions and duplicate or overlapping responses. Identify which comparisons are defensible. Composition and geographic concordance require separate evidence for V79 and V86. |
| 3. Star Wars network | Review the candidate source, attribution and redistribution terms. Select a documented subset and validate node IDs, edge endpoints, duplicates, direction and weights. | Report node/edge counts and dangling endpoints. Record the subset rule and decision for 035 and V92/V93. Keep the current synthetic 035 fixture until a separate substitution PR. |
| 4. M49 population hierarchy | Compare the checked-in M49 hierarchy with population observations for one documented year and unit. Join countries at leaves and inspect territories, aggregates and unmatched IDs. | Provide match counts and reconcile root and region totals to the included leaf observations. State exclusions and whether the join can support a population treemap in 037. |
| 5. ACS and CDC county indicators | Profile candidate indicator fields, units, vintages, missingness and five-character county FIPS. Check leading zeros, duplicates and coverage in each direction. | Report row and distinct-county counts before and after joining, unmatched IDs, and complete cases by candidate field pair. Recommend a defensible indicator set for 038 or document the blocker. |
| 6. Parallel coordinates dataset | Compare the NASA Exoplanets and OpenRouter candidates against 039's teaching needs. Profile numeric axes, units, ranges, missing values and complete cases. | Include reproducible counts and criteria for linear or log scales, including zero and negative values. Recommend a specific dataset and axes, or explain why 039 should retain Penguins. |

PR 1 owns the shared example index, registry and V76 implementation mapping. The other five PRs can be opened independently and do not allocate directory IDs. For each lesson, record the teaching objective and the corresponding textbook topic. Track recording and publication when evidence is available.

## What follows

A passing language review unlocks V56. A passing substitution review unlocks its respective chart change. No cross-dataset review is a prerequisite for another. The other lesson candidates with all pedagogical prerequisites registered are V56, V83, V92, V93, V94, V97, V910, V912, V913, V101, V111 and V141. Those are options for later waves. For example, V910, V912 and V913 can reuse A036's existing hierarchy independently of the population join for 037. Migrant incidents, geometry, dataset coverage and performance baselines need their respective reviews. Pew remains blocked on licensing and outside this wave.

For the merged cleanup, retain the original [audit and acceptance criteria](NEW_EXAMPLE_CODE_AUDIT.md) for CI and browser follow-up. Check brushing and reset in 022–024 and 039, keyboard interaction in 031 and 040, the map-only presentation in 033, and resize behavior before recording. No validation result is inferred from a merge.
