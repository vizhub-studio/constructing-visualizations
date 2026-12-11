import { useEffect, useRef } from 'react';
import { axisBottom, axisLeft } from 'd3-axis';
import { select } from 'd3-selection';
import { margin, xAxisTicks, yAxisTicks } from './config';
import type { Scales } from './useScales';

interface Props {
  scales: Scales;
  height: number;
}

export function Axes({ scales, height }: Props) {
  const xAxisRef = useRef<SVGGElement>(null);
  const yAxisRef = useRef<SVGGElement>(null);
  useEffect(() => {
    if (!xAxisRef.current || !yAxisRef.current) return;
    const { xScale, yScale } = scales;
    select(xAxisRef.current)
      .call(axisBottom(xScale).ticks(xAxisTicks))
      .attr('font-size', 12);
    select(yAxisRef.current)
      .call(axisLeft(yScale).ticks(yAxisTicks))
      .attr('font-size', 12);
  }, [scales]);
  return (
    <g className="axes">
      <g
        className="x-axis"
        ref={xAxisRef}
        transform={'translate(0, ' + (height - margin.bottom) + ')'}
      />
      <g
        className="y-axis"
        ref={yAxisRef}
        transform={'translate(' + margin.left + ', 0)'}
      />
    </g>
  );
}
