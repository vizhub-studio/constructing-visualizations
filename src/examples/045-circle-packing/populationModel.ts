import { stratify, type HierarchyNode } from 'd3-hierarchy';

// Reviewed in docs/data-reviews/m49-population.md (PR #81).
export const observationYear = 2023;
export const rootLabel = `Population of matched countries and areas, ${observationYear}`;
export const credit = 'Population: World Bank WDI (SP.POP.TOTL). Hierarchy: UN M49.';

export interface Population {
  iso_code: string;
  location: string;
  region: string;
  subregion: string;
  year: number;
  total_population: number;
  pop_male: number;
  pop_female: number;
  median_age: number;
  birth_rate: number;
  death_rate: number;
  life_expectancy: number;
  fertility_rate: number;
  urban_pct: number;
}

export type HierarchyRow = Record<string, string>;

const number = (text: string | undefined) => (text?.trim() ? Number(text) : NaN);

export function parsePopulation(row: Record<string, string>): Population {
  return {
    iso_code: row.iso_code,
    location: row.location,
    region: row.region,
    subregion: row.subregion,
    year: number(row.year),
    total_population: number(row.total_population),
    pop_male: number(row.pop_male),
    pop_female: number(row.pop_female),
    median_age: number(row.median_age),
    birth_rate: number(row.birth_rate),
    death_rate: number(row.death_rate),
    life_expectancy: number(row.life_expectancy),
    fertility_rate: number(row.fertility_rate),
    urban_pct: number(row.urban_pct),
  };
}

export interface PopulationNode {
  id: string;
  parentId: string | null;
  name: string;
  region: string;
  // Leaf observation; null for parents, whose value is derived by summation.
  population: number | null;
}

export interface PopulationModel {
  root: HierarchyNode<PopulationNode>;
  matchedLeaves: number;
  // ISO3 codes of M49 leaves without a positive observation. Not drawn, never zero.
  missing: string[];
  regionTotals: Map<string, number>;
}

const isLeaf = (row: HierarchyRow) => Boolean(row.iso_alpha3);
const isPositive = (value: number) => Number.isFinite(value) && value > 0;

// Observations for one year keyed by identifier. Aggregates such as WLD are
// included here but never match an M49 leaf, so they cannot enter the tree.
export function populationByCode(rows: Population[], year: number) {
  const totals = new Map<string, number>();
  for (const row of rows) {
    if (row.year === year && isPositive(row.total_population)) totals.set(row.iso_code, row.total_population);
  }
  return totals;
}

export function buildPopulationModel(population: Population[], hierarchy: HierarchyRow[], year = observationYear): PopulationModel {
  const totals = populationByCode(population, year);
  const byCode = new Map(hierarchy.map(row => [row.m49_code, row]));
  const leaves = hierarchy.filter(isLeaf);
  const matched = leaves.filter(row => totals.has(row.iso_alpha3));
  const missing = leaves.filter(row => !totals.has(row.iso_alpha3)).map(row => row.iso_alpha3).sort();

  // Keep matched leaves and their ancestors only, so no parent is left empty.
  const kept = new Set<string>();
  for (const leaf of matched) {
    let row: HierarchyRow | undefined = leaf;
    while (row && !kept.has(row.m49_code)) {
      kept.add(row.m49_code);
      row = row.parent_m49 ? byCode.get(row.parent_m49) : undefined;
    }
  }
  const nodes: PopulationNode[] = hierarchy.filter(row => kept.has(row.m49_code)).map(row => ({
    id: row.m49_code,
    parentId: row.parent_m49 || null,
    name: row.name,
    region: row.region_name,
    population: isLeaf(row) ? totals.get(row.iso_alpha3) ?? null : null,
  }));
  const root = stratify<PopulationNode>().id(node => node.id).parentId(node => node.parentId)(nodes)
    // Parents contribute nothing themselves; their value is the sum of their leaves.
    .sum(node => node.population ?? 0)
    .sort((a, b) => (b.value ?? 0) - (a.value ?? 0));

  const regionTotals = new Map<string, number>();
  for (const leaf of matched) {
    regionTotals.set(leaf.region_name, (regionTotals.get(leaf.region_name) ?? 0) + totals.get(leaf.iso_alpha3)!);
  }
  return { root, matchedLeaves: matched.length, missing, regionTotals };
}
