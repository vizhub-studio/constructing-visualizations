import type { AcsCounty, CdcCounty } from './countyRows.ts';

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

export interface Field {
  key: string;
  label: string;
  unit: string;
  source: string;
  value: (county: County) => number;
  valid: (value: number) => boolean;
}
