import { useEffect, useMemo, useRef, useState } from 'react';
import { useOverlayToggle } from './useOverlayToggle';
import { makeLookup } from './grid';
import { renderOverlay } from './renderOverlay';
import { pointer } from 'd3-selection';
import { axisBottom, axisLeft } from 'd3-axis';
import { select } from 'd3-selection';
import { useMacroDataset } from './useMacroDataset';
import { useDimensions } from './useDimensions';
import { ColorLegend } from './ColorLegend';

import { left, right, top, bottom, date, series } from './config';
import { makeScales } from './makeScales';
import { renderLines } from './renderLines';

export function QuantizedVoronoiTooltip() {
  const { data, error } = useMacroDataset();
  const {
    ref,
    dimensions: { width, height },
  } = useDimensions();
  const [cellSize, setCellSize] = useState(12);
  const showOverlay = useOverlayToggle();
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
      renderLines(select(marks.current), rows, scales, active);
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
