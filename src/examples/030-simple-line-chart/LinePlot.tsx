import { useEffect, useRef } from 'react';
import type { MacroRow } from './parseMacroRow';
import type { makeScales } from './scales';
import { renderLine } from './renderLine';
import { Axes } from './Axes';
import { Labels } from './Labels';

export function LinePlot({
  rows,
  scales,
  width,
  height,
}: {
  rows: MacroRow[];
  scales: NonNullable<ReturnType<typeof makeScales>>;
  width: number;
  height: number;
}) {
  const marks = useRef<SVGGElement>(null);
  useEffect(() => {
    if (marks.current) renderLine(marks.current, rows, scales);
  }, [rows, scales]);
  return (
    <>
      <g ref={marks} className="marks" />
      <Axes scales={scales} height={height} />
      <Labels width={width} height={height} />
    </>
  );
}
