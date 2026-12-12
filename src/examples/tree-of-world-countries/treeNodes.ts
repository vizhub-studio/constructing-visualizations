import type { HierarchyPointNode } from 'd3-hierarchy';
import type { Selection } from 'd3-selection';
import 'd3-transition';
import type { Row } from './useHierarchyDataset';

type Group = Selection<SVGGElement, unknown, null, undefined>;
type Point = HierarchyPointNode<Row>;
type Position = (node: Point) => number;

export function drawNodes(
  group: Group,
  root: Point,
  { x, y }: { x: Position; y: Position },
  duration: number,
) {
  const nodes = group
    .selectAll<SVGCircleElement, Point>('circle')
    .data(root.descendants(), (node) => node.data.m49_code)
    .join('circle')
    .attr('r', (node) => (node.children ? 3.5 : 1.7))
    .attr('fill', '#000');
  nodes.interrupt().transition().duration(duration).attr('cx', x).attr('cy', y);
  nodes
    .selectAll('title')
    .data((node) => [
      node
        .ancestors()
        .reverse()
        .map((ancestor) => ancestor.data.name)
        .join(' / '),
    ])
    .join('title')
    .text((name) => name);
}
