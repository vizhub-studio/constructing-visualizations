import csv
import io
import tempfile
import unittest
import zipfile
from pathlib import Path

from download import COLUMNS, normalize, main


def fixture(rows, headers=None):
    headers = headers or [*COLUMNS, "Footnotes"]
    data = io.StringIO(newline="")
    writer = csv.writer(data)
    writer.writerow(headers)
    writer.writerows(rows)
    payload = io.BytesIO()
    with zipfile.ZipFile(payload, "w") as archive:
        archive.writestr("data.csv", data.getvalue().encode("utf-8-sig"))
    return payload.getvalue()


ROW = ["Åland Islands", "2020", "Total", "Both Sexes", "Swedish",
       "25,986", "Census", "Final", "2024", "Example note"]


class DownloadTests(unittest.TestCase):
    def test_normalization_and_metadata(self):
        row = normalize(fixture([ROW]), 1)[0]
        self.assertEqual(row["country"], "Åland Islands")
        self.assertEqual(row["population"], 25986)
        self.assertEqual(row["rawValue"], "25,986")
        self.assertIn("Example note", row["sourceMetadata"])

    def test_missing_not_zero_and_duplicates_retained(self):
        missing = ROW.copy()
        missing[5] = ".."
        zero = ROW.copy()
        zero[5] = "0"
        rows = normalize(fixture([missing, zero]), 2)
        self.assertEqual([r["population"] for r in rows], ["", 0])

    def test_bad_schema_and_count(self):
        with self.assertRaises(ValueError):
            normalize(fixture([["wrong"]], ["unknown"]))
        malformed = ROW.copy()
        malformed[5] = "3.5"
        with self.assertRaises(ValueError):
            normalize(fixture([malformed]))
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
