# Dataset-to-example matrix

Planning snapshot 2026-12-02. Candidate uses from the repository dataset inventory review; availability, schema, source values and redistribution rights must be verified before new implementation or publication. Existing examples are not automatically evidence of data readiness.

| Dataset family | Intended examples / teaching use |
| --- | --- |
| Palmer Penguins | Foundational scatter, histograms, brushing, crossfiltering |
| World Bank population (un-wpp-2024 directory) | 026 ranked bars, population time series; verify source/units and exclude aggregates |
| UN M49 | 036 tree, 037 population treemap, V910/V912–V914 hierarchy comparisons |
| UN Population by Language | V56 (042), V78, V79, V86, V124; census observations, not annual panel |
| Pew Religion | 027–029 existing checked-in snapshot; newer data refresh **blocked on licensing** |
| ATUS | 032 stacked area/streamgraph; validate shares and missing categories |
| FRED Macro | 030–031, V76 temporal tooltips |
| BLS LAUS | V141 focus/context unemployment time series |
| ACS County Demographics | 034, V97/V98, 038 joined indicators |
| CDC PLACES | 038 multivariate county indicators; validate FIPS/vintage |
| BLS QCEW | Industry composition; synthetic current data, disclose |
| County boundary metadata | FIPS joins |
| US county geometry | 033–034, 040, geographic drilldown |
| ACS Migration Flows | V94/V95/V122 flows and explorer |
| BTS Airline Routes | V96/V123, domestic first; global coverage separate gate |
| NYC Taxi Trips | OD matrix/flows and performance candidates |
| NOAA Storm Events | 040 monthly reports linked to state geography |
| Star Wars Network | 035 Episode IV subset approved for integration (N9), V92/V93 interactive network/matrix; CC BY 3.0 attribution required |
| Programming Languages Influence | Directed graph extension |
| NASA Exoplanets | Later multivariate lesson; needs a planet-level solution-selection rule (see parallel-coordinates review) |
| OpenRouter Models | 039 parallel coordinates (#96), pricing and model comparisons |
| NPM Packages | V135–V137, partial CSV and embeddings gate |
| Online Retail II | V111–V114 performance and aggregation, confirm availability |
| GA4 Ecommerce | Synthetic dashboard exercises |
| StatsBomb | Spatial shot maps and density extensions |
| YRBSS | Grouped survey rates and small multiples |

## Language sequence

PR #53 added the UN Population by Language CSV (reported 43,861 observations, 92 countries/areas, census years 1995–2024). Country, year, residence, sex and language dimensions with population measure. Inspect coverage, census definitions and footnotes. Do not combine totals and subtotals, infer annual observations or treat overlapping multiple-response categories as additive.

| Node | Design / additional data gate |
| --- | --- |
| V56 | Registered as 042 (#94): Åland 2020, Total/Both Sexes, total shown separately. |
| V78 | Grouped bars comparing male/female or urban/rural counts within the Åland 2020 census; gate passed in #92 (N8). |
| V79 | Composition only for documented mutually exclusive and sufficiently complete categories with validated denominator; held by #92 until a single-response definition is cited. |
| V86 | Map comparable language measures only with verified country concordance and world geometry; disclose missing countries/census years. Gate N13; no world geometry is checked in yet. |
| V124 | Coordinated country/year/language/residence selectors, bars, map and underlying observation table with footnotes; composition optional only when V79 gate satisfied. |

Pedagogical edges are in course-curriculum.json; data gates are separate and do not reserve example IDs. V56 follows Q3; V78 follows V56 and Q4; V79 follows V78 and Q4 plus composition gate; V86 follows V56 and Q9 plus geography gate; V124 follows V78/V86 and Q1. No language node depends on Pew licensing.

## Merged dataset reviews

- [Language census](data-reviews/language-census.md) (#75): Åland 2020 ranked slice, implemented as 042 (#94).
- [Language composition](data-reviews/language-composition.md) (#92): within-census sex and residence comparisons pass for V78; V79 held.
- [Star Wars](data-reviews/star-wars.md) (#78): Episode IV graph passes; subsequent review verifies CC BY 3.0 release provenance, including exact CSV reproduction. Include dataset credit in lessons and exports.
- [M49 population](data-reviews/m49-population.md) (#81): 2023 join validated; 037 reconciled to it in #93.
- [County indicators](data-reviews/county-indicators.md) (#84): 3,144 joined counties, poverty/obesity/diabetes implemented in 038 (#95).
- [Parallel coordinates](data-reviews/parallel-coordinates.md) (#87): OpenRouter snapshot, 335 eligible models, implemented in 039 (#96).

## Pew decision

PRs #79, #80 and #82 migrated 027–029 to the existing checked-in 2020 CSV, using ten largest countries by recorded population and consistent religion categories/colors. Estimated counts use percentages times recorded population; zero may include suppressed observations. Normalized shares describe represented estimates, not necessarily complete national composition. Existing snapshot use is authorized; **refresh to newer data remains blocked on licensing**. No new redistribution clearance is inferred. Keep generator and dataset unchanged.

See the [next PR wave](POST_CLEANUP_PR_WAVE.md) for follow-ups and acceptance criteria.
