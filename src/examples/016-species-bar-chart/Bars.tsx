import { useEffect, useRef } from 'react';
import { select } from 'd3-selection';
import type { ScaleBand, ScaleLinear } from 'd3-scale';
import { renderBars } from './renderBars';
import type { SpeciesDatum } from './config';

export interface BarsProps {
  data: SpeciesDatum[];
  xScale: ScaleBand<string>;
  yScale: ScaleLinear<number, number>;
  xValue: (datum: SpeciesDatum) => string;
  yValue: (datum: SpeciesDatum) => number;
}

// React owns this container group; D3 fills it with the bars. The component
// re-runs the render whenever the aggregated data, scales, or accessors change.
export function Bars({ data, xScale, yScale, xValue, yValue }: BarsProps) {
  const groupRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const group = groupRef.current;
    if (!group) return;

    renderBars(select(group), { data, xScale, yScale, xValue, yValue });
  }, [data, xScale, yScale, xValue, yValue]);

  return <g ref={groupRef} className="bars" />;
}
