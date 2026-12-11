export {
  observationYear,
  rootLabel,
  credit,
  parsePopulation,
} from './population.ts';
export type { Population, HierarchyRow } from './population.ts';
export { populationByCode } from './populationByCode.ts';
export type {
  PopulationNode as TreemapNode,
  PopulationModel as TreemapModel,
} from './populationTypes.ts';
export {
  buildPopulationHierarchy as buildTreemapModel,
} from './buildPopulationHierarchy.ts';
