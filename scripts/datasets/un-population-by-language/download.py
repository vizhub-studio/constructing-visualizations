"""Download and normalize UNdata POP table 27 (standard library only)."""
import argparse
import csv
import io
import json
import re
import sys
import tempfile
import zipfile
from collections import Counter
from pathlib import Path
from urllib.request import urlopen

URL = ("https://data.un.org/Handlers/DownloadHandler.ashx"
       "?DataFilter=tableCode%3A27&DataMartId=POP&Format=csv")
COLUMNS = {
    "Country or Area": "country", "Year": "year", "Area": "area",
    "Sex": "sex", "Language": "language", "Value": "population",
    "Record Type": "recordType", "Reliability": "reliability",
    "Source Year": "sourceYear",
}
DIMENSIONS = ("country", "year", "area", "sex", "language")
FIELDS = [*COLUMNS.values(), "rawValue", "sourceMetadata"]
MAX_ROWS = 100_000


def normalize(payload, expected_rows=None):
    with zipfile.ZipFile(io.BytesIO(payload)) as archive:
        names = [n for n in archive.namelist() if n.lower().endswith(".csv")]
        if len(names) != 1:
            raise ValueError("Expected exactly one CSV in the ZIP")
        contents = archive.read(names[0]).decode("utf-8-sig")
    reader = csv.DictReader(io.StringIO(contents, newline=""))
    headers = reader.fieldnames or []
    if len(headers) != len(set(headers)) or not set(COLUMNS).issubset(headers):
        raise ValueError(f"Unexpected source headers: {headers}")
    rows = []
    for source in reader:
        if None in source or any(v is None for v in source.values()):
            raise ValueError(f"Malformed CSV row {reader.line_num}")
        if not any(v.strip() for v in source.values()):
            continue
        row = {dst: source[src].strip() for src, dst in COLUMNS.items()}
        if any(not row[k] for k in DIMENSIONS):
            raise ValueError(f"Missing dimension at row {reader.line_num}")
        if not re.fullmatch(r"[0-9]{4}", row["year"]):
            raise ValueError(f"Invalid year at row {reader.line_num}")
        raw = row["population"]
        row["rawValue"] = raw
        if raw in ("", "..", "...", "…"):
            row["population"] = ""
        elif re.fullmatch(r"[0-9]+|[0-9]{1,3}(?:,[0-9]{3})+", raw):
            row["population"] = int(raw.replace(",", ""))
        else:
            raise ValueError(f"Unexpected count at row {reader.line_num}: {raw!r}")
        row["sourceMetadata"] = json.dumps(
            {k: v for k, v in source.items() if k not in COLUMNS},
            ensure_ascii=False, sort_keys=True,
        )
        rows.append(row)
    if not rows or len(rows) >= MAX_ROWS:
        raise ValueError("Empty or potentially truncated export (100,000-row cap)")
    if expected_rows is not None and len(rows) != expected_rows:
        raise ValueError(f"Expected {expected_rows} records, got {len(rows)}")
    return rows


def write_csv(rows, output):
    output = Path(output)
    temp = None
    try:
        with tempfile.NamedTemporaryFile(
            mode="w", encoding="utf-8", newline="", dir=output.parent,
            delete=False
        ) as handle:
            temp = Path(handle.name)
            writer = csv.DictWriter(handle, fieldnames=FIELDS)
            writer.writeheader()
            writer.writerows(rows)
        temp.replace(output)
    finally:
        if temp is not None and temp.exists():
            temp.unlink()


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--input", type=Path, help="Previously downloaded UN ZIP")
    parser.add_argument("--output", type=Path,
                        default=Path(__file__).with_name("data.csv"))
    parser.add_argument("--expected-rows", type=int,
                        help="Match the current record count on the source page")
    args = parser.parse_args(argv)
    if args.input:
        payload = args.input.read_bytes()
    else:
        with urlopen(URL, timeout=120) as response:
            payload = response.read()
    rows = normalize(payload, args.expected_rows)
    keys = Counter(tuple(row[k] for k in DIMENSIONS) for row in rows)
    duplicate_keys = sum(n > 1 for n in keys.values())
    if duplicate_keys:
        print(f"Warning: {duplicate_keys} repeated dimensional keys; "
              "all source rows retained.", file=sys.stderr)
    write_csv(rows, args.output)
    print(f"Wrote {len(rows):,} records to {args.output}; "
          f"{len({row['country'] for row in rows})} countries/areas; "
          f"{min(row['year'] for row in rows)}–{max(row['year'] for row in rows)}; "
          f"{sum(row['population'] == '' for row in rows)} missing counts.")


if __name__ == "__main__":
    main()
