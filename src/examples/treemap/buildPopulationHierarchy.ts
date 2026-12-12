import { stratify } from 'd3-hierarchy';
import { observationYear } from './population.ts';
import type { HierarchyRow, Population } from './population.ts';
import type { PopulationNode, PopulationModel } from './populationTypes.ts';
import { populationByCode } from './populationByCode.ts';
import { keptAncestors } from './keptAncestors.ts';

const isLeaf = (row: HierarchyRow) => Boolean(row.iso_alpha3);

export function buildPopulationHierarchy(
  population: Population[],
  hierarchy: HierarchyRow[],
  year = observationYear,
): PopulationModel {
  const totals = populationByCode(population, year);
  const leaves = hierarchy.filter(isLeaf);
  const matched = leaves.filter((row) => totals.has(row.iso_alpha3));
  const missing = leaves
    .filter((row) => !totals.has(row.iso_alpha3))
    .map((row) => row.iso_alpha3)
    .sort();
  const kept = keptAncestors(hierarchy, matched);
  const nodes: PopulationNode[] = hierarchy
    .filter((row) => kept.has(row.m49_code))
    .map((row) => ({
      id: row.m49_code,
      parentId: row.parent_m49 || null,
      name: row.name,
      region: row.region_name,
      population: isLeaf(row) ? (totals.get(row.iso_alpha3) ?? null) : null,
    }));
  const root = stratify<PopulationNode>()
    .id((node) => node.id)
    .parentId((node) => node.parentId)(nodes)
    .sum((node) => node.population ?? 0)
    .sort((a, b) => (b.value ?? 0) - (a.value ?? 0));

  const regionTotals = new Map<string, number>();
  for (const leaf of matched) {
    regionTotals.set(
      leaf.region_name,
      (regionTotals.get(leaf.region_name) ?? 0) + totals.get(leaf.iso_alpha3)!,
    );
  }
  return { root, matchedLeaves: matched.length, missing, regionTotals };
}
