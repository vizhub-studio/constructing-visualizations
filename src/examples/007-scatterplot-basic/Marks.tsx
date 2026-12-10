import { useEffect, useRef } from 'react';
import { select } from 'd3-selection';
import type { PenguinRow } from './PenguinRow';
import type { Scales } from './useScales';
import { renderCircles } from './renderCircles';
import { xValue, yValue } from './config';

interface Props {
  data: PenguinRow[];
  scales: Scales;
}

export function Marks({ data, scales }: Props) {
  const ref = useRef<SVGGElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    renderCircles(select(ref.current), { data, ...scales, xValue, yValue });
  }, [data, scales]);
  return <g ref={ref} className="marks" />;
}
