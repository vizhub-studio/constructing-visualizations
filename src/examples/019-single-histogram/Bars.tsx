import { useEffect, useRef } from 'react';
import { select } from 'd3-selection';
import type { ScaleLinear } from 'd3-scale';
import { renderBarHighlight } from './renderBarHighlight';
import { renderBars } from './renderBars';
import type { HistogramBin } from './binAccessors';

export interface BarsProps {
  bins: HistogramBin[];
  xScale: ScaleLinear<number, number>;
  yScale: ScaleLinear<number, number>;
  hoveredBin: HistogramBin | null;
  onHoverBin: (bin: HistogramBin | null) => void;
}

export function Bars({
  bins,
  xScale,
  yScale,
  hoveredBin,
  onHoverBin,
}: BarsProps) {
  const groupRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const group = groupRef.current;
    if (!group) return;
    renderBars(select(group), { bins, xScale, yScale, onHoverBin });
  }, [bins, xScale, yScale, onHoverBin]);

  useEffect(() => {
    const group = groupRef.current;
    return () => {
      if (group) select(group).selectAll('rect').interrupt('bars');
      onHoverBin(null);
    };
  }, [onHoverBin]);
  useEffect(() => {
    const group = groupRef.current;
    if (!group) return;

    renderBarHighlight(select(group), hoveredBin);
  }, [bins, xScale, yScale, hoveredBin]);

  return <g ref={groupRef} className="bars" />;
}
