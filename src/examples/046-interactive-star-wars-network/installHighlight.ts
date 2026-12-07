import { select } from 'd3-selection';
import { buildAdjacency, nodeLabel } from './adjacency';
import type { createNetwork, NetworkNode, NetworkLink } from './network';

export function installHighlight(
  layer: SVGGElement,
  network: ReturnType<typeof createNetwork>,
) {
  const group = select(layer);
  const circles = group.selectAll<SVGCircleElement, NetworkNode>('circle');
  const lines = group.selectAll<SVGLineElement, NetworkLink>('line');
  const adjacency = buildAdjacency(network.nodes, network.links);
  const label = (node: NetworkNode) => nodeLabel(node, adjacency.get(node.id)!);
  let hovered: string | null = null;
  let focused: string | null = null;
  const draw = () => {
    const active = hovered ?? focused;
    const neighbors = active === null ? undefined : adjacency.get(active);
    circles
      .attr('opacity', (d) =>
        active === null || d.id === active || neighbors?.has(d.id) ? 1 : 0.15,
      )
      .attr('stroke', (d) => (d.id === active ? '#000' : 'none'))
      .attr('stroke-width', 2);
    lines.attr('stroke-opacity', (d) =>
      active === null || d.source.id === active || d.target.id === active
        ? 0.6
        : 0.08,
    );
  };
  circles
    .attr('tabindex', 0)
    .attr('role', 'img')
    .attr('aria-label', label)
    .on('mouseenter.highlight', (_, d) => {
      hovered = d.id;
      draw();
    })
    .on('mouseleave.highlight', () => {
      hovered = null;
      draw();
    })
    .on('focus.highlight', (_, d) => {
      focused = d.id;
      draw();
    })
    .on('blur.highlight', () => {
      focused = null;
      draw();
    })
    .select<SVGTitleElement>('title')
    .text(label);
  const svg = select(layer.ownerSVGElement!);
  svg.on('keydown.highlight', (event: KeyboardEvent) => {
    if (event.key === 'Escape') {
      hovered = null;
      focused = null;
      draw();
    }
  });
  draw();
  return () => {
    circles.on('.highlight', null);
    svg.on('.highlight', null);
  };
}
