# County migration flows review (N18)

**Decision: pass for V94/V95 with a restricted, disclosed subset.** Review of the checked-in CSVs, generator and geometry at 50e5df9; counts computed directly from those blobs, not estimates. No visualization implementation.

## Provenance and meaning

The source is the Census Bureau's 2016–2020 ACS five-year county-to-county migration flow workbook, current-residence sort, not an annual time series or five years of summed moves. Columns AK/AL are weighted estimated movers and their 90% margin of error in persons. See [source and generation notes](../../public/datasets/acs-migration-flows/README.md). Origin is residence one year ago (C/D); destination is current residence (A/B). Do not reverse the arcs or call the estimates precise counts. The generator excludes noncounty foreign/island origins and nonpositive estimates; its source README reports 10,219 excluded foreign/island rows. Suppression/zero/absence cannot be distinguished from the exported edge list: absent edges are **not** evidence of zero movement. Puerto Rico county-equivalents are included where present (3,853 edges involving prefix 72).

## Measured coverage

| Metric                                                 |        Result |
| ------------------------------------------------------ | ------------: |
| Edges and unique ordered pairs                         |       254,348 |
| Distinct origins / destinations                        | 3,220 / 3,219 |
| Sum of estimated movers in retained edges              |    18,061,885 |
| Invalid five-character endpoints / self flows          |         0 / 0 |
| Missing or nonpositive flows / invalid or missing MOEs |         0 / 0 |
| Endpoint lookup codes                                  |         3,221 |
| Edges with missing lookup endpoint                     |             0 |
| County geometry features                               |         3,221 |
| Edges with missing geometry endpoint                   |           155 |

Unmatched geometry codes: 02063, 02066, 02158, 46102. Do not replace them with nearby counties or silently drop them in a nationwide claim; different county vintages require separate reconciliation.

## Teaching subset

Select directed flows into New York (destination FIPS prefix 36), at least 500 estimated movers, estimate greater than its MOE, both endpoints matched to geometry, no self-flow. The threshold is a teaching filter, not a statistical significance test or an exhaustive account of migration. **207 edges, 72 origins, 39 destinations, sum 380,215**. Largest retained edge: New York County (36061) to Kings County (36047), 21,743 ± 1,419. Use arrows for direction; show estimate and MOE in tooltips. Do not sum MOEs as if independent or infer net population change. Disclose subset and ACS vintage. V95 can expose an interactive origin/destination selector using the same gate.

## Reproduction (DuckDB, repo root)

```sql
CREATE VIEW edges AS SELECT origin_geoid, dest_geoid,
  try_cast(flow AS BIGINT) AS flow, try_cast(moe AS BIGINT) AS moe
FROM read_csv('public/datasets/acs-migration-flows/county_to_county_flows.csv', all_varchar=true);
CREATE VIEW lookup AS SELECT * FROM read_csv('public/datasets/acs-migration-flows/county_geoids.csv', all_varchar=true);
CREATE VIEW geometry AS SELECT feature.id::VARCHAR AS geoid
FROM read_json_auto('public/datasets/us-county-geometry/geojson-counties-fips.json'), unnest(features) AS t(feature);
SELECT count(*), count(DISTINCT (origin_geoid,dest_geoid)), count(DISTINCT origin_geoid),
  count(DISTINCT dest_geoid), sum(flow),
  count(*) FILTER (WHERE NOT regexp_full_match(origin_geoid,'[0-9]{5}') OR NOT regexp_full_match(dest_geoid,'[0-9]{5}')),
  count(*) FILTER (WHERE origin_geoid=dest_geoid),
  count(*) FILTER (WHERE flow IS NULL OR flow<=0),
  count(*) FILTER (WHERE moe IS NULL OR moe<0),
  count(*) FILTER (WHERE starts_with(origin_geoid,'72') OR starts_with(dest_geoid,'72'))
FROM edges;
SELECT count(*) FROM edges e LEFT JOIN lookup o ON e.origin_geoid=o.geoid LEFT JOIN lookup d ON e.dest_geoid=d.geoid
WHERE o.geoid IS NULL OR d.geoid IS NULL;
SELECT count(*) FROM edges e LEFT JOIN geometry o ON e.origin_geoid=o.geoid LEFT JOIN geometry d ON e.dest_geoid=d.geoid
WHERE o.geoid IS NULL OR d.geoid IS NULL;
SELECT DISTINCT endpoint FROM (SELECT origin_geoid AS endpoint FROM edges UNION SELECT dest_geoid FROM edges)
ANTI JOIN geometry ON endpoint=geoid ORDER BY endpoint;
SELECT count(*), count(DISTINCT origin_geoid), count(DISTINCT dest_geoid), sum(flow)
FROM edges JOIN geometry o ON origin_geoid=o.geoid JOIN geometry d ON dest_geoid=d.geoid
WHERE starts_with(dest_geoid,'36') AND origin_geoid<>dest_geoid AND flow>=500 AND moe>=0 AND flow>moe;
```

The counts were computed with JavaScript from GitHub blob contents; the DuckDB script is supplied for reproduction but was not executed. The unit gate validates the exact reviewed snapshot in CI.
