import { useEffect, useMemo, useRef } from 'react';
import { treemap, type HierarchyRectangularNode } from 'd3-hierarchy';
import { scaleOrdinal } from 'd3-scale';
import { select } from 'd3-selection';
import { useDimensions } from './useDimensions';
import { usePopulationDataset } from './usePopulationDataset';
import { buildTreemapModel, credit, observationYear, rootLabel, type TreemapNode } from './treemapModel';

const palette = ['#4c78a8', '#f58518', '#54a24b', '#e45756', '#b279a2', '#72b7b2'];
const formatPopulation = (value: number) => Math.round(value).toLocaleString('en-US');

function renderCells(layer: SVGGElement, root: HierarchyRectangularNode<TreemapNode>, color: (key: string) => string) {
  const group = select(layer);
  const leaves = root.leaves();
  const cells = group.selectAll<SVGRectElement, HierarchyRectangularNode<TreemapNode>>('rect')
    .data(leaves, node => node.data.id).join('rect')
    .attr('x', node => node.x0).attr('y', node => node.y0)
    .attr('width', node => node.x1 - node.x0).attr('height', node => node.y1 - node.y0)
    .attr('fill', node => color(node.data.region));
  cells.selectAll('title').data(node => [
    node.ancestors().reverse().slice(1).map(ancestor => ancestor.data.name).join(' / ') + ': ' + formatPopulation(node.value ?? 0),
  ]).join('title').text(label => label);
  group.selectAll<SVGTextElement, HierarchyRectangularNode<TreemapNode>>('text.region')
    .data((root.children ?? []).filter(node => node.x1 - node.x0 > node.data.name.length * 7 + 8 && node.y1 - node.y0 > 20), node => node.data.id)
    .join('text').attr('class', 'region').attr('x', node => node.x0 + 4).attr('y', node => node.y0 + 14)
    .attr('font-size', 12).text(node => node.data.name);
  group.selectAll<SVGTextElement, HierarchyRectangularNode<TreemapNode>>('text.country')
    .data(leaves.filter(node => node.x1 - node.x0 > node.data.name.length * 6 + 8 && node.y1 - node.y0 > 18), node => node.data.id)
    .join('text').attr('class', 'country').attr('x', node => node.x0 + 4).attr('y', node => node.y0 + 13)
    .attr('font-size', 11).attr('fill', 'white').attr('pointer-events', 'none').text(node => node.data.name);
}

export function Treemap() {
  const { data, error } = usePopulationDataset();
  const { ref, dimensions: { width, height } } = useDimensions();
  const layer = useRef<SVGGElement>(null);
  const model = useMemo(() => {
    if (!data) return null;
    try {
      return { value: buildTreemapModel(data.population, data.hierarchy), error: '' };
    } catch (err) {
      return { value: null, error: String(err) };
    }
  }, [data]);
  const root = useMemo(() => {
    const value = model?.value;
    if (!value?.root.value || width < 100 || height < 100) return null;
    return treemap<TreemapNode>().size([width, height]).paddingOuter(3)
      .paddingTop(node => node.depth <= 1 ? 20 : 2).paddingInner(2)(value.root.copy());
  }, [model, width, height]);
  const color = useMemo(() => scaleOrdinal<string, string>()
    .domain([...(model?.value?.regionTotals.keys() ?? [])].sort())
    .range(palette), [model]);
  useEffect(() => {
    if (root && layer.current) renderCells(layer.current, root, color);
  }, [root, color]);
  const missing = model?.value?.missing ?? [];
  return (
    <main className="flex flex-col w-full h-full">
      <header className="p-2 text-center text-xl">{rootLabel}</header>
      <div ref={ref} className="relative flex-1 min-h-0">
        <svg className="absolute inset-0 w-full h-full" role="img" aria-label={rootLabel + ', grouped by UN M49 region and subregion'}>
          <g ref={layer} className="marks" />
        </svg>
        {(error || model?.error) && <p role="alert">{error || model?.error}</p>}
        {!data && !error && <p>Loading population…</p>}
      </div>
      <footer className="px-2 text-xs">
        <p>{credit}</p>
        {missing.length > 0 && <p className="missing">
          {missing.length} M49 countries or areas have no {observationYear} observation and are not drawn (missing, not zero): {missing.join(', ')}.
        </p>}
      </footer>
    </main>
  );
}
