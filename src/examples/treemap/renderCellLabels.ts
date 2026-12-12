import type { HierarchyRectangularNode } from 'd3-hierarchy';
import type { Selection } from 'd3-selection';
import type { TreemapNode } from './treemapModel';

export type Cell = HierarchyRectangularNode<TreemapNode>;
type Group = Selection<SVGGElement, unknown, null, undefined>;

const fits = (node: Cell, charWidth: number, height: number) =>
  node.x1 - node.x0 > node.data.name.length * charWidth + 8 &&
  node.y1 - node.y0 > height;

export function renderCellLabels(group: Group, root: Cell, leaves: Cell[]) {
  group
    .selectAll<SVGTextElement, Cell>('text.region')
    .data(
      (root.children ?? []).filter((node) => fits(node, 7, 20)),
      (node) => node.data.id,
    )
    .join('text')
    .attr('class', 'region')
    .attr('x', (node) => node.x0 + 4)
    .attr('y', (node) => node.y0 + 14)
    .attr('font-size', 12)
    .text((node) => node.data.name);
  group
    .selectAll<SVGTextElement, Cell>('text.country')
    .data(
      leaves.filter((node) => fits(node, 6, 18)),
      (node) => node.data.id,
    )
    .join('text')
    .attr('class', 'country')
    .attr('x', (node) => node.x0 + 4)
    .attr('y', (node) => node.y0 + 13)
    .attr('font-size', 11)
    .attr('fill', 'white')
    .attr('pointer-events', 'none')
    .text((node) => node.data.name);
}
