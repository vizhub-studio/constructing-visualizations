import { useEffect, useState } from 'react';
import { csv } from 'd3-fetch';
export interface CountyRow {
  GEOID: string;
  name: string;
  state: string;
  total_population: number;
  median_age: number;
  pct_white: number;
  pct_black: number;
  pct_hispanic: number;
  pct_asian: number;
  pct_bachelors_or_higher: number;
  median_household_income: number;
  pct_below_poverty: number;
  pct_owner_occupied: number;
  median_rent: number;
  total_housing_units: number;
  land_area: number;
}

export function parseCountyRow(row: Record<string, string>): CountyRow {
  return {
    GEOID: row.GEOID,
    name: row.name,
    state: row.state,
    total_population: row.total_population?.trim() ? Number(row.total_population) : NaN,
    median_age: row.median_age?.trim() ? Number(row.median_age) : NaN,
    pct_white: row.pct_white?.trim() ? Number(row.pct_white) : NaN,
    pct_black: row.pct_black?.trim() ? Number(row.pct_black) : NaN,
    pct_hispanic: row.pct_hispanic?.trim() ? Number(row.pct_hispanic) : NaN,
    pct_asian: row.pct_asian?.trim() ? Number(row.pct_asian) : NaN,
    pct_bachelors_or_higher: row.pct_bachelors_or_higher?.trim() ? Number(row.pct_bachelors_or_higher) : NaN,
    median_household_income: row.median_household_income?.trim() ? Number(row.median_household_income) : NaN,
    pct_below_poverty: row.pct_below_poverty?.trim() ? Number(row.pct_below_poverty) : NaN,
    pct_owner_occupied: row.pct_owner_occupied?.trim() ? Number(row.pct_owner_occupied) : NaN,
    median_rent: row.median_rent?.trim() ? Number(row.median_rent) : NaN,
    total_housing_units: row.total_housing_units?.trim() ? Number(row.total_housing_units) : NaN,
    land_area: row.land_area?.trim() ? Number(row.land_area) : NaN,
  };
}


export function useCountyIncome() {
  const [data, setData] = useState<CountyRow[] | null>(null);
  const [error, setError] = useState('');
  useEffect(() => {
    const controller = new AbortController();
    const init = { signal: controller.signal };
    csv(import.meta.env.BASE_URL + 'datasets/acs-5yr-county/acs_5yr_county.csv', init, parseCountyRow)
      .then(result => { if (!controller.signal.aborted) setData(result); })
      .catch(err => { if (!controller.signal.aborted) setError(String(err)); });
    return () => controller.abort();
  }, []);
  return { data, error };
}
