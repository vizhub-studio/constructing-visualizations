export {
  observationYear,
  rootLabel,
  credit,
  parsePopulation,
} from './population.ts';
export type { Population, HierarchyRow } from './population.ts';
export { populationByCode } from './populationByCode.ts';
export type { PopulationNode, PopulationModel } from './populationTypes.ts';
export {
  buildPopulationHierarchy as buildPopulationModel,
} from './buildPopulationHierarchy.ts';
