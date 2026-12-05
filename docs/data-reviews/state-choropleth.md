# State choropleth review

**Hold V97 and downstream V98.** The checked-in ACS extract has county observations. The boundary table has county records. Neither constitutes a tested state-level estimate joined to same-vintage state polygons.

## Proposed release

Use the Census Bureau's 2023 cartographic boundary state polygons (1:20 million) and 2019–2023 ACS 5-year state estimates. Pin the archive, checksum and extraction date. Fetch [ACS B17001](https://api.census.gov/data/2023/acs/acs5/groups/B17001.html) at `for=state:*`. Join boundary STATEFP to the API state identifier as two-character text. Keep multipart states intact. Retain Alaska and Hawaii in labeled insets. Scope the display to the 50 states and DC. Report Puerto Rico (72) separately and enumerate other territories excluded from the geometry.

Use poverty percentage = 100 × B17001_002E / B17001_001E. The numerator counts people below poverty level and the denominator counts people for whom poverty status was determined. Use the published state counts. County percentages have different denominators. Treat missing, suppressed or negative sentinel counts and zero denominators as unavailable.

## Release check

Load the selected boundary features and state estimates into tables with text keys. Inspect the full anti-join before restricting the display universe.

```sql
SELECT statefp,count(*) FROM shapes GROUP BY statefp HAVING count(*)<>1;
SELECT state,count(*) FROM estimates GROUP BY state HAVING count(*)<>1;
SELECT coalesce(statefp,state) AS fips, statefp IS NULL AS lacks_geometry,
       state IS NULL AS lacks_estimate
FROM shapes FULL JOIN estimates ON statefp=state
WHERE statefp IS NULL OR state IS NULL ORDER BY 1;
SELECT state FROM estimates WHERE NOT regexp_full_match(state,'[0-9]{2}')
 OR poor IS NULL OR universe IS NULL OR universe<=0 OR poor<0 OR poor>universe;
```

Record unique feature and estimate counts, the 51 included FIPS and all excluded identifiers. Verify projection/insets against the full multipart geometry. Those results, a versioned input manifest and attribution are required to lift the hold.
