# Next implementation wave after #208

Main `ed563c7` (2026-12-12) has 56 registered examples and 33 planned lessons across 89 canonical lessons. No pull request was open at inspection. Combined main validation after #208 was not re-read in this reconciliation. Browser gesture verification (maintainer gate N14) and the 022 to 024 transition check have no recorded result in the course docs; the book repository's `plans/NEXT_STEPS_2026_12_10.md` reports 138 of 150 browser specs passing at `c9e5ad2`. Physical inspection of the print proof remains outstanding. The graph, checklist and gates are in [UNIFIED_COURSE_EXAMPLE_DAG.md](UNIFIED_COURSE_EXAMPLE_DAG.md).

**Refer to lessons by DAG node ID.** The labels N25 to N28 were assigned to planned lessons on December 2 and reused for other work on December 8 (#157, #158). See the DAG file for the full list of reused labels.

## Merged since the December 5 version of this file

| Work | Pull requests |
| ---- | ------------- |
| Data gate reviews N30 to N33 and N38G (all holds recorded) | #124 to #128 |
| December 2 review fixes N34, N39 to N42 | #119 to #123 |
| December 5 manual review fixes N53 to N61, N65, N66 | #131 to #141 |
| Publication readability: N43 audit #118; N44 #142; N51 #143 and #187; N45 #161; N46 #169 and #171; N47 #176 and #177; N48 #179 and #198; N49 #178; audit tooling #152; 80-column Prettier #145 | as listed |
| New lessons: 046 #144; 047 to 049 #149 to #151; 050 #165; 051 #167; 052 #184 and #186 (data #183); 053 #185; 054 #188, #202, #205; 055 and 056 #189 and #190, recovered in #200 | as listed |
| Source quality passes: #153 to #156; F01 to F06 #162 to #167; #158; #170; #173; #174; #175; #180; #182; #191 to #196; #146 to #148; #159 | as listed |
| CI, data and brushing fixes | #197, #199, #201, #203, #204 |
| Curriculum renumbering to match the book | #172, #181 |
| Planning: #115 to #117, #129, #130, #157, #160, #168, chapter 12 readiness #206, slug plan #207 | as listed |
| Example directory slugs | #208 |

The December 5 version listed N65 and N66 as eligible. Both merged on December 6 (#140, #141).

## Ready now

### Lessons (each registers an example)

Every lesson takes the next unused numeric ID, which is **057**, from the registry and never from folder sorting. Registry-owning pull requests serialize: branch from fresh main, merge one at a time, rebase the next. The suggested order follows chapter 13.

| Order | Lesson | Gate | Unlocks | Specification |
| ----: | ------ | ---- | ------- | ------------- |
| 1 | V86 Geographic Distribution of Languages | N15 pass (#112) | V124, chapter 13 | [below](#v86--geographic-distribution-of-languages) |
| 2 | V94 County Migration Flows | N18 restricted pass (#113) | V95, then V122 and V96 | [below](#v94--county-migration-flows) |
| 3 | V141 Overview and Detail Time Series | N19 annual pass (#114) | none | [below](#v141--overview-and-detail-time-series) |
| 4 | V913 Icicle | none | V914, then V142 | [below](#v913--icicle) |
| 5 | V93 Reorderable Adjacency Matrix | none; adds a Reorder.js dependency that needs approval | none | none yet; write one first |

### Not registry-owning

- **Migrant deaths review.** Record in `data-reviews/migrant-deaths.md` what the fetch-on-demand snapshot behind 052 means for the hold on V83 and its dependents.
- **Prerequisites of 052.** Decide whether V83 to V85 become registered stepping stones or whether 052's prerequisites change in `course-curriculum.json` and `example-registry.json`.
- **Status of N50, N52, N62 to N64 and N67.** No merged pull request carries these labels. Confirm each as closed, absorbed or open, and update the DAG.
- **Format check.** Confirm that `npm run format:examples:check` passes on main and is a required CI job. The book repository recorded 25 failing course files at `c9e5ad2`.
- **Browser verification (N14).** Record the result for 022 to 024 and the wider specs.
- **VizHub synchronization.** Registry entries 021 to 056 are `not-published`; the book's QR codes need published examples. See [VIZHUB_SYNC.md](VIZHUB_SYNC.md).
- **Scope documents for V151 and V152.** Their prerequisite (052) is registered. The candidate worked examples in [REVIEW_WORKED_EXAMPLES_2026_12_08.md](REVIEW_WORKED_EXAMPLES_2026_12_08.md) need an author's selection first.

## Waiting on a lesson

V95 follows V94. V96 follows V95 and needs a global airport coverage review. V122 follows V95. V123 follows V96. V124 follows V86. V914 follows V913. V142 follows V914. V143 follows V137. V98 follows V97. V112 to V114 follow V111.

## Held

| Lessons | Evidence needed to release |
| ------- | -------------------------- |
| V79 | A cited census definition of mutually exclusive single-response language categories with a matching denominator ([language-composition](data-reviews/language-composition.md)). |
| V83 to V85 and V131 | Release-specific redistribution terms and the precision profile, or a recorded decision about the fetch-on-demand snapshot ([migrant-deaths](data-reviews/migrant-deaths.md)). |
| V97, V98 | 2023 state boundaries, ACS B17001 estimates, versioned manifest and anti-join result ([state-choropleth](data-reviews/state-choropleth.md)). |
| V111 to V114 | Release-specific license text for the retail benchmark input ([performance-benchmark](data-reviews/performance-benchmark.md)). The benchmark design is ready. |
| V96, V123 | A global airport coverage review. Domestic data is not a global network. |
| V135 to V137 | The partial NPM CSV and embeddings gate in the dataset matrix. |
| Replacement for 040 | Versioned county inputs, reuse rights and three-way FIPS coverage ([multidimensional-choropleth](data-reviews/multidimensional-choropleth.md)). |
| Pew refresh | Licensing. The checked-in snapshot stays. |

## Chapter 13

The chains that finish chapter 13 are V86 then V124; V94 then V95 then V122; V95 then V96 then V123; and V111 then V112, V113, V114. See [CHAPTER_13_UPSTREAM_READINESS.md](CHAPTER_13_UPSTREAM_READINESS.md).

## Lesson specifications

Specifications for lessons that are still unimplemented. The December 2 labels are in parentheses.

### V86 — Geographic Distribution of Languages

(N25.) Use N15's pinned 1:110m GeoJSON, M49 numeric codes with leading zeros and reviewed aliases. Map selected named language share of the single Total-language row in each country's latest census, Total area and Both Sexes. Exclude residual categories from named-language choices; show year and caveats about differing census definitions. Distinguish reported zero, language not reported, no census, invalid denominator, and missing geometry; no imputation or cross-country ranking. Seven areas lack a single denominator, and geometry exceptions and omissions must be disclosed. Test 92-name concordance, denominator and slice selection, missing states, known shares and geometry join; browser-test selector and tooltip. Unlocks V124 alongside V78 and A024.

### V94 — County Migration Flows

(N26.) Implement the restricted N18 subset: ACS 2016 to 2020 directed county-to-county flows into NY (destination prefix 36), estimate at least 500 and greater than the margin of error, matched geometry and no self-flows. Expect 207 edges, 72 origins, 39 destinations, 380,215 estimated movers. Draw direction explicitly, encode estimated movers by width, use tooltips with origin, destination, estimate and 90% margin of error. Disclose filtering, snapshot and missing or suppressed-edge limitations; no inference of zero, net migration or statistical significance. Test join, direction, threshold, count and sum, and largest edge; browser-test tooltip and resize. Unlocks V95.

### V141 — Overview and Detail Time Series

(N27.) Use N19 annual means: 62 NY counties by 26 years (2000 to 2025), 1,612 rows. Default Albany County 36001. County selector, full-range overview and brushed year range controlling detail with clear and reset and resize; no fabricated months, no 2026, no interpolation over missing observations. Label unemployment rate (%) and the generator aggregation (mean of available monthly values, not necessarily the official annual average), not seasonally adjusted. Test coverage, Albany 2000, 2020 and 2025 values (3.3, 6.9 and 3.4 percent), brush domain and reset; browser-test selection and keyboard accessibility. The monthly variant remains held.

### V913 — Icicle

(N28.) Use the same reviewed 2023 M49 matched population hierarchy as 037 and 045; missing leaves listed and excluded, never zero. Use `d3.partition` with rectangular depth bands and proportional width; label sufficiently large marks, accessible ancestry and population tooltip, responsive layout, source credit and explicit matched-root label. Tests reproduce root and region totals, partition containment and sibling non-overlap, deterministic ordering; browser-test narrow and wide layouts. Unlocks V914.

## Common acceptance for every lesson

Read `AGENTS.md`, the coding style guide and the example-creation skill. Keep examples self-contained; retain whole datasets with explicit `filteredData`, typed accessors, a null loading state, provenance, `datasets.json`, index and curriculum registration. The directory is a descriptive slug; the numeric ID comes from the registry. Meet the whole-file publication budgets (`npm run validate:source-readability`). Run validation, lint, build, formatting, unit tests and visual or browser checks where available; report unavailable checks; do not merge with failing or missing required CI.

No lesson's registration implies runtime verification, recording or VizHub publication.

## History

The previous version of this file held the N14 to N24 scope tables, the December 2 baseline and the verification-debt list. It is in git history: `git show ed563c7:docs/POST_CLEANUP_PR_WAVE.md`. The merged outcomes are in the pull requests above.
