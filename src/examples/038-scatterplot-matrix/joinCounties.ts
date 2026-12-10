import type { AcsCounty, CdcCounty } from './countyRows.ts';
import type { County, CountyJoin } from './countyTypes.ts';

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
