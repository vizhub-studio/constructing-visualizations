import { useEffect, useMemo, useRef } from 'react';
import { rollup } from 'd3-array';
import { axisBottom, axisLeft } from 'd3-axis';
import { scaleBand, scaleLinear, scaleOrdinal } from 'd3-scale';
import { stack, stackOffsetExpand } from 'd3-shape';
import { select } from 'd3-selection';
import { useDimensions } from './useDimensions';
import { usePenguinsDataset, type PenguinRow } from './usePenguinsDataset';

const left = 60, right = 18, top = 66, bottom = 46;
const island = (row: PenguinRow) => row.island;
const species = (row: PenguinRow) => row.species;
const palette = ['#4c78a8', '#f58518', '#54a24b'];

function countPenguins(data: PenguinRow[]) {
  const counts = rollup(data, rows => rows.length, island, species);
  const islands = Array.from(counts.keys()).sort();
  const speciesKeys = Array.from(new Set(data.map(species))).sort();
  // Each island comes from an observed row and has a positive total.
  const layers = stack<string>().keys(speciesKeys)
    .value((group, key) => counts.get(group)?.get(key) ?? 0)
    .offset(stackOffsetExpand)(islands);
  const bars = layers.flatMap(layer => layer.map(point => ({
    group: point.data, key: layer.key, low: point[0], high: point[1],
  })));
  return { islands, speciesKeys, bars };
}

type Model = ReturnType<typeof countPenguins>;

function makeScales(model: Model, width: number, height: number) {
  const x = scaleBand<string>().domain(model.islands).range([left, width - right]).padding(0.2);
  const y = scaleLinear().domain([0, 1]).nice().range([height - bottom, top]);
  const color = scaleOrdinal<string, string>().domain(model.speciesKeys).range(palette);
  return { x, y, color };
}

function renderBars(layer: SVGGElement, model: Model, scales: ReturnType<typeof makeScales>) {
  const { x, y, color } = scales;
  select(layer).selectAll<SVGRectElement, Model['bars'][number]>('rect')
    .data(model.bars, bar => bar.group + ':' + bar.key).join('rect')
    .attr('x', bar => x(bar.group)!)
    .attr('width', x.bandwidth())
    .attr('y', bar => y(bar.high)).attr('height', bar => y(bar.low) - y(bar.high))
    .attr('fill', bar => color(bar.key));
}

export function NormalizedStackedBarChart() {
  const data = usePenguinsDataset();
  const { ref, dimensions: { width, height } } = useDimensions();
  const marks = useRef<SVGGElement>(null);
  const xAxis = useRef<SVGGElement>(null);
  const yAxis = useRef<SVGGElement>(null);
  const model = useMemo(() => data ? countPenguins(data) : null, [data]);
  const scales = useMemo(() => model?.bars.length && width > left + right && height > top + bottom
    ? makeScales(model, width, height) : null, [model, width, height]);
  useEffect(() => {
    if (!scales || !model || !marks.current || !xAxis.current || !yAxis.current) return;
    renderBars(marks.current, model, scales);
    select(xAxis.current).call(axisBottom(scales.x));
    select(yAxis.current).call(axisLeft(scales.y).ticks(5, '.0%'));
  }, [model, scales]);

  return <div ref={ref} className="relative w-full h-full">
    {data === null ? <p>Loading penguins…</p> : !data.length ? <p>No penguin records</p> :
      <svg width={width} height={height} role="img" aria-label="Normalized Stacked Bar Chart of penguins by island and species">
        <text x={width / 2} y={22} textAnchor="middle" fontSize={20}>Penguins by island and species</text>
        {model?.speciesKeys.map((key, i) => <text key={key} x={left + i * (width - left - right) / model.speciesKeys.length}
          y={46} fontSize={12} fill={scales?.color(key)}>{key}</text>)}
        <text x={(left + width - right) / 2} y={height - 5} textAnchor="middle" fontSize={14}>Island</text>
        <text transform={`translate(14,${(top + height - bottom) / 2}) rotate(-90)`} textAnchor="middle" fontSize={14}>Share (%)</text>
        <g ref={marks} /><g ref={xAxis} transform={`translate(0,${height - bottom})`} />
        <g ref={yAxis} transform={`translate(${left},0)`} />
      </svg>}
  </div>;
}
