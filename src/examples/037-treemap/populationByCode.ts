import type { Population } from './population.ts';

const isPositive = (value: number) => Number.isFinite(value) && value > 0;

// Aggregates such as WLD remain in this lookup, never in the M49 leaves.
export function populationByCode(rows: Population[], year: number) {
  const totals = new Map<string, number>();
  for (const row of rows) {
    if (row.year === year && isPositive(row.total_population)) {
      totals.set(row.iso_code, row.total_population);
    }
  }
  return totals;
}
