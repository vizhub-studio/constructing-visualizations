import { useEffect, useRef } from 'react';
import { select } from 'd3-selection';
import type { GroupedCell } from './GroupedCell.ts';
import type { Measure } from './groupings.ts';
import type { makeScales } from './makeScales.ts';
import { renderBars } from './renderBars.ts';

export interface MarksProps {
  cells: GroupedCell[];
  scales: NonNullable<ReturnType<typeof makeScales>>;
  measure: Measure;
  color: (group: string) => string;
}

export function Marks({ cells, scales, measure, color }: MarksProps) {
  const ref = useRef<SVGGElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    renderBars(
      select(ref.current),
      cells,
      measure,
      scales.x0,
      scales.x1,
      scales.y,
      color,
    );
  }, [cells, scales, measure, color]);
  return <g ref={ref} className="marks" />;
}
