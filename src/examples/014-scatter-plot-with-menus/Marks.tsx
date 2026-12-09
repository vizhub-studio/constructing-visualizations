import { useEffect, useRef } from 'react';
import { select } from 'd3-selection';
import { renderMarks } from './renderMarks';
import type { PenguinRow } from './usePenguinsDataset';
import type { Scales } from './useScales';

interface Props {
  data: PenguinRow[];
  scales: Scales;
  xValue: (row: PenguinRow) => number;
  yValue: (row: PenguinRow) => number;
}

export function Marks({ data, scales, xValue, yValue }: Props) {
  const ref = useRef<SVGGElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    renderMarks(select(ref.current), { data, ...scales, xValue, yValue });
  }, [data, scales, xValue, yValue]);

  return <g ref={ref} className="marks" />;
}
