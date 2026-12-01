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
release. The script's direct download URL is provisional. If it fails, use the
source page's Download > Comma option (unfiltered) to save the ZIP locally:

```sh
python3 download.py --input /path/to/download.zip --expected-rows 43861
```

The source page limits exports to 100,000 records. If coverage grows to that
limit, partition the download by country or year and reconcile counts before
using the data. The script rejects exports at or above the cap, empty data,
unexpected schemas and unrecognized count formats. It writes atomically after
validation and reports repeated dimensional keys without discarding them.

## Output schema

| Column | Meaning |
| --- | --- |
| country | Country or area as reported by UNSD |
| year | Census/reference year |
| area | Total, Urban or Rural |
| sex | Both Sexes, Male or Female |
| language | Reported language or aggregate category |
| population | Nonnegative integer count; blank for recognized missing values |
| recordType | Census/reporting methodology |
| reliability | Reported reliability category |
| sourceYear | Source publication year, distinct from reference year |
| rawValue | Original count text (trimmed) |
| sourceMetadata | JSON of extra columns, including any codes or footnote fields |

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

The actual ZIP and generated CSV have not been verified. The generated
`data.csv` is intentionally not committed in this initial PR. Before adding
it, run the live refresh, confirm the headers, inspect any footnotes (including
any notes in separate files or footer sections), reconcile record counts and
coverage, inspect repeated dimensional keys and missing values, and confirm
redistribution conditions. Synthetic offline tests cover the intended parser,
not the upstream export itself.

## Course repository integration

This is a preparation-only dataset; it is not yet available as a published CSV. From the repository root, use `node scripts/datasets/un-population-by-language/fetch-un-language.mjs` (forward any arguments shown above); set `PYTHON` to the absolute path of the configured Python executable if needed. The existing Python converter and offline tests are retained to avoid changing unverified parsing behavior. Keep raw and generated files in `scripts/datasets/un-population-by-language/`, outside Vite's public assets. Do not pass an output path under `public/` before verifying the source, coverage, mappings and redistribution rights. Once approved, publish the validated CSV as `un_population_by_language.csv` here and update the central dataset index with measured size and row count. No example registration is needed until an example consumes it.
