import type { CountyRow } from './countyRow';

export function incomeLookup(rows: CountyRow[]) {
  return new Map(
    rows
      .filter(
        (row) =>
          Number.isFinite(row.median_household_income) &&
          row.median_household_income > 0,
      )
      .map((row) => [row.GEOID.padStart(5, '0'), row.median_household_income]),
  );
}
