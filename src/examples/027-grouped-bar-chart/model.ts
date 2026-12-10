import { rollup } from 'd3-array';
import type { ReligionRow } from './parseReligionRow.ts';
import { filterRows } from './filterRows.ts';

const country = (row: ReligionRow) => row.iso3;
const religion = (row: ReligionRow) => row.religion;
const population = (row: ReligionRow) => row.population_2020;
const share = (row: ReligionRow) => row.pct_2020;

export function religionPopulations(data: ReligionRow[]) {
  const filteredData = filterRows(data);
  const totals = rollup(filteredData, (rows) => population(rows[0]), country);
  const countries = [...totals.keys()]
    .sort((a, b) => totals.get(b)! - totals.get(a)! || a.localeCompare(b))
    .slice(0, 10);
  const religionKeys = [...new Set(filteredData.map(religion))].sort();
  const counts = rollup(
    filteredData,
    (rows) => (population(rows[0]) * share(rows[0])) / 100,
    country,
    religion,
  );
  const bars = countries.flatMap((group) =>
    religionKeys.map((key) => ({
      group,
      key,
      low: 0,
      high: counts.get(group)?.get(key) ?? 0,
    })),
  );
  return { countries, religionKeys, bars };
}
export type Model = ReturnType<typeof religionPopulations>;
