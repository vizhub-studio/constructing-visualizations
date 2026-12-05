import { useEffect, useRef } from 'react';
import { select } from 'd3-selection';
import { renderMarks } from './renderMarks';
import type { PenguinRow } from './usePenguinsDataset';
import type { Scales } from './useScales';
import { xValue, yValue } from './config';

interface Props {
  data: PenguinRow[] | null;
  scales: Scales | null;
}

export function Marks({ data, scales }: Props) {
  const ref = useRef<SVGGElement>(null);
  useEffect(() => {
    if (!ref.current || !data || !scales) return;
    renderMarks(select(ref.current), { data, ...scales, xValue, yValue });
  }, [data, scales]);

  return <g ref={ref} className="marks" />;
}
