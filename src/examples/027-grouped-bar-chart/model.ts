import { rollup } from 'd3-array';
import type { ReligionRow } from './useReligionDataset';

const country = (row: ReligionRow) => row.iso3;
const religion = (row: ReligionRow) => row.religion;

export function religionPopulations(data: ReligionRow[]) {
  const totals = rollup(data, (rows) => rows[0].population, country);
  const countries = [...totals.keys()]
    .sort((a, b) => totals.get(b)! - totals.get(a)! || a.localeCompare(b))
    .slice(0, 10);
  const religionKeys = [...new Set(data.map(religion))].sort();
  const counts = rollup(
    data,
    (rows) => (rows[0].population * rows[0].share) / 100,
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
