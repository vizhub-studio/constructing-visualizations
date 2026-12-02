# Plan: Generate the Pew Global Religious Futures data files

Status: **blocked on authenticated source** — tooling works, source workbook not
available locally or via a public URL.

Branch: `feat/dataset-pew-global-religious-futures`

## Goal

Run the existing preparation scripts to produce `data.csv` from the Pew Global
Religious Futures dataset (estimates and projections for 2010–2070), and
eventually publish a validated `pew_global_religious_futures.csv`.

## What exists

All tooling lives in `scripts/datasets/pew-global-religious-futures/` (kept out
of Vite's `public/` until rights and data quality are verified):

| File | Purpose |
| --- | --- |
| `fetch-pew.mjs` | Node launcher that shells out to `prepare.py` (uses `PYTHON` if set) |
| `prepare.py` | Python 3.10+ converter: XLSX → tidy CSV |
| `test_prepare.py` | Offline unit tests (synthetic workbook, no network) |
| `schema.json` | Output columns / grain documentation |
| `mapping.example.json` | Provisional column mapping (unverified) |
| `requirements.txt` | `openpyxl==3.1.5` |
| `.gitignore` | Ignores `source.xlsx`, `*.csv`, `mapping.local.json`, `.venv/`, etc. |

Documentation:

- `scripts/datasets/pew-global-religious-futures/README.md` — local workspace notes
- `public/datasets/pew-global-religious-futures/README.md` — full dataset docs
- `public/datasets/README.md` — central index; currently states preparation is
  pending authorized source verification and redistribution review
- `docs/DATASETS.md` — course-level dataset rationale (Pew global religion)

## What was verified locally

Environment set up and offline tests pass:

```sh
cd scripts/datasets/pew-global-religious-futures
python3 -m venv .venv
./.venv/bin/python -m pip install -r requirements.txt   # openpyxl 3.1.5
./.venv/bin/python -m unittest -v                        # Ran 3 tests ... OK
```

The Node launcher is wired correctly:

```sh
PYTHON="$PWD/scripts/datasets/pew-global-religious-futures/.venv/bin/python" \
  node scripts/datasets/pew-global-religious-futures/fetch-pew.mjs --list-sheets
```

## Blocker: the source workbook is login-gated

`prepare.py` requires the Pew rounded-count workbook. It does **not** automate
login, and by design rejects anything that isn't an XLSX. Findings:

- No `source.xlsx` and no `PEW_DOWNLOAD_URL` env var are present.
- Running the launcher fails with `FileNotFoundError: 'source.xlsx'`.
- The public dataset page returns HTTP 200 but exposes **no direct
  `.xlsx`/`.xls`/`.zip` link**; the download is handled client-side by
  `prc-datasets` + `prc-user-accounts/content-gate`.
- The WP REST metadata (`https://www.pewresearch.org/wp-json/wp/v2/datasets/3235`)
  contains no file URL.
- A direct URL attempt must be HTTPS; a redirect to non-HTTPS or a non-XLSX
  (e.g. login page) is rejected rather than saved.

Source page:
<https://www.pewresearch.org/dataset/global-religious-futures-dataset-estimates-and-projections-for-2010-2070/>

Citation: Hackett, Conrad, Marcin Stonawski, Yunping Tong and Stephanie Kramer
(2026). Global Religious Futures Dataset: Estimates and Projections for
2010–2070. Pew Research Center. <https://doi.org/10.58094/z4ze-b987>

## Path forward

### Option A — local workbook (preferred)

1. Sign in on the source page, accept applicable terms, and save the workbook as
   `scripts/datasets/pew-global-religious-futures/source.xlsx`.
2. Inspect the real sheet layout:
   ```sh
   PYTHON="$PWD/.venv/bin/python" node .../fetch-pew.mjs --list-sheets
   ```
3. Copy `mapping.example.json` → `mapping.local.json` and adjust to the actual
   rounded-count worksheet (sheet name, header row, country/year fields, and
   either wide religion columns or long religion/population fields).
4. Generate the CSV:
   ```sh
   PYTHON="$PWD/.venv/bin/python" node .../fetch-pew.mjs
   ```
5. Re-run `python -m unittest -v` and hand-check counts, missing/censored
   values, coverage, and country concordance.

### Option B — authorized direct HTTPS URL

Set `PEW_DOWNLOAD_URL` to an authorized direct HTTPS workbook URL (do not
commit it), then:

```sh
PYTHON="$PWD/.venv/bin/python" node .../fetch-pew.mjs --url "$PEW_DOWNLOAD_URL" --list-sheets
```

## Verification / open questions

- `mapping.example.json` is **provisional**: the authenticated workbook has not
  been inspected. It assumes one country-year per row and religion-specific
  columns; the real layout may differ (years in columns, multi-row headers,
  long format). Extend the adapter rather than guessing.
- Confirm the workbook uses person counts, not thousands or percentages.
- Select only country/territory observations — exclude aggregate regions, world
  totals, and footnote rows.
- `populationUpperBound` is exclusive; an empty population with a bound is a
  censored observation; two empty count fields mean missing. Do not sum
  incomplete/censored groups as complete.
- A country concordance and completeness checks against the real workbook are
  follow-up work.
- Do not publish to `public/` until source, coverage, mappings, and
  redistribution rights are verified. On approval, publish as
  `public/datasets/pew-global-religious-futures/pew_global_religious_futures.csv`
  and update `public/datasets/README.md` with measured size and row count.
- Review [Pew's terms](https://www.pewresearch.org/terms-and-conditions/) before
  redistribution, public hosting, or VizHub import; the tooling is not a grant
  of rights to the source data.

## Next action

Waiting on the source workbook (Option A) or an authorized direct URL
(Option B). Once supplied, complete mapping, generate `data.csv`, and run the
full example verification (`npm run validate:examples`, `npm run lint`,
`npm run build`).
