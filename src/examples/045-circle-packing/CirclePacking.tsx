import { useEffect, useMemo, useRef } from 'react';
import { pack, type HierarchyCircularNode } from 'd3-hierarchy';
import { scaleOrdinal } from 'd3-scale';
import { select, type Selection } from 'd3-selection';
import { useDimensions } from './useDimensions';
import { usePopulationDataset } from './usePopulationDataset';
import { buildPopulationModel, credit, observationYear, rootLabel, type PopulationNode } from './populationModel';

const palette = ['#4c78a8', '#f58518', '#54a24b', '#e45756', '#b279a2', '#72b7b2'];
const formatPopulation = (value: number) => Math.round(value).toLocaleString('en-US');

function renderCircles(selection: Selection<SVGGElement, unknown, null, undefined>, root: HierarchyCircularNode<PopulationNode>, color: (key: string) => string) {
  const nodes = root.descendants();
  const circles = selection.selectAll<SVGCircleElement, HierarchyCircularNode<PopulationNode>>('circle')
    .data(nodes, node => node.data.id).join('circle')
    .attr('cx', node => node.x).attr('cy', node => node.y).attr('r', node => node.r)
    .attr('fill', node => node.depth ? color(node.data.region) : '#fff')
    .attr('fill-opacity', node => node.children ? 0.12 : 0.85)
    .attr('stroke', node => node.depth ? color(node.data.region) : '#999')
    .attr('stroke-width', 1);
  circles.selectAll('title').data(node => [
    node.ancestors().reverse().map(ancestor => ancestor.data.name).join(' / ') + ': ' + formatPopulation(node.value ?? 0),
  ]).join('title').text(label => label);
  const labels = nodes.filter(node => node.depth > 0 && (node.depth === 1 || !node.children) && node.r * 1.7 >= node.data.name.length * 6);
  selection.selectAll<SVGTextElement, HierarchyCircularNode<PopulationNode>>('text')
    .data(labels, node => node.data.id).join('text')
    .attr('x', node => node.x).attr('y', node => node.children ? node.y - node.r + 13 : node.y)
    .attr('text-anchor', 'middle').attr('dominant-baseline', 'middle').attr('font-size', 11)
    .attr('font-weight', node => node.children ? 'bold' : 'normal')
    .attr('pointer-events', 'none').attr('fill', '#111').text(node => node.data.name);
}

export function CirclePacking() {
  const { data, error } = usePopulationDataset();
  const { ref, dimensions: { width, height } } = useDimensions();
  const layer = useRef<SVGGElement>(null);
  const model = useMemo(() => {
    if (!data) return null;
    try { return { value: buildPopulationModel(data.population, data.hierarchy), error: '' }; }
    catch (err) { return { value: null, error: String(err) }; }
  }, [data]);
  const root = useMemo(() => {
    if (!model?.value?.root.value || width < 100 || height < 100) return null;
    return pack<PopulationNode>().size([width, height]).padding(5)(model.value.root.copy());
  }, [model, width, height]);
  const color = useMemo(() => scaleOrdinal<string, string>()
    .domain([...(model?.value?.regionTotals.keys() ?? [])].sort()).range(palette), [model]);
  useEffect(() => {
    if (root && layer.current) renderCircles(select(layer.current), root, color);
  }, [root, color]);
  const missing = model?.value?.missing ?? [];
  return <main className="flex flex-col w-full h-full">
    <header className="p-2 text-center text-xl">{rootLabel}</header>
    <div ref={ref} className="relative flex-1 min-h-0">
      <svg className="absolute inset-0 w-full h-full" role="img" aria-label={rootLabel + ', packed by UN M49 region and subregion'}>
        <g ref={layer} className="marks" />
      </svg>
      {(error || model?.error) && <p role="alert">{error || model?.error}</p>}
      {!data && !error && <p>Loading population…</p>}
    </div>
    <footer className="px-2 text-xs">
      <p>{credit}</p>
      {missing.length > 0 && <p className="missing">{missing.length} M49 countries or areas have no {observationYear} observation and are not drawn (missing, not zero): {missing.join(', ')}.</p>}
    </footer>
  </main>;
}
