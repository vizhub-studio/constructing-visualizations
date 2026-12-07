import { extent } from 'd3-array';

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

export interface County {
  fips: string;
  acs: AcsCounty;
  cdc: CdcCounty;
}

export interface CountyJoin {
  counties: County[];
  acsOnly: string[];
  cdcOnly: string[];
  invalidKeys: number;
  duplicateKeys: string[];
}

export const fipsPattern = /^\d{5}$/;

export function joinCounties(acs: AcsCounty[], cdc: CdcCounty[]): CountyJoin {
  let invalidKeys = 0;
  const duplicates = new Set<string>();
  const cdcByFips = new Map<string, CdcCounty>();
  for (const row of cdc) {
    if (!fipsPattern.test(row.county_fips ?? '')) {
      invalidKeys++;
      continue;
    }
    if (cdcByFips.has(row.county_fips)) {
      duplicates.add(row.county_fips);
      continue;
    }
    cdcByFips.set(row.county_fips, row);
  }
  const seen = new Set<string>();
  const counties: County[] = [];
  const acsOnly: string[] = [];
  for (const row of acs) {
    if (!fipsPattern.test(row.GEOID ?? '')) {
      invalidKeys++;
      continue;
    }
    if (seen.has(row.GEOID)) {
      duplicates.add(row.GEOID);
      continue;
    }
    seen.add(row.GEOID);
    const match = cdcByFips.get(row.GEOID);
    if (match) counties.push({ fips: row.GEOID, acs: row, cdc: match });
    else acsOnly.push(row.GEOID);
  }
  const cdcOnly = [...cdcByFips.keys()]
    .filter((fips) => !seen.has(fips))
    .sort();
  return {
    counties,
    acsOnly: acsOnly.sort(),
    cdcOnly,
    invalidKeys,
    duplicateKeys: [...duplicates].sort(),
  };
}

export interface Field {
  key: string;
  label: string;
  unit: string;
  source: string;
  value: (county: County) => number;
  valid: (value: number) => boolean;
}

const isPercent = (value: number) =>
  Number.isFinite(value) && value >= 0 && value <= 100;
const acsVintage = 'ACS 2019–2023 5-year estimate';
const placesVintage = 'CDC PLACES 2024 release, modeled';

export const fields: Field[] = [
  {
    key: 'poverty',
    label: 'Below poverty',
    unit: '% of people',
    source: acsVintage,
    value: (county) => county.acs.pct_below_poverty,
    valid: isPercent,
  },
  {
    key: 'obesity',
    label: 'Adult obesity',
    unit: '% crude prevalence',
    source: placesVintage,
    value: (county) => county.cdc.obesity_pct,
    valid: isPercent,
  },
  {
    key: 'diabetes',
    label: 'Adult diabetes',
    unit: '% crude prevalence',
    source: placesVintage,
    value: (county) => county.cdc.diabetes_pct,
    valid: isPercent,
  },
];

// Not plotted: two counties lack income, leaving 3,142 complete cases.
export const incomeField: Field = {
  key: 'income',
  label: 'Median household income',
  unit: 'US dollars',
  source: acsVintage,
  value: (county) => county.acs.median_household_income,
  valid: (value) => Number.isFinite(value) && value >= 0,
};

export const isUsable = (field: Field, county: County) =>
  field.valid(field.value(county));

// Pairwise, not listwise: a county missing one measure still appears in panels that do not use it.
export function pairPoints(counties: County[], x: Field, y: Field) {
  return counties.filter(
    (county) => isUsable(x, county) && isUsable(y, county),
  );
}

export function fieldDomain(
  counties: County[],
  field: Field,
): [number, number] | null {
  const [low, high] = extent(counties, (county) =>
    isUsable(field, county) ? field.value(county) : undefined,
  );
  return low === undefined || high === undefined ? null : [low, high];
}

export interface Cell {
  x: Field;
  y: Field;
  i: number;
  j: number;
  points: County[];
}

export function matrixCells(
  counties: County[],
  list: Field[] = fields,
): Cell[] {
  return list.flatMap((y, j) =>
    list.map((x, i) => ({
      x,
      y,
      i,
      j,
      points: i === j ? [] : pairPoints(counties, x, y),
    })),
  );
}
