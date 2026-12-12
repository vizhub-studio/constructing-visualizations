import type { HierarchyCircularNode } from 'd3-hierarchy';
import type { Selection } from 'd3-selection';
import type { PopulationNode } from './populationModel';

export type Circle = HierarchyCircularNode<PopulationNode>;
type Group = Selection<SVGGElement, unknown, null, undefined>;

export function renderCircleLabels(group: Group, nodes: Circle[]) {
  const labels = nodes.filter(
    (node) =>
      node.depth > 0 &&
      (node.depth === 1 || !node.children) &&
      node.r * 1.7 >= node.data.name.length * 6,
  );
  group
    .selectAll<SVGTextElement, Circle>('text')
    .data(labels, (node) => node.data.id)
    .join('text')
    .attr('x', (node) => node.x)
    .attr('y', (node) => (node.children ? node.y - node.r + 13 : node.y))
    .attr('text-anchor', 'middle')
    .attr('dominant-baseline', 'middle')
    .attr('font-size', 11)
    .attr('font-weight', (node) => (node.children ? 'bold' : 'normal'))
    .attr('pointer-events', 'none')
    .attr('fill', '#111')
    .text((node) => node.data.name);
}
