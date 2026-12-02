# Dataset-to-example matrix

Planning snapshot 2026-12-02. Candidate uses from the repository dataset inventory review; availability, schema, source values and redistribution rights must be verified before new implementation or publication. Existing examples are not automatically evidence of data readiness.

| Dataset family | Intended examples / teaching use |
| --- | --- |
| Palmer Penguins | Foundational scatter, histograms, brushing, crossfiltering; 027–029 remain Penguins until Pew cleared |
| World Bank population (un-wpp-2024 directory) | 026 ranked bars, population time series; verify source/units and exclude aggregates |
| UN M49 | 036 tree, 037 population treemap, V910/V912–V914 hierarchy comparisons |
| UN Population by Language | V56, V78, V79, V86, V124; census observations, not annual panel |
| Pew Religion | Future 027–029 and geographic composition; **blocked on licensing** |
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
| Star Wars Network | 035 subset after validation, V92/V93 interactive network/matrix |
| Programming Languages Influence | Directed graph extension |
| NASA Exoplanets | 039 candidate, log scales and multivariate analysis |
| OpenRouter Models | 039 candidate, pricing and model comparisons |
| NPM Packages | V135–V137, partial CSV and embeddings gate |
| Online Retail II | V111–V114 performance and aggregation, confirm availability |
| GA4 Ecommerce | Synthetic dashboard exercises |
| StatsBomb | Spatial shot maps and density extensions |
| YRBSS | Grouped survey rates and small multiples |

## Language sequence

PR #53 added the UN Population by Language CSV (reported 43,861 observations, 92 countries/areas, census years 1995–2024). Country, year, residence, sex and language dimensions with population measure. Inspect coverage, census definitions and footnotes. Do not combine totals and subtotals, infer annual observations or treat overlapping multiple-response categories as additive.

| Node | Design / additional data gate |
| --- | --- |
| V56 | Rank languages within a selected country/census; choose one residence/sex slice; preserve footnotes. |
| V78 | Grouped bars comparing male/female or urban/rural counts within comparable census categories. |
| V79 | Composition only for documented mutually exclusive and sufficiently complete categories with validated denominator; suppress unavailable composition. |
| V86 | Map comparable language measures only with verified country concordance and world geometry; disclose missing countries/census years. |
| V124 | Coordinated country/year/language/residence selectors, bars, map and underlying observation table with footnotes; composition optional only when V79 gate satisfied. |

Pedagogical edges are in course-curriculum.json; data gates are separate and do not reserve example IDs. V56 follows Q3; V78 follows V56 and Q4; V79 follows V78 and Q4 plus composition gate; V86 follows V56 and Q9 plus geography gate; V124 follows V78/V86 and Q1. No language node depends on Pew licensing.

## Pew decision

The checked-in public/datasets/pew-religion directory contains a CSV, generator and README. Intended reference: [Religions of Largest 20 Countries](https://vizhub.com/viz/ef717a89e37a4d9285cebfa904790665). Future grouped, absolute stacked and normalized horizontal bars use the same country order, religious categories and color mapping. **Blocked on licensing; no repair or migration now.** Do not modify or regenerate data, or publish it anew. After clearance, separately verify suppressed values, religion-specific counts rather than country totals, denominators, category coverage and reproducible top-20 selection. Q4 merged in #61 with Penguins retained.

See the [next PR wave](POST_CLEANUP_PR_WAVE.md) for the five data reviews and their acceptance criteria.
