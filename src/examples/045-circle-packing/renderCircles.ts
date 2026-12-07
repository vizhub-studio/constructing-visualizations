import type { Selection } from 'd3-selection';
import type { HierarchyCircularNode } from 'd3-hierarchy';
import type { PopulationNode } from './populationModel';

type Circle = HierarchyCircularNode<PopulationNode>;
const formatPopulation = (value: number) =>
  Math.round(value).toLocaleString('en-US');

export function renderCircles(
  selection: Selection<SVGGElement, unknown, null, undefined>,
  root: Circle,
  color: (key: string) => string,
) {
  const nodes = root.descendants();
  const circles = selection
    .selectAll<SVGCircleElement, Circle>('circle')
    .data(nodes, (node) => node.data.id)
    .join('circle')
    .attr('cx', (node) => node.x)
    .attr('cy', (node) => node.y)
    .attr('r', (node) => node.r)
    .attr('fill', (node) => (node.depth ? color(node.data.region) : '#fff'))
    .attr('fill-opacity', (node) => (node.children ? 0.12 : 0.85))
    .attr('stroke', (node) => (node.depth ? color(node.data.region) : '#999'))
    .attr('stroke-width', 1);
  circles
    .selectAll('title')
    .data((node) => [
      node
        .ancestors()
        .reverse()
        .map((ancestor) => ancestor.data.name)
        .join(' / ') +
        ': ' +
        formatPopulation(node.value ?? 0),
    ])
    .join('title')
    .text((label) => label);
  const labels = nodes.filter(
    (node) =>
      node.depth > 0 &&
      (node.depth === 1 || !node.children) &&
      node.r * 1.7 >= node.data.name.length * 6,
  );
  selection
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
