export interface LausRow {
  geoid: string;
  county_name: string;
  state_abbr: string;
  year: number;
  labor_force: number;
  employment: number;
  unemployment: number;
  unemployment_rate: number;
}

const number = (value: string | undefined) =>
  value?.trim() ? Number(value) : NaN;

export function parseLausRow(row: Record<string, string>): LausRow {
  return {
    geoid: row.geoid,
    county_name: row.county_name,
    state_abbr: row.state_abbr,
    year: number(row.year),
    labor_force: number(row.labor_force),
    employment: number(row.employment),
    unemployment: number(row.unemployment),
    unemployment_rate: number(row.unemployment_rate),
  };
}
