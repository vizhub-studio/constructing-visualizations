import { useEffect, useRef } from 'react';
import type { MacroRow } from './parseMacroRow';
import type { makeScales } from './scales';
import { renderLines } from './renderLines';
import { Axes } from './Axes';
import { Labels } from './Labels';

export function LinePlot({
  rows,
  scales,
  width,
  height,
  active,
}: {
  rows: MacroRow[];
  scales: NonNullable<ReturnType<typeof makeScales>>;
  width: number;
  height: number;
  active: string | null;
}) {
  const marks = useRef<SVGGElement>(null);
  useEffect(() => {
    if (marks.current) renderLines(marks.current, rows, scales, active);
  }, [rows, scales, active]);
  return (
    <>
      <g ref={marks} className="marks" />
      <Axes scales={scales} height={height} />
      <Labels width={width} height={height} />
    </>
  );
}
