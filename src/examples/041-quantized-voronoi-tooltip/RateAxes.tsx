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
      .style('font-size', '12px')
      .call(axisBottom(scales.x).ticks(5));
    select(yAxis.current).style('font-size', '12px').call(
      axisLeft(scales.y)
        .ticks(5)
        .tickFormat((value) => value + '%'),
    );
  }, [scales]);
  return (
    <>
      <g ref={xAxis} transform={'translate(0,' + (height - bottom) + ')'} />
      <g ref={yAxis} transform={'translate(' + left + ',0)'} />
    </>
  );
}
