# Pew Global Religious Futures, 2010–2070

Source: [Pew Research Center dataset, November 18, 2026](https://www.pewresearch.org/dataset/global-religious-futures-dataset-estimates-and-projections-for-2010-2070/).

Citation: Hackett, Conrad, Marcin Stonawski, Yunping Tong and Stephanie Kramer (2026). Global Religious Futures Dataset: Estimates and Projections for 2010–2070. Pew Research Center. https://doi.org/10.58094/z4ze-b987

See the [methodology](https://www.pewresearch.org/religion/2026/11/18/methodology-future-of-world-religions/).

The release covers seven religious groups in 201 countries and territories at decadal intervals. 2010 and 2020 are estimates; 2030–2070 are projections. Pew recommends using its rounded-count worksheet for reporting. Do not replace a threshold such as <10,000 with an exact count.

## Reproduce locally

Python 3.10+ with openpyxl is used to read Excel directly, without changing the course's JavaScript dependencies.

```sh
cd scripts/datasets/pew-global-religious-futures
python -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
```

Sign in on the official source page, accept applicable terms and save the workbook as source.xlsx. Alternatively, if Pew provides you an authorized direct HTTPS workbook URL that works without additional session credentials, supply it to the script:

```sh
python prepare.py --url "$PEW_DOWNLOAD_URL" --list-sheets
```

The script does not automate login or bypass the download gate; do not commit a signed URL. A login page is rejected, rather than saved as the source workbook. If the download is a ZIP containing the workbook, extract the workbook manually.

For a local workbook:

```sh
python prepare.py --list-sheets
cp mapping.example.json mapping.local.json
# Edit mapping.local.json to match the actual rounded-count worksheet.
python prepare.py
python -m unittest -v
```

The example mapping is intentionally provisional: the authenticated workbook has not been inspected. It assumes one country-year per row and religion-specific columns. The alternative long format uses the same sheet, headerRow, country and year fields, plus religion and population (header names) instead of religions. Optional religionLabels maps source category labels to the normalized labels. Optional countryCode names the source identifier column; blank means unavailable, not an inferred ISO code. Verify the workbook uses person counts, not thousands or percentages. Select only country/territory observations; exclude aggregate regions, world totals, and footnote rows before conversion. If the workbook has a different layout (e.g. years in columns or multi-row headers), extend the adapter rather than guessing.

## Output

data.csv has the columns described in schema.json. Grain: country/territory × year × religion. The seven normalized religion labels are Christian, Muslim, Hindu, Buddhist, Jewish, Other religions, and Unaffiliated. populationUpperBound is exclusive; an empty population with a bound is a censored observation, and two empty count fields mean missing. Rounded counts are not exact headcounts; do not sum incomplete or censored groups as if they were complete. A country concordance and completeness checks against the real workbook are follow-up work; no source-specific mapping is claimed to be verified.

The source workbook, generated data, and local configuration are ignored by Git. Review [Pew's terms](https://www.pewresearch.org/terms-and-conditions/) and obtain any required permission before redistribution, public hosting, or VizHub import. The tooling is not a grant of rights to the source data.

## Course repository integration

This is a preparation-only dataset; no CSV is published yet. From the repository root, use `node scripts/datasets/pew-global-religious-futures/fetch-pew.mjs` (forward any arguments shown above); set `PYTHON` to the absolute path of the configured Python executable if needed. The Python converter and offline tests are retained behind the Node launcher to avoid changing unverified parsing behavior. Keep source and generated files in `scripts/datasets/pew-global-religious-futures/`, outside Vite's public assets. Do not output to `public/` until the source, coverage, mappings and redistribution rights are verified. Once approved, publish the validated CSV as `pew_global_religious_futures.csv` here and update the central dataset index with measured size and row count. Existing `pew-religion` is unchanged.
