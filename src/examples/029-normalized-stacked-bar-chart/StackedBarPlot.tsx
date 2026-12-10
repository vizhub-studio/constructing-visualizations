import { useEffect, useRef } from 'react';
import { axisBottom, axisLeft } from 'd3-axis';
import { select } from 'd3-selection';
import type { Model } from './model';
import { margin, type makeScales } from './scales';
import { renderBars } from './renderBars';
import { Labels } from './Labels';
import { Legend } from './Legend';

export function StackedBarPlot({
  model,
  scales,
  width,
  height,
}: {
  model: Model;
  scales: ReturnType<typeof makeScales>;
  width: number;
  height: number;
}) {
  const { left, bottom } = margin;
  const marks = useRef<SVGGElement>(null);
  const xAxis = useRef<SVGGElement>(null);
  const yAxis = useRef<SVGGElement>(null);
  useEffect(() => {
    if (!marks.current || !xAxis.current || !yAxis.current) return;
    renderBars(marks.current, model, scales);
    select(xAxis.current)
      .call(axisBottom(scales.x))
      .attr('font-size', 12);
    select(yAxis.current)
      .call(axisLeft(scales.y).ticks(5, '.0%'))
      .attr('font-size', 12);
  }, [model, scales]);
  return (
    <>
      <g ref={marks} className="marks" />
      <g className="axes">
        <g
          ref={xAxis}
          className="x-axis"
          transform={`translate(0,${height - bottom})`}
        />
        <g ref={yAxis} className="y-axis" transform={`translate(${left},0)`} />
      </g>
      <Labels width={width} height={height} />
      <Legend keys={model.religionKeys} color={scales.color} width={width} />
    </>
  );
}
