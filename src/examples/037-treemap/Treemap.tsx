import { useEffect, useMemo, useRef } from 'react';
import { stratify, treemap, type HierarchyRectangularNode } from 'd3-hierarchy';
import { scaleOrdinal } from 'd3-scale';
import { select } from 'd3-selection';
import { useDimensions } from './useDimensions';
import { usePopulationDataset } from './usePopulationDataset';

interface Node {
  id: string;
  parentId: string | null;
  name: string;
  region: string;
  population: number;
}
const year = 2024;
const palette = ['#4c78a8', '#f58518', '#54a24b', '#e45756', '#b279a2', '#72b7b2'];
const population = (node: Node) => node.population;
const formatPopulation = (value: number) => Math.round(value).toLocaleString('en-US');

function renderCells(layer: SVGGElement, root: HierarchyRectangularNode<Node>, color: (key: string) => string) {
  const group = select(layer);
  const leaves = root.leaves().filter(node => (node.value ?? 0) > 0);
  const cells = group.selectAll<SVGRectElement, HierarchyRectangularNode<Node>>('rect')
    .data(leaves, node => node.data.id).join('rect')
    .attr('x', node => node.x0).attr('y', node => node.y0)
    .attr('width', node => node.x1 - node.x0).attr('height', node => node.y1 - node.y0)
    .attr('fill', node => color(node.data.region));
  cells.selectAll('title').data(node => [
    node.ancestors().reverse().map(ancestor => ancestor.data.name).join(' / ') + ': ' + formatPopulation(node.value ?? 0),
  ]).join('title').text(label => label);
  group.selectAll<SVGTextElement, HierarchyRectangularNode<Node>>('text.region')
    .data((root.children ?? []).filter(node => node.x1 - node.x0 > node.data.name.length * 7 + 8 && node.y1 - node.y0 > 20), node => node.data.id)
    .join('text').attr('class', 'region').attr('x', node => node.x0 + 4).attr('y', node => node.y0 + 14)
    .attr('font-size', 12).text(node => node.data.name);
  group.selectAll<SVGTextElement, HierarchyRectangularNode<Node>>('text.country')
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
    const totals = new Map(data.population.filter(row => row.year === year && Number.isFinite(row.total_population) && row.total_population > 0)
      .map(row => [row.iso_code, row.total_population]));
    const countries = data.hierarchy.filter(row => row.level === '4');
    const nodes: Node[] = data.hierarchy.map(row => ({
      id: row.m49_code,
      parentId: row.parent_m49 || null,
      name: row.name,
      region: row.region_name,
      population: row.level === '4' ? totals.get(row.iso_alpha3) ?? 0 : 0,
    }));
    try {
      const root = stratify<Node>().id(node => node.id).parentId(node => node.parentId)(nodes)
        .sum(population).sort((a, b) => (b.value ?? 0) - (a.value ?? 0));
      return { root, missing: countries.filter(row => !totals.has(row.iso_alpha3)).length, error: '' };
    } catch (err) {
      return { root: null, missing: 0, error: String(err) };
    }
  }, [data]);
  const root = useMemo(() => {
    if (!model?.root?.value || width < 100 || height < 100) return null;
    return treemap<Node>().size([width, height]).paddingOuter(3)
      .paddingTop(node => node.depth <= 1 ? 20 : 2).paddingInner(2)(model.root.copy());
  }, [model, width, height]);
  const color = useMemo(() => scaleOrdinal<string, string>()
    .domain([...new Set(data?.hierarchy.filter(row => row.level === '4').map(row => row.region_name) ?? [])].sort())
    .range(palette), [data]);
  useEffect(() => {
    if (root && layer.current) renderCells(layer.current, root, color);
  }, [root, color]);
  return (
    <main className="flex flex-col w-full h-full">
      <header className="p-2 text-center text-xl">World population, {year} (World Bank WDI)</header>
      <div ref={ref} className="relative flex-1 min-h-0">
        <svg className="absolute inset-0 w-full h-full" role="img" aria-label="Treemap of country population grouped by UN M49 geographic hierarchy">
          <g ref={layer} className="marks" />
        </svg>
        {(error || model?.error) && <p role="alert">{error || model?.error}</p>}
        {!data && !error && <p>Loading population…</p>}
      </div>
      {!!model?.missing && <p className="px-2 text-xs">{model.missing} M49 country or area records have no positive matching population estimate and are omitted.</p>}
    </main>
  );
}
