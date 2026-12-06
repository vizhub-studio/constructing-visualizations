// Reviewed in docs/data-reviews/m49-population.md (PR #81).
export const observationYear = 2023;
export const rootLabel =
  `Population of matched countries and areas, ${observationYear}`;
export const credit =
  'Population: World Bank WDI (SP.POP.TOTL). Hierarchy: UN M49.';

export interface Population {
  iso_code: string;
  location: string;
  region: string;
  subregion: string;
  year: number;
  total_population: number;
  pop_male: number;
  pop_female: number;
  median_age: number;
  birth_rate: number;
  death_rate: number;
  life_expectancy: number;
  fertility_rate: number;
  urban_pct: number;
}

export type HierarchyRow = Record<string, string>;

const number = (text: string | undefined) =>
  text?.trim() ? Number(text) : NaN;

export function parsePopulation(row: Record<string, string>): Population {
  return {
    iso_code: row.iso_code,
    location: row.location,
    region: row.region,
    subregion: row.subregion,
    year: number(row.year),
    total_population: number(row.total_population),
    pop_male: number(row.pop_male),
    pop_female: number(row.pop_female),
    median_age: number(row.median_age),
    birth_rate: number(row.birth_rate),
    death_rate: number(row.death_rate),
    life_expectancy: number(row.life_expectancy),
    fertility_rate: number(row.fertility_rate),
    urban_pct: number(row.urban_pct),
  };
}
