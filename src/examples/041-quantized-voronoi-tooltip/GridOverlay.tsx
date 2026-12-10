import { useRef, useEffect } from 'react';
import type { Sample } from './grid';
import { renderOverlay } from './renderOverlay';

export function GridOverlay({
  points,
  width,
  height,
  cellSize,
}: {
  points: Sample[];
  width: number;
  height: number;
  cellSize: number;
}) {
  const ref = useRef<SVGGElement>(null);
  useEffect(() => {
    if (ref.current)
      renderOverlay(ref.current, points, width, height, cellSize);
  }, [points, width, height, cellSize]);
  return <g ref={ref} data-testid="voronoi-overlay" pointerEvents="none" />;
}
