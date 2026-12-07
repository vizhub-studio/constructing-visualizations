import {
  cluster,
  stratify,
  type HierarchyNode,
  type HierarchyPointNode,
} from 'd3-hierarchy';

// UN M49 hierarchy, as reviewed in docs/data-reviews/m49-population.md.
export interface Row {
  name: string;
  level: string;
  m49_code: string;
  iso_alpha3: string;
  parent_name: string;
  parent_m49: string;
  region_name: string;
  subregion_name: string;
}

export function parseRow(row: Record<string, string>): Row {
  if (
    !row.name?.trim() ||
    !row.m49_code?.trim() ||
    !/^\d+$/.test(row.level) ||
    (row.level !== '0' && !row.parent_m49?.trim())
  ) {
    throw new Error('Invalid geographic hierarchy row: ' + row.name);
  }
  return {
    name: row.name,
    level: row.level,
    m49_code: row.m49_code,
    iso_alpha3: row.iso_alpha3,
    parent_name: row.parent_name,
    parent_m49: row.parent_m49,
    region_name: row.region_name,
    subregion_name: row.subregion_name,
  };
}

export const code = (row: Row) => row.m49_code;
const parentCode = (row: Row) => row.parent_m49 || null;

// Children sorted by name so the order is stable and readable.
export function buildHierarchy(rows: Row[]): HierarchyNode<Row> {
  return stratify<Row>()
    .id(code)
    .parentId(parentCode)(rows)
    .sort((a, b) => a.data.name.localeCompare(b.data.name));
}

export const leafSpacing = 12;
export const minLabelSpacing = 8;
export const labelWidth = 220;

// d3.cluster places every leaf at the same depth coordinate, so countries
// align at the right edge even when some sit under intermediate regions and
// Antarctica and Taiwan sit directly under World.
export function layoutDendrogram(
  root: HierarchyNode<Row>,
  depthExtent: number,
  breadthExtent: number,
): HierarchyPointNode<Row> {
  return cluster<Row>().size([breadthExtent, depthExtent])(root.copy());
}

// Content height that gives each country at least leafSpacing pixels.
export const contentHeight = (leafCount: number, viewportHeight: number) =>
  Math.max(viewportHeight, leafCount * leafSpacing);

export const ancestry = (node: HierarchyNode<Row>) =>
  node
    .ancestors()
    .reverse()
    .map((ancestor) => ancestor.data.name)
    .join(' / ') +
  (node.data.iso_alpha3 ? ' (' + node.data.iso_alpha3 + ')' : '');
