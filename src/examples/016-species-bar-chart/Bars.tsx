import { useEffect, useRef } from 'react';
import { select } from 'd3-selection';
import { renderBars } from './renderBars';
import type { SpeciesDatum } from './config';
import type { Scales } from './useScales';

interface Props {
  data: SpeciesDatum[];
  scales: Scales;
}

export function Bars({ data, scales }: Props) {
  const ref = useRef<SVGGElement>(null);
  useEffect(() => {
    if (ref.current) renderBars(select(ref.current), { data, ...scales });
  }, [data, scales]);

  return <g ref={ref} className="bars" />;
}
