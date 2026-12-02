# UN Population by Language

Official census observations from the United Nations Statistics Division (UNSD),
Demographic Statistics Database, table 27: [Population by language, sex and
urban/rural residence](https://data.un.org/Data.aspx?d=POP&f=tableCode%3A27).

The source page checked on 2026-11-25 lists 43,861 records, 92 countries/areas,
and reference years 1995–2024. Its last update is 2026-08-10. Coverage is
irregular: these are census observations, not a complete annual global panel.

## Refresh

Requires Python 3.8+ and no third-party packages. Run from the repository root after changing to `scripts/datasets/un-population-by-language`:

```sh
python3 download.py --expected-rows 43861
python3 -m unittest -v
```

Check the current source record count and substitute it when refreshing a newer
release. The download handler is the UNdata legacy export endpoint
(`https://data.un.org/legacy/Handlers/DownloadHandler.ashx`); the site root now
serves the UN System Data Commons single-page app, so the old `/Handlers/` path
returns HTML instead of the ZIP. If the live fetch fails, use the source page's
Download > Comma option (unfiltered) to save the ZIP locally:

```sh
python3 download.py --input /path/to/download.zip --expected-rows 43861
```

The export ends with a blank line and a `footnoteSeqID,Footnote` table; the
converter maps the per-row `Value Footnotes` ids onto that text. The source page
limits exports to 100,000 records. If coverage grows to that limit, partition
the download by country or year and reconcile counts before using the data. The
script rejects exports at or above the cap, empty data, unexpected schemas and
unrecognized count formats. It writes atomically after validation and reports
repeated dimensional keys without discarding them.

## Output schema

| Column | Meaning |
| --- | --- |
| country | Country or area as reported by UNSD |
| year | Census/reference year |
| area | Total, Urban or Rural |
| sex | Both Sexes, Male or Female |
| language | Reported language or aggregate category |
| population | Nonnegative count; usually an integer, but a few 2008 estimates (Algeria, Cayman Islands, Switzerland) carry decimals; blank for recognized missing values |
| recordType | Census/reporting methodology |
| reliability | Reported reliability category |
| sourceYear | Source publication year, distinct from reference year |
| rawValue | Original count text (trimmed) |
| footnotes | Text of the source footnotes referenced by the row's `Value Footnotes` id(s), joined with `\|` |
| sourceMetadata | JSON of extra columns, including the raw `Value Footnotes` ids |

No country/language concordance, interpolation, deduplication, or estimation
is applied. The five dimensions alone may not uniquely identify an observation.
Use record type, source year, reliability and supplementary metadata when
resolving repeats; inspect the source notes before comparing observations.
Never sum Total with Urban/Rural, Both Sexes with Male/Female, or Total
language with individual categories. Language definitions (mother tongue,
home language, spoken language, etc.) may vary by census, and speakers may
overlap. Do not treat missing values as zero.

## Attribution and validation

Source: United Nations Statistics Division, Demographic Statistics Database,
Population by language, sex and urban/rural residence, UNdata table 27.
Review the [UNdata conditions of use](https://data.un.org/Host.aspx?Content=TermsOfUse)
and source-specific notes before redistribution; retain attribution.

The published CSV was refreshed from the live legacy export on 2026-12-02 and
matches the source page: 43,861 records, 92 countries/areas, reference years
1995–2024, no missing counts and no repeated dimensional keys. The export ships
two identical `Value Footnotes` columns; both are retained in `sourceMetadata`,
and the footnote text is expanded into the `footnotes` column. Synthetic offline
tests cover the parser, including duplicate headers, the trailing footnote
table and decimal counts.

## Course repository integration

The validated CSV is published as `un_population_by_language.csv` (43,861 rows,
~14 MB). To regenerate, run from the repository root:

```sh
node scripts/datasets/un-population-by-language/fetch-un-language.mjs --expected-rows 43861 \
  --output public/datasets/un-population-by-language/un_population_by_language.csv
```

Set `PYTHON` to the absolute path of the configured Python executable if needed.
Raw downloads and the working converter stay in
`scripts/datasets/un-population-by-language/`. No example registration is needed
until an example consumes the dataset.
