import { useEffect, useRef } from 'react';
import { select } from 'd3-selection';
import type { LegendModel } from './ColorScale';
import { legendGap, margin } from './config';
import { renderLegend } from './renderLegend';

interface Props {
  legend: LegendModel;
  width: number;
  height: number;
}

export function Legend({ legend, width, height }: Props) {
  const groupRef = useRef<SVGGElement>(null);

  useEffect(() => {
    if (!groupRef.current) return;
    renderLegend(select(groupRef.current), { legend, width });
  }, [legend, width]);

  const y = margin.top + height + legendGap;
  return (
    <g
      ref={groupRef}
      className="legend"
      transform={`translate(${margin.left},${y})`}
    />
  );
}
