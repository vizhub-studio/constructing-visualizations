import { select } from 'd3-selection';
import { useEffect, useRef } from 'react';
import { renderBars } from './renderBars.ts';
import type { Population } from './parsePopulation.ts';
import type { makeScales } from './makeScales.ts';

export function Marks({
  rows,
  scales,
}: {
  rows: Population[];
  scales: NonNullable<ReturnType<typeof makeScales>>;
}) {
  const ref = useRef<SVGGElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    renderBars(select(ref.current), rows, scales.x, scales.y);
  }, [rows, scales]);
  return <g ref={ref} className="marks" />;
}
