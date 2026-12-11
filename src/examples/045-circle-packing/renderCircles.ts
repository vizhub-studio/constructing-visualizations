import type { Selection } from 'd3-selection';
import { renderCircleLabels, type Circle } from './renderCircleLabels';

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
  renderCircleLabels(selection, nodes);
}
