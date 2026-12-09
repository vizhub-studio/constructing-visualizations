# Language geography and concordance gate (N13)

**Scope:** whether V86 (Geographic Distribution of Languages) can map the UNSD
language table: world geometry, a country concordance, and a comparable mapped
measure. N15 adds the concordance and geometry; no lesson implementation.

## Decision

| Item                     | Outcome                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| World geometry           | Natural Earth admin-0 countries at 1:110m, pinned upstream GeoJSON v5.1.2 (public domain). The planned `world-atlas` 2.0.2 npm artifact could not be retrieved through GitHub-only tooling; direct upstream GeoJSON avoids an unverified mirror. No new runtime dependency.                                                                                                                                                                                            |
| Geometry join            | **Pass by design.** ISO 3166-1 numeric codes equal the M49 country codes already in `un_m49_hierarchy.csv` (three digits, leading zeros), so geometry joins M49 by code, never by name. Any feature without an M49 leaf is listed, not dropped silently.                                                                                                                                                                                                               |
| Census → M49 concordance | **Five reviewed aliases added; zero-unmatched test required.** The census table names countries the UNSD way; the M49 file was built from the ISO 3166 list (its README cites `lukes/ISO-3166-Countries-with-Regional-Codes`), which names them the ISO way (e.g. “Bolivia, Plurinational State of”). Exact matching therefore leaves names unmatched. No fuzzy matching: add an explicit, reviewed alias table until the concordance test reports no unmatched names. |
| Mapped measure           | **Defined, conditional on the concordance.** For one selected language: its share of the `Total` language row in each country's most recent census, `Total` area and `Both Sexes`. Show the census year per country. Three states are distinct: share reported, language not reported in that census, and no census in the table. Never fill the last two with zero.                                                                                                   |
| V86                      | **Pass with limitations:** N15 (#112) merged, and its validation workflow [46986515681](https://github.com/vizhub-studio/constructing-visualizations/actions/runs/46986515681) succeeded with the zero-unmatched test. Geographic coverage is incomplete at 1:110m; never treat an absent polygon as zero.                                                                                                                                                             |

## Why only a share, with disclosure

Censuses define language differently (mother tongue, main language, languages
spoken) and some allow several answers; the export does not carry the
definition (see the [composition gate](language-composition.md)). Counts are not
comparable across countries of different size, and shares are only loosely
comparable across definitions. The map must say so, show each country's census
year, and link to the source notes. Cross-country ranking is out of scope.

## What the test computes

`tests/unit/n13-language-geography.test.mjs` runs in CI under
`npm run validate:examples`. It asserts the table covers 92 countries or areas
and that M49 leaf names and codes are unique, then reports, as `::notice`
annotations and `N13 …` log lines:

- `concordance`: matched count and every unmatched census name;
- `latest-years`: range of each country's latest census year and how many are
  recent (2015+) or old (before 2005);
- `no-single-total`: countries whose latest census lacks exactly one
  Total/Both Sexes/Total-language row (they cannot provide a share);
- `footnoted-latest`, `category-counts`, `top-languages`: footnote load, number
  of language categories, and the languages reported by the most countries
  (candidates for the selected language).

## Lifting the hold

1. Read the `concordance` notice from the latest CI run of this test.
2. Add each unmatched census name to an explicit alias table (census name →
   M49 code), with a comment for any judgement call (e.g. territories, former
   names). Names with no M49 leaf are listed as unmapped.
3. Change the test to assert that no census name is left unmatched.
4. Merge the geometry dataset PR and record versions.
5. Update this table and mark V86 ready; implementation registers the next
   free example ID.

## Reproduction

```sh
npm run test:unit
```

## N15 findings (PR #105 CI, run 46984621063)

The existing Example validation job reported 87/92 exact matches; five unmatched names, all reviewed below against the checked-in M49 leaves.

| Census name                      | M49 | ISO3 |
| -------------------------------- | --- | ---- |
| Bolivia (Plurinational State of) | 068 | BOL  |
| China, Hong Kong SAR             | 344 | HKG  |
| China, Macao SAR                 | 446 | MAC  |
| Micronesia (Federated States of) | 583 | FSM  |
| Republic of Moldova              | 498 | MDA  |

Latest census years: 1999–2024; 53 since 2015, 15 before 2005. Seven areas lack exactly one total row: Australia, Bahamas, Ecuador, Mayotte, Mozambique, Togo, Tokelau. 55 latest slices are footnoted; category counts range from 1–438. Leading reported categories: Other 73, English 51, Unknown/French/German 29 each, Russian 28, Spanish 25, Not stated/Chinese 23 each, Portuguese 21, Italian 21, Ukrainian 20. Do not interpret residual categories as comparable named languages.

Geometry exceptions are explicitly listed in `public/datasets/world-country-geometry/unmatched.json`. The coarse geometry also omits many small areas, including some census areas; disclose coverage and do not impute missing shapes or census measurements. The V86 lesson must distinguish missing geometry from no census and not-reported values. N15 merged and its PR validation workflow succeeded; the implementation hold is lifted. Browser rendering and combined main deployment remain separately tracked.
