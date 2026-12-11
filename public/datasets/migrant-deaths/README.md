# Migrant deaths and disappearances (October 2019 snapshot)

A historical, global subset of recorded migration incidents from the
[International Organization for Migration's Missing Migrants Project](https://missingmigrants.iom.int/).
[Curran Kelleher's archived CSV](https://gist.github.com/curran/a9656d711a8ad31d812b8f9963ac441c) is linked from
[Missing Migrants on a Map](https://vizhub.com/viz/2d82ff9133fa4b5c8cb3ccade8e8ab90),
an ancestor of Migrant Deaths Linked Views with Fast Brushing.

## Dataset file

`MissingMigrants-Global-2019-10-08T09-47-14-subset.csv` is generated locally, not checked in. October 8, 2019
identifies the snapshot, not a filter that limits incident dates to 2019.

| Column | Type | Meaning |
|---|---|---|
| `Reported Date` | Text date | The reported date recorded in the snapshot. |
| `Total Dead and Missing` | Count | Combined reported dead and missing for the incident, not a deaths-only count. |
| `Location Coordinates` | Text | Latitude and longitude as one comma-separated field; the archive does not include a location precision field. |

These are recorded incidents, not a comprehensive count. A row is an incident,
not an individual person. The archive has only the three columns above;
it cannot separate deaths from disappearances or establish that coordinates are
exact. Do not interpret a missing record as evidence that no incident occurred.

## Regeneration

From the repository root with Node.js 18 or newer:

```bash
node public/datasets/migrant-deaths/fetch-migrant-deaths.mjs
```

The script fetches the [pinned raw snapshot](https://gist.github.com/curran/a9656d711a8ad31d812b8f9963ac441c/raw/c22144062566de911ba32509613c84af2a99e8e2/MissingMigrants-Global-2019-10-08T09-47-14-subset.csv),
checks the CSV header, and writes the original bytes beside the script. It does
not filter, normalize, or refresh the records from a newer release.

## Attribution and redistribution

Source: IOM's Missing Migrants Project. Archived three-column subset: Curran
Kelleher. This directory ships the downloader, not the data. Confirm the
archive's applicable terms before redistributing it; see the
[course data review](../../../docs/data-reviews/migrant-deaths.md).
