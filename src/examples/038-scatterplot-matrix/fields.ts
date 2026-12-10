import type { Field } from './countyTypes.ts';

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
