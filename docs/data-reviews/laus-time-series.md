# LAUS time-series review (N19)

**Decision: pass for V141 as an annual overview-and-detail chart; hold for a monthly chart.** Reviewed the checked-in BLS LAUS CSV and its generator at 50e5df9. No lesson implementation.

## Source and limitations

BLS Local Area Unemployment Statistics county series (`LAUCN`, not seasonally adjusted). The generator reads monthly observations from the eight CurrentU decadal files, excludes published M13 annual averages, deduplicates series/year/month (first encountered wins), then averages available monthly values separately for each measure and rounds to one decimal. Thus the checked-in series is annual arithmetic means of available months, not a monthly panel or necessarily the official annual average. The generator does not require twelve months per measure/year or retain preliminary/revised footnotes or revision vintage. **Missing months and preliminary/revised status cannot be recovered from this CSV.** No interpolation or zero filling; exclude 2026 because it is potentially partial. Historical data may change when regenerated. See [dataset README](../../public/datasets/bls-laus/README.md) and its generator. Use unemployment_rate in percent; count fields are not needed, avoiding the README's ambiguous thousands label.

## Measured coverage

| Metric                                                 |                                                               Result |
| ------------------------------------------------------ | -------------------------------------------------------------------: |
| Rows / distinct county-year keys                       |                                                    119,103 / 119,103 |
| Distinct county FIPS                                   |                                                                3,225 |
| Years                                                  |                                                            1990–2026 |
| Rows with invalid five-character FIPS                  |                                                                    0 |
| Missing, nonfinite, or out-of-range unemployment rates |                                                                    0 |
| Counties per year                                      | 3,217 (1990–93), 3,218 (1994–2009), 3,220 (2010–19), 3,221 (2020–26) |

Sixteen FIPS codes lack a match in the checked-in county geometry: 02063, 02066, 02158, 02201, 02232, 02280, 09110, 09120, 09130, 09140, 09150, 09160, 09170, 09180, 09190, 46102. County definition changes are not equivalent to missing observations; avoid stitching across changing boundaries without a concordance.

## Teaching subset

Select New York counties (`state_abbr='NY'`, 36 prefix), 2000–2025 inclusive, and plot annual mean unemployment rate (%) with county selector, Albany County (36001) as initial series. All 62 counties have exactly 26 distinct year observations and match the geometry: **1,612 rows**. Albany checks: 2000 3.3%, 2020 6.9%, 2025 3.4%. Do not include 2026 (3.7% in the current snapshot) or interpolate monthly values. Brush the overview by year to update the detail; show year and observed rate, allow clear/reset, and disclose the aggregation and limitations. A monthly lesson would require a separate dataset PR retaining month, status, vintage and completeness.

## Reproduction (DuckDB, repository root)

```sql
CREATE VIEW laus AS SELECT geoid, county_name, state_abbr,
  try_cast(year AS INTEGER) AS year, try_cast(unemployment_rate AS DOUBLE) AS rate
FROM read_csv('public/datasets/bls-laus/bls_laus_county.csv', all_varchar=true);
CREATE VIEW geo AS SELECT feature.id::VARCHAR AS geoid
FROM read_json_auto('public/datasets/us-county-geometry/geojson-counties-fips.json'), unnest(features) AS t(feature);
SELECT count(*), count(DISTINCT (geoid,year)), count(DISTINCT geoid), min(year), max(year),
  count(*) FILTER (WHERE NOT regexp_full_match(geoid,'[0-9]{5}')),
  count(*) FILTER (WHERE rate IS NULL OR NOT isfinite(rate) OR rate NOT BETWEEN 0 AND 100)
FROM laus;
SELECT year, count(*) FROM laus GROUP BY year ORDER BY year;
SELECT DISTINCT geoid FROM laus ANTI JOIN geo USING (geoid) ORDER BY geoid;
CREATE VIEW ny AS SELECT * FROM laus WHERE state_abbr='NY' AND starts_with(geoid,'36') AND year BETWEEN 2000 AND 2025;
SELECT count(*), count(DISTINCT geoid) FROM ny;
SELECT geoid, count(DISTINCT year) FROM ny GROUP BY geoid HAVING count(DISTINCT year)<>26;
SELECT DISTINCT geoid FROM ny ANTI JOIN geo USING (geoid);
SELECT year, rate FROM ny WHERE geoid='36001' AND year IN (2000,2020,2025);
```

Counts computed directly with JavaScript over the checked-in GitHub blobs. DuckDB SQL supplied for reproduction but not executed. Unit gate checks the reviewed annual subset in CI.
