import { schemeTableau10 } from 'd3-scale-chromatic';
import { useEffect, useMemo, useRef, useState } from 'react';
import { makeLookup } from './grid';
import { renderOverlay } from './renderOverlay';
import { pointer } from 'd3-selection';
import { extent } from 'd3-array';
import { axisBottom, axisLeft } from 'd3-axis';
import { scaleUtc, scaleLinear } from 'd3-scale';
import { select } from 'd3-selection';
import { line } from 'd3-shape';
import { useMacroDataset, type MacroRow } from './useMacroDataset';
import { useDimensions } from './useDimensions';
import { ColorLegend } from './ColorLegend';

const left = 62,
  right = 22,
  top = 12,
  bottom = 48;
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

export function QuantizedVoronoiTooltip() {
  const { data, error } = useMacroDataset();
  const {
    ref,
    dimensions: { width, height },
  } = useDimensions();
  const [cellSize, setCellSize] = useState(12);
  const [showOverlay, setShowOverlay] = useState(false);
  const overlay = useRef<SVGGElement>(null);
  const [cursor, setCursor] = useState<[number, number] | null>(null);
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
  const points = useMemo(() => {
    if (!rows || !scales) return null;
    return series
      .filter((item) => !active || active === item.label)
      .flatMap((item) =>
        rows
          .filter((row) => Number.isFinite(item.value(row)))
          .map((row) => ({
            x: scales.x(date(row)) - left,
            y: scales.y(item.value(row)) - top,
            date: row.date,
            value: item.value(row),
            series: item.label,
            color: item.color,
          })),
      );
  }, [rows, scales, active]);
  const lookup = useMemo(
    () =>
      points
        ? makeLookup(
            points,
            width - left - right,
            height - top - bottom,
            cellSize,
          )
        : null,
    [points, width, height, cellSize],
  );
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (
        event.key.toLowerCase() !== 'v' ||
        event.repeat ||
        (event.target instanceof HTMLElement &&
          (event.target.matches('input, select, textarea, button') ||
            event.target.isContentEditable))
      )
        return;
      setShowOverlay((value) => !value);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  useEffect(() => {
    if (showOverlay && points && overlay.current)
      renderOverlay(
        overlay.current,
        points,
        width - left - right,
        height - top - bottom,
        cellSize,
      );
  }, [showOverlay, points, width, height, cellSize]);
  const sample = cursor && lookup ? lookup(cursor[0], cursor[1]) : null;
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
  return (
    <main className="w-full h-full flex flex-col">
      <h1 className="text-center text-xl">US monthly interest rates (FRED)</h1>
      <ColorLegend
        series={series}
        active={active}
        onHover={setHovered}
        onFocus={setFocused}
      />
      <label className="text-center">
        Grid cell size
        <select
          value={cellSize}
          onChange={(event) => setCellSize(Number(event.target.value))}
        >
          {[4, 12, 40].map((size) => (
            <option key={size} value={size}>
              {size} px
            </option>
          ))}
        </select>
      </label>
      <output className="text-center min-h-6">
        {sample && `${sample.series} · ${sample.date} · ${sample.value}%`}
      </output>
      <div ref={ref} className="relative flex-1 min-h-0">
        {error ? (
          <p role="alert">{error}</p>
        ) : !rows ? (
          <p>Loading rates…</p>
        ) : !scales ? null : (
          <svg
            width={width}
            height={height}
            role="img"
            aria-label="Two monthly US interest rates"
          >
            <text
              x={(left + width - right) / 2}
              y={height - 5}
              textAnchor="middle"
              fontSize={14}
            >
              Date
            </text>
            <text
              transform={`translate(14,${(top + height - bottom) / 2}) rotate(-90)`}
              textAnchor="middle"
              fontSize={14}
            >
              Rate (%)
            </text>
            <g ref={marks} />
            <g
              ref={xAxis}
              transform={'translate(0,' + (height - bottom) + ')'}
            />
            <g ref={yAxis} transform={'translate(' + left + ',0)'} />
            <g transform={'translate(' + left + ',' + top + ')'}>
              {showOverlay && (
                <g
                  ref={overlay}
                  data-testid="voronoi-overlay"
                  pointerEvents="none"
                />
              )}
              {sample && (
                <circle
                  cx={sample.x}
                  cy={sample.y}
                  r={5}
                  fill={sample.color}
                  stroke="white"
                />
              )}
              <rect
                data-testid="lookup-area"
                width={width - left - right}
                height={height - top - bottom}
                fill="transparent"
                onPointerMove={(event) =>
                  setCursor(pointer(event.nativeEvent, event.currentTarget))
                }
                onPointerLeave={() => setCursor(null)}
              />
            </g>
          </svg>
        )}
      </div>
    </main>
  );
}
