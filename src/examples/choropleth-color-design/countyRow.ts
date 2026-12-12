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

const number = (value: string | undefined) =>
  value?.trim() ? Number(value) : NaN;

export function parseCountyRow(row: Record<string, string>): CountyRow {
  return {
    GEOID: row.GEOID,
    name: row.name,
    state: row.state,
    total_population: number(row.total_population),
    median_age: number(row.median_age),
    pct_white: number(row.pct_white),
    pct_black: number(row.pct_black),
    pct_hispanic: number(row.pct_hispanic),
    pct_asian: number(row.pct_asian),
    pct_bachelors_or_higher: number(row.pct_bachelors_or_higher),
    median_household_income: number(row.median_household_income),
    pct_below_poverty: number(row.pct_below_poverty),
    pct_owner_occupied: number(row.pct_owner_occupied),
    median_rent: number(row.median_rent),
    total_housing_units: number(row.total_housing_units),
    land_area: number(row.land_area),
  };
}
