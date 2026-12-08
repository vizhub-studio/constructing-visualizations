import { useEffect, useMemo, useRef } from 'react';
import { axisBottom, axisLeft } from 'd3-axis';
import { select } from 'd3-selection';
import { useMacroDataset } from './useMacroDataset';
import { useDimensions } from './useDimensions';
import { date } from './config';
import { makeScales, margin } from './scales';
import { renderLine } from './renderLine';
import { Labels } from './Labels';
const { left, bottom } = margin;

export function SimpleLineChart() {
  const { data, error } = useMacroDataset();
  const {
    ref,
    dimensions: { width, height },
  } = useDimensions();
  const marks = useRef<SVGGElement>(null);
  const xAxis = useRef<SVGGElement>(null);
  const yAxis = useRef<SVGGElement>(null);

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
      renderLine(marks.current, rows, scales);
  }, [rows, scales]);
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
      <div ref={ref} className="relative flex-1 min-h-0">
        {error ? (
          <p role="alert">{error}</p>
        ) : !rows ? (
          <p>Loading rates…</p>
        ) : !scales ? null : (
          <svg
            className="absolute inset-0 w-full h-full"
            role="img"
            aria-label="Monthly US unemployment rate"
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
            <Labels width={width} height={height} />
          </svg>
        )}
      </div>
    </main>
  );
}
