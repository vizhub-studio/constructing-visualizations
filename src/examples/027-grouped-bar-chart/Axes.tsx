import { useEffect, useRef } from 'react';
import { axisBottom, axisLeft } from 'd3-axis';
import { select } from 'd3-selection';
import type { makeScales } from './scales.ts';

export function Axes({ scales, left, bottom, height }: {
  scales: NonNullable<ReturnType<typeof makeScales>>;
  left: number;
  bottom: number;
  height: number;
}) {
  const xAxis = useRef<SVGGElement>(null);
  const yAxis = useRef<SVGGElement>(null);
  useEffect(() => {
    if (!xAxis.current || !yAxis.current) return;
    select(xAxis.current).call(axisBottom(scales.x));
    select(yAxis.current).call(axisLeft(scales.y).ticks(5, '~s'));
  }, [scales]);
  return (
    <>
      <g ref={xAxis} className="x-axis text-xs"
        transform={`translate(0,${height - bottom})`} />
      <g ref={yAxis} className="y-axis text-xs"
        transform={`translate(${left},0)`} />
    </>
  );
}
