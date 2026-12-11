# Migrant Deaths Explorer

A course rewrite of [Migrant Deaths Linked Views with Fast Brushing](https://vizhub.com/viz/a95f227912474d4a9bbe88a3c6c33ab9).
The map and monthly histogram have independent resize observers. Brush the
histogram or use the date inputs to filter the map, and clear the filter to
restore all mappable incidents. The histogram always shows the full timeline.

Before running or packaging this example, fetch the local snapshot from the
repository root:

```sh
node public/datasets/migrant-deaths/fetch-migrant-deaths.mjs
```

The historical CSV is intentionally unbundled. A clean checkout without the
file will fail dataset-presence validation. Do not commit it or publish a
packaged copy until the [dataset review](../../../docs/data-reviews/migrant-deaths.md)
is resolved.

Source: IOM's Missing Migrants Project, Curran Kelleher's October 2019
archived subset. Map geometry: Natural Earth. Each mapped circle is a recorded
incident; totals are reported dead and missing, not a comprehensive count.
The histogram includes dated records even without usable map coordinates.
