import { useEffect, useMemo, useRef } from 'react';
import { treemap } from 'd3-hierarchy';
import { scaleOrdinal } from 'd3-scale';
import { renderCells } from './renderCells';
import { PopulationFooter } from './PopulationFooter';
import { useDimensions } from './useDimensions';
import { usePopulationDataset } from './usePopulationDataset';
import { buildTreemapModel, rootLabel, type TreemapNode } from './treemapModel';

const palette = [
  '#4c78a8',
  '#f58518',
  '#54a24b',
  '#e45756',
  '#b279a2',
  '#72b7b2',
];
export function Treemap() {
  const { data, error } = usePopulationDataset();
  const { ref, dimensions } = useDimensions();
  const layer = useRef<SVGGElement>(null);
  const model = useMemo(() => {
    if (!data) return null;
    try {
      return {
        value: buildTreemapModel(data.population, data.hierarchy),
        error: '',
      };
    } catch (err) {
      return { value: null, error: String(err) };
    }
  }, [data]);
  const root = useMemo(() => {
    const value = model?.value;
    if (!dimensions || !value?.root.value) return null;
    const { width, height } = dimensions;
    if (width < 100 || height < 100) return null;
    return treemap<TreemapNode>()
      .size([width, height])
      .paddingOuter(3)
      .paddingTop((node) => (node.depth <= 1 ? 20 : 2))
      .paddingInner(2)(value.root.copy());
  }, [model, dimensions]);
  const color = useMemo(
    () =>
      scaleOrdinal<string, string>()
        .domain([...(model?.value?.regionTotals.keys() ?? [])].sort())
        .range(palette),
    [model],
  );
  useEffect(() => {
    if (root && layer.current) renderCells(layer.current, root, color);
  }, [root, color]);
  const missing = model?.value?.missing ?? [];
  return (
    <main className="flex flex-col w-full h-full">
      <header className="p-2 text-center text-xl">{rootLabel}</header>
      <div ref={ref} className="relative flex-1 min-h-0">
        <svg
          className="absolute inset-0 w-full h-full"
          role="img"
          aria-label={rootLabel + ', grouped by UN M49 region and subregion'}
        >
          {root && <g ref={layer} className="marks" />}
        </svg>
        {(error || model?.error) && <p role="alert">{error || model?.error}</p>}
        {!data && !error && <p>Loading population…</p>}
      </div>
      <PopulationFooter missing={missing} />
    </main>
  );
}
