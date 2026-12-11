export const observationYear = 2023;
const subject = 'Population of matched countries and areas';
export const rootLabel = `${subject}, ${observationYear}`;
export const credit =
  'Population: World Bank WDI (SP.POP.TOTL). Hierarchy: UN M49.';

export type HierarchyRow = Record<string, string>;
export type { Population } from './populationRow.ts';
export { parsePopulation } from './populationRow.ts';
