import { useEffect, useRef } from 'react';
import { select } from 'd3-selection';
import { constrainPosition, createNetwork, radius, type NetworkNode, type NetworkLink } from './network';
import { useDimensions } from './useDimensions';

function renderNetwork(layer: SVGGElement, nodes: NetworkNode[], links: NetworkLink[]) {
  const group = select(layer);
  const lines = group.selectAll<SVGLineElement, NetworkLink>('line')
    .data(links, link => link.source.id + link.target.id).join('line')
    .attr('stroke','#999').attr('stroke-width',1.5);
  const circles = group.selectAll<SVGCircleElement, NetworkNode>('circle')
    .data(nodes, node => node.id).join('circle').attr('r',radius).attr('fill','#4c78a8');
  const labels = group.selectAll<SVGTextElement, NetworkNode>('text')
    .data(nodes, node => node.id).join('text').attr('text-anchor','middle')
    .attr('dy','.35em').attr('fill','white').text(node => node.id);

  return () => {
    lines.attr('x1', link => link.source.x).attr('y1', link => link.source.y)
      .attr('x2', link => link.target.x).attr('y2', link => link.target.y);
    circles.attr('cx', node => node.x).attr('cy', node => node.y);
    labels.attr('x', node => node.x).attr('y', node => node.y);
  };
}

export function ForceDirectedNetwork() {
  const { ref, dimensions: { width, height } } = useDimensions();
  const layer = useRef<SVGGElement>(null);
  useEffect(() => {
    if (!layer.current || width < 100 || height < 100) return;
    const { nodes, links, simulation } = createNetwork(width, height);
    const draw = renderNetwork(layer.current, nodes, links);
    const tick = () => {
      for (const node of nodes) {
        node.x = constrainPosition(node.x, width);
        node.y = constrainPosition(node.y, height);
      }
      draw();
    };
    tick();
    simulation.on('tick.render', tick);
    return () => { simulation.on('tick.render', null).stop(); };
  }, [width, height]);
  return <div ref={ref} className="relative w-full h-full">
    <svg width={width} height={height} role="img" aria-label="Synthetic ten-node force-directed network"><g ref={layer} /></svg>
  </div>;
}
