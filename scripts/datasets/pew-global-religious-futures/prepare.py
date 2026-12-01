"""Prepare the Pew rounded-count worksheet as a tidy CSV (Python 3.10+)."""
import argparse
import csv
import json
import re
import tempfile
from pathlib import Path
from urllib.parse import urlparse
from urllib.request import urlopen
from zipfile import is_zipfile

YEARS = set(range(2010, 2071, 10))
RELIGIONS = {"Christian", "Muslim", "Hindu", "Buddhist", "Jewish", "Other religions", "Unaffiliated"}
FIELDS = ["country", "countryCode", "year", "religion", "population", "populationUpperBound", "estimateType"]


def download(url, target):
    if urlparse(url).scheme != "https":
        raise ValueError("An authorized HTTPS workbook URL is required")
    with urlopen(url, timeout=60) as response:
        if urlparse(response.geturl()).scheme != "https":
            raise ValueError("Download redirected to a non-HTTPS URL")
        with tempfile.NamedTemporaryFile(dir=target.parent, delete=False) as temp:
            path = Path(temp.name)
            try:
                # A login page is not a workbook. Do not replace a valid local file.
                while chunk := response.read(65536):
                    temp.write(chunk)
                temp.flush()
                if not is_zipfile(path):
                    raise ValueError("Not an XLSX download; sign in at Pew and save the workbook locally")
                path.replace(target)
            finally:
                path.unlink(missing_ok=True)


def count(value):
    if value is None or str(value).strip() in {"", "-", "—", "NA", "N/A"}:
        return None, None
    s = str(value).strip().replace(",", "")
    match = re.fullmatch(r"(<\s*)?(\d+)(?:\.0+)?", s)
    if not match:
        raise ValueError(f"Unexpected rounded count: {value!r}")
    n = int(match[2])
    if match[1]:
        if n == 0:
            raise ValueError("Invalid upper bound")
        return None, n
    return n, None


def normalize(rows, mapping):
    """Accept long rows or wide religion columns, selected by explicit mapping."""
    seen = set()
    for row in rows:
        if all(v is None or v == "" for v in row.values()):
            continue
        country = str(row[mapping["country"]] or "").strip()
        if not country:
            raise ValueError("Missing country")
        year = int(str(row[mapping["year"]]).removesuffix(".0"))
        if year not in YEARS:
            raise ValueError(f"Unexpected year: {year}")
        code = str(row[mapping["countryCode"]] or "").strip() if mapping.get("countryCode") else ""
        if "religions" in mapping:
            values = [(religion, row[column]) for religion, column in mapping["religions"].items()]
        else:
            label = str(row[mapping["religion"]]).strip()
            religion = mapping.get("religionLabels", {}).get(label, label)
            values = [(religion, row[mapping["population"]])]
        for religion, value in values:
            if religion not in RELIGIONS:
                raise ValueError(f"Unknown religion: {religion}")
            key = (country, year, religion)
            if key in seen:
                raise ValueError(f"Duplicate observation: {key}")
            seen.add(key)
            population, upper = count(value)
            yield dict(zip(FIELDS, (country, code, year, religion, population, upper,
                                    "estimate" if year <= 2020 else "projection")))


def workbook_rows(path, mapping):
    from openpyxl import load_workbook
    with path.open("rb") as handle:
        book = load_workbook(handle, read_only=True, data_only=True)
        try:
            sheet = book[mapping["sheet"]]
            rows = sheet.iter_rows(min_row=mapping.get("headerRow", 1), values_only=True)
            headers = [str(v).strip() if v is not None else None for v in next(rows)]
            columns = [mapping["country"], mapping["year"]]
            if mapping.get("countryCode"):
                columns.append(mapping["countryCode"])
            if "religions" in mapping:
                if set(mapping["religions"]) != RELIGIONS:
                    raise ValueError("Wide mapping must cover all seven religion groups")
                columns += list(mapping["religions"].values())
            else:
                columns += [mapping["religion"], mapping["population"]]
            for column in columns:
                if headers.count(column) != 1:
                    raise ValueError(f"Expected exactly one header {column!r}; inspect workbook and update mapping")
            for row in rows:
                yield dict(zip(headers, row))
        finally:
            book.close()


def prepare(source, output, mapping):
    # Validate everything before replacing the generated CSV.
    rows = list(normalize(workbook_rows(source, mapping), mapping))
    if not rows:
        raise ValueError("No observations found")
    with tempfile.NamedTemporaryFile(mode="w", encoding="utf-8", newline="", dir=output.parent, delete=False) as temp:
        path = Path(temp.name)
        try:
            writer = csv.DictWriter(temp, fieldnames=FIELDS)
            writer.writeheader()
            writer.writerows(rows)
            temp.flush()
            path.replace(output)
        finally:
            path.unlink(missing_ok=True)
    return len(rows)


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--source", type=Path, default=Path("source.xlsx"))
    p.add_argument("--url", help="Authorized direct HTTPS workbook URL; otherwise use local source")
    p.add_argument("--mapping", type=Path, default=Path("mapping.local.json"))
    p.add_argument("--output", type=Path, default=Path("data.csv"))
    p.add_argument("--list-sheets", action="store_true")
    a = p.parse_args()
    if a.url:
        download(a.url, a.source)
    if a.list_sheets:
        from openpyxl import load_workbook
        book = load_workbook(a.source, read_only=True, data_only=True)
        try:
            for sheet in book:
                print(sheet.title)
                for row in sheet.iter_rows(max_row=6, values_only=True):
                    print(row)
        finally:
            book.close()
        return
    mapping = json.loads(a.mapping.read_text(encoding="utf-8"))
    print(f"Wrote {prepare(a.source, a.output, mapping)} observations to {a.output}")


if __name__ == "__main__":
    main()
