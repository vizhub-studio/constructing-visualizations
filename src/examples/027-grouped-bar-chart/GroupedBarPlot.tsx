import { useEffect, useRef } from 'react';
import { axisBottom, axisLeft } from 'd3-axis';
import { select } from 'd3-selection';
import type { Model } from './model';
import { makeScales, margin } from './scales';
import { renderBars } from './renderBars';
import { Labels } from './Labels';
const { left, right, top, bottom } = margin;

export function GroupedBarPlot({
  model,
  width,
  height,
}: {
  model: Model;
  width: number;
  height: number;
}) {
  const marks = useRef<SVGGElement>(null);
  const xAxis = useRef<SVGGElement>(null);
  const yAxis = useRef<SVGGElement>(null);
  const scales =
    width > left + right && height > top + bottom
      ? makeScales(model, width, height)
      : null;
  useEffect(() => {
    if (!scales || !marks.current || !xAxis.current || !yAxis.current) return;
    renderBars(marks.current, model, scales);
    select(xAxis.current).call(axisBottom(scales.x));
    select(yAxis.current).call(axisLeft(scales.y).ticks(5, '~s'));
  }, [model, scales]);
  if (!scales) return null;
  return (
    <svg
      className="absolute inset-0 w-full h-full"
      role="img"
      aria-label="Estimated religious populations in 2020"
    >
      <g ref={marks} className="marks" />
      <g className="axes">
        <g
          ref={xAxis}
          className="x-axis"
          transform={`translate(0,${height - bottom})`}
        />
        <g ref={yAxis} className="y-axis" transform={`translate(${left},0)`} />
      </g>
      <Labels {...{ width, height, model, scales }} />
    </svg>
  );
}
