import { useEffect, useRef } from 'react';
import { renderBars } from './renderBars';
import type { Population } from './parsePopulation';
import type { makeScales } from './makeScales';

export function Marks({ rows, scales }: {
  rows: Population[];
  scales: NonNullable<ReturnType<typeof makeScales>>;
}) {
  const ref = useRef<SVGGElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    renderBars(ref.current, rows, scales.x, scales.y);
  }, [rows, scales]);
  return <g ref={ref} className="marks" />;
}
