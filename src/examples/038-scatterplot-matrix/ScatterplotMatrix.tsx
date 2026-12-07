import { brush } from 'd3-brush';
import { useEffect, useMemo, useRef } from 'react';
import { scaleLinear, type ScaleLinear } from 'd3-scale';
import { select } from 'd3-selection';
import { selectedCountyIds, type Window } from './selection';
import { createHighlight } from './createHighlight';
import { scheduleHighlight } from './scheduleHighlight';
import { useDimensions } from './useDimensions';
import { useCountyIndicatorsDataset } from './useCountyIndicatorsDataset';
import {
  fieldDomain,
  fields,
  joinCounties,
  matrixCells,
  type Cell,
  type County,
} from './countyIndicators';
const gap = 10;
const pointColor = '#4c78a8';
const pointRadius = 1.5;
const pointOpacity = 0.35;
const formatCount = (value: number) => value.toLocaleString('en-US');
const titleBand = 60;
function renderCells(
  layer: SVGGElement,
  cells: Cell[],
  size: number,
  scales: (ScaleLinear<number, number> | null)[],
  active: { current: Window | null },
) {
  const fontSize = Math.max(8, Math.min(12, size / 14));
  const groups = select(layer)
    .selectAll<SVGGElement, Cell>('g.cell')
    .data(cells, (d) => d.i + ':' + d.j)
    .join('g')
    .attr('class', 'cell')
    .attr(
      'transform',
      (d) => 'translate(' + d.i * size + ',' + d.j * size + ')',
    );
  let highlight: ReturnType<typeof createHighlight> | null = null;
  const scheduler = scheduleHighlight(() => {
    highlight?.(selectedCountyIds(cells, active.current));
  });
  groups.each(function (cell) {
    const g = select(this);
    const x = scales[cell.i],
      y = scales[cell.j];
    g.selectAll('rect.frame')
      .data([cell])
      .join('rect')
      .attr('class', 'frame')
      .attr('x', gap)
      .attr('y', gap)
      .attr('width', size - 2 * gap)
      .attr('height', size - 2 * gap)
      .attr('fill', 'none')
      .attr('stroke', '#ddd');
    g.selectAll<SVGTextElement, string>('text.label')
      .data(cell.i === cell.j ? [cell.x.label, cell.x.unit, cell.x.source] : [])
      .join('text')
      .attr('class', 'label')
      .attr('x', size / 2)
      .attr('y', (_, k) => size / 2 + (k - 1) * fontSize * 1.4)
      .attr('text-anchor', 'middle')
      .attr('font-size', fontSize)
      .text((d) => d);
    g.selectAll<SVGTextElement, Cell>('text.count')
      .data(cell.i === cell.j ? [] : [cell])
      .join('text')
      .attr('class', 'count')
      .attr('x', size - gap - 3)
      .attr('y', gap + fontSize)
      .attr('text-anchor', 'end')
      .attr('font-size', fontSize - 1)
      .attr('fill', '#555')
      .text((d) => 'n = ' + formatCount(d.points.length));
    g.selectAll<SVGCircleElement, County>('circle')
      .data(x && y ? cell.points : [], (d) => d.fips)
      .join('circle')
      .attr('cx', (d) => x!(cell.x.value(d)))
      .attr('cy', (d) => size - y!(cell.y.value(d)))
      .attr('r', pointRadius)
      .attr('fill', pointColor)
      .attr('opacity', pointOpacity);
    if (cell.i === cell.j || !x || !y) return;
    const behavior = brush<unknown>()
      .extent([
        [gap, gap],
        [size - gap, size - gap],
      ])
      .on('start brush end', (event) => {
        if (!event.sourceEvent) return;
        if (
          event.type === 'start' &&
          active.current &&
          (cell.i !== active.current.i || cell.j !== active.current.j)
        ) {
          groups
            .filter(
              (d) => d.i === active.current?.i && d.j === active.current?.j,
            )
            .selectAll<SVGGElement, unknown>('g.brush')
            .each(function () {
              select<SVGGElement, unknown>(this).call(behavior.move, null);
            });
        }
        const box = event.selection;
        active.current = box
          ? {
              i: cell.i,
              j: cell.j,
              bounds: [
                [x.invert(box[0][0]), y.invert(size - box[1][1])],
                [x.invert(box[1][0]), y.invert(size - box[0][1])],
              ],
            }
          : null;
        if (event.type === 'end') scheduler.flush();
        else scheduler.queue();
      });
    const overlay = g
      .selectAll<SVGGElement, unknown>('g.brush')
      .data<unknown>([null])
      .join('g')
      .attr('class', 'brush')
      .call(behavior);
    const current = active.current;
    if (current?.i === cell.i && current.j === cell.j) {
      const [[left, low], [right, high]] = current.bounds;
      overlay.call(behavior.move, [
        [x(left), size - y(high)],
        [x(right), size - y(low)],
      ]);
    }
  });
  highlight = createHighlight(layer, pointOpacity);
  scheduler.flush();
  return scheduler.cancel;
}
export function ScatterplotMatrix() {
  const { data, error } = useCountyIndicatorsDataset();
  const {
    ref,
    dimensions: { width, height },
  } = useDimensions();
  const layer = useRef<SVGGElement>(null);
  const active = useRef<Window | null>(null);
  const size = Math.min(width, Math.max(0, height - titleBand)) / fields.length;
  const matrixSize = size * fields.length;
  const model = useMemo(() => {
    if (!data) return null;
    const join = joinCounties(data.acs, data.cdc);
    return {
      join,
      cells: matrixCells(join.counties),
      domains: fields.map((field) => fieldDomain(join.counties, field)),
    };
  }, [data]);
  const scales = useMemo(
    () =>
      model?.domains.map((domain) =>
        domain
          ? scaleLinear()
              .domain(domain)
              .nice()
              .range([gap, size - gap])
          : null,
      ) ?? null,
    [model, size],
  );
  useEffect(() => {
    if (model && scales && layer.current && size > 2 * gap) {
      return renderCells(layer.current, model.cells, size, scales, active);
    }
  }, [model, scales, size]);
  const summary = model
    ? `${formatCount(model.join.counties.length)} counties matched on five-digit FIPS (${model.join.acsOnly.length} ACS-only, ${model.join.cdcOnly.length} CDC-only). Each point is one county regardless of population; each panel uses every county with both values.`
    : error
      ? ''
      : 'Loading county indicators…';
  return (
    <main className="flex flex-col w-full h-full">
      {error && <p role="alert">{error}</p>}
      <div ref={ref} className="relative flex-1 min-h-0">
        <svg
          width={width}
          height={height}
          role="img"
          aria-label="Three-by-three scatterplot matrix of county poverty, adult obesity and adult diabetes"
        >
          <desc>
            {summary} Sources: U.S. Census Bureau ACS 2019–2023 5-year
            estimates; CDC PLACES 2024 (model-based estimates). Periods,
            populations and uncertainty differ; associations are descriptive and
            county-level.
          </desc>
          <text
            className="title"
            x={width / 2}
            y={titleBand / 2}
            textAnchor="middle"
            fontSize={20}
          >
            US county indicators
          </text>
          <g
            ref={layer}
            transform={`translate(${(width - matrixSize) / 2},${titleBand + (height - titleBand - matrixSize) / 2})`}
          />
        </svg>
        {!model && !error && (
          <p className="absolute top-12 left-2">Loading county indicators…</p>
        )}
      </div>
    </main>
  );
}
