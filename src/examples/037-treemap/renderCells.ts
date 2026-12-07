import { select } from 'd3-selection';
import type { HierarchyRectangularNode } from 'd3-hierarchy';
import type { TreemapNode } from './treemapModel';

type Cell = HierarchyRectangularNode<TreemapNode>;
const formatPopulation = (value: number) =>
  Math.round(value).toLocaleString('en-US');
const fits = (node: Cell, charWidth: number, height: number) =>
  node.x1 - node.x0 > node.data.name.length * charWidth + 8 &&
  node.y1 - node.y0 > height;

export function renderCells(
  layer: SVGGElement,
  root: Cell,
  color: (key: string) => string,
) {
  const group = select(layer);
  const leaves = root.leaves();
  const cells = group
    .selectAll<SVGRectElement, Cell>('rect')
    .data(leaves, (node) => node.data.id)
    .join('rect')
    .attr('x', (node) => node.x0)
    .attr('y', (node) => node.y0)
    .attr('width', (node) => node.x1 - node.x0)
    .attr('height', (node) => node.y1 - node.y0)
    .attr('fill', (node) => color(node.data.region));
  cells
    .selectAll('title')
    .data((node) => [
      node
        .ancestors()
        .reverse()
        .slice(1)
        .map((ancestor) => ancestor.data.name)
        .join(' / ') +
        ': ' +
        formatPopulation(node.value ?? 0),
    ])
    .join('title')
    .text((label) => label);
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
