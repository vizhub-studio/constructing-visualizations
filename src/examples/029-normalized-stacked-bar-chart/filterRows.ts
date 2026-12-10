import type { ReligionRow } from './parseReligionRow.ts';

export function filterRows(data: ReligionRow[]) {
  return data.filter(
    (row) =>
      row.iso3 &&
      row.country &&
      row.religion &&
      Number.isFinite(row.population_2020) &&
      row.population_2020 > 0 &&
      Number.isFinite(row.pct_2020) &&
      row.pct_2020 >= 0 &&
      row.pct_2020 <= 100,
  );
}
