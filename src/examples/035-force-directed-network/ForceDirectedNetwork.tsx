import { drag } from 'd3-drag';
import { zoom, zoomIdentity } from 'd3-zoom';
import { useEffect, useMemo, useRef } from 'react';
import { select } from 'd3-selection';
import { constrainPosition, createNetwork, type NetworkNode, type NetworkLink } from './network';
import { episodeGraph, episodeLabel } from './starWarsNetwork';
import { useDimensions } from './useDimensions';
import { useStarWarsDataset } from './useStarWarsDataset';

const nodeColor = '#000';
const linkColor = '#999';

function renderNetwork(layer: SVGGElement, { nodes, links, radius, strokeWidth }: ReturnType<typeof createNetwork>) {
  const group = select(layer);
  const lines = group.selectAll<SVGLineElement, NetworkLink>('line')
    .data(links, link => link.source.id + '|' + link.target.id).join('line')
    .attr('stroke', linkColor).attr('stroke-opacity', 0.6).attr('stroke-width', link => strokeWidth(link.scenes));
  lines.selectAll('title').data(link => [link.source.id + ' – ' + link.target.id + ': ' + link.scenes + ' shared scenes'])
    .join('title').text(text => text);
  const circles = group.selectAll<SVGCircleElement, NetworkNode>('circle')
    .data(nodes, node => node.id).join('circle').attr('r', node => radius(node.scenes)).attr('fill', nodeColor);
  circles.selectAll('title').data(node => [node.id + ': ' + node.scenes + ' scenes']).join('title').text(text => text);

  return () => {
    lines.attr('x1', link => link.source.x).attr('y1', link => link.source.y)
      .attr('x2', link => link.target.x).attr('y2', link => link.target.y);
    circles.attr('cx', node => node.x).attr('cy', node => node.y);
  };
}

export function ForceDirectedNetwork() {
  const { data, error } = useStarWarsDataset();
  const { ref, dimensions: { width, height } } = useDimensions();
  const layer = useRef<SVGGElement>(null);
  const reset = useRef<() => void>(() => {});
  const graph = useMemo(() => (data ? episodeGraph(data.characters, data.interactions) : null), [data]);
  useEffect(() => {
    if (!graph || !layer.current || width < 100 || height < 100) return;
    const network = createNetwork(graph.characters, graph.interactions, width, height);
    const draw = renderNetwork(layer.current, network);
    const tick = () => {
      for (const node of network.nodes) {
        node.x = constrainPosition(node.x, width);
        node.y = constrainPosition(node.y, height);
      }
      draw();
    };
    const viewport = layer.current;
    const svg = select(viewport.ownerSVGElement!);
    const navigation = zoom<SVGSVGElement, unknown>().scaleExtent([0.25, 12])
      .on('zoom', event => select(viewport).attr('transform', event.transform.toString()));
    svg.call(navigation);
    reset.current = () => svg.call(navigation.transform, zoomIdentity);
    const circles = select(viewport).selectAll<SVGCircleElement, NetworkNode>('circle');
    circles.call(drag<SVGCircleElement, NetworkNode>().container(viewport)
      .on('start', (event, node) => {
        if (!event.active) network.simulation.alphaTarget(0.3).restart();
        node.fx = node.x;
        node.fy = node.y;
      })
      .on('drag', (event, node) => { node.fx = event.x; node.fy = event.y; })
      .on('end', (event, node) => {
        if (!event.active) network.simulation.alphaTarget(0);
        node.fx = null;
        node.fy = null;
      }));
    tick();
    network.simulation.on('tick.render', tick);
    return () => { svg.on('.zoom', null); circles.on('.drag', null); network.simulation.on('tick.render', null).stop(); };
  }, [graph, width, height]);
  if (error) return <p role="alert">{error}</p>;
  return <main className="flex flex-col w-full h-full">
    <button onClick={() => reset.current()}>Reset view</button>
    {graph && graph.problems.length > 0 && <p role="alert" className="px-2 text-xs">{graph.problems.join('; ')}</p>}
    <div ref={ref} className="relative flex-1 min-h-0">
      <svg width={width} height={height} role="img" aria-label={`Force-directed network of ${episodeLabel} character interactions`}><g ref={layer} /></svg>
    </div>
    <footer className="credit px-2 pb-1 text-xs">
      Data: Evelina Gabasova, <em>Star Wars social network</em> (2016), v1.0.1,{' '}
      <a href="https://doi.org/10.5281/zenodo.1411479">DOI 10.5281/zenodo.1411479</a>,{' '}
      <a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a>; adapted from JSON to CSV and filtered to {episodeLabel} by Constructing Visualizations.
    </footer>
  </main>;
}
