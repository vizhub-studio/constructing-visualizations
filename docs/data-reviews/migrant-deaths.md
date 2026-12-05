# Migrant deaths incident review

**Decision — hold V83 and dependent V84, V85, V121 and V131.** The reference visualization does not establish which release may be redistributed. No approved incident extract or release-specific terms appear in the repository. A map of recorded incidents would describe reporting coverage as well as mortality.

## Candidate and scope

Use the International Organization for Migration’s [Missing Migrants Project](https://missingmigrants.iom.int/) as the candidate global incident series from 2014 onward. Pin an export date, geographic subset, data dictionary, release URL, checksum and redistribution terms before packaging. Record the last covered incident date from the extract. An incident may represent several people. Keep deaths and missing persons separately and distinguish year-only dates, approximate locations and unknown coordinates. Do not infer exact locations from country or route centroids.

## Profile after rights clearance

Map source fields to incident_id, incident_year, incident_date, latitude, longitude, location_quality, dead, missing and source_reference. Preserve empty fields as NULL. Run against the normalized staging table:

```sql
SELECT incident_year, count(*) AS reports, count(DISTINCT incident_id) AS ids,
 count(*) FILTER (WHERE incident_date IS NULL) AS undated,
 count(*) FILTER (WHERE latitude IS NULL OR longitude IS NULL) AS unlocated,
 count(*) FILTER (WHERE abs(latitude)>90 OR abs(longitude)>180) AS invalid_location,
 count(dead) AS known_death_counts, sum(dead) AS documented_deaths,
 count(missing) AS known_missing_counts, sum(missing) AS documented_missing
FROM incidents GROUP BY incident_year ORDER BY incident_year;
SELECT incident_id,count(*) FROM incidents GROUP BY incident_id HAVING count(*)>1;
SELECT location_quality,count(*) FROM incidents GROUP BY location_quality;
```

Investigate similar reports sharing location, date and source before deduplication. Report unmappable incidents alongside the map, label totals as documented minimums, and aggregate sensitive or uncertain locations. Publish no individual identities. Lift the hold after release-specific rights, precision codes and these profile results are recorded.
