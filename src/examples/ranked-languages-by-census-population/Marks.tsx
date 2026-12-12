import { useEffect, useRef } from 'react';
import { select } from 'd3-selection';
import { renderBars } from './renderBars.ts';
import type { LanguageCensusRow } from './parseLanguageCensusRow.ts';
import type { makeScales } from './makeScales.ts';

export function Marks({
  rows,
  scales,
}: {
  rows: LanguageCensusRow[];
  scales: NonNullable<ReturnType<typeof makeScales>>;
}) {
  const ref = useRef<SVGGElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    renderBars(select(ref.current), rows, scales.x, scales.y);
  }, [rows, scales]);
  return <g ref={ref} className="marks" />;
}
