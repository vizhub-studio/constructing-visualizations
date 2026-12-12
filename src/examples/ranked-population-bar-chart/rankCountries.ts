import type { Population } from './parsePopulation.ts';
import type { usePopulationDataset } from './usePopulationDataset.ts';

const year = 2024;
export const population = (row: Population) => row.total_population;
export const country = (row: Population) => row.iso_code;

export function rankCountries(
  data: NonNullable<ReturnType<typeof usePopulationDataset>['data']>,
) {
  const countries = new Set(
    data.hierarchy
      .filter((row) => row.level === '4')
      .map((row) => row.iso_alpha3),
  );
  return data.population
    .filter(
      (row) =>
        row.year === year &&
        countries.has(country(row)) &&
        Number.isFinite(population(row)) &&
        population(row) > 0,
    )
    .sort(
      (a, b) =>
        population(b) - population(a) || country(a).localeCompare(country(b)),
    )
    .slice(0, 10);
}
