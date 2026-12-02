# Next PR wave after the N1–N7 merge (December 2)

## Merged baseline

N0 (#91) restored green CI. The N wave merged on 2026-12-02; each PR passed all required checks on its own head before merge. There are now 42 registered examples and 41 planned lessons (83 nodes). Implementation is not runtime, recording or publication verification.

| PR | Scope | Outcome |
| --- | --- | --- |
| #92 | N7 language comparison gate | V78 **pass** (additivity tests green in CI); V79 **hold** pending a single-response language definition and denominator citation |
| #93 | N5 037 treemap | 2023, matched coverage label, missing leaves omitted (not zero), totals reproduce #81 |
| #94 | N2 V56 | Registered as **042**; Åland 2020 ranked bars, total shown separately |
| #95 | N3 038 | ACS/CDC county matrix, 3,144 counties, pairwise missing values; income not plotted |
| #96 | N4 039 | OpenRouter, 335 models, shared $0–600 price domain with compression note |
| #97 | N1 023 | Reference transitions (750/40/70 ms), stable bin keys, reduced motion |

Unit tests live in `tests/unit/` and run under `npm run validate:examples` (the GitHub App cannot edit workflows). Browser specs in `tests/browser/` are not run in CI.

### Verification debt from N1–N7

- No browser spec (`q01`–`q13`, `v76`, `n1`–`n5`) has run against the merged code.
- N1's required visual check (initial stagger, linked transitions, rapid movement, clear/reset) is outstanding.
- 042 loads the full 14 MB language CSV; measure load time before publication.
- 039's shared price axis compresses half of models below $0.375 / $1.25; a later lesson may add a labeled log or symlog price scale.

N12 retires the first two items.

## Next wave: N8–N13

All target main; no stacked branches. **N8 and N11 both register lessons, so they merge in ID order: N8 (043) first, then N11 updates its branch and takes 044.** The other four scopes are disjoint from each other and from the registry. Only N12 edits `package.json`, the lockfile or workflows.

| PR | Scope | Acceptance criteria |
| --- | --- | --- |
| N8 | V78 Language Population Grouped Bars → **043** | Åland Islands 2020 only. Grouped bars of Swedish, Finnish and Other (residual) with a toggle between Male/Female (Total area) and Urban/Rural (Both Sexes). Never plot Both Sexes, the Total area or the Total language as bars. Counts by default; optional shares whose denominator is the same area/sex Total row, labeled. Provenance from the rows. Unit tests reuse the N7 invariants; registers 043 (registry, V78 `exampleId`, index). |
| N9 | 035 Star Wars Episode IV substitution | Replace the synthetic network with episode `4`: 22 characters, 60 undirected links, edge weight = shared scenes (1–26), node value = scenes. Episode-scoped IDs; never mix with the aggregate partition. Manifest lists both CSVs. Visible CC BY 3.0 credit (Gabasova 2016, DOI 10.5281/zenodo.1411479, license link, “adapted”) and no Star Wars artwork. No registry change. Unlocks V92/V93. |
| N10 | Animate 022 and 024 histograms | Port N1 into both examples as self-contained copies (`bins.ts`, `transitions.ts`, `renderMarks.ts`, reduced-motion hook). 022: single histogram with brushing; 024: same pattern, table unchanged. Same timings, keys and resize rules as 023. Unit tests per example. **Merge only after N12 records 023's visual check**, so a defect is not copied twice. |
| N11 | V910 Dendrogram → **044** | UN M49 hierarchy from 036's loader; `d3.cluster` horizontal layout so countries align at the right edge whatever their depth (some sit under intermediate regions, Antarctica directly under World). Region labels, leaf labels that drop out at small sizes, ISO3 in tooltips. Unique codes, no unresolved parents, leading zeros kept. Tests: 279 nodes and 249 ISO3 leaves per the M49 review, every ISO3 row a leaf, all leaves sharing one x position. Registers 044 after N8 merges. |
| N12 | Browser verification and test CI | Add `@playwright/test`, a config that serves `vite preview` at the course base path, and CI jobs **Unit tests** (`npm run test:unit`, removing the chain from `validate:examples`) and **Browser tests** (Chromium). Run every spec in `tests/browser/`; fix spec or code defects in this PR, or list each as a separate follow-up. Record N1's visual check (screen recording or GIF attached to the PR). Requires a maintainer with workflow permission. |
| N13 | V86 geography and concordance gate | Review only, no implementation. Choose a redistributable world geometry (e.g. Natural Earth admin-0, public domain) and record its version. Map the language census's 92 country/area names to ISO3 via M49 without fuzzy matching; list unmatched names. Report per country the census years, definitions (where documented) and whether one comparable measure exists. Choose the mapped measure (e.g. share of a selected language within each country's most recent census, Total/Both Sexes) or record a hold. Reproducible DuckDB SQL in `docs/data-reviews/language-geography.md`. |

### Merge order

1. N8, N9, N12 and N13 in any order.
2. N11 after N8 (registry IDs).
3. N10 after N12 (023 visual check).

## Not in this wave

| Candidate | Reason |
| --- | --- |
| V79 Linguistic Composition | Held by N7 until the single-response definition is cited. |
| V912 Circle Packing, V913 Icicle, V914 Sunburst | Ready after V910 establishes the shared hierarchy pattern; allocate 045+ sequentially. V914 follows V913. |
| V92/V93 Star Wars network and matrix | After N9 lands Episode IV in 035. |
| V101 Color-Scale Laboratory | Pedagogically ready; deferred to keep at most two registry-owning PRs per wave. |
| V83–V85, V121 Migrant deaths | No migrant-deaths dataset is checked in; needs a source and licensing review first. |
| V94/V95 County migration | `acs-migration-flows` needs a flow-direction, coverage and suppression review. |
| V97/V98 State choropleth | Needs state geometry (only county GeoJSON is checked in) and an ACS state aggregation check. |
| V111–V114 Performance | Needs a benchmark design (dataset size, metrics, hardware) before implementation. |
| V141 Overview and detail | BLS LAUS source and series selection check. |
| V124 Language explorer | Needs V78 and V86. |
| Pew refresh | Still blocked on licensing; 027–029 keep the existing snapshot. |
