import { useEffect, useState } from 'react';
import { csv } from 'd3-fetch';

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

export function parsePopulation(row: Record<string, string>): Population {
  return {
    iso_code: row.iso_code,
    location: row.location,
    region: row.region,
    subregion: row.subregion,
    year: row.year?.trim() ? Number(row.year) : NaN,
    total_population: row.total_population?.trim()
      ? Number(row.total_population)
      : NaN,
    pop_male: row.pop_male?.trim() ? Number(row.pop_male) : NaN,
    pop_female: row.pop_female?.trim() ? Number(row.pop_female) : NaN,
    median_age: row.median_age?.trim() ? Number(row.median_age) : NaN,
    birth_rate: row.birth_rate?.trim() ? Number(row.birth_rate) : NaN,
    death_rate: row.death_rate?.trim() ? Number(row.death_rate) : NaN,
    life_expectancy: row.life_expectancy?.trim()
      ? Number(row.life_expectancy)
      : NaN,
    fertility_rate: row.fertility_rate?.trim()
      ? Number(row.fertility_rate)
      : NaN,
    urban_pct: row.urban_pct?.trim() ? Number(row.urban_pct) : NaN,
  };
}

export function usePopulationDataset() {
  const [data, setData] = useState<{
    population: Population[];
    hierarchy: Record<string, string>[];
  } | null>(null);
  const [error, setError] = useState('');
  useEffect(() => {
    const controller = new AbortController();
    const init = { signal: controller.signal };
    Promise.all([
      csv(
        import.meta.env.BASE_URL + 'datasets/un-wpp-2024/un_wpp_2024.csv',
        init,
        parsePopulation,
      ),
      csv(
        import.meta.env.BASE_URL + 'datasets/un-m49/un_m49_hierarchy.csv',
        init,
      ),
    ])
      .then(([population, hierarchy]) => ({ population, hierarchy }))
      .then((result) => {
        if (!controller.signal.aborted) setData(result);
      })
      .catch((err) => {
        if (!controller.signal.aborted) setError(String(err));
      });
    return () => controller.abort();
  }, []);
  return { data, error };
}
