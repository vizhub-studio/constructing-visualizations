# County unemployment and attainment for example 040

**Hold N38.** The [reference visualization](https://vizhub.com/viz/0cea9786a7f94dd4b2e49982e3aa4f04) names BLS unemployment for August 2016, USDA educational attainment for 2018–22 and US Atlas county geometry. Its filenames do not establish the upstream revision, source flags or redistribution terms of each derivative. The repository's [LAUS review](laus-time-series.md) and [county indicators review](county-indicators.md) cover different inputs. Their join counts cannot certify this pair.

| Input              | Evidence required for release                                                                                                                                                                                        |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| BLS LAUS           | Pin the August 2016 county rate release, revision date, seasonal-adjustment status, labor-force universe, flags, URL and license. Check for annual averages or aggregate areas accidentally mixed into the extract.  |
| USDA ERS education | Pin the county-level education workbook and column for the percentage of adults aged 25+ with a bachelor's degree or higher, 2018–22. Record workbook notes, original ACS source, suppression rules and reuse terms. |
| Geometry           | Pin US Atlas version, originating Census boundary vintage, topology object, county-equivalent definitions, attribution and redistribution terms.                                                                     |

## Existing repository inputs

The [LAUS export](../../public/datasets/bls-laus/README.md) contains 119,103 annual county records across 3,225 counties. Its 2016 observation is an annual average and cannot recover August unemployment. The generator identifies the relevant upstream [2015–19 BLS series](https://download.bls.gov/pub/time.series/la/la.data.0.CurrentU15-19); resolve the county rate series through the area and series dictionaries, then retain period M08 of 2016. The [ACS export](../../public/datasets/acs-5yr-county/README.md) includes bachelor's-or-higher percentages for a different five-year window (2019–23). The [Gazetteer extract](../../public/datasets/census-county-boundaries/README.md) provides 3,222 centroid points and lacks polygon rings. None of these three files supplies the exact input needed by the reference map.

## Reproducible acceptance query

Stage three tables `geometry(fips)`, `unemployment(fips,rate)` and `education(fips,rate)`. Preserve identifiers as strings during import. Remove national/state aggregates by geography type before profiling; retain independent cities and valid county equivalents. Keep suppressed values NULL. Check five-digit form and uniqueness separately for each table before joining:

```sql
WITH keys AS (
 SELECT 'geometry' AS src,fips FROM geometry UNION ALL
 SELECT 'unemployment',fips FROM unemployment UNION ALL
 SELECT 'education',fips FROM education)
SELECT src,fips,count(*) FROM keys GROUP BY src,fips
HAVING fips IS NULL OR NOT regexp_full_match(fips,'[0-9]{5}') OR count(*)<>1;
CREATE TEMP VIEW coverage AS
SELECT fips,g.fips IS NOT NULL AS shape,u.fips IS NOT NULL AS labor,
 e.fips IS NOT NULL AS edu,u.rate AS unemployment_rate,e.rate AS attainment
FROM geometry g FULL JOIN unemployment u USING(fips)
FULL JOIN education e USING(fips);
SELECT shape,labor,edu,count(*) FROM coverage GROUP BY ALL;
SELECT * FROM coverage WHERE NOT (shape AND labor AND edu)
 OR unemployment_rate IS NULL OR attainment IS NULL
 OR unemployment_rate NOT BETWEEN 0 AND 100 OR attainment NOT BETWEEN 0 AND 100
ORDER BY fips;
```

Record exact source checksums, row/unique counts, join overlap and unmatched IDs including Alaska geography changes and Puerto Rico coverage. Classify vintage changes individually. Multi-county mergers require compatible denominators before recomputing rates. Show separate time labels and count missing observations outside histogram bins. The replacement of 040 awaits both rights evidence and measured coverage on these exact files.
