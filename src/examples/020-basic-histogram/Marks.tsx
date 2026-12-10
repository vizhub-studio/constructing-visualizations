import { useEffect, useRef } from 'react';
import { select } from 'd3-selection';
import { binGap } from './config';
import { renderMarks, type HistogramBin } from './renderMarks';
import type { Scales } from './useScales';

interface Props {
  bins: HistogramBin[];
  scales: Scales;
}

// Render the histogram marks with D3, as in the earlier examples.
export function Marks({ bins, scales }: Props) {
  const marksRef = useRef<SVGGElement>(null);
  useEffect(() => {
    if (!marksRef.current) return;
    const { xScale, yScale } = scales;
    renderMarks(select(marksRef.current), { bins, xScale, yScale, binGap });
  }, [bins, scales]);
  return <g ref={marksRef} className="marks" />;
}
