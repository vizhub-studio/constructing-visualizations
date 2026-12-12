import { useEffect, useRef } from 'react';
import { select } from 'd3-selection';
import type { makeScales } from './makeScales';
import type { MacroRow } from './parseMacroRow';
import { renderLines } from './renderLines';

export function RateLines({
  rows,
  scales,
  active,
}: {
  rows: MacroRow[];
  scales: NonNullable<ReturnType<typeof makeScales>>;
  active: string | null;
}) {
  const marks = useRef<SVGGElement>(null);
  useEffect(() => {
    if (marks.current) renderLines(select(marks.current), rows, scales, active);
  }, [rows, scales, active]);
  return <g ref={marks} />;
}
