import csv
import io
import tempfile
import unittest
import zipfile
from pathlib import Path

from download import normalize, main

HEADERS = [
    "Country or Area", "Year", "Area", "Sex", "Language", "Record Type",
    "Reliability", "Source Year", "Value", "Value Footnotes", "Value Footnotes",
]
FOOTNOTES = [["footnoteSeqID", "Footnote"], ["1", "Example note"]]


def fixture(rows, headers=None, footnotes=FOOTNOTES):
    headers = headers or HEADERS
    data = io.StringIO(newline="")
    writer = csv.writer(data)
    writer.writerow(headers)
    writer.writerows(rows)
    if footnotes:
        writer.writerow([])
        writer.writerows(footnotes)
    payload = io.BytesIO()
    with zipfile.ZipFile(payload, "w") as archive:
        archive.writestr("data.csv", data.getvalue().encode("utf-8-sig"))
    return payload.getvalue()


ROW = ["Åland Islands", "2020", "Total", "Both Sexes", "Swedish", "Census",
       "Final", "2024", "25,986", "1", "1"]


class DownloadTests(unittest.TestCase):
    def test_normalization_and_metadata(self):
        row = normalize(fixture([ROW]), 1)[0]
        self.assertEqual(row["country"], "Åland Islands")
        self.assertEqual(row["population"], 25986)
        self.assertEqual(row["rawValue"], "25,986")
        self.assertEqual(row["footnotes"], "Example note")
        self.assertIn("Value Footnotes", row["sourceMetadata"])

    def test_missing_not_zero_and_duplicates_retained(self):
        missing = ROW.copy()
        missing[8] = ".."
        missing[9] = missing[10] = ""
        zero = ROW.copy()
        zero[8] = "0"
        zero[9] = zero[10] = ""
        rows = normalize(fixture([missing, zero]), 2)
        self.assertEqual([r["population"] for r in rows], ["", 0])
        self.assertEqual([r["footnotes"] for r in rows], ["", ""])

    def test_decimal_counts_preserved(self):
        decimal = ROW.copy()
        decimal[8] = "30,650,174.9590606"
        row = normalize(fixture([decimal]), 1)[0]
        self.assertEqual(row["population"], 30650174.9590606)
        self.assertEqual(row["rawValue"], "30,650,174.9590606")

    def test_bad_schema_and_count(self):
        with self.assertRaises(ValueError):
            normalize(fixture([["wrong"]], ["unknown"]))
        malformed = ROW.copy()
        malformed[8] = "3.5.6"
        with self.assertRaises(ValueError):
            normalize(fixture([malformed]))
        negative = ROW.copy()
        negative[8] = "-1"
        with self.assertRaises(ValueError):
            normalize(fixture([negative]))
        missing_dimension = ROW.copy()
        missing_dimension[2] = ""
        with self.assertRaises(ValueError):
            normalize(fixture([missing_dimension]))
        with self.assertRaises(ValueError):
            normalize(fixture([ROW]), 2)

    def test_cli_and_failed_refresh_preserves_existing_csv(self):
        with tempfile.TemporaryDirectory() as folder:
            source = Path(folder) / "source.zip"
            output = Path(folder) / "data.csv"
            source.write_bytes(fixture([ROW]))
            args = ["--input", str(source), "--output", str(output)]
            main([*args, "--expected-rows", "1"])
            original = output.read_bytes()
            self.assertIn("Åland Islands", original.decode("utf-8"))
            with self.assertRaises(ValueError):
                main([*args, "--expected-rows", "2"])
            self.assertEqual(output.read_bytes(), original)


if __name__ == "__main__":
    unittest.main()
