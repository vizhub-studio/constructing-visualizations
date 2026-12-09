import { useEffect, useRef } from 'react';
import { select } from 'd3-selection';
import { renderBars } from './renderBars';
import type { SpeciesDatum } from './config';
import type { Scales } from './useScales';

interface Props {
  data: SpeciesDatum[];
  scales: Scales;
}

// React owns this container group; D3 fills it with the bars. The component
// re-runs the render whenever the aggregated data or the scales change.
export function Bars({ data, scales }: Props) {
  const ref = useRef<SVGGElement>(null);
  useEffect(() => {
    if (ref.current) renderBars(select(ref.current), { data, ...scales });
  }, [data, scales]);

  return <g ref={ref} className="bars" />;
}
