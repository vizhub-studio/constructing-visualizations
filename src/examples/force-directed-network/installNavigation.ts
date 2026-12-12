import { drag } from 'd3-drag';
import { zoom, zoomIdentity } from 'd3-zoom';
import { select } from 'd3-selection';
import type { createNetwork, NetworkNode } from './network';

export function installNavigation(
  viewport: SVGGElement,
  network: ReturnType<typeof createNetwork>,
) {
  const svg = select(viewport.ownerSVGElement!);
  const navigation = zoom<SVGSVGElement, unknown>()
    .scaleExtent([0.25, 12])
    .on('zoom', (event) => {
      select(viewport).attr('transform', event.transform.toString());
    });
  svg.call(navigation);
  const reset = () => svg.call(navigation.transform, zoomIdentity);
  const circles = select(viewport).selectAll<SVGCircleElement, NetworkNode>(
    'circle',
  );
  circles.call(
    drag<SVGCircleElement, NetworkNode>()
      .container(viewport)
      .on('start', (event, node) => {
        if (!event.active) network.simulation.alphaTarget(0.3).restart();
        node.fx = node.x;
        node.fy = node.y;
      })
      .on('drag', (event, node) => {
        node.fx = event.x;
        node.fy = event.y;
      })
      .on('end', (event, node) => {
        if (!event.active) network.simulation.alphaTarget(0);
        node.fx = null;
        node.fy = null;
      }),
  );
  const dispose = () => {
    svg.on('.zoom', null);
    circles.on('.drag', null);
  };
  return { reset, dispose };
}
