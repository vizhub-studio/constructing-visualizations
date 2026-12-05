import { brush } from 'd3-brush';
import { useEffect, useMemo, useRef } from 'react';
import { scaleLinear, type ScaleLinear } from 'd3-scale';
import { select } from 'd3-selection';
import { useDimensions } from './useDimensions';
import { useCountyIndicatorsDataset } from './useCountyIndicatorsDataset';
import { fieldDomain, fields, joinCounties, matrixCells, type Cell, type County } from './countyIndicators';

const gap = 10;
const pointColor = '#4c78a8';
const pointRadius = 1.5;
const pointOpacity = 0.35;
const formatCount = (value: number) => value.toLocaleString('en-US');

type Window = { i: number; j: number; bounds: [[number, number], [number, number]] };

function renderCells(layer: SVGGElement, cells: Cell[], size: number, scales: (ScaleLinear<number, number> | null)[], active: { current: Window | null }) {
  const fontSize = Math.max(8, Math.min(12, size / 14));
  const groups = select(layer).selectAll<SVGGElement, Cell>('g.cell').data(cells, d => d.i + ':' + d.j).join('g')
    .attr('class', 'cell').attr('transform', d => 'translate(' + d.i * size + ',' + d.j * size + ')');
  const highlight = () => {
    const current = active.current;
    const source = cells.find(cell => cell.i === current?.i && cell.j === current?.j);
    const ids = current && source ? new Set(source.points.filter(row => {
      const [[left, low], [right, high]] = current.bounds;
      const a = source.x.value(row), b = source.y.value(row);
      return a >= left && a <= right && b >= low && b <= high;
    }).map(row => row.fips)) : null;
    groups.selectAll<SVGCircleElement, County>('circle')
      .attr('opacity', row => ids ? ids.has(row.fips) ? 0.85 : 0.035 : pointOpacity);
  };
  groups.each(function (cell) {
    const g = select(this);
    const x = scales[cell.i], y = scales[cell.j];
    g.selectAll('rect.frame').data([cell]).join('rect').attr('class', 'frame').attr('x', gap).attr('y', gap)
      .attr('width', size - 2 * gap).attr('height', size - 2 * gap).attr('fill', 'none').attr('stroke', '#ddd');
    g.selectAll<SVGTextElement, string>('text.label')
      .data(cell.i === cell.j ? [cell.x.label, cell.x.unit, cell.x.source] : []).join('text')
      .attr('class', 'label').attr('x', size / 2).attr('y', (_, k) => size / 2 + (k - 1) * fontSize * 1.4)
      .attr('text-anchor', 'middle').attr('font-size', fontSize).text(d => d);
    g.selectAll<SVGTextElement, Cell>('text.count').data(cell.i === cell.j ? [] : [cell]).join('text')
      .attr('class', 'count').attr('x', size - gap - 3).attr('y', gap + fontSize)
      .attr('text-anchor', 'end').attr('font-size', fontSize - 1).attr('fill', '#555')
      .text(d => 'n = ' + formatCount(d.points.length));
    g.selectAll<SVGCircleElement, County>('circle').data(x && y ? cell.points : [], d => d.fips).join('circle')
      .attr('cx', d => x!(cell.x.value(d))).attr('cy', d => size - y!(cell.y.value(d)))
      .attr('r', pointRadius).attr('fill', pointColor).attr('opacity', pointOpacity);
    if (cell.i === cell.j || !x || !y) return;
    const behavior = brush<unknown>().extent([[gap,gap],[size-gap,size-gap]])
      .on('start brush end', event => {
        if (!event.sourceEvent) return;
        if (event.type === 'start' && active.current && (cell.i !== active.current.i || cell.j !== active.current.j)) {
          groups.filter(d => d.i === active.current?.i && d.j === active.current?.j)
            .selectAll<SVGGElement,unknown>('g.brush').each(function () { select<SVGGElement,unknown>(this).call(behavior.move,null); });
        }
        const box = event.selection;
        active.current = box ? { i: cell.i, j: cell.j, bounds: [
          [x.invert(box[0][0]), y.invert(size-box[1][1])],
          [x.invert(box[1][0]), y.invert(size-box[0][1])],
        ] } : null;
        highlight();
      });
    const overlay = g.selectAll<SVGGElement,unknown>('g.brush').data<unknown>([null])
      .join('g').attr('class','brush').call(behavior);
    const current = active.current;
    if (current?.i === cell.i && current.j === cell.j) {
      const [[left,low],[right,high]] = current.bounds;
      overlay.call(behavior.move, [[x(left),size-y(high)],[x(right),size-y(low)]]);
    }
  });
  highlight();
}

export function ScatterplotMatrix() {
  const { data, error } = useCountyIndicatorsDataset();
  const { ref, dimensions: { width, height } } = useDimensions();
  const layer = useRef<SVGGElement>(null);
  const active = useRef<Window | null>(null);
  const size = Math.min(width, height) / fields.length;
  const model = useMemo(() => {
    if (!data) return null;
    const join = joinCounties(data.acs, data.cdc);
    return { join, cells: matrixCells(join.counties), domains: fields.map(field => fieldDomain(join.counties, field)) };
  }, [data]);
  const scales = useMemo(() => model?.domains.map(domain =>
    domain ? scaleLinear().domain(domain).nice().range([gap, size - gap]) : null) ?? null, [model, size]);
  useEffect(() => {
    if (model && scales && layer.current && size > 2 * gap) renderCells(layer.current, model.cells, size, scales, active);
  }, [model, scales, size]);
  const summary = model
    ? `${formatCount(model.join.counties.length)} counties matched on five-digit FIPS (${model.join.acsOnly.length} ACS-only, ${model.join.cdcOnly.length} CDC-only). Each point is one county regardless of population; each panel uses every county with both values.`
    : error ? '' : 'Loading county indicators…';
  return <main className="flex flex-col w-full h-full">
    <header className="p-2">
      <h1 className="font-semibold">US county indicators — columns are X, rows are Y</h1>
      <p className="summary text-xs">{summary}</p>
    </header>
    {error && <p role="alert">{error}</p>}
    <div ref={ref} className="relative flex-1 min-h-0">
      <svg width={width} height={height} role="img" aria-label="Three-by-three scatterplot matrix of county poverty, adult obesity and adult diabetes"><g ref={layer} /></svg>
    </div>
    <footer className="px-2 pb-1 text-xs">
      Sources: U.S. Census Bureau ACS 2019–2023 5-year estimates; CDC PLACES 2024 release (model-based estimates). Periods, populations and uncertainty differ; associations are descriptive and county-level.
    </footer>
  </main>;
}
