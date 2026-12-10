// Reviewed in docs/data-reviews/county-indicators.md.
export interface AcsCounty {
  GEOID: string;
  name: string;
  state: string;
  pct_below_poverty: number;
  median_household_income: number;
  // Every source column, kept as text.
  source: Record<string, string>;
}

export interface CdcCounty {
  county_fips: string;
  location_name: string;
  state_abbr: string;
  obesity_pct: number;
  diabetes_pct: number;
  source: Record<string, string>;
}

const number = (text: string | undefined) =>
  text?.trim() ? Number(text) : NaN;

// FIPS codes stay text so leading zeros survive (318 counties start with 0).
export function parseAcsRow(row: Record<string, string>): AcsCounty {
  return {
    GEOID: row.GEOID,
    name: row.name,
    state: row.state,
    pct_below_poverty: number(row.pct_below_poverty),
    median_household_income: number(row.median_household_income),
    source: row,
  };
}

export function parseCdcRow(row: Record<string, string>): CdcCounty {
  return {
    county_fips: row.county_fips,
    location_name: row.location_name,
    state_abbr: row.state_abbr,
    obesity_pct: number(row.obesity_pct),
    diabetes_pct: number(row.diabetes_pct),
    source: row,
  };
}
