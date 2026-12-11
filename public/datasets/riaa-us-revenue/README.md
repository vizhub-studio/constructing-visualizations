# RIAA U.S. recorded music revenue

The CSV is the historical teaching snapshot used by [Curran Kelleher's
RIAA Music Format Historical Trends](https://vizhub.com/curran/riaa-music-format-historical-trends).
Source: Recording Industry Association of America; downloadable copy in
[D3 v7.9.0](https://github.com/d3/d3/blob/v7.9.0/docs/public/data/riaa-us-revenue.csv).
The original visualization credits the University of Oregon mirror of
the same D3 release. Byte parity with the VizHub export has not been verified.

| Column | Meaning |
| --- | --- |
| `format` | Individual format, such as CD or Cassette. |
| `group` | Format family, such as Disc, Tape, Download or Streaming. |
| `year` | January 1 UTC of the reporting year (1973–2019). |
| `revenue` | Inflation-adjusted revenue in millions of U.S. dollars. |

From the course root with Node.js 18 or newer:

```sh
node public/datasets/riaa-us-revenue/fetch-riaa-us-revenue.mjs
```

The script writes the original four-column CSV next to it. The dataset is
not bundled. Confirm release-specific redistribution terms before shipping
the CSV in a course package or publishing a hosted copy.
