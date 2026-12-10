import { useEffect, useRef } from 'react';
import { axisBottom, axisLeft } from 'd3-axis';
import { select } from 'd3-selection';
import { left, bottom } from './config';
import type { makeScales } from './makeScales';

export function RateAxes({
  scales,
  height,
}: {
  scales: NonNullable<ReturnType<typeof makeScales>>;
  height: number;
}) {
  const xAxis = useRef<SVGGElement>(null);
  const yAxis = useRef<SVGGElement>(null);
  useEffect(() => {
    if (!xAxis.current || !yAxis.current) return;
    select(xAxis.current)
      .call(axisBottom(scales.x).ticks(5))
      .attr('font-size', 12);
    select(yAxis.current)
      .call(
        axisLeft(scales.y)
          .ticks(5)
          .tickFormat((value) => value + '%'),
      )
      .attr('font-size', 12);
  }, [scales]);
  return (
    <>
      <g ref={xAxis} transform={'translate(0,' + (height - bottom) + ')'} />
      <g ref={yAxis} transform={'translate(' + left + ',0)'} />
    </>
  );
}
