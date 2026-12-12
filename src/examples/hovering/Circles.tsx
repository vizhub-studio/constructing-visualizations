import { useEffect, useRef } from 'react';
import { select } from 'd3-selection';
import { renderCircles, type CircleDataPoint } from './renderCircles';
import type { Scales } from './useScales';

interface Props {
  data: CircleDataPoint[];
  scales: Scales;
  hoveredCircleId: number | null;
}

export function Circles({ data, scales, hoveredCircleId }: Props) {
  const groupRef = useRef<SVGGElement>(null);

  useEffect(() => {
    if (!groupRef.current) return;
    renderCircles(select(groupRef.current), {
      data,
      ...scales,
      hoveredCircleId,
    });
  }, [data, scales, hoveredCircleId]);

  return <g ref={groupRef} className="circles" />;
}
