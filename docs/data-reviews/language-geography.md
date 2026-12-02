# Language geography and concordance gate (N13)

**Scope:** whether V86 (Geographic Distribution of Languages) can map the UNSD
language table: world geometry, a country concordance, and a comparable mapped
measure. Review only; no implementation and no new dataset in this PR.

## Decision

| Item | Outcome |
| --- | --- |
| World geometry | **Choose** Natural Earth admin-0 countries at 1:110m (public domain) as packaged by `world-atlas` (ISC), whose country IDs are ISO 3166-1 numeric codes. Add it in a separate dataset PR, converted to GeoJSON at generation time so the course needs no new runtime dependency, with the Natural Earth and package versions recorded in the dataset README. |
| Geometry join | **Pass by design.** ISO 3166-1 numeric codes equal the M49 country codes already in `un_m49_hierarchy.csv` (three digits, leading zeros), so geometry joins M49 by code, never by name. Any feature without an M49 leaf is listed, not dropped silently. |
| Census → M49 concordance | **Hold.** The census table names countries the UNSD way; the M49 file was built from the ISO 3166 list (its README cites `lukes/ISO-3166-Countries-with-Regional-Codes`), which names them the ISO way (e.g. “Bolivia, Plurinational State of”). Exact matching therefore leaves names unmatched. No fuzzy matching: add an explicit, reviewed alias table until the concordance test reports no unmatched names. |
| Mapped measure | **Defined, conditional on the concordance.** For one selected language: its share of the `Total` language row in each country's most recent census, `Total` area and `Both Sexes`. Show the census year per country. Three states are distinct: share reported, language not reported in that census, and no census in the table. Never fill the last two with zero. |
| V86 | **Hold** until the concordance has no unmatched names and the geometry dataset PR merges. |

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
