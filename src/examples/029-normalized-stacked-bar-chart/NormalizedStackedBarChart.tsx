import { useEffect, useMemo, useRef } from 'react';
import { axisBottom, axisLeft } from 'd3-axis';
import { select } from 'd3-selection';
import { useDimensions } from './useDimensions';
import { useReligionDataset } from './useReligionDataset';
import { religionPopulations } from './model';
import { makeScales, margin } from './scales';
import { renderBars } from './renderBars';
import { Labels } from './Labels';
const { left, right, top, bottom } = margin;

export function NormalizedStackedBarChart() {
  const { data, error } = useReligionDataset();
  const {
    ref,
    dimensions: { width, height },
  } = useDimensions();
  const marks = useRef<SVGGElement>(null);
  const xAxis = useRef<SVGGElement>(null);
  const yAxis = useRef<SVGGElement>(null);
  const model = useMemo(
    () => (data ? religionPopulations(data) : null),
    [data],
  );
  const scales = useMemo(
    () =>
      model?.bars.length && width > left + right && height > top + bottom
        ? makeScales(model, width, height)
        : null,
    [model, width, height],
  );
  useEffect(() => {
    if (!scales || !model || !marks.current || !xAxis.current || !yAxis.current)
      return;
    renderBars(marks.current, model, scales);
    select(xAxis.current).call(axisBottom(scales.x));
    select(yAxis.current).call(axisLeft(scales.y).ticks(5, '.0%'));
  }, [model, scales]);

  return (
    <div ref={ref} className="relative w-full h-full">
      {error ? (
        <p role="alert">{error}</p>
      ) : data === null ? (
        <p>Loading religion data…</p>
      ) : !model?.bars.length ? (
        <p>No religion records</p>
      ) : scales ? (
        <svg
          className="absolute inset-0 w-full h-full"
          role="img"
          aria-label="Normalized stacked bar chart of religious composition in 2020"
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
          <Labels {...{ width, height, model, scales }} />
        </svg>
      ) : null}
    </div>
  );
}
