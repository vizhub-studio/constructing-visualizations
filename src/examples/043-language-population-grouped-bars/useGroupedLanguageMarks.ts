import { useEffect, useRef } from 'react';
import { axisBottom, axisLeft } from 'd3-axis';
import { select } from 'd3-selection';
import { languageLabel } from './census';
import type { GroupedCell } from './GroupedCell';
import type { Measure } from './groupings';
import type { makeScales } from './makeScales';
import { renderBars } from './renderBars';

export interface MarksProps {
  cells: GroupedCell[];
  scales: NonNullable<ReturnType<typeof makeScales>>;
  measure: Measure;
  color: (group: string) => string;
}

export function useGroupedLanguageMarks({
  cells,
  scales,
  measure,
  color,
}: MarksProps) {
  const marks = useRef<SVGGElement>(null);
  const xAxis = useRef<SVGGElement>(null);
  const yAxis = useRef<SVGGElement>(null);
  useEffect(() => {
    if (!marks.current || !xAxis.current || !yAxis.current) return;
    renderBars(
      select(marks.current),
      cells,
      measure,
      scales.x0,
      scales.x1,
      scales.y,
      color,
    );
    select(xAxis.current)
      .style('font-size', '12px')
      .call(axisBottom(scales.x0).tickFormat(languageLabel));
    select(yAxis.current).style('font-size', '12px').call(
      axisLeft(scales.y).ticks(5, measure === 'count' ? '~s' : '.0%'),
    );
  }, [cells, scales, measure, color]);
  return { marks, xAxis, yAxis };
}
