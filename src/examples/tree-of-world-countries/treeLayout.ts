import { stratify, tree as layoutTree } from 'd3-hierarchy';
import type { HierarchyNode } from 'd3-hierarchy';
import type { Row } from './useHierarchyDataset';

const countryId = (row: Row) => row.m49_code;
const parentId = (row: Row) => row.parent_m49 || null;
export const margin = 35;
export type Layout = 'cartesian' | 'radial';

export function buildHierarchy(data: Row[]) {
  return stratify<Row>().id(countryId).parentId(parentId)(data);
}

export function createTreeLayout(
  root: HierarchyNode<Row>,
  layout: Layout,
  width: number,
  height: number,
) {
  const size: [number, number] =
    layout === 'radial'
      ? [2 * Math.PI, Math.max(1, Math.min(width, height) / 2 - margin)]
      : [width - 2 * margin, height - 2 * margin];
  return layoutTree<Row>().size(size)(root.copy());
}
