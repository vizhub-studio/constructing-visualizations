import { useEffect, useRef } from 'react';
import { select } from 'd3-selection';
import type { ScaleOrdinal } from 'd3-scale';
import { renderMarks } from './renderMarks';
import type { PenguinRow } from './usePenguinsDataset';
import type { Scales } from './useScales';

interface Props {
  data: PenguinRow[];
  scales: Scales;
  colorScale: ScaleOrdinal<string, string>;
  hoveredSpecies: string | null;
}

export function Marks({ data, scales, colorScale, hoveredSpecies }: Props) {
  const ref = useRef<SVGGElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    renderMarks(select(ref.current), {
      data,
      ...scales,
      colorScale,
      hoveredSpecies,
    });
  }, [data, scales, colorScale, hoveredSpecies]);

  return <g ref={ref} className="marks" />;
}
