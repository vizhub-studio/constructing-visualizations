# County indicators for scatterplot matrix 038

**Use poverty, adult obesity and adult diabetes for a descriptive county-level scatterplot matrix.** Each pair has 3,144 usable observations. Median household income is a viable fourth axis with 3,142 complete cases. Show units and the county count for each panel.

At `c3f3400`, ACS has 3,222 rows and unique GEOIDs. CDC PLACES has 3,144 rows and unique county FIPS. Both keys are five-digit text, with 318 leading-zero codes in each source. The join yields 3,144 rows and 3,144 unique IDs. The 78 ACS-only identifiers are all Puerto Rico municipios (prefix 72). There are zero CDC-only identifiers. Reproduction below enumerates each unmatched ID.

| Field                   | Source and unit                                         | Usable joined counties |
| ----------------------- | ------------------------------------------------------- | ---------------------: |
| pct_below_poverty       | ACS 2019–2023 five-year estimate, percent below poverty |                  3,144 |
| obesity_pct             | PLACES 2024 release, adult crude prevalence (%)         |                  3,144 |
| diabetes_pct            | PLACES 2024 release, adult crude prevalence (%)         |                  3,144 |
| median_household_income | ACS 2019–2023, dollars                                  |                  3,142 |

All three pairings among the percentage axes have 3,144 complete pairs. Each pairing involving income has 3,142. Income is blank for Esmeralda County NV (32009) and Kenedy County TX (48261). Preserve those counties in panels that do not need income. The ACS release pools five years. The PLACES release contains modeled estimates and the release year does not identify each measure's survey year. Use county-level associations and disclose differing populations, periods and uncertainty. Each point represents one county regardless of population.

## Reproduction

From the repository root, run the following DuckDB SQL. Inspect the two dataset generators for the ACS table names and CDC CrudePrev field mapping.

```sql
CREATE VIEW acs AS SELECT * FROM read_csv('public/datasets/acs-5yr-county/acs_5yr_county.csv', all_varchar=true);
CREATE VIEW cdc AS SELECT * FROM read_csv('public/datasets/cdc-places/cdc_places.csv', all_varchar=true);
SELECT 'ACS' AS source, count(*), count(DISTINCT GEOID),
  count(*) FILTER (WHERE NOT regexp_full_match(GEOID,'[0-9]{5}')),
  count(*) FILTER (WHERE GEOID LIKE '0%') FROM acs
UNION ALL SELECT 'CDC', count(*), count(DISTINCT county_fips),
  count(*) FILTER (WHERE NOT regexp_full_match(county_fips,'[0-9]{5}')),
  count(*) FILTER (WHERE county_fips LIKE '0%') FROM cdc;
SELECT GEOID FROM acs ANTI JOIN cdc ON GEOID=county_fips ORDER BY 1;
SELECT county_fips FROM cdc ANTI JOIN acs ON GEOID=county_fips ORDER BY 1;
CREATE VIEW joined AS SELECT GEOID,
  try_cast(median_household_income AS DOUBLE) >= 0 AS income,
  try_cast(pct_below_poverty AS DOUBLE) BETWEEN 0 AND 100 AS poverty,
  try_cast(obesity_pct AS DOUBLE) BETWEEN 0 AND 100 AS obesity,
  try_cast(diabetes_pct AS DOUBLE) BETWEEN 0 AND 100 AS diabetes
FROM acs JOIN cdc ON GEOID=county_fips;
SELECT count(*), count(DISTINCT GEOID), countif(poverty AND obesity),
  countif(poverty AND diabetes), countif(obesity AND diabetes),
  countif(income AND poverty), countif(income AND obesity), countif(income AND diabetes),
  countif(income AND poverty AND obesity AND diabetes) FROM joined;
SELECT GEOID FROM joined WHERE income IS DISTINCT FROM true;
```
