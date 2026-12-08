import { useEffect, useRef } from 'react';
import { select } from 'd3-selection';
import { renderMarks } from './renderMarks';
import type { PenguinRow } from './usePenguinsDataset';
import type { Scales } from './useScales';
import { xValue, yValue } from './config';

interface Props {
  data: PenguinRow[] | null;
  scales: Scales | null;
  hoveredIndex: number | null;
}

export function Marks({ data, scales, hoveredIndex }: Props) {
  const ref = useRef<SVGGElement>(null);
  useEffect(() => {
    if (!ref.current || !data || !scales) return;
    renderMarks(select(ref.current), {
      data,
      ...scales,
      xValue,
      yValue,
      hoveredIndex,
    });
  }, [data, scales, hoveredIndex]);

  return <g ref={ref} className="marks" />;
}
