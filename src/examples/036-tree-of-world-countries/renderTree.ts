import type { HierarchyPointNode, HierarchyPointLink } from 'd3-hierarchy';
import 'd3-transition';
import { select } from 'd3-selection';
import type { Row } from './useHierarchyDataset';
import { projectTree } from './projectTree';

export function renderTree(
  layer: SVGGElement,
  root: HierarchyPointNode<Row>,
  radial: boolean,
  width: number,
  height: number,
) {
  const { x, y, curve } = projectTree(radial, width, height);
  const group = select(layer);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const duration = !layer.childElementCount || reduced ? 0 : 450;
  group
    .selectAll<SVGPathElement, HierarchyPointLink<Row>>('path')
    .data(root.links(), (link) => link.target.data.m49_code)
    .join('path')
    .interrupt()
    .transition()
    .duration(duration)
    .attr('d', curve)
    .attr('fill', 'none')
    .attr('stroke', '#aab4bd');

  const nodes = group
    .selectAll<SVGCircleElement, HierarchyPointNode<Row>>('circle')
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

  group
    .selectAll<SVGTextElement, HierarchyPointNode<Row>>('text')
    .data(
      root.descendants().filter((node) => node.depth <= 1),
      (node) => node.data.m49_code,
    )
    .join('text')
    .interrupt()
    .transition()
    .duration(duration)
    .attr('x', x)
    .attr('y', (node) => y(node) - 6)
    .attr('font-size', 10)
    .attr('text-anchor', 'middle')
    .text((node) => node.data.name);
}
