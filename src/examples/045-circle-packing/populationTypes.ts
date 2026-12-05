import type { HierarchyNode } from 'd3-hierarchy';

export interface PopulationNode {
  id: string;
  parentId: string | null;
  name: string;
  region: string;
  population: number | null;
}

export interface PopulationModel {
  root: HierarchyNode<PopulationNode>;
  matchedLeaves: number;
  missing: string[];
  regionTotals: Map<string, number>;
}
