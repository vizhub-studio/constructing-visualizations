import { useEffect, useMemo, useRef } from 'react';
import { select } from 'd3-selection';
import { constrainPosition, createNetwork, type NetworkNode, type NetworkLink } from './network';
import { episodeGraph, episodeLabel } from './starWarsNetwork';
import { useDimensions } from './useDimensions';
import { useStarWarsDataset } from './useStarWarsDataset';

const nodeColor = '#4c78a8';
const linkColor = '#999';
const labelFontSize = 10;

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
  const labels = group.selectAll<SVGTextElement, NetworkNode>('text')
    .data(nodes, node => node.id).join('text').attr('dy', '.35em').attr('font-size', labelFontSize)
    .attr('fill', '#333').attr('pointer-events', 'none').text(node => node.id);

  return () => {
    lines.attr('x1', link => link.source.x).attr('y1', link => link.source.y)
      .attr('x2', link => link.target.x).attr('y2', link => link.target.y);
    circles.attr('cx', node => node.x).attr('cy', node => node.y);
    labels.attr('x', node => node.x + radius(node.scenes) + 2).attr('y', node => node.y);
  };
}

export function ForceDirectedNetwork() {
  const { data, error } = useStarWarsDataset();
  const { ref, dimensions: { width, height } } = useDimensions();
  const layer = useRef<SVGGElement>(null);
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
    tick();
    network.simulation.on('tick.render', tick);
    return () => { network.simulation.on('tick.render', null).stop(); };
  }, [graph, width, height]);
  if (error) return <p role="alert">{error}</p>;
  return <main className="flex flex-col w-full h-full">
    <header className="summary p-2 text-sm">
      {graph
        ? `${episodeLabel} character interactions: ${graph.characters.length} characters, ${graph.interactions.length} links. Circle area shows scenes; link width shows shared scenes.`
        : 'Loading network…'}
    </header>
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
