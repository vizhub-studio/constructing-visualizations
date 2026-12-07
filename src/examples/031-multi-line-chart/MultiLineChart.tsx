import { schemeTableau10 } from 'd3-scale-chromatic';
import { useEffect, useMemo, useRef, useState } from 'react';
import { extent } from 'd3-array';
import { axisBottom, axisLeft } from 'd3-axis';
import { scaleUtc, scaleLinear } from 'd3-scale';
import { select } from 'd3-selection';
import { line } from 'd3-shape';
import { useMacroDataset, type MacroRow } from './useMacroDataset';
import { useDimensions } from './useDimensions';
import { ColorLegend } from './ColorLegend';

const margin = { top: 60, right: 20, bottom: 60, left: 85 };
const { left, right, top, bottom } = margin;
const title = 'US monthly interest rates (FRED)';
const titleFontSize = 20;
const axisLabelFontSize = 14;
const xAxisLabelOffset = 40;
const yAxisLabelOffset = 50;
const date = (row: MacroRow) => new Date(row.date + 'T00:00:00Z');
const series = [
  {
    label: 'Federal funds rate',
    color: schemeTableau10[0],
    value: (row: MacroRow) => row.fed_funds_rate,
  },
  {
    label: '10-year Treasury rate',
    color: schemeTableau10[1],
    value: (row: MacroRow) => row.treasury_10y,
  },
];

function makeScales(rows: MacroRow[], width: number, height: number) {
  const [first, last] = extent(rows, date);
  const [minimum, maximum] = extent(
    series.flatMap((item) => rows.map(item.value)).filter(Number.isFinite),
  );
  if (
    !first ||
    !last ||
    minimum === undefined ||
    maximum === undefined ||
    width <= left + right ||
    height <= top + bottom
  )
    return null;
  return {
    x: scaleUtc()
      .domain([first, last])
      .range([left, width - right]),
    y: scaleLinear()
      .domain([Math.min(0, minimum), maximum])
      .nice()
      .range([height - bottom, top]),
  };
}

type Scales = NonNullable<ReturnType<typeof makeScales>>;

function renderLines(
  layer: SVGGElement,
  rows: MacroRow[],
  { x, y }: Scales,
  active: string | null,
) {
  select(layer)
    .selectAll<SVGPathElement, (typeof series)[number]>('path')
    .data(series, (item) => item.label)
    .join('path')
    .attr('stroke', (item) => item.color)
    .attr('stroke-width', 2)
    .attr('fill', 'none')
    .attr('opacity', (item) => (!active || active === item.label ? 1 : 0.16))
    .attr('d', (item) =>
      line<MacroRow>()
        .defined((row) => Number.isFinite(item.value(row)))
        .x((row) => x(date(row)))
        .y((row) => y(item.value(row)))(rows),
    );
}

export function MultiLineChart() {
  const { data, error } = useMacroDataset();
  const {
    ref,
    dimensions: { width, height },
  } = useDimensions();
  const marks = useRef<SVGGElement>(null);
  const xAxis = useRef<SVGGElement>(null);
  const yAxis = useRef<SVGGElement>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const [focused, setFocused] = useState<string | null>(null);
  const active = hovered ?? focused;
  const rows = useMemo(
    () =>
      data
        ?.filter((row) => Number.isFinite(+date(row)))
        .sort((a, b) => +date(a) - +date(b)) ?? null,
    [data],
  );
  const scales = useMemo(
    () => (rows ? makeScales(rows, width, height) : null),
    [rows, width, height],
  );
  useEffect(() => {
    if (scales && rows && marks.current)
      renderLines(marks.current, rows, scales, active);
  }, [rows, scales, active]);
  useEffect(() => {
    if (!scales || !xAxis.current || !yAxis.current) return;
    select(xAxis.current).call(axisBottom(scales.x).ticks(5));
    select(yAxis.current).call(
      axisLeft(scales.y)
        .ticks(5)
        .tickFormat((value) => value + '%'),
    );
  }, [scales]);
  const plotCenterX = left + (width - left - right) / 2;
  const plotCenterY = top + (height - top - bottom) / 2;
  return (
    <main className="w-full h-full flex flex-col">
      <div ref={ref} className="relative flex-1 min-h-0">
        {error ? (
          <p role="alert">{error}</p>
        ) : !rows ? (
          <p>Loading rates…</p>
        ) : !scales ? null : (
          <svg
            className="absolute inset-0 w-full h-full"
            role="img"
            aria-label="Two monthly US interest rates"
          >
            <g ref={marks} className="marks" />
            <g className="axes">
              <g
                ref={xAxis}
                className="x-axis"
                transform={`translate(0,${height - bottom})`}
              />
              <g
                ref={yAxis}
                className="y-axis"
                transform={`translate(${left},0)`}
              />
            </g>
            <g className="labels">
              <text
                className="title"
                x={width / 2}
                y={top / 2}
                textAnchor="middle"
                fontSize={titleFontSize}
              >
                {title}
              </text>
              <text
                className="x-axis-label"
                x={plotCenterX}
                y={height - bottom + xAxisLabelOffset}
                textAnchor="middle"
                fontSize={axisLabelFontSize}
              >
                Date
              </text>
              <text
                className="y-axis-label"
                transform={`translate(${left - yAxisLabelOffset},${plotCenterY}) rotate(-90)`}
                textAnchor="middle"
                fontSize={axisLabelFontSize}
              >
                Rate (%)
              </text>
            </g>
          </svg>
        )}
      </div>
      <ColorLegend
        series={series}
        active={active}
        onHover={setHovered}
        onFocus={setFocused}
      />
    </main>
  );
}
