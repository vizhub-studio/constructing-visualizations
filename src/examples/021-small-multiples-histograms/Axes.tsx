import { useEffect, useRef } from 'react';
import { axisBottom, axisLeft } from 'd3-axis';
import { select } from 'd3-selection';
import { margin, yAxisTicks } from './config';
import type { Scales } from './useHistogramScales';

interface Props {
  scales: Scales;
  width: number;
  height: number;
}

export function Axes({ scales, width, height }: Props) {
  const xAxisRef = useRef<SVGGElement>(null);
  const yAxisRef = useRef<SVGGElement>(null);
  useEffect(() => {
    if (!xAxisRef.current || !yAxisRef.current) return;
    const { xScale, yScale } = scales;
    const xAxisTicks = width < 470 ? 4 : 7;
    select(xAxisRef.current)
      .style('font-size', '12px')
      .call(axisBottom(xScale).ticks(xAxisTicks));
    select(yAxisRef.current)
      .style('font-size', '12px')
      .call(axisLeft(yScale).ticks(yAxisTicks));
  }, [scales, width]);
  return (
    <>
      <g
        ref={xAxisRef}
        transform={'translate(0, ' + (height - margin.bottom) + ')'}
      />
      <g ref={yAxisRef} transform={'translate(' + margin.left + ', 0)'} />
    </>
  );
}
