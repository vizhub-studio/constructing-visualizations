import { useEffect, useRef } from 'react';
import { axisBottom, axisLeft } from 'd3-axis';
import { select } from 'd3-selection';
import type { ScaleLinear } from 'd3-scale';
import { renderMarks, type HistogramBin } from './renderMarks';
import { margin, binGap, xAxisTicks, yAxisTicks } from './config';

interface Props {
  bins: HistogramBin[];
  scales: {
    xScale: ScaleLinear<number, number>;
    yScale: ScaleLinear<number, number>;
  };
  height: number;
}

export function HistogramPlot({ bins, scales, height }: Props) {
  const marks = useRef<SVGGElement>(null);
  const xAxis = useRef<SVGGElement>(null);
  const yAxis = useRef<SVGGElement>(null);
  useEffect(() => {
    if (!marks.current || !xAxis.current || !yAxis.current) return;
    const { xScale, yScale } = scales;
    renderMarks(select(marks.current), { bins, xScale, yScale, binGap });
    select(xAxis.current).call(axisBottom(xScale).ticks(xAxisTicks));
    select(yAxis.current).call(axisLeft(yScale).ticks(yAxisTicks));
  }, [bins, scales]);
  return (
    <>
      <g ref={marks} className="marks" />
      <g className="axes">
        <g
          ref={xAxis}
          className="x-axis"
          transform={`translate(0, ${height - margin.bottom})`}
        />
        <g
          ref={yAxis}
          className="y-axis"
          transform={`translate(${margin.left}, 0)`}
        />
      </g>
    </>
  );
}
