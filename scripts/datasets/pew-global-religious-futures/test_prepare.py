import csv
import tempfile
import unittest
from pathlib import Path
from openpyxl import Workbook
from prepare import count, normalize, prepare, RELIGIONS


class PrepareTest(unittest.TestCase):
    def test_counts(self):
        self.assertEqual(count("<10,000"), (None, 10000))
        self.assertEqual(count(0), (0, None))
        self.assertEqual(count(None), (None, None))
        for value in [-1, 1.5, "unexpected", "<0"]:
            with self.assertRaises(ValueError):
                count(value)

    def test_long_and_duplicates(self):
        mapping = dict(country="C", year="Y", religion="R", population="P")
        row = dict(C="Example", Y=2020, R="Muslim", P="<10,000")
        self.assertEqual(list(normalize([row], mapping))[0]["estimateType"], "estimate")
        with self.assertRaisesRegex(ValueError, "Duplicate"):
            list(normalize([row, row], mapping))

    def test_workbook_to_csv(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            book = Workbook()
            sheet = book.active
            sheet.title = "Synthetic rounded counts"
            religions = sorted(RELIGIONS)
            sheet.append(["Country", "Year", *religions])
            sheet.append(["Example", 2030, "<10,000", 20000, 0, 10000, 30000, 40000, 50000])
            source, output = root / "test.xlsx", root / "data.csv"
            book.save(source)
            mapping = dict(sheet=sheet.title, country="Country", year="Year", religions={r: r for r in religions})
            self.assertEqual(prepare(source, output, mapping), 7)
            with output.open() as f:
                rows = list(csv.DictReader(f))
            self.assertEqual(rows[0]["population"], "")
            self.assertEqual(rows[0]["populationUpperBound"], "10000")
            self.assertEqual(rows[0]["estimateType"], "projection")
            mapping["country"] = "Not a header"
            with self.assertRaises(ValueError):
                prepare(source, output, mapping)
            with output.open() as f:
                self.assertEqual(len(list(csv.DictReader(f))), 7)


if __name__ == "__main__":
    unittest.main()
