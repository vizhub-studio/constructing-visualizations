# Next PR wave after the December 2 reconciliation

## Merged baseline

All PRs #58–#88 are accounted for: #58–#70 are the first 13 cleanup PRs, #71 is the prior planning reconciliation, and #72–#88 are the implementation and dataset-review follow-up. Direct PR metadata confirmed the latter are closed and merged into main; search results were stale. There are 41 registered examples and 42 planned lessons (83 nodes). Implementation is not runtime, CI, recording or publication verification.

| Merged PR | Outcome |
| --- | --- |
| #72 | V76 registered as 041, Quantized Voronoi Tooltip |
| #73 | Sidebar arrow-key navigation |
| #74 | Labeled marks and channels refinement |
| #75 | Language census review: Åland 2020 ranked slice |
| #76–#77 | Ranked population and basic histogram layout |
| #78 | Star Wars structure passes; subsequent license review confirms CC BY 3.0 |
| #79–#80, #82 | Grouped, stacked and normalized bars migrated to existing Pew snapshot |
| #81 | M49/WDI 2023 population join review |
| #83, #85–#86 | Simple line, multiple lines, stacked area and streamgraph layout |
| #84 | ACS/CDC county join review |
| #87 | OpenRouter axes selected for parallel coordinates |
| #88 | World countries/population treemap implementation; reconcile its year with #81 |

Pew: using the existing checked-in snapshot for 027–029 is authorized; the newer dataset refresh remains blocked on licensing. This is not blanket redistribution clearance. Suppression, represented totals and denominators remain explicit caveats.

## N0: Restore CI and main baseline

N0 must merge with green CI before branching N1–N5 and N7. Fix the 028–029 width attributes and the 027–029/037 dataset manifests, without changing datasets or N5's observation-year and aggregation review. Require all PR checks; no validation deferral. See [CI runbook](COURSE_CI.md).

## Next wave: independently scoped PRs

All target main after N0 passes and merges. Do not stack branches. The six remaining scopes are disjoint (the V56 lesson owns the registry/curriculum changes); subsequent new lessons allocate IDs against the current main after that registry change. No new numbered examples for engineering fixes or data reviews.

| PR | Scope | Acceptance criteria |
| --- | --- | --- |
| N1 | Animate small multiples with brushing (023); reference [Multidimensional Filtering](https://vizhub.com/curran/multidimensional-filtering), histogram.js | Reproduce 750 ms entrance growth from zero, 40 ms per-bin stagger, 70 ms linear update and exit; see detailed scope below. |
| N2 | V56 ranked languages by census population | Use the reviewed Åland 2020 Total/Both Sexes slice, Swedish 25,986, Other 2,738, Finnish 1,405; total 30,129 shown separately, not as a bar. Local typed loader, labels and provenance; register next free ID. |
| N3 | 038 county indicators | Replace Penguins with ACS poverty and CDC adult obesity/diabetes, 3,144 matched counties; preserve five-character FIPS, units, vintages and pairwise missing-value handling. Optional income only with 3,142 complete cases. |
| N4 | 039 OpenRouter parallel coordinates | Use June 26 2026 snapshot, 335 eligible models; context tokens log, input/output USD per million tokens linear with shared zero-based price domain; retain 26 free models, exclude four negative-price records; preserve brushing. |
| N5 | 037 treemap reconciliation | Compare merged implementation's actual observation year, labels, manifest and aggregation against #81's 2023 gate. Use 2023 or separately reproduce counts for the chosen year; missing leaves are not zero, exclude aggregates, reconcile region and root totals. |
| N7 | Language comparison and composition gate | Review within-census sex/residence comparability, overlapping categories and denominators for V78/V79. Record pass or hold separately; no implementation of those lessons here. |

### N1: animated crossfiltering

Reference source: histogram.js in the public Iris example. Port the transition pattern, not d3-rosetta or the Iris dataset. Preserve React-owned structure, local typed D3 renderMarks helper, existing Penguins data and brush lifecycle. Stable full-data bins and domains; highlighted bins are driven by all active filters.

- Key rects by stable bin boundaries. Enter at baseline with zero height and grow to target using the reference's 750 ms duration and 40 ms stagger. Update y/height over 70 ms with easeLinear; exit to zero then remove. Update x/width immediately on resize.
- Interrupt superseded transitions and animate from currently rendered geometry; rapid brush events must not queue stale animations. Keep brush overlay and filter state immediate; avoid reanimating unchanged background bins, axes or rebuilding the brush.
- Preserve zero and empty-selection semantics, reset/intersection behavior and stable domains. Respect reduced motion, interrupt transitions on unmount, and ensure resize does not leave stale geometry.
- Acceptance: visual check initial stagger, linked brush transitions, rapid movement and clear/reset; browser checks for final bin heights, multiple brushes, resizing and reduced motion. CI is required before merge; browser behavior is verified separately.
- Scope 023 first; 022 and 024 are possible separate follow-ups after this pattern is established, not silently included.

## Following lesson candidates

Once N2 merges, V78 and V86 require their own data gates; V79 additionally requires V78 and validated composition. V124 needs V78/V86. V910 dendrogram, V912 circle packing, V913 icicle and V101 color-scale laboratory are pedagogically ready using existing hierarchy/encoding lessons. Allocate registry IDs sequentially in separate PRs; V914 follows V913. V83 migrant map, V94 county migration, V97 state choropleth, V111 performance benchmark and V141 overview/detail are candidates after source/coverage or benchmark design checks. N6 is complete via the standalone license-compliance PR; IDs N1–N5 and N7 are preserved. 035 Star Wars dataset substitution is now eligible for a separate implementation PR, with V92/V93 following the network baseline and retaining attribution. Do not refresh Pew as part of this wave.
