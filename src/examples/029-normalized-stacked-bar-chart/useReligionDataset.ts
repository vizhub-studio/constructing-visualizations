import { useEffect, useState } from 'react';
import { csv } from 'd3-fetch';

export interface ReligionRow {
  country: string;
  iso3: string;
  religion: string;
  population: number;
  share: number;
}

// Existing course snapshot; zeros may include suppressed source estimates.
export function useReligionDataset() {
  const [data, setData] = useState<ReligionRow[] | null>(null);
  const [error, setError] = useState('');
  useEffect(() => {
    let active = true;
    csv(
      import.meta.env.BASE_URL + 'datasets/pew-religion/pew_religion.csv',
      (row) => {
        const population = Number(row.population_2020);
        const share = Number(row.pct_2020);
        return row.iso3 &&
          row.country &&
          row.religion &&
          row.population_2020?.trim() &&
          row.pct_2020?.trim() &&
          Number.isFinite(population) &&
          population > 0 &&
          Number.isFinite(share) &&
          share >= 0 &&
          share <= 100
          ? {
              country: row.country,
              iso3: row.iso3,
              religion: row.religion,
              population,
              share,
            }
          : null;
      },
    )
      .then((rows) => {
        if (active) setData(rows);
      })
      .catch((err) => {
        if (active) setError(String(err));
      });
    return () => {
      active = false;
    };
  }, []);
  return { data, error };
}
